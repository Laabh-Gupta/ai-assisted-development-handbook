[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Classification decisions

## Contents

[Reading a confusion matrix](#reading-a-confusion-matrix) · [Precision and recall at a threshold](#precision-and-recall-at-a-threshold) · [Detecting misleading accuracy](#detecting-misleading-accuracy) · [F1 as a balance between two rates](#f1-as-a-balance-between-two-rates) · [Macro and weighted averages](#macro-and-weighted-averages) · [Checking probability calibration](#checking-probability-calibration) · [Abstaining on uncertain predictions](#abstaining-on-uncertain-predictions) · [Pairwise intuition for ROC AUC](#pairwise-intuition-for-roc-auc)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Reading a confusion matrix

<!-- entry: reading-a-confusion-matrix -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-a-confusion-matrix.mjs
```

**File** · `reading-a-confusion-matrix.mjs`

```js
// Reading a confusion matrix
const preview = (actual, decision) => {
  const spam = actual === 'Spam',
    flag = decision === 'Flag'
  return {
    title: spam
      ? flag
        ? 'Correct flag'
        : 'Missed spam'
      : flag
        ? 'False alarm'
        : 'Correctly allowed',
    table: [
      ['Actual ↓', 'Flagged', 'Allowed'],
      ['Spam', 2 + Number(spam && flag), 1 + Number(spam && !flag)],
      ['Useful', 1 + Number(!spam && flag), 4 + Number(!spam && !flag)],
    ],
    note: 'Rows are the labels a human confirmed. Columns show the filter’s decisions. The totals include the new comment.',
  }
}

const result = preview(
  "Spam", // Actual comment · Spam / Useful
  "Flag", // Decision · Flag / Allow
)
console.log(result)
```

**Apply** · Change the ninth comment’s actual label and the filter’s decision. Watch which cell grows. Fix the positive label and label both axes. Count each actual and predicted pair once before computing rates.

[Lesson](../guides/lab-ai.md#reading-a-confusion-matrix) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-a-confusion-matrix) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-a-confusion-matrix/SKILL.md) · [↑ Contents](#contents)

## Precision and recall at a threshold

<!-- entry: precision-and-recall-at-a-threshold -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node precision-and-recall-at-a-threshold.mjs
```

**File** · `precision-and-recall-at-a-threshold.mjs`

```js
// Precision and recall at a threshold
const preview = (cut) => {
  const a = [
      [95, true],
      [83, true],
      [73, false],
      [61, true],
      [39, false],
      [20, true],
    ],
    kept = a.filter(([s]) => s >= cut),
    hits = kept.filter(([, b]) => b).length
  return {
    title: hits + ' of 4 birds found',
    tokens: kept.map(([s, b]) => s + ' · ' + (b ? 'Bird' : 'Leaf')),
    bars: { Precision: Math.round((100 * hits) / kept.length), Recall: 25 * hits },
    unit: '%',
    total: 100,
    note:
      'The review list contains ' +
      kept.length +
      ' pictures. Precision uses that list as the denominator. Recall always uses all four birds.',
  }
}

const result = preview(
  40, // Minimum score · 10–90
)
console.log(result)
```

**Apply** · Raise the cutoff from 40 to 80 and follow the images kept for review. Sweep the decision threshold over validation scores. Compare precision and recall against the cost of missed items and unnecessary reviews.

[Lesson](../guides/lab-ai.md#precision-and-recall-at-a-threshold) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/precision-and-recall-at-a-threshold) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/precision-and-recall-at-a-threshold/SKILL.md) · [↑ Contents](#contents)

## Detecting misleading accuracy

<!-- entry: detecting-misleading-accuracy -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node detecting-misleading-accuracy.mjs
```

**File** · `detecting-misleading-accuracy.mjs`

```js
// Detecting misleading accuracy
const preview = (n) => ({
  title: 100 - n + '% accurate · ' + n + ' missed',
  bars: {
    'Overall accuracy': 100 - n,
    'Intact recall': 100,
    'Damage recall': 0,
    'Balanced accuracy': 50,
  },
  unit: '%',
  total: 100,
  note: 'Balanced accuracy averages the recall of the two classes. Every damaged parcel still needs a better decision.',
})

const result = preview(
  8, // Damaged parcels · 1–40
)
console.log(result)
```

**Apply** · Lower the number of damaged parcels. Compare the apparent accuracy with detection. Start with a simple majority prediction. Compare recall per class and balanced accuracy before accepting overall accuracy as a useful measure.

[Lesson](../guides/lab-ai.md#detecting-misleading-accuracy) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/detecting-misleading-accuracy) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/detecting-misleading-accuracy/SKILL.md) · [↑ Contents](#contents)

## F1 as a balance between two rates

<!-- entry: f1-as-a-balance-between-two-rates -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node f1-as-a-balance-between-two-rates.mjs
```

**File** · `f1-as-a-balance-between-two-rates.mjs`

```js
// F1 as a balance between two rates
const preview = (t, f) => {
  const p = t / (t + f),
    r = t / 10
  return {
    title: 'F1 · ' + ((200 * t) / (10 + t + f)).toFixed(1) + '%',
    code: '2 × ' + t + ' / (2 × ' + t + ' + ' + f + ' + ' + (10 - t) + ')',
    metrics: {
      Precision: (100 * p).toFixed(1) + '%',
      Recall: (100 * r).toFixed(1) + '%',
      Missed: 10 - t,
    },
    note: 'The formula counts each good tag twice and includes both kinds of error once.',
  }
}

const result = preview(
  5, // Correct tags · 1–10
  0, // False tags · 0–10
)
console.log(result)
```

**Apply** · Adjust correct tags and false tags. Compare the F1 score with the two rates. Compute F1 from the underlying match, miss and false-alarm counts. State your convention if there are no true or predicted matches.

[Lesson](../guides/lab-ai.md#f1-as-a-balance-between-two-rates) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/f1-as-a-balance-between-two-rates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/f1-as-a-balance-between-two-rates/SKILL.md) · [↑ Contents](#contents)

## Macro and weighted averages

<!-- entry: macro-and-weighted-averages -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node macro-and-weighted-averages.mjs
```

**File** · `macro-and-weighted-averages.mjs`

```js
// Macro and weighted averages
const preview = (n) => ({
  title: 'Weighted recall · ' + ((100 * (n + 5)) / (n + 10)).toFixed(1) + '%',
  table: [
    ['Class', 'Correct', 'Recall'],
    ['Books', n + ' / ' + n, '100%'],
    ['Maps', '5 / 10', '50%'],
  ],
  metrics: { 'Macro recall': '75%', 'Map share': (1000 / (n + 10)).toFixed(1) + '%' },
  note: 'A macro average gives one vote to each category. A weighted average gives more influence to the busier one.',
})

const result = preview(
  90, // Book requests · 10–190
)
console.log(result)
```

**Apply** · Increase the number of book requests, leaving the two success rates untouched. Compute the score for each label first. Report its sample count alongside macro and support-weighted summaries.

[Lesson](../guides/lab-ai.md#macro-and-weighted-averages) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/macro-and-weighted-averages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/macro-and-weighted-averages/SKILL.md) · [↑ Contents](#contents)

## Checking probability calibration

<!-- entry: checking-probability-calibration -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-probability-calibration.mjs
```

**File** · `checking-probability-calibration.mjs`

```js
// Checking probability calibration
const preview = (n) => ({
  title:
    n === 80
      ? 'This band agrees'
      : Math.abs(n - 80) + ' points ' + (n < 80 ? 'too high' : 'too low'),
  bars: { Predicted: 80, Observed: n },
  total: 100,
  unit: '%',
  note: 'These are 100 observations in a single band. Review other bands and sampling uncertainty before changing the model.',
})

const result = preview(
  60, // On-time deliveries · 20–100
)
console.log(result)
```

**Apply** · Slide the actual number of on-time deliveries above and below 80. Group held-out predictions into probability bands. Compare the mean prediction with the observed frequency and report the number in each band.

[Lesson](../guides/lab-ai.md#checking-probability-calibration) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-probability-calibration) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-probability-calibration/SKILL.md) · [↑ Contents](#contents)

## Abstaining on uncertain predictions

<!-- entry: abstaining-on-uncertain-predictions -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node abstaining-on-uncertain-predictions.mjs
```

**File** · `abstaining-on-uncertain-predictions.mjs`

```js
// Abstaining on uncertain predictions
const preview = (min) => {
  const entries = [
      [98, true],
      [92, true],
      [85, false],
      [79, true],
      [65, false],
      [52, true],
    ],
    auto = entries.filter(([n]) => n >= min)
  return {
    title: 6 - auto.length + ' recordings need review',
    slices: { Automatic: auto.length, Review: 6 - auto.length },
    metrics: {
      Coverage: ((100 * auto.length) / 6).toFixed(0) + '%',
      'Errors accepted': auto.filter(([, ok]) => !ok).length,
    },
    note: 'The example uses known answers to count mistakes. A real queue needs a reviewer and a way to record corrections.',
  }
}

const result = preview(
  70, // Confidence floor · 50–95
)
console.log(result)
```

**Apply** · Raise the confidence requirement and inspect the size of the review queue. Select an abstention threshold on validation data. Track coverage, errors on accepted cases and review capacity together.

[Lesson](../guides/lab-ai.md#abstaining-on-uncertain-predictions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/abstaining-on-uncertain-predictions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/abstaining-on-uncertain-predictions/SKILL.md) · [↑ Contents](#contents)

## Pairwise intuition for ROC AUC

<!-- entry: pairwise-intuition-for-roc-auc -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node pairwise-intuition-for-roc-auc.mjs
```

**File** · `pairwise-intuition-for-roc-auc.mjs`

```js
// Pairwise intuition for ROC AUC
const preview = (s) => {
  const pairs = [90, s].flatMap((x) => [50, 20].map((y) => [x, y, x === y ? 0.5 : x > y ? 1 : 0]))
  const earned = pairs.reduce((a, p) => a + p[2], 0)
  return {
    title: 'AUC · ' + (earned / 4).toFixed(3),
    table: [['Saved', 'Skipped', 'Credit'], ...pairs],
    note:
      earned +
      ' points across four pairs. A ranking score alone cannot tell you where to set the decision threshold.',
  }
}

const result = preview(
  30, // Second saved score · 0–100
)
console.log(result)
```

**Apply** · Change one saved track’s score until it ties a skipped track. Inspect every comparison. Compare all positive-negative pairs in this small demonstration. For a full dataset use a tested ROC AUC implementation on continuous scores.

[Lesson](../guides/lab-ai.md#pairwise-intuition-for-roc-auc) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pairwise-intuition-for-roc-auc) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pairwise-intuition-for-roc-auc/SKILL.md) · [↑ Contents](#contents)
