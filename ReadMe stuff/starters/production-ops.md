[Handbook](../README.md) · [All starters](README.md)

# Production Rules · Reliability, Monitoring and Releases

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## OPS-01. Automate backups and prove recovery

<!-- entry: ops-01 -->

**Setup** · Use Python and the synthetic timeline below. It compares drill evidence against sample recovery objectives without touching any backup.

```sh
python recovery_report.py
```

**File** · `recovery_report.py`

```python
from datetime import datetime, timezone

def at(hour, minute):
    return datetime(2026, 1, 12, hour, minute, tzinfo=timezone.utc)

incident, last_write, usable = at(10, 0), at(9, 52), at(11, 10)
lost_minutes = (incident - last_write).total_seconds() / 60
elapsed_minutes = (usable - incident).total_seconds() / 60
checks = {"orders": True, "attachments": True, "permissions": False}
print({"minutes_lost": lost_minutes, "minutes_to_service": elapsed_minutes})
passed = 0 <= lost_minutes <= 15 and 0 <= elapsed_minutes <= 120 and all(checks.values())
assert not passed  # Permission checks failed despite meeting both time targets.
```

**Apply** · Replace sample targets with approved recovery point and recovery time objectives. Require evidence from an isolated drill. Include backup age, compatible application build, key availability, record reconciliation and a user journey.

**Recovery** · If any required check fails, keep production untouched. Assign an owner to the missing dependency and repeat an authorized isolated drill before signing off.

## OPS-02. Capture structured logs with safe fields

<!-- entry: ops-02 -->

**Setup** · Use the Node.js test runner. Both events go to a string fixture, never an external log sink.

```sh
node --test events.test.mjs
```

**File** · `events.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

function event(stage, jobId, ms, failed) {
  if (!['api', 'worker'].includes(stage) || !/^job-[0-9]+$/.test(jobId))
    throw Error('Invalid event fields')
  return JSON.stringify({
    at: new Date().toISOString(), stage, jobId,
    ms: Number.isFinite(ms) ? ms : null,
    outcome: failed ? 'failed' : 'ok'
  })
}
test('a private input stays outside the event schema', () => {
  const job = { id: 'job-7', private: 'fixture-private' }
  const log = [event('api', job.id, 4, false), event('worker', job.id, 18, true)]
  assert.ok(log.every(line => JSON.parse(line).jobId === job.id))
  assert.ok(log.every(line => !line.includes(job.private)))
})
```

**Apply** · Generate correlation IDs on a trusted boundary. Use fixed event names and error categories. Check the actual sink after formatting, including exceptions and failed retries.

**Recovery** · If a private marker reaches the sink, stop the offending field at ingestion, restrict access and follow the incident retention process. Confirm the corrected events still correlate.

## OPS-03. Trace distributed requests with OpenTelemetry

<!-- entry: ops-03 -->

**Setup** · Use a Python virtual environment with an in-memory exporter. No collector address, cloud account or access key is needed.

```sh
python -m pip install opentelemetry-sdk
python trace_fixture.py
```

**File** · `trace_fixture.py`

```python
from time import sleep
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import SimpleSpanProcessor
from opentelemetry.sdk.trace.export.in_memory_span_exporter import InMemorySpanExporter

sink = InMemorySpanExporter()
provider = TracerProvider()
provider.add_span_processor(SimpleSpanProcessor(sink))
tracer = provider.get_tracer("handbook")
with tracer.start_as_current_span("search"):
    with tracer.start_as_current_span("catalog.lookup") as span:
        span.set_attribute("fixture.count", 3)
        sleep(0.02)

child, root = sink.get_finished_spans()
assert child.parent.span_id == root.context.span_id
assert child.end_time - child.start_time >= 15_000_000
assert set(child.attributes) == {"fixture.count"}
provider.shutdown()
```

**Apply** · In the app, use supported instrumentation and a bounded asynchronous exporter. Trace one request through trusted services, record span duration and keep credentials, parameters and personal text out of attributes.

**Recovery** · Disable the new exporter or reduce sampling if telemetry adds latency or leaks data. Verify application requests still work and inspect the redaction policy before resuming.

## OPS-04. Set deadlines for remote calls

<!-- entry: ops-04 -->

**Setup** · Use Node.js 22 or newer. A local cancellable timer stands in for a stalled dependency. This example uses a short test deadline.

```sh
node --test deadline.test.mjs
```

**File** · `deadline.test.mjs`

```js
import { setTimeout as wait } from 'node:timers/promises'
import test from 'node:test'
import assert from 'node:assert/strict'

async function optional(load, deadline) {
  const left = Math.floor(deadline - performance.now())
  if (left <= 0) return []
  const signal = AbortSignal.timeout(left)
  try {
    return await load(signal)
  } catch (error) {
    if (signal.aborted) return []
    throw error
  }
}
test('optional recommendations stop on deadline', async () => {
  const stalled = signal => wait(2000, ['late'], { signal })
  const start = performance.now()
  assert.deepEqual(await optional(stalled, start + 50), [])
  assert.ok(performance.now() - start < 1000)
})
```

**Apply** · Pass a monotonic local deadline through every attempt. Include DNS, connection, headers, body consumption and cleanup. Confirm the actual client honors cancellation and reserve time to finish the response.

**Recovery** · If valid requests time out, restore the last measured finite budget, disable optional calls and review tail latency and resource cleanup before adding retries.

## OPS-05. Test critical integrations

<!-- entry: ops-05 -->

**Setup** · Use Python’s unittest and SQLite to test the transaction that records a ticket and an outgoing event together.

```sh
python -m unittest -v test_ticket.py
```

**File** · `test_ticket.py`

```python
import sqlite3
import unittest

def create_ticket(db, fail=False):
    with db:
        db.execute("INSERT INTO tickets VALUES(7)")
        if fail:
            raise RuntimeError("fixture failure")
        db.execute("INSERT INTO outbox VALUES(7)")
    return 201

class TicketTest(unittest.TestCase):
    def test_atomic_write(self):
        for fail in (False, True):
            with self.subTest(fail=fail):
                db = sqlite3.connect(":memory:")
                self.addCleanup(db.close)
                db.executescript("CREATE TABLE tickets(id INT); CREATE TABLE outbox(id INT);")
                if fail:
                    with self.assertRaises(RuntimeError):
                        create_ticket(db, True)
                else:
                    self.assertEqual(create_ticket(db), 201)
                expected = [] if fail else [(7,)]
                self.assertEqual(db.execute("SELECT * FROM tickets").fetchall(), expected)
                self.assertEqual(db.execute("SELECT * FROM outbox").fetchall(), expected)
```

**Apply** · Replace the test boundary with the real route and production database engine in an isolated environment. Stub only outbound delivery. Check the HTTP result, committed rows and downstream deduplication.

**Recovery** · If a test leaves a partial write, block the release, reconcile test fixtures and repair the transaction boundary before rerunning from a clean database.

## OPS-06. Prepare rollback and automate it where safe

<!-- entry: ops-06 -->

**Setup** · Use Python to evaluate a rollout decision offline. The function only returns a proposed action and has no deployment credentials.

```sh
python release_gate.py
```

**File** · `release_gate.py`

```python
def review(requests, failures, compatible, prior_verified):
    if requests < 500:
        return "hold for evidence"
    if failures / requests < 0.02:
        return "observe"
    if not compatible or not prior_verified:
        return "pause and escalate"
    return "request traffic rollback"

assert review(1000, 40, True, True) == "request traffic rollback"
assert review(1000, 40, False, True) == "pause and escalate"
assert review(40, 1, True, True) == "hold for evidence"
```

**Apply** · Replace the example thresholds with the service policy. Record the incident owner, baseline, observation window, artifact ID, config revisions and schema compatibility tests. Keep irreversible data repair separate.

**Recovery** · Pause on a failed gate, keep the compatible build available and verify a critical user journey in staging. Escalate for data repair when the previous build cannot use the new schema.

## OPS-07. Monitor p95 API latency

<!-- entry: ops-07 -->

**Setup** · Use Python to check a dashboard against exact synthetic durations from two replicas. This computes a nearest-rank reference for a test, not a live histogram query.

```sh
python latency.py
```

**File** · `latency.py`

```python
from math import ceil

def p95(samples):
    if not samples:
        return None
    return sorted(samples)[ceil(len(samples) * 0.95) - 1]

replica_a = [100] * 95
replica_b = [900] * 5
assert p95(replica_a + replica_b) == 100
assert p95(replica_a + replica_b + [900]) == 900
assert p95([]) is None
print("One additional slow request moved p95 past the 400 ms example target.")
```

**Apply** · Capture matching histogram buckets near the target on all replicas. For classic Prometheus histograms use histogram_quantile over summed bucket rates grouped by le and route. Compare to the fixture with a tolerance for interpolation. Chart volume, errors and timeouts separately.

**Recovery** · If estimates disagree beyond bucket precision, pause alerts from the new panel, keep prior monitoring active and verify units, bucket boundaries, window and minimum volume.
