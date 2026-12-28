[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Cache Repeated Reads with Redis

**Decide whether a shared cache helps, then test freshness and failure.**

A catalogue serves the same public product descriptions in several languages. Repeated reads account for a measurable part of database load, and short-lived staleness is acceptable. The team wants to reduce that load without changing the source of truth.

![A cache hit returns the saved result. On a miss the service reads the database and stores the description with an expiry.](../assets/cache.svg)

## Decide whether to add a cache

1. Record database reads, p95 request time, error rate and cost under a repeatable mix of popular and rarely viewed products.
2. Check the query plan, repeated lookups and existing HTTP caching. Stop here if a smaller change meets the target.
3. Write down the maximum tolerable staleness. For this example, recently edited marketing copy may briefly lag. Prices used for checkout, access decisions and live inventory follow their own consistency rules.

## Design the read and write paths

| Event | Behaviour |
| --- | --- |
| Read | Validate the product and locale, then build a versioned key such as `catalogue:v1:7:en`. Include every dimension that changes the public answer. |
| Hit | Return the decoded text, including a legitimately empty string. |
| Miss | Read the database. For a found value, set the value and expiration together with a single Redis SET operation using EX. Return the value. |
| Edit | Commit to the database first, then invalidate every affected language variant. Record and retry a failed invalidation. |
| Cache outage | Use a short deadline. Fall back to the database only within its load budget. Apply admission limits or controlled degradation if necessary. |

**One subtle race** · An older read may finish after a writer invalidates the key and place an old value back in the cache. A time-to-live limits how long that entry remains after insertion. For stricter freshness, use a coordinated version scheme or bypass this cache. A popular key may also expire for many callers together. Consider coalescing concurrent refreshes.

## Try it locally

The [Python example](../examples/cache_aside.py) expects a cache adapter with decoded text values. It accepts a lifetime in seconds and distinguishes a temporary cache failure from a failed database read. A real Redis adapter must configure timeouts, translate expected transport errors and record failures. The tests use a deterministic clock.

From the repository root, run the following with Python 3.10 or newer.

```sh
python -m unittest discover -s "ReadMe stuff/examples" -v
```

In a staging environment, repeat a cold read, a warm read, an edit, an expiry under concurrency and a cache outage. Check the returned text, load on the source and the behaviour of each locale.

## Back out

Use a bypass switch to stop cache reads and writes after verifying database capacity. Revert gradually if traffic is high. Retire this key namespace through expiry. Avoid deleting unrelated application keys.

> **Prompt** · Identify the repeated reads on this route. Compare a query change, existing HTTP caching and Redis. Show the key dimensions, an edit race, an outage test and the numbers needed to justify the service. Work from fixtures.

See [Redis cache-aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/) and [Redis SET options](https://redis.io/docs/latest/commands/set/).

## Related checks

- [PERF-01 · Cache repeated reads with Redis when justified](../checklists/production-readiness.md#perf-01-cache-repeated-reads-with-redis-when-justified)
- [PERF-06 · Remove N+1 database queries](../checklists/production-readiness.md#perf-06-remove-n1-database-queries)
- [OPS-04 · Set deadlines for remote calls](../checklists/production-readiness.md#ops-04-set-deadlines-for-remote-calls)

[Handbook](../README.md) · [All recipes](../README.md#implementation-recipes)
