[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# Load testing

## Contents

[Selecting a load test profile](#selecting-a-load-test-profile) · [Comparing open and closed workload models](#comparing-open-and-closed-workload-models) · [Including user think time in a scenario](#including-user-think-time-in-a-scenario) · [Checking dropped load-test iterations](#checking-dropped-load-test-iterations) · [Combining latency and failure thresholds](#combining-latency-and-failure-thresholds) · [Separating warmup traffic from steady measurements](#separating-warmup-traffic-from-steady-measurements) · [Breaking results down by journey stage](#breaking-results-down-by-journey-stage) · [Measuring recovery after a test burst](#measuring-recovery-after-a-test-burst)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Selecting a load test profile

<!-- entry: selecting-a-load-test-profile -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node selecting-a-load-test-profile.mjs
```

**File** · `selecting-a-load-test-profile.mjs`

```js
// Selecting a load test profile
const preview = (q) => {
  const i = ['Basic operation', 'Typical load', 'Sudden burst', 'Long run'].indexOf(q)
  return {
    title: ['Smoke test', 'Average-load test', 'Spike test', 'Soak test'][i],
    series: [
      [1, 1, 1, 1],
      [1, 3, 5, 5, 5, 3, 1],
      [1, 1, 9, 9, 1, 1],
      [1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    ][i],
    metrics: {
      Window: ['Brief', 'Representative', 'Short burst', 'Extended'][i],
      Watch: ['Basic errors', 'Stable timing', 'Recovery', 'Gradual growth'][i],
    },
    note: 'The chart uses relative demand at sample intervals. These shapes are for planning an isolated exercise and send no traffic.',
  }
}

const result = preview(
  "Basic operation", // Question · Basic operation / Typical load / Sudden burst / Long run
)
console.log(result)
```

**Apply** · Choose the test purpose and inspect the example load shape and observation target. Use a controlled environment with permission, synthetic data and a defined stop condition. Choose a smoke, steady, spike or soak profile before selecting a tool.

[Lesson](../guides/lab-deployment.md#selecting-a-load-test-profile) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/selecting-a-load-test-profile) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/selecting-a-load-test-profile/SKILL.md) · [↑ Contents](#contents)

## Comparing open and closed workload models

<!-- entry: comparing-open-and-closed-workload-models -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node comparing-open-and-closed-workload-models.mjs
```

**File** · `comparing-open-and-closed-workload-models.mjs`

```js
// Comparing open and closed workload models
const preview = (s) => ({
  title: 'Closed model · ' + (12 / s).toFixed(1) + ' starts per second',
  bars: { 'Fixed users': Number((12 / s).toFixed(1)), 'Target arrivals': 12 },
  metrics: { 'Concurrent journeys needed at target': 12 * s },
  note: 'The simple steady-state estimate assumes no extra think time. An open workload requires enough capacity in the generator to maintain its target.',
})

const result = preview(
  2, // Journey time · 1–6s
)
console.log(result)
```

**Apply** · Increase the duration of each journey and compare the rate each model can offer. Match the workload model to actual arrivals. Monitor achieved starts, available workers and dropped iterations when testing a rate-based scenario.

[Lesson](../guides/lab-deployment.md#comparing-open-and-closed-workload-models) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-open-and-closed-workload-models) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-open-and-closed-workload-models/SKILL.md) · [↑ Contents](#contents)

## Including user think time in a scenario

<!-- entry: including-user-think-time-in-a-scenario -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node including-user-think-time-in-a-scenario.mjs
```

**File** · `including-user-think-time-in-a-scenario.mjs`

```js
// Including user think time in a scenario
const preview = (s) => ({
  title: Math.round(1200 / (2 + s)) + ' page opens per minute',
  slices: { Loading: 2, Reading: s },
  unit: ' s',
  metrics: { 'Seconds per loop': s + 2, Readers: 20 },
  note: 'The model assumes one page per cycle and evenly paced users. Random variation and additional requests can change the actual traffic.',
})

const result = preview(
  4, // Reading pause · 0–18s
)
console.log(result)
```

**Apply** · Adjust the reading pause and inspect estimated page opens per minute. Include realistic pacing in a closed workload and document whether any pauses are already built into the journey. Measure completed iterations per unit of time.

[Lesson](../guides/lab-deployment.md#including-user-think-time-in-a-scenario) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/including-user-think-time-in-a-scenario) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/including-user-think-time-in-a-scenario/SKILL.md) · [↑ Contents](#contents)

## Checking dropped load-test iterations

<!-- entry: checking-dropped-load-test-iterations -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-dropped-load-test-iterations.mjs
```

**File** · `checking-dropped-load-test-iterations.mjs`

```js
// Checking dropped load-test iterations
const preview = (d) => ({
  title: ((100 * (600 - d)) / 600).toFixed(1) + '% of schedule started',
  slices: { Started: 600 - d, Dropped: d },
  metrics: { 'Started success': '100%', 'Planned journeys': 600 },
  note: 'A skipped start sends no request. Determine whether long iterations, generator limits or another constraint consumed the workers.',
})

const result = preview(
  60, // Dropped starts · 0–300
)
console.log(result)
```

**Apply** · Change the number of missed starts and compare the reported request quality with schedule coverage. Inspect dropped_iterations, generator health and available virtual users. Separate skipped starts from service errors and investigate why the schedule was missed.

[Lesson](../guides/lab-deployment.md#checking-dropped-load-test-iterations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-dropped-load-test-iterations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-dropped-load-test-iterations/SKILL.md) · [↑ Contents](#contents)

## Combining latency and failure thresholds

<!-- entry: combining-latency-and-failure-thresholds -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node combining-latency-and-failure-thresholds.mjs
```

**File** · `combining-latency-and-failure-thresholds.mjs`

```js
// Combining latency and failure thresholds
const preview = (ms, f) => ({
  title: ms < 400 && f < 1 ? 'Both test targets met' : 'Test threshold missed',
  check: [
    ['p95 below 400 ms', ms < 400],
    ['Failures below 1%', f < 1],
  ],
  code: "http_req_duration: ['p(95)<400'],\nhttp_req_failed: ['rate<0.01']",
  note: 'These are fictional targets for this service. Base real thresholds on user needs and representative traffic.',
})

const result = preview(
  200, // 95th percentile · 100–800ms
  2, // Failed requests · 0–5%
)
console.log(result)
```

**Apply** · Change the percentile and failure rate, including their exact boundary values. Define thresholds for the intended workload before testing. Use strict or inclusive comparisons deliberately and evaluate the process result along with the report.

[Lesson](../guides/lab-deployment.md#combining-latency-and-failure-thresholds) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/combining-latency-and-failure-thresholds) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/combining-latency-and-failure-thresholds/SKILL.md) · [↑ Contents](#contents)

## Separating warmup traffic from steady measurements

<!-- entry: separating-warmup-traffic-from-steady-measurements -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-warmup-traffic-from-steady-measurements.mjs
```

**File** · `separating-warmup-traffic-from-steady-measurements.mjs`

```js
// Separating warmup traffic from steady measurements
const preview = (n) => ({
  title: 'Mixed mean · ' + ((900 + 100 * n) / (n + 1)).toFixed(1) + ' ms',
  series: [900, ...Array(n).fill(100)],
  metrics: { 'First request': '900 ms', 'Steady mean': '100 ms' },
  note: 'This model has one cold start. Real systems can have repeated starts across instances, so report the cold experience as well.',
})

const result = preview(
  9, // Warm samples · 1–24
)
console.log(result)
```

**Apply** · Change the number of warm requests and compare the combined average with both phases. Label warmup intervals explicitly and report them separately. Retain a cold-start scenario if real users frequently encounter startup cost.

[Lesson](../guides/lab-deployment.md#separating-warmup-traffic-from-steady-measurements) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-warmup-traffic-from-steady-measurements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-warmup-traffic-from-steady-measurements/SKILL.md) · [↑ Contents](#contents)

## Breaking results down by journey stage

<!-- entry: breaking-results-down-by-journey-stage -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node breaking-results-down-by-journey-stage.mjs
```

**File** · `breaking-results-down-by-journey-stage.mjs`

```js
// Breaking results down by journey stage
const preview = (n) => ({
  title: 'Request average · ' + ((20 * n + 800) / (n + 1)).toFixed(1) + ' ms',
  bars: { Icon: 20, Export: 800 },
  unit: ' ms',
  trail: [n + ' parallel icons', 'One export', '820 ms total'],
  note: 'The model assumes all icons finish together before export starts. Group timing by operation and also measure the real journey as people experience it.',
})

const result = preview(
  9, // Parallel icons · 1–20
)
console.log(result)
```

**Apply** · Increase the number of fast icons and watch what happens to average request time and total journey duration. Tag requests with a small stable set of stage names. Report per-stage timing and volume alongside a separate end-to-end journey measurement.

[Lesson](../guides/lab-deployment.md#breaking-results-down-by-journey-stage) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/breaking-results-down-by-journey-stage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/breaking-results-down-by-journey-stage/SKILL.md) · [↑ Contents](#contents)

## Measuring recovery after a test burst

<!-- entry: measuring-recovery-after-a-test-burst -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node measuring-recovery-after-a-test-burst.mjs
```

**File** · `measuring-recovery-after-a-test-burst.mjs`

```js
// Measuring recovery after a test burst
const preview = (pattern) => {
  const points =
    pattern === 'Steady recovery'
      ? [320, 190, 170, 165, 160, 150]
      : pattern === 'Brief relapse'
        ? [320, 190, 260, 180, 160, 150]
        : [320, 190, 260, 240, 220, 210]
  let count = 0,
    minute = 0
  points.forEach((p, i) => {
    count = p <= 200 ? count + 1 : 0
    if (count === 3 && !minute) minute = i + 1
  })
  return {
    title: minute ? 'Confirmed at minute ' + minute : 'Recovery still unconfirmed',
    series: points,
    metrics: { Target: '≤ 200 ms', 'Required streak': 3 },
    note: 'The line starts one minute after the burst. The timer stops when the third consecutive healthy observation is available.',
  }
}

const result = preview(
  "Steady recovery", // After burst · Steady recovery / Brief relapse / Still slow
)
console.log(result)
```

**Apply** · Enable a brief relapse or a persistently slow ending and follow when recovery is confirmed. Capture a reference band, label the end of the burst and record the first complete run of consecutive healthy intervals. Check errors and backlog alongside latency.

[Lesson](../guides/lab-deployment.md#measuring-recovery-after-a-test-burst) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/measuring-recovery-after-a-test-burst) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/measuring-recovery-after-a-test-burst/SKILL.md) · [↑ Contents](#contents)
