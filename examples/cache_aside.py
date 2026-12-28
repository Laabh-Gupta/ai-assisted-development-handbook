"""A cache-aside read for public descriptions. Python 3.10+.

An adapter provides decoded strings and translates temporary cache failures
to CacheUnavailable. The backing store remains authoritative.
"""

from collections.abc import Callable
from typing import Protocol
from urllib.parse import quote


class CacheUnavailable(Exception):
    """The cache adapter could not complete a read or write in time."""


class Cache(Protocol):
    def get(self, key: str) -> str | None: ...
    def set(self, key: str, value: str, *, ex: int) -> None: ...
    def delete(self, key: str) -> None: ...


def description_key(product_id: str, language: str) -> str:
    """Escape each part separately so delimiters in an ID cannot collide."""
    return f"catalogue:v1:{quote(product_id, safe='')}:{quote(language, safe='')}"


def description(
    cache: Cache,
    load: Callable[[str, str], str | None],
    product_id: str,
    language: str,
    *,
    ttl_seconds: int,
) -> str | None:
    """Skip a transient cache failure. Let backing store errors reach the caller."""
    if ttl_seconds <= 0:
        raise ValueError("ttl_seconds must be positive")
    key = description_key(product_id, language)
    try:
        found = cache.get(key)
    except CacheUnavailable:
        return load(product_id, language)

    if found is not None:
        return found

    current = load(product_id, language)
    if current is not None:
        try:
            cache.set(key, current, ex=ttl_seconds)
        except CacheUnavailable:
            # The adapter should record the failure, without the cached value.
            pass
    return current


def invalidate(cache: Cache, product_id: str, language: str) -> None:
    """Call after the edit commits. The caller must handle a failed invalidation."""
    cache.delete(description_key(product_id, language))
