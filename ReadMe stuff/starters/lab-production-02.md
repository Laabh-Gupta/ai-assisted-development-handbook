[All examples](README.md) · [Chapter](../guides/lab-production.md)

# Service health indicators

## Contents

[Defining eligible service requests](#defining-eligible-service-requests) · [Calculating an event-based error budget](#calculating-an-event-based-error-budget) · [Converting a time target into unavailable minutes](#converting-a-time-target-into-unavailable-minutes) · [Computing a budget burn rate](#computing-a-budget-burn-rate) · [Combining short and long alert windows](#combining-short-and-long-alert-windows) · [Measuring successful requests within a deadline](#measuring-successful-requests-within-a-deadline) · [Understanding a rolling reliability window](#understanding-a-rolling-reliability-window) · [Handling a period with no traffic](#handling-a-period-with-no-traffic)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Defining eligible service requests

<!-- entry: defining-eligible-service-requests -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node defining-eligible-service-requests.mjs
```

**File** · `defining-eligible-service-requests.mjs`

```js
// Defining eligible service requests
const preview = (include, n) => {
  const add = include ? n : 0
  return {
    title: ((100 * (980 + add)) / (1000 + add)).toFixed(2) + '% reported success',
    metrics: { 'Visitor success': '98%', 'Eligible attempts': 1000 + add, 'Probes counted': add },
    code: 'good eligible visits / all eligible visits',
    note: 'The visitor-only target should exclude internal probes in this design. Keep probe health as a separate signal.',
  }
}

const result = preview(
  true, // Include probes
  1000, // Successful probes · 0–4000
)
console.log(result)
```

**Apply** · Include the probes and increase their number. Compare the user-only figure with the blended one. Write an explicit eligibility rule close to the user journey. Count successes and eligible attempts at the same measurement point and track excluded traffic separately.

[Lesson](../guides/lab-production.md#defining-eligible-service-requests) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/defining-eligible-service-requests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/defining-eligible-service-requests/SKILL.md) · [↑ Contents](#contents)

## Calculating an event-based error budget

<!-- entry: calculating-an-event-based-error-budget -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node calculating-an-event-based-error-budget.mjs
```

**File** · `calculating-an-event-based-error-budget.mjs`

```js
// Calculating an event-based error budget
const preview = (n) => ({
  title: n <= 100 ? 100 - n + ' failures of margin' : n - 100 + ' failures over budget',
  bars: { Allowed: 100, Observed: n },
  metrics: { 'Success rate': ((100000 - n) / 1000).toFixed(3) + '%', 'Budget used': n + '%' },
  note: 'This example counts requests, so each eligible attempt weighs the same. Time-based budgets use a different denominator.',
})

const result = preview(
  75, // Failed attempts · 0–200
)
console.log(result)
```

**Apply** · Increase the failed request count past the allowed amount and inspect the remaining margin. Multiply eligible attempts by the allowed failure fraction. Compare observed failures with that amount over the same time window and avoid rounding away a breach.

[Lesson](../guides/lab-production.md#calculating-an-event-based-error-budget) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/calculating-an-event-based-error-budget) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/calculating-an-event-based-error-budget/SKILL.md) · [↑ Contents](#contents)

## Converting a time target into unavailable minutes

<!-- entry: converting-a-time-target-into-unavailable-minutes -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node converting-a-time-target-into-unavailable-minutes.mjs
```

**File** · `converting-a-time-target-into-unavailable-minutes.mjs`

```js
// Converting a time target into unavailable minutes
const preview = (days) => {
  const allowed = (days * 1440) / 1000
  return {
    title: allowed.toFixed(2) + ' minutes allowed',
    bars: { Allowable: allowed, Outage: 42 },
    unit: ' min',
    check: [['42 minutes within allowance', allowed >= 42]],
    note: 'The example uses continuous time and one full outage. It assumes no scheduled exclusions or rounding to whole minutes.',
  }
}

const result = preview(
  30, // Days in window · 28–31
)
console.log(result)
```

**Apply** · Change the days in the period and compare the minutes available with a 42-minute outage. Use the exact observation window and stated availability target. Specify whether partial outages count and how unavailable intervals are measured.

[Lesson](../guides/lab-production.md#converting-a-time-target-into-unavailable-minutes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/converting-a-time-target-into-unavailable-minutes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/converting-a-time-target-into-unavailable-minutes/SKILL.md) · [↑ Contents](#contents)

## Computing a budget burn rate

<!-- entry: computing-a-budget-burn-rate -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node computing-a-budget-burn-rate.mjs
```

**File** · `computing-a-budget-burn-rate.mjs`

```js
// Computing a budget burn rate
const preview = (n, t) => {
  const allowance = t === '99.9%' ? 10 : 100
  return {
    title: (n / allowance).toFixed(1) + '× burn rate',
    code: n + ' errors / ' + allowance + ' allowed at target pace',
    metrics: { 'Observed errors': (n / 100).toFixed(2) + '%', 'Target success': t },
    note: 'One means the current error fraction matches the long-term allowance. A brief burst and a sustained trend need different responses.',
  }
}

const result = preview(
  100, // Errors in 10000 · 0–300
  "99.9%", // Target · 99.9% / 99%
)
console.log(result)
```

**Apply** · Increase errors and switch the service target. Check what a rate of one means. Divide the measured bad-event fraction by the allowed bad-event fraction. Include traffic volume and window length before drawing alert conclusions.

[Lesson](../guides/lab-production.md#computing-a-budget-burn-rate) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/computing-a-budget-burn-rate) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/computing-a-budget-burn-rate/SKILL.md) · [↑ Contents](#contents)

## Combining short and long alert windows

<!-- entry: combining-short-and-long-alert-windows -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node combining-short-and-long-alert-windows.mjs
```

**File** · `combining-short-and-long-alert-windows.mjs`

```js
// Combining short and long alert windows
const preview = (short, long) => ({
  title: short > 6 && long > 6 ? 'Both windows elevated' : 'Paired condition inactive',
  bars: { '5 minutes': short, '1 hour': long, Threshold: 6 },
  unit: '×',
  check: [
    ['Short window above six', short > 6],
    ['Long window above six', long > 6],
  ],
  note: 'The numbers are illustrative. An inactive condition here does not rule out another issue or replace investigation of the long-window impact.',
})

const result = preview(
  9, // Short window · 0–15
  8, // Long window · 0–15
)
console.log(result)
```

**Apply** · Change the short window after an incident and compare the alert state with the long view. Evaluate the same error-budget condition in paired short and long windows. Choose thresholds to suit service volume, impact and response time and test against past events.

[Lesson](../guides/lab-production.md#combining-short-and-long-alert-windows) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/combining-short-and-long-alert-windows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/combining-short-and-long-alert-windows/SKILL.md) · [↑ Contents](#contents)

## Measuring successful requests within a deadline

<!-- entry: measuring-successful-requests-within-a-deadline -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node measuring-successful-requests-within-a-deadline.mjs
```

**File** · `measuring-successful-requests-within-a-deadline.mjs`

```js
// Measuring successful requests within a deadline
const preview = (ms) => {
  const rows = [
      [80, true],
      [110, true],
      [150, false],
      [280, true],
      [520, true],
      [830, false],
    ],
    good = rows.filter(([n, ok]) => ok && n <= ms).length
  return {
    title: good + ' of 6 meet both conditions',
    slices: { Good: good, 'Late success': 4 - good, Failed: 2 },
    table: [
      ['Time', 'Outcome', 'Counts as good'],
      ...rows.map(([t, k]) => [t + ' ms', k ? 'Success' : 'Failure', k && t <= ms ? 'Yes' : 'No']),
    ],
    note: 'Only successful and timely operations enter the numerator. The slow error remains in the failure category.',
  }
}

const result = preview(
  300, // Deadline · 100–900ms
)
console.log(result)
```

**Apply** · Change the deadline and inspect the classification of the slow success and the slow failure. Define the user-visible deadline, count eligible successes within that deadline and include failed attempts in the denominator. Use disjoint categories to avoid double counting.

[Lesson](../guides/lab-production.md#measuring-successful-requests-within-a-deadline) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/measuring-successful-requests-within-a-deadline) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/measuring-successful-requests-within-a-deadline/SKILL.md) · [↑ Contents](#contents)

## Understanding a rolling reliability window

<!-- entry: understanding-a-rolling-reliability-window -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node understanding-a-rolling-reliability-window.mjs
```

**File** · `understanding-a-rolling-reliability-window.mjs`

```js
// Understanding a rolling reliability window
const preview = (end) => {
  const f = [0, 20, 1, 1, 1, 1].slice(end - 3, end),
    bad = f.reduce((a, b) => a + b, 0)
  return {
    title:
      'Days ' + (end - 2) + '–' + end + ' · ' + ((100 * (300 - bad)) / 300).toFixed(2) + '% good',
    bars: f.map((n, i) => ['Day ' + (end - 2 + i) + ' failures', n]),
    metrics: { Attempts: 300, Failures: bad },
    note: 'There are exactly 100 events per day in this demonstration. The trend reflects which events remain in scope.',
  }
}

const result = preview(
  4, // Ending day · 3–6
)
console.log(result)
```

**Apply** · Move a three-day window forward and see when the bad day leaves the calculation. Store good and total counts by time bucket and recompute the ratio of their window sums. Identify the contributions entering and leaving each update.

[Lesson](../guides/lab-production.md#understanding-a-rolling-reliability-window) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/understanding-a-rolling-reliability-window) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/understanding-a-rolling-reliability-window/SKILL.md) · [↑ Contents](#contents)

## Handling a period with no traffic

<!-- entry: handling-a-period-with-no-traffic -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node handling-a-period-with-no-traffic.mjs
```

**File** · `handling-a-period-with-no-traffic.mjs`

```js
// Handling a period with no traffic
const preview = (state) => {
  const ok = state === 'Real visits',
    gap = state === 'Collector unavailable'
  return {
    title: gap ? 'Evidence missing' : ok ? '95% success' : 'No eligible traffic',
    table: [
      ['Signal', 'Observed'],
      ['Collector', gap ? 'No heartbeat' : 'Healthy'],
      ['Known visits', gap ? 'Unknown' : ok ? 20 : 0],
      ['Successful', gap ? 'Unknown' : ok ? 19 : 0],
    ],
    note: 'An independent liveness signal can help distinguish a quiet service from broken reporting. Avoid inventing a perfect score for either case.',
  }
}

const result = preview(
  "Quiet", // Interval · Quiet / Collector unavailable / Real visits
)
console.log(result)
```

**Apply** · Switch between a quiet interval, a collection gap and a window with real visits. Record sample counts and collection health independently. Define how empty intervals appear in dashboards and how a telemetry gap will be investigated.

[Lesson](../guides/lab-production.md#handling-a-period-with-no-traffic) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-a-period-with-no-traffic) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-a-period-with-no-traffic/SKILL.md) · [↑ Contents](#contents)
