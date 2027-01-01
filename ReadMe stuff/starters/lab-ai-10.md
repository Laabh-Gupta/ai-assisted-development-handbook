[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Model monitoring and cost

## Contents

[Separating first-token delay from generation speed](#separating-first-token-delay-from-generation-speed) · [Estimating a model request budget](#estimating-a-model-request-budget) · [Input distribution drift](#input-distribution-drift) · [Training and serving skew](#training-and-serving-skew) · [Delayed outcome labels](#delayed-outcome-labels) · [Quality checks by traffic segment](#quality-checks-by-traffic-segment) · [Comparing a model in shadow mode](#comparing-a-model-in-shadow-mode) · [Cost per successful task](#cost-per-successful-task)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Separating first-token delay from generation speed

<!-- entry: separating-first-token-delay-from-generation-speed -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-first-token-delay-from-generation-speed.mjs
```

**File** · `separating-first-token-delay-from-generation-speed.mjs`

```js
// Separating first-token delay from generation speed
const preview = (t, n) => ({
  title: 'Complete in ' + (t + Math.round(100000 / n)) + ' ms',
  slices: { Startup: t, Streaming: Math.round(100000 / n) },
  unit: ' ms',
  trail: ['Request', 'First word', '100 more tokens'],
  note: 'The example assumes evenly spaced output. Measure actual token timing separately from how often the interface refreshes.',
})

const result = preview(
  500, // First token · 100–1500ms
  50, // Following tokens per second · 10–100
)
console.log(result)
```

**Apply** · Increase startup delay, then change the speed of the remaining 100 tokens. Record request start, first visible token and last token using one monotonic clock. Count tokens after the first separately when deriving generation rate.

[Lesson](../guides/lab-ai.md#separating-first-token-delay-from-generation-speed) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-first-token-delay-from-generation-speed) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-first-token-delay-from-generation-speed/SKILL.md) · [↑ Contents](#contents)

## Estimating a model request budget

<!-- entry: estimating-a-model-request-budget -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-a-model-request-budget.mjs
```

**File** · `estimating-a-model-request-budget.mjs`

```js
// Estimating a model request budget
const preview = (n, v) => {
  const a = 1.6 * v,
    b = (6 * n * v) / 1000
  return {
    title: Math.round(a + b) + ' example credits monthly',
    bars: { '800 input tokens each': Math.round(a), 'Generated replies': b },
    code: v + ' × (800 × 2 + ' + n + ' × 6) / 1000',
    note: 'All rates are fictional. Replace them with the applicable rate card and actual usage counters for your project.',
  }
}

const result = preview(
  200, // Output tokens · 50–1000
  1000, // Monthly requests · 100–5000
)
console.log(result)
```

**Apply** · Change the reply length and monthly volume. Compare which side uses more credits. Multiply measured input and output tokens by their respective unit rates and projected request counts. Reconcile against usage records including retries and other billed categories.

[Lesson](../guides/lab-ai.md#estimating-a-model-request-budget) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-a-model-request-budget) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-a-model-request-budget/SKILL.md) · [↑ Contents](#contents)

## Input distribution drift

<!-- entry: input-distribution-drift -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node input-distribution-drift.mjs
```

**File** · `input-distribution-drift.mjs`

```js
// Input distribution drift
const preview = (n) => ({
  title: Math.abs(n - 20) + ' percentage points of change',
  table: [
    ['Window', 'Short', 'Long'],
    ['Reference', 80, 20],
    ['Current', 100 - n, n],
  ],
  bars: { 'Reference long': 20, 'Current long': n },
  unit: '%',
  total: 100,
  note: 'Each window has 100 requests. Check representative long passages and outcomes before concluding the model has deteriorated.',
})

const result = preview(
  45, // Long passages now · 0–100
)
console.log(result)
```

**Apply** · Raise the current share of long passages. Compare it with the reference mix. Define stable input buckets. Compare their proportions in a reference window and a recent window, and sample examples before deciding whether to retrain.

[Lesson](../guides/lab-ai.md#input-distribution-drift) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/input-distribution-drift) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/input-distribution-drift/SKILL.md) · [↑ Contents](#contents)

## Training and serving skew

<!-- entry: training-and-serving-skew -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node training-and-serving-skew.mjs
```

**File** · `training-and-serving-skew.mjs`

```js
// Training and serving skew
const preview = (m, x) => {
  const fit = x / 1000,
    live = m === 'Pass through' ? x : fit
  return {
    title: fit === live ? 'Feature values match' : 'Mismatch before inference',
    before: 'Training · ' + fit + ' km',
    after: 'Serving feature · ' + live + ' km',
    check: [
      ['Same input record', true],
      ['Same numeric feature', fit === live],
    ],
    note: 'A paired replay isolates preprocessing differences. The model itself has not changed.',
  }
}

const result = preview(
  "Pass through", // Live transform · Pass through / Convert to km
  2500, // Distance · 500–5000m
)
console.log(result)
```

**Apply** · Switch the live conversion rule and change the recorded distance. Replay a small set of shared records through both transformation paths. Compare feature names, types, units and missing-value handling before scoring.

[Lesson](../guides/lab-ai.md#training-and-serving-skew) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/training-and-serving-skew) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/training-and-serving-skew/SKILL.md) · [↑ Contents](#contents)

## Delayed outcome labels

<!-- entry: delayed-outcome-labels -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node delayed-outcome-labels.mjs
```

**File** · `delayed-outcome-labels.mjs`

```js
// Delayed outcome labels
const preview = (n) => ({
  title: 35 + n + ' of 50 outcomes known',
  slices: { Correct: 30 + n, Incorrect: 5, Pending: 15 - n },
  metrics: {
    'Known accuracy': ((100 * (30 + n)) / (35 + n)).toFixed(1) + '%',
    'Label coverage': 70 + 2 * n + '%',
  },
  note: 'The arriving scans here are all correct for illustration. The still-pending group could have a very different outcome mix.',
})

const result = preview(
  4, // New correct scans · 0–15
)
console.log(result)
```

**Apply** · Let the outstanding scans arrive and compare the scored and pending counts. Join outcomes to predictions by stable IDs and event time. Report maturity and known-label coverage alongside accuracy for comparable cohorts.

[Lesson](../guides/lab-ai.md#delayed-outcome-labels) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/delayed-outcome-labels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/delayed-outcome-labels/SKILL.md) · [↑ Contents](#contents)

## Quality checks by traffic segment

<!-- entry: quality-checks-by-traffic-segment -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node quality-checks-by-traffic-segment.mjs
```

**File** · `quality-checks-by-traffic-segment.mjs`

```js
// Quality checks by traffic segment
const preview = (n) => ({
  title: 'All receipts · ' + ((891 + n) / 10).toFixed(1) + '%',
  bars: { Scanner: 99, Phone: n },
  total: 100,
  unit: '%',
  metrics: { 'Scanned pages': 900, 'Phone photos': 100 },
  note: 'The scanner supplies nine out of ten inputs. Review phone quality separately, including lighting and cropping.',
})

const result = preview(
  60, // Correct phone photos · 20–100
)
console.log(result)
```

**Apply** · Move the phone-photo success count and compare the headline figure with the two groups. Define relevant slices before review. Report counts and uncertainty for each slice alongside the aggregate and avoid strong claims from tiny samples.

[Lesson](../guides/lab-ai.md#quality-checks-by-traffic-segment) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quality-checks-by-traffic-segment) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quality-checks-by-traffic-segment/SKILL.md) · [↑ Contents](#contents)

## Comparing a model in shadow mode

<!-- entry: comparing-a-model-in-shadow-mode -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node comparing-a-model-in-shadow-mode.mjs
```

**File** · `comparing-a-model-in-shadow-mode.mjs`

```js
// Comparing a model in shadow mode
const preview = (m) => {
  const live = ['Art', 'Art', 'Travel', 'Poetry', 'Travel', 'Art'],
    changes = m === 'One change' ? [2] : m === 'Three changes' ? [0, 2, 4] : []
  return {
    title: changes.length + ' disagreements for review',
    table: [
      ['Book', 'Shown', 'Shadow'],
      ...live.map((x, i) => ['B' + (i + 1), x, changes.includes(i) ? 'History' : x]),
    ],
    note: 'Disagreement identifies cases to inspect. It cannot tell which model is correct without a reference answer.',
  }
}

const result = preview(
  "One change", // Candidate · One change / Three changes / Identical
)
console.log(result)
```

**Apply** · Switch candidate behaviour and inspect which titles disagree with the current model. Mirror only approved, minimised inputs to an isolated candidate. Prevent external side effects, cap extra load and compare disagreements against trusted labels.

[Lesson](../guides/lab-ai.md#comparing-a-model-in-shadow-mode) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-a-model-in-shadow-mode) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-a-model-in-shadow-mode/SKILL.md) · [↑ Contents](#contents)

## Cost per successful task

<!-- entry: cost-per-successful-task -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node cost-per-successful-task.mjs
```

**File** · `cost-per-successful-task.mjs`

```js
// Cost per successful task
const preview = (n) => ({
  title:
    n === 0
      ? 'B has no verified successes'
      : n === 60
        ? 'Equal cost per success'
        : n < 60
          ? 'A costs less per success'
          : 'B costs less per success',
  table: [
    ['Flow', 'Usage', 'Successes', 'Per success'],
    ['A', 120, 80, '1.50'],
    ['B', 90, n, n ? (90 / n).toFixed(2) : 'No ratio'],
  ],
  note: 'These fictional totals include all attempts. Both workflows must use the same success criteria for this comparison.',
})

const result = preview(
  45, // Verified successes for B · 0–100
)
console.log(result)
```

**Apply** · Adjust B’s success count and find where the cheaper run becomes more expensive per success. Group attempts by task ID. Sum all billed usage, including failed attempts, and divide by the number of distinct verified successes in that cohort.

[Lesson](../guides/lab-ai.md#cost-per-successful-task) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cost-per-successful-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cost-per-successful-task/SKILL.md) · [↑ Contents](#contents)
