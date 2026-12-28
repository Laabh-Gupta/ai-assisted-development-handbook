"""Run from the repository root with python -m unittest discover -s examples -v."""

import sqlite3
import unittest

from cache_aside import CacheUnavailable, description, description_key, invalidate
from idempotent_job import apply_event, initialise


class FakeCache:
    def __init__(self):
        self.now = 0
        self.values = {}
        self.offline = set()

    def get(self, key):
        if "read" in self.offline:
            raise CacheUnavailable
        expires, value = self.values.get(key, (0, None))
        return value if self.now < expires else None

    def set(self, key, value, *, ex):
        if "write" in self.offline:
            raise CacheUnavailable
        self.values[key] = (self.now + ex, value)

    def delete(self, key):
        if "delete" in self.offline:
            raise CacheUnavailable
        self.values.pop(key, None)


class CacheTests(unittest.TestCase):
    def setUp(self):
        self.cache = FakeCache()
        self.rows = {("7", "en"): "Red", ("7", "fr"): "Rouge"}
        self.reads = 0

    def load(self, product, language):
        self.reads += 1
        return self.rows.get((product, language))

    def read(self, language="en"):
        return description(self.cache, self.load, "7", language, ttl_seconds=30)

    def test_hit_miss_and_separate_languages(self):
        self.assertEqual([self.read(), self.read(), self.read("fr")], ["Red", "Red", "Rouge"])
        self.assertEqual(self.reads, 2)
        self.assertNotEqual(description_key("a:b", "c"), description_key("a", "b:c"))

    def test_expiry_and_edit(self):
        self.assertEqual(self.read(), "Red")
        self.rows["7", "en"] = "Maroon"
        self.cache.now = 29
        self.assertEqual(self.read(), "Red")
        self.cache.now = 30
        self.assertEqual(self.read(), "Maroon")
        self.rows["7", "en"] = "Cherry"
        invalidate(self.cache, "7", "en")
        self.assertEqual(self.read(), "Cherry")

    def test_missing_values_are_not_cached_but_empty_text_is(self):
        self.assertIsNone(self.read("de"))
        self.rows["7", "de"] = ""
        self.assertEqual(self.read("de"), "")
        self.assertEqual(self.read("de"), "")
        self.assertEqual(self.reads, 2)

    def test_cache_read_and_write_failures(self):
        self.cache.offline.add("read")
        self.assertEqual(self.read(), "Red")
        self.cache.offline = {"write"}
        self.assertEqual(self.read(), "Red")
        self.assertEqual(self.cache.values, {})

    def test_failed_invalidation_is_visible(self):
        self.cache.offline.add("delete")
        with self.assertRaises(CacheUnavailable):
            invalidate(self.cache, "7", "en")

    def test_bad_ttl_and_source_failure(self):
        with self.assertRaises(ValueError):
            description(self.cache, self.load, "7", "en", ttl_seconds=0)

        def failed_load(product, language):
            raise TimeoutError("source unavailable")

        with self.assertRaises(TimeoutError):
            description(self.cache, failed_load, "7", "en", ttl_seconds=30)


class JobTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        initialise(self.db)
        with self.db:
            self.db.executemany(
                "INSERT INTO inventory VALUES (?, ?, ?)",
                [("east", "pin", 8), ("west", "pin", 12)],
            )

    def units(self, team):
        return self.db.execute(
            "SELECT units FROM inventory WHERE workspace=? AND sku='pin'", (team,)
        ).fetchone()[0]

    def test_duplicate_after_commit(self):
        self.assertTrue(apply_event(self.db, "east", "a", "pin", 3))
        self.assertFalse(apply_event(self.db, "east", "a", "pin", 3))
        self.assertEqual(self.units("east"), 11)

    def test_same_key_with_changed_payload(self):
        apply_event(self.db, "east", "a", "pin", 3)
        with self.assertRaises(ValueError):
            apply_event(self.db, "east", "a", "pin", 5)
        self.assertEqual(self.units("east"), 11)

    def test_key_scoped_to_workspace(self):
        for team in ("east", "west"):
            self.assertTrue(apply_event(self.db, team, "a", "pin", -2))
        self.assertEqual((self.units("east"), self.units("west")), (6, 10))

    def test_failed_update_rolls_back_marker_and_allows_retry(self):
        with self.assertRaises(sqlite3.IntegrityError):
            apply_event(self.db, "east", "large", "pin", -9)
        self.assertEqual(self.units("east"), 8)
        self.assertEqual(self.db.execute("SELECT count(*) FROM processed").fetchone()[0], 0)
        apply_event(self.db, "east", "supply", "pin", 2)
        self.assertTrue(apply_event(self.db, "east", "large", "pin", -9))
        self.assertEqual(self.units("east"), 1)

    def test_missing_item_leaves_no_marker(self):
        with self.assertRaises(LookupError):
            apply_event(self.db, "east", "missing", "clips", 3)
        self.assertEqual(self.db.execute("SELECT count(*) FROM processed").fetchone()[0], 0)


if __name__ == "__main__":
    unittest.main()
