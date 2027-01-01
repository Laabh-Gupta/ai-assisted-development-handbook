[All starters](README.md) · [Checklist](../checklists/production-readiness.md)

# Production Rules · Live Service Operations

## Contents

[CARE-01](#care-01-bound-retries-and-spread-them-out) · [CARE-02](#care-02-drain-work-before-shutting-down) · [CARE-03](#care-03-watch-queue-age-as-well-as-depth) · [CARE-04](#care-04-quarantine-jobs-that-repeatedly-fail) · [CARE-05](#care-05-alert-on-resource-exhaustion-before-failure) · [CARE-06](#care-06-check-a-user-journey-from-outside-the-service) · [CARE-07](#care-07-contain-failures-in-optional-interface-sections) · [CARE-08](#care-08-assign-ownership-and-communicate-incident-impact)

Each test demonstrates one decision with fictional data. Passing a model test does not establish that an application satisfies the rule. Verify the real integration separately.

## CARE-01. Bound retries and spread them out

<!-- entry: care-01 -->

**Setup** · Save the local decision example as care-01.test.mjs in a scratch folder with Node.js 22 or later. A read-only timetable lookup gets a temporary service error. Three total attempts are allowed within the caller’s deadline. No live service is contacted.

```sh
node --test care-01.test.mjs
```

**File** · `care-01.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (budget, kind, safe) => {
  const events = [0]
  if (safe && kind === 'Transient') for (const t of [120, 430]) if (t < budget) events.push(t)
  return {
    title: events.length + (events.length === 1 ? ' total attempt' : ' total attempts'),
    log: events.map((t, i) => 'Attempt ' + (i + 1) + ' at ' + t + ' ms'),
    metrics: { Deadline: budget + ' ms' },
    note: 'Fixed sample start times stand in for jittered delays. No attempt may start after the budget or on an unsafe replay.',
  }
}

test("CARE-01. Bound retries and spread them out", () => {
  const result = evaluate(
    300, // Budget · 50–800ms
    "Transient", // Failure · Transient / Permanent
    true, // Safe to retry
  )
  assert.equal(result.title, "2 total attempts")
  console.log(result)
})

test("CARE-01 variation · Safe to retry · on → off", () => {
  const other = evaluate(300, "Transient", false)
  assert.equal(other.title, "1 total attempt")
  console.log(other)
})
```

**Apply** · Classify retryable outcomes and require a safe operation or an idempotency guarantee. Pick one layer to own retries. Limit total attempts and elapsed time. Use a maintained backoff policy with jitter and honour server retry guidance within the remaining deadline. Measure final outcomes and attempts per operation. Test transient failures, permanent errors, cancellation and a depleted time budget. Adapt the check to the real implementation. A permanent rejection should stop after one attempt. Temporary failures should stay within the configured attempt and time budgets. Cancellation must interrupt the wait.

**Recovery** · Reduce the attempt budget or turn off optional retries if they amplify load. Preserve deadlines and monitor recovery of the dependency and callers.

**Example prompt** · Review retries in this service. Identify one owner, retry only safe transient outcomes, respect the caller deadline and server guidance, and use bounded backoff with jitter. Add deterministic tests with an injected clock and random source. Report total attempts including the first request.

[Read rule](../checklists/production-readiness.md#care-01-bound-retries-and-spread-them-out) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/care-01) · [↑ Contents](#contents)

## CARE-02. Drain work before shutting down

<!-- entry: care-02 -->

**Setup** · Save the local decision example as care-02.test.mjs in a scratch folder with Node.js 22 or later. An image processor is asked to stop while three thumbnails still have two, five and nine seconds of work remaining. No live service is contacted.

```sh
node --test care-02.test.mjs
```

**File** · `care-02.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (grace) => {
  const left = [2, 5, 9],
    late = left.filter((n) => n > grace).length
  return {
    title: late
      ? late + (late === 1 ? ' task needs handoff' : ' tasks need handoff')
      : 'All tasks drained',
    table: [
      ['Job', 'Remaining', 'At deadline'],
      ...left.map((n, i) => ['Thumb ' + (i + 1), n + 's', n <= grace ? 'Complete' : 'Handoff']),
    ],
    note: 'No new jobs enter this worker. Plan a smaller drain budget than the platform’s hard termination limit.',
  }
}

test("CARE-02. Drain work before shutting down", () => {
  const result = evaluate(
    6, // Grace period · 1–12s
  )
  assert.equal(result.title, "1 task needs handoff")
  console.log(result)
})

test("CARE-02 variation · Grace period · 6s → 12s", () => {
  const other = evaluate(12)
  assert.equal(other.title, "All tasks drained")
  console.log(other)
})
```

**Apply** · Handle the platform’s termination signal. Stop intake and withdraw readiness while allowing for routing changes. Track active operations and wait within the termination grace period. Cancel or safely requeue unfinished work according to its delivery guarantees. Close resources after draining and report incomplete operations. Test repeated termination signals and a stuck task in isolation. Adapt the check to the real implementation. Send a local termination signal during a controlled operation. Confirm no new jobs start, completed jobs are acknowledged once and unfinished work can resume without duplication.

**Recovery** · Restore the prior worker configuration if draining repeatedly times out. Reconcile in-flight operation IDs before replaying work and verify that capacity recovers.

**Example prompt** · Add graceful shutdown to this application using its server and worker lifecycle APIs. Stop intake, drain tracked work within the platform’s grace period, handle overdue tasks safely and close resources once. Add an isolated shutdown test including a stuck task.

[Read rule](../checklists/production-readiness.md#care-02-drain-work-before-shutting-down) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/care-02) · [↑ Contents](#contents)

## CARE-03. Watch queue age as well as depth

<!-- entry: care-03 -->

**Setup** · Save the local decision example as care-03.test.mjs in a scratch folder with Node.js 22 or later. A caption service has only three queued files but its oldest file has waited 25 minutes against a ten-minute example target. No live service is contacted.

```sh
node --test care-03.test.mjs
```

**File** · `care-03.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (n, age) => ({
  title: age > 10 ? 'Waiting time exceeds target' : 'Age within sample target',
  bars: { Oldest: age, Target: 10 },
  unit: ' min',
  metrics: { Waiting: n },
  note: 'This example tracks eligible work. A single old job can warrant investigation even when depth is low.',
})

test("CARE-03. Watch queue age as well as depth", () => {
  const result = evaluate(
    3, // Queue depth · 1–151
    25, // Oldest age · 0–40min
  )
  assert.equal(result.title, "Waiting time exceeds target")
  console.log(result)
})

test("CARE-03 variation · Oldest age · 25min → 3min", () => {
  const other = evaluate(3, 3)
  assert.equal(other.title, "Age within sample target")
  console.log(other)
})
```

**Apply** · Define a waiting-time target for each job class and record a safe enqueue time or the broker’s documented age signal. Compare the oldest eligible age, depth, completion rate, retry volume and consumer health. Account for intentionally delayed and quarantined work. Test a burst and a stalled worker separately. Alert on sustained user impact and link to a recovery procedure. Adapt the check to the real implementation. Pause a local worker and confirm age rises even with a low count. Resume it and verify completion and oldest age recover together.

**Recovery** · If work stalls, restore consumer health before increasing intake. Limit optional producers, preserve queued jobs and verify the oldest wait declines during recovery.

**Example prompt** · Add queue observability to the relevant worker. Define waiting age and distinguish delayed jobs from eligible work. Show oldest age, depth and processing rate with low-cardinality labels. Demonstrate a burst and a stall using fictional jobs and document an actionable alert.

[Read rule](../checklists/production-readiness.md#care-03-watch-queue-age-as-well-as-depth) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/care-03) · [↑ Contents](#contents)

## CARE-04. Quarantine jobs that repeatedly fail

<!-- entry: care-04 -->

**Setup** · Save the local decision example as care-04.test.mjs in a scratch folder with Node.js 22 or later. A label printer receives a job for a template that has been retired. Other labels must keep moving. No live service is contacted.

```sh
node --test care-04.test.mjs
```

**File** · `care-04.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (count, valid) => {
  const decision = valid
    ? 'Acknowledge once'
    : count >= 3
      ? 'Quarantine job'
      : 'Schedule bounded retry'
  return {
    title: decision,
    trail: ['Read label', valid ? 'Template found' : 'Template missing', decision],
    metrics: { Deliveries: count, 'Example limit': 3 },
    note: valid
      ? 'A successful handler records completion before acknowledging.'
      : 'Repeated failures move aside after the third unsuccessful delivery. An owner reviews the cause.',
  }
}

test("CARE-04. Quarantine jobs that repeatedly fail", () => {
  const result = evaluate(
    3, // Deliveries · 1–5
    false, // Template available
  )
  assert.equal(result.title, "Quarantine job")
  console.log(result)
})

test("CARE-04 variation · Deliveries · 3 → 2", () => {
  const other = evaluate(2, false)
  assert.equal(other.title, "Schedule bounded retry")
  console.log(other)
})
```

**Apply** · Set a reviewed delivery limit or permanent-failure policy. Route exhausted items to a restricted holding queue with safe diagnostic metadata. Alert an owner on arrival and monitor the holding queue’s age and retention. Keep ordering requirements in mind before moving jobs. Repair the cause, test a small replay in isolation and prevent duplicate side effects before any approved redrive. Adapt the check to the real implementation. Use a harmless invalid template ID to reach the delivery limit. The job should leave the main queue, remain inspectable and never produce multiple labels after recovery.

**Recovery** · Pause replay if failures recur. Retain the quarantined records, correct the worker or mapping and reconcile completed operations before a smaller reviewed replay.

**Example prompt** · Define the failure policy for this queue consumer using the broker’s supported quarantine mechanism. Limit deliveries, preserve safe diagnostics, assign an alert owner and describe a guarded replay with deduplication. Test the policy locally without sending live messages.

[Read rule](../checklists/production-readiness.md#care-04-quarantine-jobs-that-repeatedly-fail) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/care-04) · [↑ Contents](#contents)

## CARE-05. Alert on resource exhaustion before failure

<!-- entry: care-05 -->

**Setup** · Save the local decision example as care-05.test.mjs in a scratch folder with Node.js 22 or later. A media worker has 60 GiB free and adds ten GiB per hour. Expanding storage usually takes eight hours. No live service is contacted.

```sh
node --test care-05.test.mjs
```

**File** · `care-05.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (free, growth) => {
  const hours = growth > 0 ? free / growth : 0
  return {
    title: free <= 10 || (growth > 0 && hours <= 8) ? 'Review capacity now' : 'Monitor trend',
    metrics: {
      Free: free + ' GiB',
      Forecast: growth > 0 ? hours.toFixed(1) + ' hours' : 'No positive growth',
      'Expansion lead': '8 hours',
    },
    note: 'The sample also alerts at 10 GiB free. A straight-line forecast assumes growth stays similar.',
  }
}

test("CARE-05. Alert on resource exhaustion before failure", () => {
  const result = evaluate(
    60, // Free space · 10–160GiB
    10, // Hourly growth · -5–30GiB
  )
  assert.equal(result.title, "Review capacity now")
  console.log(result)
})

test("CARE-05 variation · Free space · 60GiB → 160GiB", () => {
  const other = evaluate(160, 10)
  assert.equal(other.title, "Monitor trend")
  console.log(other)
})
```

**Apply** · Track usable capacity, recent growth and the lead time needed to expand or reduce usage. Use consistent units and check for missing samples. Estimate time to exhaustion from a representative trend. Pair forecasts with absolute headroom and sustained thresholds to handle bursts. Test a steady workload, rapid growth and a flat series. Route alerts to an owner with a documented safe mitigation. Adapt the check to the real implementation. Replay sample readings and verify the forecast changes with growth. Flat or falling usage must avoid division by zero and missing data must remain distinguishable.

**Recovery** · Limit optional intake or expand capacity through the approved procedure. Avoid unreviewed cleanup. Verify healthy headroom and investigate the growth source before clearing the alert.

**Example prompt** · Add a capacity check for this app’s limiting resource. Define usable headroom, a defensible growth window and the mitigation lead time. Include absolute low-space protection and separate missing-data behaviour. Test positive, zero and decreasing growth with synthetic readings.

[Read rule](../checklists/production-readiness.md#care-05-alert-on-resource-exhaustion-before-failure) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/care-05) · [↑ Contents](#contents)

## CARE-06. Check a user journey from outside the service

<!-- entry: care-06 -->

**Setup** · Save the local decision example as care-06.test.mjs in a scratch folder with Node.js 22 or later. A handbook homepage returns 200 but its search result opens a missing lesson. A simple uptime check would pass. No live service is contacted.

```sh
node --test care-06.test.mjs
```

**File** · `care-06.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (home, search, lesson) => {
  const ok = home && search && lesson
  return {
    title: ok ? 'Journey passed' : 'Journey failed',
    table: [
      ['Check', 'Result'],
      ['Home page', home ? '200' : 'Unavailable'],
      ['Search', !home ? 'Skipped' : search ? 'Found' : 'Failed'],
      ['Lesson title', !home || !search ? 'Skipped' : lesson ? 'Matches' : 'Missing'],
    ],
    note:
      home && !ok
        ? 'An HTTP-only homepage check would pass despite the broken path.'
        : 'This is a local outcome model. No external probe runs.',
  }
}

test("CARE-06. Check a user journey from outside the service", () => {
  const result = evaluate(
    true, // Home loads
    true, // Search works
    false, // Lesson appears
  )
  assert.equal(result.title, "Journey failed")
  console.log(result)
})

test("CARE-06 variation · Lesson appears · off → on", () => {
  const other = evaluate(true, true, true)
  assert.equal(other.title, "Journey passed")
  console.log(other)
})
```

**Apply** · Choose a short, stable journey and a meaningful final assertion. Prefer a read-only action with synthetic data and minimal permissions. Use an approved external monitoring location with bounded frequency, timeouts and safe diagnostics. Keep test activity separate from real analytics. Exercise a broken step in staging. Define sustained failure conditions, an owner and a route to distinguish monitor failure from customer impact. Adapt the check to the real implementation. A successful response with missing lesson content should fail the journey. A healthy run must validate the actual title and working interaction.

**Recovery** · Pause a faulty monitor if it creates load or misleading alerts. Keep independent service checks running and repair the test data or selectors before re-enabling it.

**Example prompt** · Decide whether a synthetic journey adds coverage beyond current health checks. Create a local read-only browser check for one critical path with stable assertions, synthetic data, a deadline and safe diagnostics. Explain monitoring cost, frequency and failure ownership without enabling a live schedule.

[Read rule](../checklists/production-readiness.md#care-06-check-a-user-journey-from-outside-the-service) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/care-06) · [↑ Contents](#contents)

## CARE-07. Contain failures in optional interface sections

<!-- entry: care-07 -->

**Setup** · Save the local decision example as care-07.test.mjs in a scratch folder with Node.js 22 or later. A bookstore’s recommendations panel fails while the reader checks the contents of the basket. No live service is contacted.

```sh
node --test care-07.test.mjs
```

**File** · `care-07.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (local, fail, n) => ({
  title: fail && !local ? 'Whole view unavailable' : 'Basket remains usable',
  table: [
    ['Section', 'Visible state'],
    ['Basket', fail && !local ? 'Hidden' : n + ' books'],
    ['Suggestions', fail ? (local ? 'Local retry' : 'Page failure') : 'Ready'],
  ],
  note: 'A render boundary limits damage to its subtree. Handle failed requests and event handlers explicitly as well.',
})

test("CARE-07. Contain failures in optional interface sections", () => {
  const result = evaluate(
    true, // Isolate panel
    true, // Panel fails
    2, // Basket quantity · 1–5
  )
  assert.equal(result.title, "Basket remains usable")
  console.log(result)
})

test("CARE-07 variation · Isolate panel · on → off", () => {
  const other = evaluate(false, true, 2)
  assert.equal(other.title, "Whole view unavailable")
  console.log(other)
})
```

**Apply** · Identify independent failure regions. Put framework error boundaries around optional sections and handle network or event errors through their own paths. Provide an accessible fallback with a bounded retry or alternative. Keep important draft state outside the failed subtree. Report a sanitised diagnostic with the app version. Test an isolated render failure and confirm the main journey remains usable. Adapt the check to the real implementation. Trigger a harmless fixture failure. The basket must stay visible, its quantities unchanged and the optional panel should expose a recovery action without an infinite retry loop.

**Recovery** · Disable the faulty optional panel or restore its last working version while preserving the main task. Confirm the saved draft can be reopened before re-enabling the panel.

**Example prompt** · Add a local error boundary around an optional section using the existing UI framework. Keep the primary task and draft state outside it. Handle asynchronous failures separately. Test a render failure, fallback and deliberate retry using an isolated fixture and safe diagnostics.

[Read rule](../checklists/production-readiness.md#care-07-contain-failures-in-optional-interface-sections) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/care-07) · [↑ Contents](#contents)

## CARE-08. Assign ownership and communicate incident impact

<!-- entry: care-08 -->

**Setup** · Save the local decision example as care-08.test.mjs in a scratch folder with Node.js 22 or later. A report export outage begins at 09:00 UTC. Viewing existing reports still works and an update is due in 20 minutes. No live service is contacted.

```sh
node --test care-08.test.mjs
```

**File** · `care-08.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (m, recovered) => ({
  title: recovered
    ? 'Prepare verified closure'
    : m >= 20
      ? 'Update due now'
      : 'Next update at 09:20 UTC',
  quote: recovered
    ? 'New and existing exports have passed the recovery checks.'
    : 'New report exports are delayed. Existing reports are available.',
  log: [
    '09:00 UTC · impact recorded',
    '09:' +
      String(m).padStart(2, '0') +
      ' UTC · ' +
      (recovered ? 'recovery checked' : 'coordinator reviewing'),
  ],
  note: 'Practice message only. Keep statements factual, assign the next update and use the approved channel.',
})

test("CARE-08. Assign ownership and communicate incident impact", () => {
  const result = evaluate(
    22, // Minutes elapsed · 0–40
    false, // Recovery verified
  )
  assert.equal(result.title, "Update due now")
  console.log(result)
})

test("CARE-08 variation · Recovery verified · off → on", () => {
  const other = evaluate(22, true)
  assert.equal(other.title, "Prepare verified closure")
  console.log(other)
})
```

**Apply** · Confirm the affected user journey, start time and scope. Assign coordination, mitigation and communication responsibilities appropriate to the incident. Record facts and decisions in a shared timeline. Communicate known impact, a safe workaround if available and the next update time without speculating about cause. Verify recovery against real user outcomes and monitoring. Record unresolved follow-ups with an owner and publish any closure through the approved process. Adapt the check to the real implementation. Run a tabletop drill. Check that someone owns the next update, the message describes user impact and resolution waits for verified recovery.

**Recovery** · Correct inaccurate statements through the approved channel and appoint a backup coordinator if ownership is lost. Continue updates until recovery is independently verified.

**Example prompt** · Draft an incident communication playbook for this app’s most important journey. Include named roles, a factual status template, next-update cadence, escalation and measurable recovery checks. Demonstrate it with a fictional incident. Do not post or send messages.

[Read rule](../checklists/production-readiness.md#care-08-assign-ownership-and-communicate-incident-impact) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/care-08) · [↑ Contents](#contents)
