[All examples](README.md) · [Chapter](../guides/lab-production.md)

# Capacity planning

## Contents

[Estimating requests in flight](#estimating-requests-in-flight) · [Sizing for a busy interval](#sizing-for-a-busy-interval) · [Calculating CPU demand per request](#calculating-cpu-demand-per-request) · [Estimating how long a backlog will take to drain](#estimating-how-long-a-backlog-will-take-to-drain) · [Estimating origin demand after a cache miss surge](#estimating-origin-demand-after-a-cache-miss-surge) · [Planning spare capacity for one unavailable instance](#planning-spare-capacity-for-one-unavailable-instance) · [Estimating the cost of scale-up delay](#estimating-the-cost-of-scale-up-delay) · [Forecasting storage growth with retention](#forecasting-storage-growth-with-retention)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Estimating requests in flight

<!-- entry: estimating-requests-in-flight -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-requests-in-flight.mjs
```

**File** · `estimating-requests-in-flight.mjs`

```js
// Estimating requests in flight
const preview = (ms, q) => ({
  title: ((ms * q) / 1000).toFixed(1) + ' requests on average',
  code: q + ' per second × ' + (ms / 1000).toFixed(2) + ' seconds',
  metrics: { Throughput: q + ' /s', 'Mean time': ms + ' ms' },
  note: 'This steady-state average includes any queue time inside the measured boundary. It cannot tell you the peak concurrency or pool size on its own.',
})

const result = preview(
  250, // Mean time · 50–1000ms
  80, // Completed per second · 20–200
)
console.log(result)
```

**Apply** · Increase response time without changing the request rate and inspect the average number still in progress. Apply Little’s law to the same stable system boundary using average throughput and average time in seconds. Check the estimate against measured concurrency and leave room for variability.

[Lesson](../guides/lab-production.md#estimating-requests-in-flight) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-requests-in-flight) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-requests-in-flight/SKILL.md) · [↑ Contents](#contents)

## Sizing for a busy interval

<!-- entry: sizing-for-a-busy-interval -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sizing-for-a-busy-interval.mjs
```

**File** · `sizing-for-a-busy-interval.mjs`

```js
// Sizing for a busy interval
const preview = (p) => ({
  title: Number((1.44 * p).toFixed(2)) + '× the daily average',
  bars: { 'Full day': 1, 'Release window': Number((1.44 * p).toFixed(1)) },
  unit: ' /s',
  code: 864 * p + ' requests / 600 seconds',
  note: 'The example counts requests. A single visitor can make several. Measure requests per visit and the shape of shorter peaks when estimating a real launch.',
})

const result = preview(
  25, // Release share · 5–60%
)
console.log(result)
```

**Apply** · Change the share arriving during the release and compare it with the all-day rate. Measure the fraction of daily traffic landing in the busiest comparable window. Convert both daily and window counts to the same rate and inspect shorter bursts too.

[Lesson](../guides/lab-production.md#sizing-for-a-busy-interval) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sizing-for-a-busy-interval) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sizing-for-a-busy-interval/SKILL.md) · [↑ Contents](#contents)

## Calculating CPU demand per request

<!-- entry: calculating-cpu-demand-per-request -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node calculating-cpu-demand-per-request.mjs
```

**File** · `calculating-cpu-demand-per-request.mjs`

```js
// Calculating CPU demand per request
const preview = (ms) => ({
  title: 'Estimated cores needed · ' + Math.ceil((ms * 200) / 700),
  metrics: {
    'CPU demand': (ms * 0.2).toFixed(1) + ' cores',
    'Planning target': '70%',
    'Request rate': '200 /s',
  },
  code: 'ceil(200 × ' + ms + ' / 700)',
  note: 'The example assumes parallelisable work and a chosen target of 70 percent. Test for single-thread limits and other bottlenecks separately.',
})

const result = preview(
  14, // CPU per request · 2–35ms
)
console.log(result)
```

**Apply** · Raise CPU time per request and inspect the change in estimated whole cores. Multiply measured CPU seconds per request by requests per second. Divide by the chosen target utilisation and round up for whole-core planning, then validate with measurements.

[Lesson](../guides/lab-production.md#calculating-cpu-demand-per-request) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/calculating-cpu-demand-per-request) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/calculating-cpu-demand-per-request/SKILL.md) · [↑ Contents](#contents)

## Estimating how long a backlog will take to drain

<!-- entry: estimating-how-long-a-backlog-will-take-to-drain -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-how-long-a-backlog-will-take-to-drain.mjs
```

**File** · `estimating-how-long-a-backlog-will-take-to-drain.mjs`

```js
// Estimating how long a backlog will take to drain
const preview = (rate) => {
  const spare = rate - 40
  return {
    title:
      spare > 0
        ? (600 / spare).toFixed(1) + ' minutes to catch up'
        : spare === 0
          ? 'Backlog stays level'
          : 'Backlog keeps growing',
    series: Array.from({ length: 7 }, (_, i) => Math.max(0, 600 - i * 10 * spare)),
    metrics: { Arrivals: '40 /min', 'Spare throughput': spare + ' /min' },
    note: 'Each point is ten minutes apart. The model treats every message as equal work and rates as constant.',
  }
}

const result = preview(
  50, // Completed per minute · 20–100
)
console.log(result)
```

**Apply** · Adjust completions per minute across the incoming rate. Observe when the queue can finally shrink. Use sustained measured completion and arrival rates in the same unit. Divide the outstanding work by positive spare throughput and recheck as the workload changes.

[Lesson](../guides/lab-production.md#estimating-how-long-a-backlog-will-take-to-drain) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-how-long-a-backlog-will-take-to-drain) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-how-long-a-backlog-will-take-to-drain/SKILL.md) · [↑ Contents](#contents)

## Estimating origin demand after a cache miss surge

<!-- entry: estimating-origin-demand-after-a-cache-miss-surge -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-origin-demand-after-a-cache-miss-surge.mjs
```

**File** · `estimating-origin-demand-after-a-cache-miss-surge.mjs`

```js
// Estimating origin demand after a cache miss surge
const preview = (h) => {
  const miss = 20 * (100 - h)
  return {
    title: miss + ' source reads per second',
    bars: { Previously: 20, Now: miss },
    metrics: { 'Traffic multiplier': (miss / 20).toFixed(1) + '×', 'Cached reads': 2000 - miss },
    note: 'This model sends one source read per miss. The real ratio changes when requests are combined or results are refreshed early.',
  }
}

const result = preview(
  95, // Current hits · 80–100%
)
console.log(result)
```

**Apply** · Lower the hit rate and compare total requests with the work that reaches storage. Track hits, misses and actual source requests separately. Include bypass traffic, concurrent miss coalescing and revalidation when measuring a real cache.

[Lesson](../guides/lab-production.md#estimating-origin-demand-after-a-cache-miss-surge) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-origin-demand-after-a-cache-miss-surge) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-origin-demand-after-a-cache-miss-surge/SKILL.md) · [↑ Contents](#contents)

## Planning spare capacity for one unavailable instance

<!-- entry: planning-spare-capacity-for-one-unavailable-instance -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node planning-spare-capacity-for-one-unavailable-instance.mjs
```

**File** · `planning-spare-capacity-for-one-unavailable-instance.mjs`

```js
// Planning spare capacity for one unavailable instance
const preview = (n) => ({
  title: (n - 1) * 120 >= 420 ? 'One-loss target met' : 'Insufficient spare capacity',
  bars: { 'Full fleet': 120 * n, 'One unavailable': 120 * (n - 1), Demand: 420 },
  unit: ' /s',
  note: 'The model assumes equally capable replicas, even routing and no shared bottleneck. Validate the assumption in a controlled maintenance rehearsal.',
})

const result = preview(
  4, // Replicas · 2–8
)
console.log(result)
```

**Apply** · Vary the replica count and compare full capacity with capacity after one instance leaves. Use sustainable per-instance throughput at the service target. Subtract planned unavailable capacity and account for uneven distribution and shared dependencies.

[Lesson](../guides/lab-production.md#planning-spare-capacity-for-one-unavailable-instance) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/planning-spare-capacity-for-one-unavailable-instance) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/planning-spare-capacity-for-one-unavailable-instance/SKILL.md) · [↑ Contents](#contents)

## Estimating the cost of scale-up delay

<!-- entry: estimating-the-cost-of-scale-up-delay -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-the-cost-of-scale-up-delay.mjs
```

**File** · `estimating-the-cost-of-scale-up-delay.mjs`

```js
// Estimating the cost of scale-up delay
const preview = (boot, detect) => {
  const n = 40 * (boot + detect)
  return {
    title: n + ' excess arrivals',
    trail: [detect + 's detection', boot + 's startup', 'Ready'],
    slices: { Buffered: Math.min(n, 2000), 'Beyond buffer': Math.max(0, n - 2000) },
    note: 'The excess rate is 40 jobs per second here. Work beyond the buffer needs a defined overload response, and queued work still has deadlines.',
  }
}

const result = preview(
  35, // Startup · 10–90s
  10, // Detect after · 5–30s
)
console.log(result)
```

**Apply** · Change the startup delay or reduce detection time. Compare the accumulating work with a 2,000-job buffer. Measure detection, provisioning and readiness delays. Estimate excess arrivals during that interval, then check queue space, timeouts and fallback behaviour.

[Lesson](../guides/lab-production.md#estimating-the-cost-of-scale-up-delay) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-the-cost-of-scale-up-delay) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-the-cost-of-scale-up-delay/SKILL.md) · [↑ Contents](#contents)

## Forecasting storage growth with retention

<!-- entry: forecasting-storage-growth-with-retention -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node forecasting-storage-growth-with-retention.mjs
```

**File** · `forecasting-storage-growth-with-retention.mjs`

```js
// Forecasting storage growth with retention
const preview = (days, copy) => {
  const daily = copy ? 24 : 12
  return {
    title: Math.min(days, 14) * daily + ' GB stored',
    series: Array.from({ length: days }, (_, i) => Math.min(i + 1, 14) * daily),
    metrics: { 'Days retained': Math.min(days, 14), 'Steady total': daily * 14 + ' GB' },
    note: 'This assumes exactly timed expiry and equal-size batches. Real storage may include version history, delayed deletion and capacity overhead.',
  }
}

const result = preview(
  8, // Days since launch · 1–30
  false, // Second copy
)
console.log(result)
```

**Apply** · Move forward through the first month and add a second copy of each preview. Measure daily stored bytes after compression. Multiply the active retention window by the number of copies and track separate costs such as metadata or delayed cleanup.

[Lesson](../guides/lab-production.md#forecasting-storage-growth-with-retention) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/forecasting-storage-growth-with-retention) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/forecasting-storage-growth-with-retention/SKILL.md) · [↑ Contents](#contents)
