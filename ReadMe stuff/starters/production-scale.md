[Handbook](../README.md) · [All starters](README.md)

# Production Rules · Scalability and Resilience

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## SCALE-01. Scale horizontally after measuring the bottleneck

<!-- entry: scale-01 -->

**Setup** · Use Python with the sample measurements below. Replace the fixture with comparable staging results before making a capacity decision. No cloud connection is used.

```sh
python capacity.py
```

**File** · `capacity.py`

```python
runs = [
    {"replicas": 2, "rps": 180, "p95_ms": 480},
    {"replicas": 4, "rps": 255, "p95_ms": 260},
]
pool, reserve, db_limit = 12, 16, 80
for run in runs:
    n = run["replicas"]
    needed = n * pool + reserve
    print(n, "replicas", "RPS per replica", run["rps"] / n,
          "p95 ms", run["p95_ms"], "fits pool budget", needed <= db_limit)
print("Pool-only ceiling", (db_limit - reserve) // pool)
```

**Apply** · Count every process and its pool, including surge replicas during rollout. Hold the offered load and dataset fixed. Track useful completions, queueing, errors and cost alongside p95.

**Recovery** · When downstream saturation rises or throughput flattens, halt scale-out and drain excess replicas gradually. Revisit connection pools and slow queries.

## SCALE-02. Move slow work to a background queue

<!-- entry: scale-02 -->

**Setup** · Use Python’s in-memory SQLite driver to model a persisted job, a worker commit and a second delivery. This is a transaction exercise, not a deployed queue.

```sh
python export_worker.py
```

**File** · `export_worker.py`

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
  CREATE TABLE jobs(id TEXT PRIMARY KEY, state TEXT);
  CREATE TABLE outputs(job TEXT PRIMARY KEY, path TEXT);
  INSERT INTO jobs VALUES('job-7', 'queued');
""")

def handle(job):
    with db:
        changed = db.execute("""
          UPDATE jobs SET state='done' WHERE id=? AND state='queued'
        """, (job,)).rowcount
        if changed:
            db.execute("INSERT INTO outputs VALUES(?,?)", (job, "export-7.csv"))
    # Only now may the consumer acknowledge the broker.

handle("job-7")  # Lose the acknowledgement.
handle("job-7")
assert db.execute("SELECT count(*) FROM outputs").fetchone() == (1,)
```

**Apply** · Persist the job and delivery intent together. Claim work with a lease, never hold a transaction during a slow export and use a deterministic output key. Bound attempts and track poison messages separately.

**Recovery** · If oldest-job age or duplicates spike, pause affected consumers while preserving pending work. Reconcile committed outputs before allowing a controlled replay.

## SCALE-03. Keep replicated request handlers stateless

<!-- entry: scale-03 -->

**Setup** · Use a Node.js test to stand in for two app instances sharing a basket store. This in-process Map is only a test double.

```sh
node --test basket.test.mjs
```

**File** · `basket.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

function handler(store) {
  return {
    add: (owner, sku) => store.append(owner, sku),
    read: owner => store.read(owner)
  }
}

test('a replacement instance reads the same basket', () => {
  const data = new Map()
  const shared = {
    append: (key, sku) => data.set(key, [...(data.get(key) ?? []), sku]),
    read: key => [...(data.get(key) ?? [])]
  }
  const a = handler(shared), b = handler(shared)
  a.add('team7:user3', 'mug')
  assert.deepEqual(b.read('team7:user3'), ['mug'])
  const replacement = handler(shared)
  assert.deepEqual(replacement.read('team7:user3'), ['mug'])
  assert.deepEqual(replacement.read('team7:user4'), [])
})
```

**Apply** · Derive the basket key from verified membership and user identity. Use a durable scoped store with an atomic append or version check. Define expiration independently of local process lifetime.

**Recovery** · If shared writes disagree, stop the migration and reconcile versioned records. Route requests to the last compatible reader and keep the authoritative state intact.

## SCALE-04. Route traffic to ready instances

<!-- entry: scale-04 -->

**Setup** · Use Node.js with a synthetic state sequence. Compare the returned status codes with your load balancer’s documented probe policy.

```sh
node --test readiness.test.mjs
```

**File** · `readiness.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

function ready({ warmed, draining }) {
  return warmed && !draining ? 200 : 503
}

test('only a warm, accepting instance is ready', () => {
  const server = { warmed: false, draining: false }
  assert.equal(ready(server), 503)
  server.warmed = true
  assert.equal(ready(server), 200)
  server.draining = true
  assert.equal(ready(server), 503)
})
```

**Apply** · Map the state to a low-cost readiness route. During shutdown, signal draining, wait for routing updates, then finish in-flight requests within a defined grace period. Keep liveness independent of transient downstream failures.

**Recovery** · If a rollout has too few ready targets, pause it and retain the healthy pool. Check draining time and probe thresholds before resuming.

## SCALE-05. Use circuit breakers for repeated dependency failures

<!-- entry: scale-05 -->

**Setup** · Use Node.js for an isolated breaker model. The caller supplies the time and reports each result. No external service is contacted.

```sh
node breaker.mjs
```

**File** · `breaker.mjs`

```js
import assert from 'node:assert/strict'

function breaker(limit, delay) {
  let failures = 0, retryAt = 0, probing = false
  return {
    admit(now) {
      if (failures < limit) return true
      if (now < retryAt || probing) return false
      probing = true
      return true
    },
    finish(ok, now) {
      probing = false
      failures = ok ? 0 : failures + 1
      if (failures >= limit) retryAt = now + delay
    }
  }
}
const b = breaker(2, 30)
b.finish(false, 0)
b.finish(false, 1)
assert.equal(b.admit(10), false)
assert.equal(b.admit(31), true)
assert.equal(b.admit(31), false)
b.finish(false, 32)
assert.equal(b.admit(62), true)
b.finish(true, 63)
assert.equal(b.admit(64), true)
```

**Apply** · Apply this timeline to a maintained library. Set the threshold per dependency and classify eligible failures. Add deadlines and test stale concurrent completions and half-open probe timeouts. Show a truthful fallback while open.

**Recovery** · If probes overload the dependency, disable optional calls and keep the fallback. Resume with a single bounded probe after the upstream signal recovers.

## SCALE-06. Make retried writes idempotent

<!-- entry: scale-06 -->

**Setup** · Use Python and SQLite for one transactional write with an owner-scoped operation ID. Run locally with no payments or external providers.

```sh
python bookings.py
```

**File** · `bookings.py`

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("""CREATE TABLE bookings(
  id INTEGER PRIMARY KEY, owner TEXT, op TEXT, room TEXT,
  UNIQUE(owner,op))""")

def reserve(owner, op, room):
    with db:
        db.execute("""INSERT INTO bookings(owner,op,room) VALUES(?,?,?)
                      ON CONFLICT(owner,op) DO NOTHING""", (owner, op, room))
        row = db.execute("SELECT id,room FROM bookings WHERE owner=? AND op=?",
                         (owner, op)).fetchone()
        if room != row[1]:
            raise ValueError("Operation already used with different inputs")
        return row[0]

first = reserve("a", "try-1", "east")
assert reserve("a", "try-1", "east") == first
assert reserve("b", "try-1", "west") != first
```

**Apply** · Authorize each replay. Scope keys by caller and operation, compare all relevant inputs, persist the outcome atomically and retain it across the retry window. Use a durable intent and downstream deduplication for external effects.

**Recovery** · On conflicting replays, pause automatic retries, look up the original outcome and reconcile before resubmitting. Keep the deduplication records during rollback.
