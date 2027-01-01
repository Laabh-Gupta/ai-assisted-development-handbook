[All examples](README.md) · [Chapter](../guides/lab-production.md)

# Reading monitoring data

## Contents

[Distinguishing counters and gauges](#distinguishing-counters-and-gauges) · [Allowing for a counter reset](#allowing-for-a-counter-reset) · [Grouping metrics by the right labels](#grouping-metrics-by-the-right-labels) · [Avoiding an average of percentages](#avoiding-an-average-of-percentages) · [Reading cumulative histogram buckets](#reading-cumulative-histogram-buckets) · [Estimating label cardinality](#estimating-label-cardinality) · [Spotting gaps between metric samples](#spotting-gaps-between-metric-samples) · [Finding missing matches in metric arithmetic](#finding-missing-matches-in-metric-arithmetic)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Distinguishing counters and gauges

<!-- entry: distinguishing-counters-and-gauges -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distinguishing-counters-and-gauges.mjs
```

**File** · `distinguishing-counters-and-gauges.mjs`

```js
// Distinguishing counters and gauges
const preview = (s) => {
  const gauge = s === 'Jobs running'
  return {
    title: gauge ? 'Gauge · current work' : 'Counter · completed work',
    series: gauge ? [2, 5, 6, 2, 3] : [10, 15, 18, 22, 27],
    code: gauge ? 'jobs_running' : 'rate(jobs_completed_total[5m])',
    note: gauge
      ? 'Two jobs are active at the fourth checkpoint. That drop is normal for a gauge.'
      : 'The raw cumulative series is shown above. The query converts its growth into a per-second completion rate.',
  }
}

const result = preview(
  "Jobs running", // Signal · Jobs running / Jobs completed
)
console.log(result)
```

**Apply** · Choose a measurement and inspect what a falling sample would mean. Represent cumulative events with a counter and current state with a gauge. Use a rate for the counter and read or aggregate current gauge samples directly.

[Lesson](../guides/lab-production.md#distinguishing-counters-and-gauges) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-counters-and-gauges) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-counters-and-gauges/SKILL.md) · [↑ Contents](#contents)

## Allowing for a counter reset

<!-- entry: allowing-for-a-counter-reset -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node allowing-for-a-counter-reset.mjs
```

**File** · `allowing-for-a-counter-reset.mjs`

```js
// Allowing for a counter reset
const preview = (reset) => {
  const xs = reset ? [90, 100, 0, 12] : [90, 100, 100, 112],
    n = xs.slice(1).reduce((s, x, i) => s + (x < xs[i] ? x : x - xs[i]), 0)
  return {
    title: n + ' observed completions',
    series: xs,
    metrics: { 'Last minus first': xs.at(-1) - 90, 'Reset-aware sum': n },
    code: 'sum(increase(jobs_completed_total[10m]))',
    note: 'This hand calculation uses exact samples at the reset. Prometheus can extrapolate to window boundaries, so an actual increase may be fractional.',
  }
}

const result = preview(
  true, // Restart worker
)
console.log(result)
```

**Apply** · Toggle the restart and compare naive subtraction with the observed increments. Apply reset-aware rate or increase functions to individual counter series before aggregation. Consider sampling and extrapolation when comparing charts with exact event logs.

[Lesson](../guides/lab-production.md#allowing-for-a-counter-reset) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/allowing-for-a-counter-reset) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/allowing-for-a-counter-reset/SKILL.md) · [↑ Contents](#contents)

## Grouping metrics by the right labels

<!-- entry: grouping-metrics-by-the-right-labels -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node grouping-metrics-by-the-right-labels.mjs
```

**File** · `grouping-metrics-by-the-right-labels.mjs`

```js
// Grouping metrics by the right labels
const preview = (by) => {
  const data =
    by === 'Region'
      ? { West: 50, East: 30 }
      : by === 'Instance'
        ? { W1: 35, W2: 15, E1: 18, E2: 12 }
        : { Fleet: 80 }
  return {
    title: Object.keys(data).length + ' series · 80 total',
    bars: data,
    unit: ' /s',
    code:
      'sum' +
      (by === 'All' ? '' : ' by (' + by.toLowerCase() + ')') +
      ' (rate(requests_total[5m]))',
    note: 'The example rates have already been calculated per instance. Grouping changes the detail, while the total work stays the same.',
  }
}

const result = preview(
  "Region", // Group by · Region / Instance / All
)
console.log(result)
```

**Apply** · Group by region or instance and compare the number of visible lines and their totals. Identify the unit of each series and aggregate compatible values. Use sum by for a deliberate set of grouping labels and verify the ungrouped total.

[Lesson](../guides/lab-production.md#grouping-metrics-by-the-right-labels) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grouping-metrics-by-the-right-labels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grouping-metrics-by-the-right-labels/SKILL.md) · [↑ Contents](#contents)

## Avoiding an average of percentages

<!-- entry: avoiding-an-average-of-percentages -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node avoiding-an-average-of-percentages.mjs
```

**File** · `avoiding-an-average-of-percentages.mjs`

```js
// Avoiding an average of percentages
const preview = (n) => {
  const rate = (100 * (1 + n / 100)) / (10 + n)
  return {
    title: rate.toFixed(2) + '% of visits failed',
    table: [
      ['Channel', 'Errors', 'Visits'],
      ['Kiosk', 1, 10],
      ['Web', n / 100, n],
    ],
    bars: { 'Unweighted mean': 5.5, 'Combined rate': Number(rate.toFixed(2)) },
    unit: '%',
    note: 'The two local rates are 10 and 1 percent. Combining counts weights each visit equally.',
  }
}

const result = preview(
  900, // Web requests · 100–2000
)
console.log(result)
```

**Apply** · Increase the web traffic and compare equal weighting with event weighting. For a traffic-weighted service error rate, sum error counts and request counts over the same eligible window before dividing. Preserve local rates for diagnosis.

[Lesson](../guides/lab-production.md#avoiding-an-average-of-percentages) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/avoiding-an-average-of-percentages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/avoiding-an-average-of-percentages/SKILL.md) · [↑ Contents](#contents)

## Reading cumulative histogram buckets

<!-- entry: reading-cumulative-histogram-buckets -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-cumulative-histogram-buckets.mjs
```

**File** · `reading-cumulative-histogram-buckets.mjs`

```js
// Reading cumulative histogram buckets
const preview = (b) => {
  const i = b.startsWith('Up') ? 0 : b.includes('through') ? 1 : 2,
    counts = [0, 40, 75, 100]
  return {
    title: counts[i + 1] - counts[i] + ' requests in this band',
    code: counts[i + 1] + ' − ' + counts[i],
    table: [
      ['Cumulative limit', 'Count'],
      ['100 ms', 40],
      ['300 ms', 75],
      ['All', 100],
    ],
    note: 'Upper bounds are inclusive. A 100 ms observation belongs to the first band only after subtraction.',
  }
}

const result = preview(
  "Up to 100 ms", // Band · Up to 100 ms / Over 100 through 300 ms / Over 300 ms
)
console.log(result)
```

**Apply** · Choose a latency band and inspect the cumulative values used to isolate it. For a classic histogram compare compatible cumulative counts over the same time window. Check that boundaries line up across instances before adding buckets.

[Lesson](../guides/lab-production.md#reading-cumulative-histogram-buckets) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-cumulative-histogram-buckets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-cumulative-histogram-buckets/SKILL.md) · [↑ Contents](#contents)

## Estimating label cardinality

<!-- entry: estimating-label-cardinality -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-label-cardinality.mjs
```

**File** · `estimating-label-cardinality.mjs`

```js
// Estimating label cardinality
const preview = (n, on) => ({
  title: (72 * (on ? n : 1)).toLocaleString('en-US') + ' possible series',
  code: '6 routes × 4 results × 3 regions' + (on ? ' × ' + n + ' clients' : ''),
  bars: { Base: 72, Proposed: 72 * (on ? n : 1) },
  note: 'The full product is an upper bound for this one metric. Actual series depend on which combinations occur and how long labels remain active.',
})

const result = preview(
  100, // Client values · 1–500
  true, // Include client dimension
)
console.log(result)
```

**Apply** · Add a client label with many possible values and inspect the upper-bound estimate. Estimate the plausible combinations per metric before introducing a label. Prefer bounded route names and use appropriate logs for individual event details.

[Lesson](../guides/lab-production.md#estimating-label-cardinality) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-label-cardinality) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-label-cardinality/SKILL.md) · [↑ Contents](#contents)

## Spotting gaps between metric samples

<!-- entry: spotting-gaps-between-metric-samples -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node spotting-gaps-between-metric-samples.mjs
```

**File** · `spotting-gaps-between-metric-samples.mjs`

```js
// Spotting gaps between metric samples
const preview = (s) => {
  const every = parseInt(s, 10),
    points = Array.from({ length: Math.floor(30 / every) + 1 }, (_, i) => i * every),
    values = points.map((x) => (x >= 9 && x < 13 ? 20 : 0))
  return {
    title: values.includes(20) ? 'Peak sampled' : 'Peak missed',
    series: values,
    tokens: points.map((x) => x + 's'),
    note: 'The actual queue holds 20 jobs from second nine until just before thirteen. Only the marked times are observed.',
  }
}

const result = preview(
  "15 s", // Sample interval · 15 s / 10 s / 5 s / 2 s
)
console.log(result)
```

**Apply** · Change the sample interval and inspect which sample times capture the peak. Compare the scrape interval with the duration of the event. Consider an event counter or histogram for short-lived activity and measure collection overhead.

[Lesson](../guides/lab-production.md#spotting-gaps-between-metric-samples) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/spotting-gaps-between-metric-samples) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/spotting-gaps-between-metric-samples/SKILL.md) · [↑ Contents](#contents)

## Finding missing matches in metric arithmetic

<!-- entry: finding-missing-matches-in-metric-arithmetic -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node finding-missing-matches-in-metric-arithmetic.mjs
```

**File** · `finding-missing-matches-in-metric-arithmetic.mjs`

```js
// Finding missing matches in metric arithmetic
const preview = (mode, same) => {
  const hit = mode === 'Route only' && same
  return {
    title: hit ? 'Matched ratio · 2%' : 'No matching series',
    table: [
      ['Series', 'Route', 'Reason', 'Value'],
      ['Errors', '/list', 'timeout', 2],
      ['Requests', same ? '/list' : '/save', '—', 100],
    ],
    code: 'error_rate / ' + (mode === 'Route only' ? 'on(route) ' : '') + 'request_rate',
    note: 'This toy query has one series on each side. With multiple reason values per route, aggregate or explicitly design the many-to-one comparison.',
  }
}

const result = preview(
  "All labels", // Match · All labels / Route only
  true, // Same route
)
console.log(result)
```

**Apply** · Switch from full label matching to pairing by the unique route. Then change the route on the request series. Inspect both sides separately and compare label sets. Match on an explicit shared key only when the pairing is valid and unique, or aggregate to a common level first.

[Lesson](../guides/lab-production.md#finding-missing-matches-in-metric-arithmetic) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-missing-matches-in-metric-arithmetic) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-missing-matches-in-metric-arithmetic/SKILL.md) · [↑ Contents](#contents)
