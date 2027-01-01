[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Regression and forecasting

## Contents

[Mean absolute error in everyday units](#mean-absolute-error-in-everyday-units) · [Root mean squared error and large misses](#root-mean-squared-error-and-large-misses) · [Signed residuals and forecast bias](#signed-residuals-and-forecast-bias) · [Interpreting negative R squared](#interpreting-negative-r-squared) · [Percentage error near zero](#percentage-error-near-zero) · [Seasonal naive baselines](#seasonal-naive-baselines) · [Prediction interval coverage](#prediction-interval-coverage) · [Quantile loss for uneven consequences](#quantile-loss-for-uneven-consequences)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Mean absolute error in everyday units

<!-- entry: mean-absolute-error-in-everyday-units -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node mean-absolute-error-in-everyday-units.mjs
```

**File** · `mean-absolute-error-in-everyday-units.mjs`

```js
// Mean absolute error in everyday units
const preview = (x) => {
  const rows = [8, 10, x].map((a) => [10, a, Math.abs(10 - a)])
  return {
    title: 'Average miss · ' + ((2 + Math.abs(x - 10)) / 3).toFixed(2) + ' min',
    table: [['Estimate', 'Actual', 'Absolute error'], ...rows],
    note: 'Early and late arrivals both count toward this measure. The middle prediction was exact.',
  }
}

const result = preview(
  12, // Third arrival · 2–20min
)
console.log(result)
```

**Apply** · Move the third arrival past ten and check how the average miss changes. Subtract predictions from observations, take the absolute value of each residual and average across comparable trips.

[Lesson](../guides/lab-ai.md#mean-absolute-error-in-everyday-units) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mean-absolute-error-in-everyday-units) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mean-absolute-error-in-everyday-units/SKILL.md) · [↑ Contents](#contents)

## Root mean squared error and large misses

<!-- entry: root-mean-squared-error-and-large-misses -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node root-mean-squared-error-and-large-misses.mjs
```

**File** · `root-mean-squared-error-and-large-misses.mjs`

```js
// Root mean squared error and large misses
const preview = (n) => ({
  title: 'Squared contribution · ' + n * n + ' of ' + (4 + n * n),
  bars: {
    RMSE: Number(Math.sqrt((4 + n * n) / 5).toFixed(2)),
    MAE: Number(((4 + n) / 5).toFixed(2)),
  },
  unit: ' sheets',
  code: '√( (1 + 1 + 1 + 1 + ' + n + '²) / 5 )',
  note: 'These two averages respond differently to extreme errors even though both are measured in sheets.',
})

const result = preview(
  9, // Fifth miss · 1–30
)
console.log(result)
```

**Apply** · Make the fifth mistake much larger and compare the growth of the two scores. Compare RMSE with MAE on identical rows. Inspect the largest residuals and choose the metric that reflects the consequences of a large error.

[Lesson](../guides/lab-ai.md#root-mean-squared-error-and-large-misses) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/root-mean-squared-error-and-large-misses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/root-mean-squared-error-and-large-misses/SKILL.md) · [↑ Contents](#contents)

## Signed residuals and forecast bias

<!-- entry: signed-residuals-and-forecast-bias -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node signed-residuals-and-forecast-bias.mjs
```

**File** · `signed-residuals-and-forecast-bias.mjs`

```js
// Signed residuals and forecast bias
const preview = (n) => {
  const r = [53, 55, 58, 54].map((x) => x - (50 + n))
  return {
    title:
      n === 5
        ? 'No average bias'
        : n < 5
          ? 'Under by ' + (5 - n) + ' on average'
          : 'Over by ' + (n - 5) + ' on average',
    series: r,
    metrics: { 'Daily forecast': 50 + n, 'Mean residual': 5 - n },
    note: 'This chart uses actual minus forecast. A positive value means the lunch counter needed more sandwiches.',
  }
}

const result = preview(
  0, // Forecast adjustment · -5–15
)
console.log(result)
```

**Apply** · Change the forecast adjustment and examine the signed daily differences. Write down the sign convention and plot residuals in time order. Compare the mean with the distribution so opposite errors cannot hide behind a zero.

[Lesson](../guides/lab-ai.md#signed-residuals-and-forecast-bias) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/signed-residuals-and-forecast-bias) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/signed-residuals-and-forecast-bias/SKILL.md) · [↑ Contents](#contents)

## Interpreting negative R squared

<!-- entry: interpreting-negative-r-squared -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node interpreting-negative-r-squared.mjs
```

**File** · `interpreting-negative-r-squared.mjs`

```js
// Interpreting negative R squared
const preview = (kind) => {
  const p = kind === 'Close' ? [2, 4, 5] : kind === 'Mean' ? [4, 4, 4] : [8, 8, 8],
    sse = p.reduce((s, x, i) => s + (x - (2 + 2 * i)) ** 2, 0)
  return {
    title: 'R² = ' + (1 - sse / 8),
    tokens: p.map((x, i) => 'Day ' + (i + 1) + ' · ' + x),
    bars: { 'Model squared error': sse, 'Mean squared-error sum': 8 },
    note: 'The observed mean is a scoring reference. In this example it is only known after the three days have passed.',
  }
}

const result = preview(
  "Close", // Estimates · Close / Mean / Poor
)
console.log(result)
```

**Apply** · Compare a close estimate, the observed mean and a poor estimate. Calculate on held-out data with variation in the target. Also compare against a deployable baseline that uses only information available beforehand.

[Lesson](../guides/lab-ai.md#interpreting-negative-r-squared) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-negative-r-squared) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-negative-r-squared/SKILL.md) · [↑ Contents](#contents)

## Percentage error near zero

<!-- entry: percentage-error-near-zero -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node percentage-error-near-zero.mjs
```

**File** · `percentage-error-near-zero.mjs`

```js
// Percentage error near zero
const preview = (n) => ({
  title: n ? 'Percentage miss · ' + (200 / n).toFixed(1) + '%' : 'No percentage at zero',
  metrics: { Actual: n, Forecast: n + 2, 'Absolute miss': 2 },
  code: n ? '100 × 2 / ' + n : '2 / 0 → no valid ratio',
  note: 'The unit error stays at two passengers. A library may use a very small denominator instead, which can produce a very large finite score.',
})

const result = preview(
  4, // Actual passengers · 0–50
)
console.log(result)
```

**Apply** · Reduce passenger traffic to one and then zero. Watch which metric still makes sense. Check for zeros before computing percentage error. Report a unit-based measure and explain any exclusions or alternative denominator.

[Lesson](../guides/lab-ai.md#percentage-error-near-zero) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/percentage-error-near-zero) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/percentage-error-near-zero/SKILL.md) · [↑ Contents](#contents)

## Seasonal naive baselines

<!-- entry: seasonal-naive-baselines -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node seasonal-naive-baselines.mjs
```

**File** · `seasonal-naive-baselines.mjs`

```js
// Seasonal naive baselines
const preview = (n) => {
  const candidates = [
    ['Yesterday', 18],
    ['Last Saturday', 65],
    ['Model', 72],
  ]
    .map(([l, v]) => [l, v, Math.abs(n - v)])
    .sort((a, b) => a[2] - b[2])
  return {
    title:
      'Closest · ' +
      candidates
        .filter((r) => r[2] === candidates[0][2])
        .map((r) => r[0])
        .join(' and '),
    table: [['Method', 'Estimate', 'Miss'], ...candidates],
    note: 'One Saturday illustrates the comparison. A decision needs repeated out-of-sample dates covering different conditions.',
  }
}

const result = preview(
  67, // Saturday visitors · 10–100
)
console.log(result)
```

**Apply** · Change the actual Saturday count and see which prediction was closest. Choose a period from the business calendar. Compare the value one period back against your model on identical forecast dates and horizons.

[Lesson](../guides/lab-ai.md#seasonal-naive-baselines) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/seasonal-naive-baselines) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/seasonal-naive-baselines/SKILL.md) · [↑ Contents](#contents)

## Prediction interval coverage

<!-- entry: prediction-interval-coverage -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node prediction-interval-coverage.mjs
```

**File** · `prediction-interval-coverage.mjs`

```js
// Prediction interval coverage
const preview = (w) => {
  const jobs = [19, 28, 30, 35, 43],
    inside = (x) => Math.abs(x - 30) <= w,
    k = jobs.filter(inside).length
  return {
    title: k + ' of 5 in ' + (30 - w) + '–' + (30 + w) + ' minutes',
    tokens: jobs.map((n) => n + ' min · ' + (inside(n) ? 'inside' : 'outside')),
    metrics: { Coverage: 20 * k + '%', Width: 2 * w + ' min' },
    note: 'Coverage alone rewards very wide ranges. This tiny sample illustrates the arithmetic without establishing a confidence guarantee.',
  }
}

const result = preview(
  5, // Margin · 0–20min
)
console.log(result)
```

**Apply** · Expand the margin on either side of 30. See which jobs now fit the quoted range. Compare both endpoints with each held-out observation. Measure empirical coverage at the stated level and inspect important groups separately.

[Lesson](../guides/lab-ai.md#prediction-interval-coverage) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prediction-interval-coverage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/prediction-interval-coverage/SKILL.md) · [↑ Contents](#contents)

## Quantile loss for uneven consequences

<!-- entry: quantile-loss-for-uneven-consequences -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node quantile-loss-for-uneven-consequences.mjs
```

**File** · `quantile-loss-for-uneven-consequences.mjs`

```js
// Quantile loss for uneven consequences
const preview = (n, p) => {
  const gap = 50 - n,
    q = p / 100
  return {
    title: 'Pinball loss · ' + (gap >= 0 ? gap * q : -gap * (1 - q)).toFixed(2),
    bars: { 'Underestimate weight': p, 'Overestimate weight': 100 - p },
    total: 100,
    unit: '%',
    metrics: { Seats: n, Guests: 50, Shortfall: Math.max(0, gap) },
    note: 'The loss is a scoring rule. Selecting a percentile is a decision about the relative consequences of either error.',
  }
}

const result = preview(
  45, // Chairs · 35–65
  80, // Target percentile · 50–90
)
console.log(result)
```

**Apply** · Move the chair count equally far above and below 50. Then set equal weights. Use pinball loss with a selected quantile between zero and one. Measure held-out coverage alongside the average loss at that quantile.

[Lesson](../guides/lab-ai.md#quantile-loss-for-uneven-consequences) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quantile-loss-for-uneven-consequences) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quantile-loss-for-uneven-consequences/SKILL.md) · [↑ Contents](#contents)
