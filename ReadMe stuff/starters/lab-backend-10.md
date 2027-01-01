[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# Resilient service design

## Contents

[Isolating slow work with bulkheads](#isolating-slow-work-with-bulkheads) · [Load shedding before a queue overflows](#load-shedding-before-a-queue-overflows) · [Avoiding retry multiplication across layers](#avoiding-retry-multiplication-across-layers) · [Budgeting parallel service calls](#budgeting-parallel-service-calls) · [Designing a partial response](#designing-a-partial-response) · [Time-limited fallback data](#time-limited-fallback-data) · [Accounting for fan-out reliability](#accounting-for-fan-out-reliability) · [Bounded duplicate reads for tail latency](#bounded-duplicate-reads-for-tail-latency)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Isolating slow work with bulkheads

<!-- entry: isolating-slow-work-with-bulkheads -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node isolating-slow-work-with-bulkheads.mjs
```

**File** · `isolating-slow-work-with-bulkheads.mjs`

```js
// Isolating slow work with bulkheads
const preview = (n, reserve) => {
  const used = Math.min(n, reserve ? 6 : 8)
  return {
    title: 8 - used + ' slots available for checkout',
    slices: { Covers: used, 'Free for checkout': 8 - used },
    metrics: { 'Cover requests waiting': n - used },
    note: reserve
      ? 'Six slots can process covers. The other two protect checkout but may sit idle.'
      : 'All eight slots are shared. A burst of slow work can occupy the entire pool.',
  }
}

const result = preview(
  8, // Cover requests · 0–12
  true, // Reserve checkout
)
console.log(result)
```

**Apply** · Fill the pool with cover jobs and compare shared workers with a checkout reservation. Reserve bounded worker or connection slots for important tasks. Measure idle capacity and saturation for each pool before deciding how far to partition.

[Lesson](../guides/lab-backend.md#isolating-slow-work-with-bulkheads) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/isolating-slow-work-with-bulkheads) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/isolating-slow-work-with-bulkheads/SKILL.md) · [↑ Contents](#contents)

## Load shedding before a queue overflows

<!-- entry: load-shedding-before-a-queue-overflows -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node load-shedding-before-a-queue-overflows.mjs
```

**File** · `load-shedding-before-a-queue-overflows.mjs`

```js
// Load shedding before a queue overflows
const preview = (n, max) => {
  const now = Math.min(n, 4),
    queued = Math.min(n - now, max),
    no = n - now - queued
  return {
    title: no ? no + ' requests declined' : 'All requests admitted',
    slices: { Running: now, Waiting: queued, Declined: no },
    note: no
      ? 'Return a clear temporary overload response. Retrying immediately would add more demand.'
      : 'A small queue absorbs this burst without an unbounded wait.',
  }
}

const result = preview(
  15, // Requests · 1–24
  6, // Waiting places · 0–12
)
console.log(result)
```

**Apply** · Increase simultaneous requests past the available capacity and change the waiting limit. Set an admission limit from measured throughput and latency budgets. Return an appropriate overload signal with retry guidance when safe and monitor rejected demand.

[Lesson](../guides/lab-backend.md#load-shedding-before-a-queue-overflows) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/load-shedding-before-a-queue-overflows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/load-shedding-before-a-queue-overflows/SKILL.md) · [↑ Contents](#contents)

## Avoiding retry multiplication across layers

<!-- entry: avoiding-retry-multiplication-across-layers -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node avoiding-retry-multiplication-across-layers.mjs
```

**File** · `avoiding-retry-multiplication-across-layers.mjs`

```js
// Avoiding retry multiplication across layers
const preview = (a, b, c) => ({
  title: a * b * c + ' downstream attempts at most',
  bars: { 'After client': a, 'After gateway': a * b, 'After worker': a * b * c },
  metrics: { 'Worker alone': c },
  note: 'The calculation assumes every call fails and each layer exhausts its allowance. Deadlines and cancellation can lower the actual count.',
})

const result = preview(
  3, // Client attempts · 1–4
  3, // Gateway attempts · 1–4
  3, // Worker attempts · 1–4
)
console.log(result)
```

**Apply** · Raise each layer’s total attempt limit and compare the worst case with a single retry owner. Choose an owner with enough context to classify retryable work. Propagate the same overall deadline and measure attempts at the downstream boundary.

[Lesson](../guides/lab-backend.md#avoiding-retry-multiplication-across-layers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/avoiding-retry-multiplication-across-layers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/avoiding-retry-multiplication-across-layers/SKILL.md) · [↑ Contents](#contents)

## Budgeting parallel service calls

<!-- entry: budgeting-parallel-service-calls -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node budgeting-parallel-service-calls.mjs
```

**File** · `budgeting-parallel-service-calls.mjs`

```js
// Budgeting parallel service calls
const preview = (limit, count) => {
  const waves = Math.ceil(count / limit)
  return {
    title: waves * 80 + ' ms idealised time',
    log: Array.from(
      { length: waves },
      (_, i) => 'Wave ' + (i + 1) + ' · ' + Math.min(limit, count - i * limit) + ' calls',
    ),
    metrics: { 'Peak in flight': Math.min(count, limit) },
    note: 'Each lookup lasts 80 ms with no overhead or variation. Test the chosen limit against actual downstream capacity.',
  }
}

const result = preview(
  3, // Concurrent limit · 1–12
  9, // Lookups · 2–12
)
console.log(result)
```

**Apply** · Change the parallel limit and inspect the number of waves and peak calls. Use a bounded task scheduler and propagate cancellation. Start another lookup when one finishes and cap the total work per incoming request.

[Lesson](../guides/lab-backend.md#budgeting-parallel-service-calls) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/budgeting-parallel-service-calls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/budgeting-parallel-service-calls/SKILL.md) · [↑ Contents](#contents)

## Designing a partial response

<!-- entry: designing-a-partial-response -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node designing-a-partial-response.mjs
```

**File** · `designing-a-partial-response.mjs`

```js
// Designing a partial response
const preview = (status, core) => {
  const obj = core
    ? {
        title: 'Ink',
        reviewStatus: status,
        ...(status === 'Unavailable'
          ? {}
          : { reviews: status === 'Empty' ? [] : ['Beautiful maps'] }),
      }
    : { error: 'book_unavailable' }
  return {
    title: core ? '200 · ' + status.toLowerCase() + ' reviews' : '503 · book unavailable',
    code: JSON.stringify(obj, null, 2),
    note: 'Only the review data is optional. Readers should see a retry opportunity for missing reviews and a distinct invitation for an empty list.',
  }
}

const result = preview(
  "Unavailable", // Reviews · Unavailable / Empty / Available
  true, // Title available
)
console.log(result)
```

**Apply** · Switch reviews between no entries and an outage. Then remove the required title. Classify required and optional sections, return explicit availability metadata and avoid caching incomplete results as fully populated responses.

[Lesson](../guides/lab-backend.md#designing-a-partial-response) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/designing-a-partial-response) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/designing-a-partial-response/SKILL.md) · [↑ Contents](#contents)

## Time-limited fallback data

<!-- entry: time-limited-fallback-data -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node time-limited-fallback-data.mjs
```

**File** · `time-limited-fallback-data.mjs`

```js
// Time-limited fallback data
const preview = (age, live) => ({
  title: live
    ? 'Current programme'
    : age <= 6
      ? 'Saved programme · ' + age + 'h old'
      : 'Programme unavailable',
  check: [
    ['Current feed available', live],
    ['Saved copy within six hours', age <= 6],
  ],
  note: 'This example concerns public programme text. A ticket purchase would require a fresh server decision.',
})

const result = preview(
  4, // Age · 0–12h
  false, // Feed available
)
console.log(result)
```

**Apply** · Age the saved programme beyond the fallback window, then bring the live feed back. Make the final acceptable age part of the feature contract. Label the timestamp and source of stale data and never substitute it for a decision requiring current state.

[Lesson](../guides/lab-backend.md#time-limited-fallback-data) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/time-limited-fallback-data) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/time-limited-fallback-data/SKILL.md) · [↑ Contents](#contents)

## Accounting for fan-out reliability

<!-- entry: accounting-for-fan-out-reliability -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node accounting-for-fan-out-reliability.mjs
```

**File** · `accounting-for-fan-out-reliability.mjs`

```js
// Accounting for fan-out reliability
const preview = (n, p) => {
  const all = 100 * (p / 100) ** n
  return {
    title: all.toFixed(2) + '% complete under this model',
    bars: { 'One service': p, 'All required': +all.toFixed(2) },
    unit: '%',
    total: 100,
    code: 'P(all) = (' + p + '/100)^' + n,
    note: 'The estimate assumes statistically independent outcomes and equal rates. Shared incidents can make the formula misleading.',
  }
}

const result = preview(
  6, // Required suppliers · 1–20
  99, // Each succeeds · 95–100%
)
console.log(result)
```

**Apply** · Increase the number of required suppliers and change the assumed success rate per request. List required dependencies and calculate a simple independent-failure estimate as a starting point. Compare it with measured joint failures and shared infrastructure risks.

[Lesson](../guides/lab-backend.md#accounting-for-fan-out-reliability) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/accounting-for-fan-out-reliability) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/accounting-for-fan-out-reliability/SKILL.md) · [↑ Contents](#contents)

## Bounded duplicate reads for tail latency

<!-- entry: bounded-duplicate-reads-for-tail-latency -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node bounded-duplicate-reads-for-tail-latency.mjs
```

**File** · `bounded-duplicate-reads-for-tail-latency.mjs`

```js
// Bounded duplicate reads for tail latency
const preview = (a, b, d) => {
  const launch = a > d,
    t = launch ? Math.min(a, d + b) : a
  return {
    title: 'First usable result · ' + t + ' ms',
    metrics: { Calls: launch ? 2 : 1, 'Time saved': a - t + ' ms' },
    log: [
      '0 ms · primary started',
      ...(launch ? [d + ' ms · backup started'] : []),
      t + ' ms · ' + (t === a ? 'primary' : 'backup') + ' wins',
    ],
    note: 'The two replicas return equivalent data in this model. Stop or cancel the losing read where possible.',
  }
}

const result = preview(
  450, // Primary · 50–600ms
  100, // Backup · 50–500ms
  150, // Delay · 100–300ms
)
console.log(result)
```

**Apply** · Speed up the original or the second replica. Inspect the elapsed time and number of calls. Consider hedging only after measurement. Cap additional traffic, keep a common deadline, cancel excess work and require equivalent data and permissions on both paths.

[Lesson](../guides/lab-backend.md#bounded-duplicate-reads-for-tail-latency) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bounded-duplicate-reads-for-tail-latency) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bounded-duplicate-reads-for-tail-latency/SKILL.md) · [↑ Contents](#contents)
