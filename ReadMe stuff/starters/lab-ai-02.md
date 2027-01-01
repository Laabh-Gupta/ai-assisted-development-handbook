[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Validation and data splits

## Contents

[Reserving a final test set](#reserving-a-final-test-set) · [Stratifying a split by label](#stratifying-a-split-by-label) · [Keeping related samples together](#keeping-related-samples-together) · [Rolling forecast validation](#rolling-forecast-validation) · [Fitting preprocessing inside a fold](#fitting-preprocessing-inside-a-fold) · [Interpreting scores across folds](#interpreting-scores-across-folds) · [Learning curves and data needs](#learning-curves-and-data-needs) · [Deduplicating before evaluation](#deduplicating-before-evaluation)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Reserving a final test set

<!-- entry: reserving-a-final-test-set -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reserving-a-final-test-set.mjs
```

**File** · `reserving-a-final-test-set.mjs`

```js
// Reserving a final test set
const preview = (p, source) => ({
  title: source === 'Test' ? 'Test cards influenced the choice' : 'Final test remains untouched',
  slices: { Training: 450 - 5 * p, Validation: 50, Test: 5 * p },
  note:
    'Keep ' +
    5 * p +
    ' cards sealed until evaluation. If they repeatedly influence decisions, arrange a fresh independent assessment.',
})

const result = preview(
  20, // Test share · 10–30%
  "Validation", // Choose settings on · Validation / Test
)
console.log(result)
```

**Apply** · Adjust the amount held back and switch where the team compares designs. Split by stable example IDs. Tune using the validation split, freeze your choices and use the reserved set for final reporting.

[Lesson](../guides/lab-ai.md#reserving-a-final-test-set) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reserving-a-final-test-set) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reserving-a-final-test-set/SKILL.md) · [↑ Contents](#contents)

## Stratifying a split by label

<!-- entry: stratifying-a-split-by-label -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node stratifying-a-split-by-label.mjs
```

**File** · `stratifying-a-split-by-label.mjs`

```js
// Stratifying a split by label
const preview = (policy, n) => {
  const w = policy === 'Stratified' ? n / 10 : 0
  return {
    title: w + ' test whistles',
    table: [
      ['Split', 'Whistles', 'Other'],
      ['Train', 10 - w, 90 - n + w],
      ['Test', w, n - w],
    ],
    note: w
      ? 'Both groups keep the original one-in-ten proportion.'
      : 'This is one possible random draw. With no whistles, the test cannot tell you how many whistles would be missed.',
  }
}

const result = preview(
  "Unlucky draw", // Sampling · Unlucky draw / Stratified
  20, // Test clips · 10–40
)
console.log(result)
```

**Apply** · Compare a possible unlucky sample with a proportionate split. Change the number of test clips. Use a stratified split where feasible and check class counts afterwards. Prefer time or group constraints when those better represent future use.

[Lesson](../guides/lab-ai.md#stratifying-a-split-by-label) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stratifying-a-split-by-label) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stratifying-a-split-by-label/SKILL.md) · [↑ Contents](#contents)

## Keeping related samples together

<!-- entry: keeping-related-samples-together -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node keeping-related-samples-together.mjs
```

**File** · `keeping-related-samples-together.mjs`

```js
// Keeping related samples together
const preview = (by) => {
  const grouped = by === 'Mug'
  return {
    title: grouped ? 'No shared mugs' : 'Two mugs appear on both sides',
    table: [
      ['Mug', 'Train', 'Test'],
      ['Blue', grouped ? 'Both views' : 'Front', grouped ? '—' : 'Back'],
      ['Sand', grouped ? '—' : 'Front', grouped ? 'Both views' : 'Back'],
    ],
    code: 'assert set(train.mug_id).isdisjoint(test.mug_id)',
    note: 'The right unit for splitting is the object you need to recognise for the first time.',
  }
}

const result = preview(
  "Photo", // Split by · Photo / Mug
)
console.log(result)
```

**Apply** · Switch from splitting by photo to splitting by mug. Follow the blue mug through the rows. Pass a stable object identifier to a grouped splitter such as GroupKFold. Check for shared IDs before fitting a model.

[Lesson](../guides/lab-ai.md#keeping-related-samples-together) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-related-samples-together) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-related-samples-together/SKILL.md) · [↑ Contents](#contents)

## Rolling forecast validation

<!-- entry: rolling-forecast-validation -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node rolling-forecast-validation.mjs
```

**File** · `rolling-forecast-validation.mjs`

```js
// Rolling forecast validation
const preview = (w, g) => {
  const t = w + (g ? 2 : 1)
  return {
    title: 'Forecast weeks ' + t + ' and ' + (t + 1),
    trail: ['Train 1–' + w, ...(g ? ['Wait ' + (w + 1)] : []), 'Test ' + t + '–' + (t + 1)],
    tokens: Array.from(
      { length: 12 },
      (_, i) =>
        'W' + (i + 1) + ' · ' + (i < w ? 'fit' : i < t - 1 ? 'gap' : i <= t ? 'test' : 'later'),
    ),
    note: 'The later weeks stay out of this round. Moving forward extends the training history.',
  }
}

const result = preview(
  5, // Last training week · 4–9
  false, // Wait one week
)
console.log(result)
```

**Apply** · Move to a later round and add a delay for data still being checked. Use ordered folds with an expanding training window. Allow a gap when recent labels would still be unavailable at prediction time.

[Lesson](../guides/lab-ai.md#rolling-forecast-validation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rolling-forecast-validation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rolling-forecast-validation/SKILL.md) · [↑ Contents](#contents)

## Fitting preprocessing inside a fold

<!-- entry: fitting-preprocessing-inside-a-fold -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node fitting-preprocessing-inside-a-fold.mjs
```

**File** · `fitting-preprocessing-inside-a-fold.mjs`

```js
// Fitting preprocessing inside a fold
const preview = (which, x) => {
  const mean = which === 'All rows' ? (12 + x) / 4 : 4
  return {
    title: 'Centred training value · ' + (4 - mean),
    metrics: { 'Fitted average': mean, 'Test input': x },
    before: '2, 4, 6',
    after: [2, 4, 6].map((y) => y - mean).join(', '),
    note:
      which === 'All rows'
        ? 'The held-out value is changing the training inputs.'
        : 'The fitting step is isolated. A new measurement can be transformed using this same mean.',
  }
}

const result = preview(
  "All rows", // Fit average on · All rows / Training only
  28, // Held-out value · 8–60
)
console.log(result)
```

**Apply** · Include the held-out row, then enlarge it. Inspect what happens to the centred training row. Place learned transformations inside a pipeline fitted for each fold. Run transform alone on the validation rows.

[Lesson](../guides/lab-ai.md#fitting-preprocessing-inside-a-fold) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/fitting-preprocessing-inside-a-fold) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/fitting-preprocessing-inside-a-fold/SKILL.md) · [↑ Contents](#contents)

## Interpreting scores across folds

<!-- entry: interpreting-scores-across-folds -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node interpreting-scores-across-folds.mjs
```

**File** · `interpreting-scores-across-folds.mjs`

```js
// Interpreting scores across folds
const preview = (name) => {
  const xs = name === 'Steady' ? [78, 80, 80, 82] : [60, 70, 90, 100]
  return {
    title: 'Mean 80% · ' + (Math.max(...xs) - Math.min(...xs)) + ' point range',
    bars: xs.map((v, i) => ['Fold ' + (i + 1), v]),
    total: 100,
    unit: '%',
    note:
      'The weakest fold scored ' +
      Math.min(...xs) +
      '%. Inspect its handwriting styles and label quality before blaming the model.',
  }
}

const result = preview(
  "Steady", // Reader · Steady / Uneven
)
console.log(result)
```

**Apply** · Compare the readers and inspect the lowest score and the gap between high and low. Evaluate candidates on the same folds and report per-fold metrics with the mean and spread. Inspect unusual groups before drawing conclusions.

[Lesson](../guides/lab-ai.md#interpreting-scores-across-folds) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-scores-across-folds) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-scores-across-folds/SKILL.md) · [↑ Contents](#contents)

## Learning curves and data needs

<!-- entry: learning-curves-and-data-needs -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node learning-curves-and-data-needs.mjs
```

**File** · `learning-curves-and-data-needs.mjs`

```js
// Learning curves and data needs
const preview = (mode) => {
  const good = mode === 'Closing gap',
    train = good ? [99, 97, 96, 94] : [62, 62, 61, 61],
    valid = good ? [62, 72, 81, 89] : [58, 59, 59, 60]
  return {
    title: good ? 'Validation gained 27 points' : 'Validation gained 2 points',
    table: [
      ['Photos', 'Train %', 'Validation %'],
      ...[100, 200, 400, 800].map((n, i) => [n, train[i], valid[i]]),
    ],
    series: valid,
    note: good
      ? 'More examples are helping in these trials. Run another measured batch before committing to a large collection.'
      : 'More of the same may offer little. Review features, labels and model capacity first.',
  }
}

const result = preview(
  "Closing gap", // Pattern · Closing gap / Flat scores
)
console.log(result)
```

**Apply** · Select a curve pattern and inspect the score change from 100 to 800 pictures. Fit the same pipeline on increasing training subsets. Repeat splits and compare both scores on the same metric with uncertainty bands.

[Lesson](../guides/lab-ai.md#learning-curves-and-data-needs) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/learning-curves-and-data-needs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/learning-curves-and-data-needs/SKILL.md) · [↑ Contents](#contents)

## Deduplicating before evaluation

<!-- entry: deduplicating-before-evaluation -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node deduplicating-before-evaluation.mjs
```

**File** · `deduplicating-before-evaluation.mjs`

```js
// Deduplicating before evaluation
const preview = (m, kind) => {
  const left = 'Warm soup',
    right = kind === 'Same words' ? '  WARM   soup ' : 'Cold soup',
    norm = (s) => (m === 'Exact' ? s : s.trim().replace(/\s+/g, ' ').toLowerCase()),
    match = norm(left) === norm(right)
  return {
    title: match ? 'Review this possible duplicate' : 'No match under this rule',
    before: JSON.stringify(left) + ' ↔ ' + JSON.stringify(right),
    after: JSON.stringify(norm(left)) + ' ↔ ' + JSON.stringify(norm(right)),
    note: 'Keep the original strings. A formatting match is a reason to inspect a pair, especially when case carries meaning.',
  }
}

const result = preview(
  "Exact", // Comparison · Exact / Clean spacing and case
  "Same words", // Test review · Same words / Different adjective
)
console.log(result)
```

**Apply** · Switch on formatting cleanup and compare the training review with the selected test review. Normalise only formatting that is irrelevant to the task. Group confirmed duplicates under one split key while retaining raw text for audit.

[Lesson](../guides/lab-ai.md#deduplicating-before-evaluation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deduplicating-before-evaluation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deduplicating-before-evaluation/SKILL.md) · [↑ Contents](#contents)
