[Handbook](../README.md) · [All starters](README.md)

# Practical walkthroughs

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## Run Background Jobs Safely

<!-- entry: background-jobs -->

**Setup** · Use Python 3.10+ in a checkout of the handbook. Save this file next to idempotent_job.py under ReadMe stuff/examples. Run from the handbook root.

```sh
python "ReadMe stuff/examples/replay.py"
python -m unittest discover -s "ReadMe stuff/examples" -v
```

**File** · `replay.py`

```python
import sqlite3
from idempotent_job import apply_event, initialise

db = sqlite3.connect(":memory:")
initialise(db)
with db:
    db.execute("INSERT INTO inventory VALUES('team', 'pen', 9)")
event = ("team", "event-1", "pen", -2)
assert apply_event(db, *event) is True
# The worker stopped before acknowledgement. Deliver the same event again.
assert apply_event(db, *event) is False
assert db.execute("SELECT units FROM inventory").fetchone() == (7,)
assert db.execute("SELECT count(*) FROM processed").fetchone() == (1,)
db.close()
```

**Apply** · Extend the check with a changed payload, an unknown item and a crash before commit. Specify what remains queued and which record guards each repeated effect.

**Recovery** · Retain pending events and reconcile recorded effects before restarting a compatible worker. Watch the oldest pending item and duplicate count.

## Test a Database Restore

<!-- entry: database-backups -->

**Setup** · Use Python to review a fictional recovery drill. This exercise never connects to a database or restores a backup.

```sh
python check_drill.py
```

**File** · `check_drill.py`

```python
targets = {"loss_minutes": 15, "outage_minutes": 120}
evidence = {
    "loss_minutes": 9, "outage_minutes": 94,
    "orders_match": True, "files_open": True,
    "access_checked": False, "writes_verified": True,
}
issues = [name for name, limit in targets.items()
          if evidence.get(name) is None or not 0 <= evidence[name] <= limit]
for name in ("orders_match", "files_open", "access_checked", "writes_verified"):
    if evidence.get(name) is not True:
        issues.append(name)
assert issues == ["access_checked"]
print("Missing or failed evidence", issues)
```

**Apply** · Ask for the business owner’s targets and the time origin for each measure. Produce a read-only drill plan for an isolated environment including dependency versions, encrypted backup access and who certifies each check.

**Recovery** · A failed or missing check keeps the drill open. Protect the old recovery path and request owner review before attempting any restore.

## Rate-Limit an Expensive Endpoint

<!-- entry: rate-limiting -->

**Setup** · Use Python to simulate a token bucket with an injected clock. This sequential fixture illustrates the policy without making requests.

```sh
python budget.py
```

**File** · `budget.py`

```python
state = {}
def allow(key, now, capacity=3, per_second=1):
    tokens, last = state.get(key, (capacity, now))
    tokens = min(capacity, tokens + max(0, now - last) * per_second)
    admitted = tokens >= 1
    state[key] = (tokens - int(admitted), max(last, now))
    return admitted

a, b = ("a", "export"), ("b", "export")
assert [allow(a, 0) for _ in range(4)] == [True, True, True, False]
assert allow(b, 0) and not allow(a, 0.5)
assert allow(a, 1)
```

**Apply** · Make the read, refill and debit atomic across workers. Derive keys from authenticated scope. Exercise concurrent calls, reset time, rejection before work starts and the outage fallback.

**Recovery** · Keep independent capacity limits active if the new budget is too tight. Restore a measured configuration and examine per-action rejection rates.

## Cache Repeated Reads with Redis

<!-- entry: redis-cache-aside -->

**Setup** · Save this test beside cache_aside.py in ReadMe stuff/examples in a handbook checkout. Run from the handbook root with Python 3.10+. No Redis server is needed.

```sh
python "ReadMe stuff/examples/cache_check.py"
python -m unittest discover -s "ReadMe stuff/examples" -v
```

**File** · `cache_check.py`

```python
from cache_aside import description, invalidate

class Cache(dict):
    def set(self, key, value, *, ex):
        assert ex == 30
        self[key] = value
    def delete(self, key):
        self.pop(key, None)

cache, calls = Cache(), []
def load(product, locale):
    calls.append((product, locale))
    return "Blue" if locale == "en" else "Bleu"

def read(locale):
    return description(cache, load, "7", locale, ttl_seconds=30)

assert read("en") == read("en") == "Blue"
assert read("fr") == "Bleu" and len(calls) == 2
invalidate(cache, "7", "en")
assert read("en") == "Blue" and len(calls) == 3
```

**Apply** · Exercise actual expiry with a fake clock, then a timed-out cache, a concurrent miss and a stale fill after an edit. Separate origin failures from cache timeouts and compare the cache to a faster query.

**Recovery** · Disable cache writes and gradually bypass reads with a database capacity guard. Let only the affected namespace expire.
