[All examples](README.md) · [Chapter](../guides/lab-tools.md)

# Planning and delivery

## Contents

[Setting a work-in-progress limit](#setting-a-work-in-progress-limit) · [Defining when a task starts and finishes](#defining-when-a-task-starts-and-finishes) · [Inspecting ageing work items](#inspecting-ageing-work-items) · [Measuring throughput by finish date](#measuring-throughput-by-finish-date) · [Estimating delivery from completed work](#estimating-delivery-from-completed-work) · [Tracking blocked time within a task](#tracking-blocked-time-within-a-task) · [Spotting a growing review queue](#spotting-a-growing-review-queue) · [Making a pull policy explicit](#making-a-pull-policy-explicit)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Setting a work-in-progress limit

<!-- entry: setting-a-work-in-progress-limit -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `setting-a-work-in-progress-limit.jsx`

```jsx
export const renderExample = ([limit, r]) => {
  const n = 2 + r
  return (
    <div className="w-paper">
      <div className="w-line">
        <b>
          {n} active · limit {limit}
        </b>
        <span className="w-chip">{n < limit ? 'Space available' : 'Help finish'}</span>
      </div>
      <div className="w-grid">
        {[
          ['Building', 2],
          ['Review', r],
        ].map(([label, count]) => (
          <div key={label} className="w-inset">
            <b>{label}</b>
            {Array.from({ length: count }, (_, i) => (
              <div className="w-card" key={i}>
                {label === 'Building'
                  ? ['Map', 'Editor'][i]
                  : ['Checkout', 'Menu', 'Search', 'Export'][i]}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="w-note">
        {n < limit
          ? limit - n + ' openings remain.'
          : 'Review an existing item before taking another.'}
      </p>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './setting-a-work-in-progress-limit.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([3,1])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Work limit"} <input type="range" min={2} max={6} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"In review"} <input type="range" min={0} max={4} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Change the limit and the number of reviews. Check whether another change fits. Define which columns count as started but unfinished and agree a limit. Count waiting and blocked work within that boundary before pulling another item.

[Lesson](../guides/lab-tools.md#setting-a-work-in-progress-limit) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/setting-a-work-in-progress-limit) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/setting-a-work-in-progress-limit/SKILL.md) · [↑ Contents](#contents)

## Defining when a task starts and finishes

<!-- entry: defining-when-a-task-starts-and-finishes -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node defining-when-a-task-starts-and-finishes.mjs
```

**File** · `defining-when-a-task-starts-and-finishes.mjs`

```js
// Defining when a task starts and finishes
const preview = (s) => ({
  title: 10 - s + ' days in progress',
  trail: ['Requested · 1', 'Started · ' + s, 'Shipped · 10'],
  bars: { 'Request to delivery': 9, 'Start to delivery': 10 - s, 'Before start': s - 1 },
  unit: ' days',
  note: 'Each event occurs at the same hour of its day. Moving the start changes the measured cycle while the requester still waits nine days.',
})

const result = preview(
  4, // Work begins on day · 1–9
)
console.log(result)
```

**Apply** · Move the start of active work and compare the two clocks. Write down the start and finish policies, keep event timestamps and use a consistent calendar. Report customer lead time separately from cycle time.

[Lesson](../guides/lab-tools.md#defining-when-a-task-starts-and-finishes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/defining-when-a-task-starts-and-finishes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/defining-when-a-task-starts-and-finishes/SKILL.md) · [↑ Contents](#contents)

## Inspecting ageing work items

<!-- entry: inspecting-ageing-work-items -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node inspecting-ageing-work-items.mjs
```

**File** · `inspecting-ageing-work-items.mjs`

```js
// Inspecting ageing work items
const preview = (day) => {
  const open = [
    ['Article', 2],
    ['Fact check', 6],
  ].map(([n, d]) => [n, day - d])
  return {
    title: open.filter(([, age]) => age > 5).length + ' open items over five days',
    bars: open,
    unit: ' days',
    log: ['Article started day 2', 'Illustration finished day 7', 'Fact check started day 6'],
    note: 'Only unfinished items appear in the age chart. Five days is a local review threshold for this exercise.',
  }
}

const result = preview(
  9, // Current day · 7–15
)
console.log(result)
```

**Apply** · Advance the current day and inspect which open items exceed five days. For each unfinished item compute current time minus start time. Display age beside a historical expectation and investigate the oldest items with the team.

[Lesson](../guides/lab-tools.md#inspecting-ageing-work-items) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-ageing-work-items) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-ageing-work-items/SKILL.md) · [↑ Contents](#contents)

## Measuring throughput by finish date

<!-- entry: measuring-throughput-by-finish-date -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node measuring-throughput-by-finish-date.mjs
```

**File** · `measuring-throughput-by-finish-date.mjs`

```js
// Measuring throughput by finish date
const preview = (s) => {
  const dates = [1, 3, 3, 7, 8, 10, 14],
    days = Array.from({ length: 7 }, (_, i) => s + i),
    xs = days.map((d) => dates.filter((x) => x === d).length)
  return {
    title: xs.reduce((a, b) => a + b, 0) + ' items finished',
    bars: days.map((d, i) => ['Day ' + d, xs[i]]),
    note: 'A day can contain several completions. This count measures delivered items, so inspect item sizes before drawing conclusions about effort.',
  }
}

const result = preview(
  1, // First day · 1–8
)
console.log(result)
```

**Apply** · Move the seven-day window and track which deliveries enter or leave the count. Choose a fixed time window and count distinct completions using the agreed definition of done. Review changes in work size before comparing periods.

[Lesson](../guides/lab-tools.md#measuring-throughput-by-finish-date) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/measuring-throughput-by-finish-date) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/measuring-throughput-by-finish-date/SKILL.md) · [↑ Contents](#contents)

## Estimating delivery from completed work

<!-- entry: estimating-delivery-from-completed-work -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-delivery-from-completed-work.mjs
```

**File** · `estimating-delivery-from-completed-work.mjs`

```js
// Estimating delivery from completed work
const preview = (p) => {
  const a = [2, 3, 3, 4, 4, 5, 6, 7, 10, 15],
    i = p / 10 - 1
  return {
    title: p + '% finished in ' + a[i] + ' days or less',
    tokens: a.map((n, j) => (j === i ? '→ ' : '') + n + 'd'),
    code: 'Nearest rank · ' + (i + 1) + ' of 10',
    note: 'These ten past observations illustrate a forecast. Future work may differ and the sample is small.',
  }
}

const result = preview(
  80, // Desired coverage · 50–100%
)
console.log(result)
```

**Apply** · Raise the desired coverage and observe how the estimated delivery time changes. Use a consistent set of completed tasks and document the percentile convention. Pair the elapsed time with an estimated probability and revisit the forecast as work changes.

[Lesson](../guides/lab-tools.md#estimating-delivery-from-completed-work) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-delivery-from-completed-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-delivery-from-completed-work/SKILL.md) · [↑ Contents](#contents)

## Tracking blocked time within a task

<!-- entry: tracking-blocked-time-within-a-task -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node tracking-blocked-time-within-a-task.mjs
```

**File** · `tracking-blocked-time-within-a-task.mjs`

```js
// Tracking blocked time within a task
const preview = (start) => {
  const overlap = Math.max(0, Math.min(5, start + 3) - Math.max(2, start)),
    blocked = 6 - overlap
  return {
    title: blocked + ' of 8 days blocked',
    slices: { Blocked: blocked, 'Other time': 8 - blocked },
    metrics: { 'Separate sums': 6, Overlap: overlap },
    table: [
      ['Wait', 'Starts', 'Ends'],
      ['Art', 2, 5],
      ['Approval', start, start + 3],
    ],
    note: 'Each interval includes its start and stops at its end. Subtract the overlap once to count each waiting day only once.',
  }
}

const result = preview(
  3, // Approval starts · 0–5
)
console.log(result)
```

**Apply** · Move the approval interval into the artwork wait and compare naive and combined waiting time. Record block start and end events. Merge overlapping intervals before adding their durations and keep all waiting time in the full cycle measure.

[Lesson](../guides/lab-tools.md#tracking-blocked-time-within-a-task) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-blocked-time-within-a-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-blocked-time-within-a-task/SKILL.md) · [↑ Contents](#contents)

## Spotting a growing review queue

<!-- entry: spotting-a-growing-review-queue -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node spotting-a-growing-review-queue.mjs
```

**File** · `spotting-a-growing-review-queue.mjs`

```js
// Spotting a growing review queue
const preview = (c) => {
  const history = [4]
  for (let i = 0; i < 5; i++) history.push(Math.max(0, history.at(-1) + 3 - c))
  return {
    title: history.at(-1) + ' waiting after five days',
    series: history,
    metrics: { 'Daily arrivals': 3, Capacity: c, 'Initial queue': 4 },
    note: 'Each day adds three items before reviews begin. Idle capacity is discarded when the queue runs out.',
  }
}

const result = preview(
  2, // Daily review capacity · 1–6
)
console.log(result)
```

**Apply** · Adjust daily review capacity and watch the five-day queue history. Track arrivals, departures and open items at the same boundary. Compare trends over several periods and check for oversized or blocked reviews.

[Lesson](../guides/lab-tools.md#spotting-a-growing-review-queue) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/spotting-a-growing-review-queue) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/spotting-a-growing-review-queue/SKILL.md) · [↑ Contents](#contents)

## Making a pull policy explicit

<!-- entry: making-a-pull-policy-explicit -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node making-a-pull-policy-explicit.mjs
```

**File** · `making-a-pull-policy-explicit.mjs`

```js
// Making a pull policy explicit
const preview = (ready, expedite) => ({
  title: 'Next · ' + (expedite ? 'Correction' : ready ? 'Interview' : 'Review'),
  table: [
    ['Article', 'Wait', 'Eligibility'],
    ['Interview', '5 days', ready ? 'Ready' : 'Needs image'],
    ['Review', '2 days', 'Ready'],
    ['Correction', '1 day', expedite ? 'Priority' : 'Ready'],
  ],
  note: 'This is one team’s explicit policy. The owner of a skipped item should still resolve its missing requirement.',
})

const result = preview(
  false, // Oldest article ready
  false, // Priority correction approved
)
console.log(result)
```

**Apply** · Mark the oldest item ready or approve the correction and see which item moves next. Specify eligibility, ordering, exceptions and the owner of a blocked item. Revisit the policy with the team when exceptions become frequent.

[Lesson](../guides/lab-tools.md#making-a-pull-policy-explicit) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/making-a-pull-policy-explicit) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/making-a-pull-policy-explicit/SKILL.md) · [↑ Contents](#contents)
