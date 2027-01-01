[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Data preparation for learning

## Contents

[Standardising a numeric feature](#standardising-a-numeric-feature) · [Min-max scaling beyond the training range](#min-max-scaling-beyond-the-training-range) · [Median imputation for missing measurements](#median-imputation-for-missing-measurements) · [One-hot encoding with unseen categories](#one-hot-encoding-with-unseen-categories) · [Ordinal encoding for ordered labels](#ordinal-encoding-for-ordered-labels) · [Encoding time on a circle](#encoding-time-on-a-circle) · [Log transforms for skewed counts](#log-transforms-for-skewed-counts) · [Bucket boundaries for continuous values](#bucket-boundaries-for-continuous-values)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Standardising a numeric feature

<!-- entry: standardising-a-numeric-feature -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node standardising-a-numeric-feature.mjs
```

**File** · `standardising-a-numeric-feature.mjs`

```js
// Standardising a numeric feature
const preview = (x, s) => ({
  title: ((x - 60) / Number(s)).toFixed(1) + ' standard deviations',
  code: '(' + x + ' − 60) / ' + s,
  metrics: { Reading: x, Average: 60, Spread: s },
  note:
    x < 60
      ? 'A negative score means the reading is below the training average.'
      : x === 60
        ? 'This is exactly the training average.'
        : 'A tighter spread makes this same difference stand out more.',
})

const result = preview(
  70, // Humidity · 30–90
  "5", // Training spread · 5 / 10
)
console.log(result)
```

**Apply** · Move the humidity slider below and above the average. Change the typical spread. Fit StandardScaler on the training split and reuse it for new samples. Treat a feature with zero spread as a special case.

[Lesson](../guides/lab-ai.md#standardising-a-numeric-feature) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/standardising-a-numeric-feature) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/standardising-a-numeric-feature/SKILL.md) · [↑ Contents](#contents)

## Min-max scaling beyond the training range

<!-- entry: min-max-scaling-beyond-the-training-range -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node min-max-scaling-beyond-the-training-range.mjs
```

**File** · `min-max-scaling-beyond-the-training-range.mjs`

```js
// Min-max scaling beyond the training range
const preview = (w, clip) => {
  const raw = (w - 2) / 10
  return {
    title: 'Model input · ' + (clip ? Math.min(1, Math.max(0, raw)) : raw),
    before: 'Training range 2–12',
    after: 'New parcel ' + w,
    metrics: { Unclipped: raw, 'Beyond range': w > 12 || w < 2 ? 'Yes' : 'No' },
    note: clip
      ? 'The limit hides how far an unusual parcel falls beyond either end.'
      : 'The training range is fixed even when a new point lies outside it.',
  }
}

const result = preview(
  15, // Parcel weight · 0–20
  false, // Clip result
)
console.log(result)
```

**Apply** · Increase the weight beyond twelve and toggle clipping to compare the two results. Store training bounds with the model. If the next step requires a bounded number, clip explicitly and record how often this happens.

[Lesson](../guides/lab-ai.md#min-max-scaling-beyond-the-training-range) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/min-max-scaling-beyond-the-training-range) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/min-max-scaling-beyond-the-training-range/SKILL.md) · [↑ Contents](#contents)

## Median imputation for missing measurements

<!-- entry: median-imputation-for-missing-measurements -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node median-imputation-for-missing-measurements.mjs
```

**File** · `median-imputation-for-missing-measurements.mjs`

```js
// Median imputation for missing measurements
const preview = (n, mode) => ({
  title: 'Stored count · ' + (mode === 'Missing' ? 4 : 0),
  tokens: ['1', '2', '4', '6', String(n)],
  metrics: { Median: 4, Mean: ((13 + n) / 5).toFixed(1) },
  note:
    mode === 'Missing'
      ? 'Four is the middle observed count even when the largest value changes.'
      : 'The counter was working and recorded no bikes. That is valid evidence.',
})

const result = preview(
  20, // Last training count · 6–100
  "Missing", // New entry · Missing / Recorded zero
)
console.log(result)
```

**Apply** · Raise the last training reading and compare the fill values. Try a recorded zero. Compute the median only from observed training values and apply it to missing input. Define a fallback if the entire training column is absent.

[Lesson](../guides/lab-ai.md#median-imputation-for-missing-measurements) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/median-imputation-for-missing-measurements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/median-imputation-for-missing-measurements/SKILL.md) · [↑ Contents](#contents)

## One-hot encoding with unseen categories

<!-- entry: one-hot-encoding-with-unseen-categories -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node one-hot-encoding-with-unseen-categories.mjs
```

**File** · `one-hot-encoding-with-unseen-categories.mjs`

```js
// One-hot encoding with unseen categories
const preview = (c) => {
  const known = ['Blue', 'Gold', 'Red']
  return {
    title: known.includes(c) ? c + ' activates one column' : 'Unseen label · all off',
    table: [known, known.map((k) => Number(k === c))],
    code: "OneHotEncoder(handle_unknown='ignore')",
    note: 'No baseline column is dropped here. The column names and order come from the fitted encoder.',
  }
}

const result = preview(
  "Blue", // Colour · Blue / Gold / Red / Teal
)
console.log(result)
```

**Apply** · Choose a known colour, then teal, and compare which columns switch on. Fit OneHotEncoder on training labels. For handle_unknown set to ignore, monitor all-zero groups and avoid confusing them with a dropped baseline.

[Lesson](../guides/lab-ai.md#one-hot-encoding-with-unseen-categories) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/one-hot-encoding-with-unseen-categories) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/one-hot-encoding-with-unseen-categories/SKILL.md) · [↑ Contents](#contents)

## Ordinal encoding for ordered labels

<!-- entry: ordinal-encoding-for-ordered-labels -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node ordinal-encoding-for-ordered-labels.mjs
```

**File** · `ordinal-encoding-for-ordered-labels.mjs`

```js
// Ordinal encoding for ordered labels
const preview = (name, order) => {
  const labels = ['Beginner', 'Intermediate', 'Advanced']
  if (order === 'Alphabetical') labels.sort()
  return {
    title: name + ' → ' + labels.indexOf(name),
    trail: labels.map((s, i) => i + ' · ' + s),
    note:
      order === 'Course order'
        ? 'The ranking follows the course. The effort between neighbouring levels may still differ.'
        : 'Alphabetical sorting puts Advanced first and changes the meaning of the numbers.',
  }
}

const result = preview(
  "Beginner", // Level · Beginner / Intermediate / Advanced
  "Course order", // Ordering · Course order / Alphabetical
)
console.log(result)
```

**Apply** · Change the level, then sort it by name and compare the assigned value. Pass an explicit category order to OrdinalEncoder. Test unknown levels and avoid assuming equal numerical spacing unless the model needs that assumption.

[Lesson](../guides/lab-ai.md#ordinal-encoding-for-ordered-labels) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ordinal-encoding-for-ordered-labels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ordinal-encoding-for-ordered-labels/SKILL.md) · [↑ Contents](#contents)

## Encoding time on a circle

<!-- entry: encoding-time-on-a-circle -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `encoding-time-on-a-circle.jsx`

```jsx
export const renderExample = ([h]) => {
  const a = (h * Math.PI) / 12,
    x = Math.sin(a),
    y = Math.cos(a)
  return (
    <div className="w-paper">
      <div className="w-line">
        <b>{String(h).padStart(2, '0')}:00</b>
        <span className="w-chip">{Math.min(h, 24 - h)} h from midnight</span>
      </div>
      <svg viewBox="0 0 260 200" role="img" aria-label={'Clock showing ' + h + ' hours'}>
        <circle cx="130" cy="99" r="74" fill="var(--wt)" stroke="var(--wc)" />
        {[0, 6, 12, 18].map((n) => (
          <text
            key={n}
            x={130 + 89 * Math.sin((n * Math.PI) / 12)}
            y={104 - 89 * Math.cos((n * Math.PI) / 12)}
            fontSize="13"
            textAnchor="middle"
            fill="currentColor"
          >
            {n}
          </text>
        ))}
        <line
          x1="130"
          y1="99"
          x2={130 + 74 * x}
          y2={99 - 74 * y}
          stroke="var(--wc)"
          strokeWidth="3"
        />
        <circle cx={130 + 74 * x} cy={99 - 74 * y} r="6" fill="var(--wc)" />
      </svg>
      <div className="w-line">
        <code>sin {x.toFixed(2)}</code>
        <code>cos {y.toFixed(2)}</code>
      </div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './encoding-time-on-a-circle.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([1])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Start hour"} <input type="range" min={0} max={23} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Choose a start hour near midnight, then try midday and compare the distance. Map each hour to sine and cosine of two times pi times the hour divided by 24. Store both coordinates so opposite times remain distinguishable.

[Lesson](../guides/lab-ai.md#encoding-time-on-a-circle) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/encoding-time-on-a-circle) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/encoding-time-on-a-circle/SKILL.md) · [↑ Contents](#contents)

## Log transforms for skewed counts

<!-- entry: log-transforms-for-skewed-counts -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node log-transforms-for-skewed-counts.mjs
```

**File** · `log-transforms-for-skewed-counts.mjs`

```js
// Log transforms for skewed counts
const preview = (s, n) => {
  const f = (x) => (s === 'Raw' ? x : Number(Math.log1p(x).toFixed(3)))
  return {
    title: s === 'Raw' ? 'View counts' : 'Natural log of one plus views',
    bars: { Debut: f(0), Small: f(10), Medium: f(90), Large: f(n) },
    note:
      'The largest clip has ' +
      n +
      ' views. Compression changes the distance between clips while retaining their order.',
  }
}

const result = preview(
  "Raw", // Scale · Raw / Log one plus
  2200, // Largest channel · 100–10000
)
console.log(result)
```

**Apply** · Switch to the logarithmic scale, then adjust the largest channel. Use log1p for nonnegative counts to keep zero defined. Retain units and use expm1 if a transformed quantity needs conversion back.

[Lesson](../guides/lab-ai.md#log-transforms-for-skewed-counts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/log-transforms-for-skewed-counts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/log-transforms-for-skewed-counts/SKILL.md) · [↑ Contents](#contents)

## Bucket boundaries for continuous values

<!-- entry: bucket-boundaries-for-continuous-values -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node bucket-boundaries-for-continuous-values.mjs
```

**File** · `bucket-boundaries-for-continuous-values.mjs`

```js
// Bucket boundaries for continuous values
const preview = (m, c) => ({
  title: m + ' min · ' + (m < c ? 'Short' : m < 30 ? 'Regular' : 'Long'),
  table: [
    ['Label', 'Minutes', 'Match'],
    ['Short', '0 to ' + (c - 1), m < c ? 'Yes' : '—'],
    ['Regular', c + ' to 29', m >= c && m < 30 ? 'Yes' : '—'],
    ['Long', '30 or more', m >= 30 ? 'Yes' : '—'],
  ],
  note: 'This example uses whole minutes. Every value in the controls matches exactly one interval.',
})

const result = preview(
  9, // Session minutes · 0–45
  10, // First cut · 5–20
)
console.log(result)
```

**Apply** · Move through minute nine, ten and eleven. Then shift the first cut point. Store ordered cut points. Use a consistent search rule in training and serving and test values on either side of each boundary.

[Lesson](../guides/lab-ai.md#bucket-boundaries-for-continuous-values) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bucket-boundaries-for-continuous-values) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bucket-boundaries-for-continuous-values/SKILL.md) · [↑ Contents](#contents)
