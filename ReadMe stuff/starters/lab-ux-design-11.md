[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Usability research

## Contents

[Writing a neutral usability task](#writing-a-neutral-usability-task) · [First-click testing](#first-click-testing) · [Tree testing a navigation structure](#tree-testing-a-navigation-structure) · [Card sorting agreements](#card-sorting-agreements) · [Task success with and without help](#task-success-with-and-without-help) · [Typical time on task](#typical-time-on-task) · [Prioritising observed usability issues](#prioritising-observed-usability-issues) · [Separating observation from interpretation](#separating-observation-from-interpretation)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Writing a neutral usability task

<!-- entry: writing-a-neutral-usability-task -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node writing-a-neutral-usability-task.mjs
```

**File** · `writing-a-neutral-usability-task.mjs`

```js
// Writing a neutral usability task
const preview = (task, show) => {
  const [hint, goal, check] = {
    'Opening hours': [
      'Click Visit and open Hours.',
      'You plan to arrive at 4 pm this Saturday. Can you still get in?',
      'States whether the venue is open at 4 pm on Saturday.',
    ],
    'Change pickup': [
      'Go to Orders and select Reschedule.',
      'You cannot collect the parcel today. Arrange to collect it tomorrow.',
      'The order shows the new collection date.',
    ],
    'Find receipt': [
      'Click Billing and open Invoices.',
      'Your team needs proof of the April purchase. Find something you can send them.',
      'Opens the receipt for April.',
    ],
  }[task]
  return {
    title: 'Participant script',
    before: hint,
    after: goal,
    note: show
      ? 'Observer only · ' + check
      : 'Keep success criteria separate from the words the participant hears.',
  }
}

const result = preview(
  "Opening hours", // Task · Opening hours / Change pickup / Find receipt
  false, // Show observer notes
)
console.log(result)
```

**Apply** · Compare the leading script with a goal-based task and reveal the observer’s check. Separate the participant script from the facilitator’s success criteria. Remove interface labels and hints about the intended path.

[Lesson](../guides/lab-ux-design.md#writing-a-neutral-usability-task) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-a-neutral-usability-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-a-neutral-usability-task/SKILL.md) · [↑ Contents](#contents)

## First-click testing

<!-- entry: first-click-testing -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `first-click-testing.jsx`

```jsx
export const renderExample = ([choice], set) => (
  <div className="w-paper">
    <b>Change the address for yesterday’s order</b>
    <div className="w-grid">
      {['Profile', 'Orders', 'Support'].map((label) => (
        <button
          key={label}
          disabled={choice !== 'None'}
          aria-pressed={label === choice}
          onClick={() => set(0, label)}
        >
          {label}
        </button>
      ))}
    </div>
    {choice !== 'None' && (
      <>
        <output className="w-inset">
          First click · {choice}.{' '}
          {choice === 'Orders'
            ? 'This is the planned starting point.'
            : 'Ask what the person expected to find here.'}
        </output>
        <button className="w-inline" onClick={() => set(0, 'None')}>
          Reset trial
        </button>
      </>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './first-click-testing.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["None"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Recorded first click"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["None","Profile","Orders","Support"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose the place you would start. Reset the trial before trying another route. Give each participant the same starting screen and one goal. Capture just the first destination and ask about their expectation afterwards.

[Lesson](../guides/lab-ux-design.md#first-click-testing) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/first-click-testing) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/first-click-testing/SKILL.md) · [↑ Contents](#contents)

## Tree testing a navigation structure

<!-- entry: tree-testing-a-navigation-structure -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `tree-testing-a-navigation-structure.jsx`

```jsx
export const renderExample = ([branch, pick], set) => {
  const branches = {
    Spaces: ['Room plans', 'Hall calendar'],
    Events: ['What is on', 'Event archive'],
    Members: ['Directory', 'Dues'],
  }
  const dest =
    branch === 'Start' || pick === 'None' ? '' : branches[branch][pick === 'First' ? 0 : 1]
  return (
    <div className="w-paper">
      <b>Find when you can book the hall</b>
      {branch === 'Start' ? (
        Object.keys(branches).map((k) => (
          <button
            key={k}
            onClick={() => {
              set(1, 'None')
              set(0, k)
            }}
          >
            {k} →
          </button>
        ))
      ) : (
        <>
          <button className="w-inline" onClick={() => set(0, 'Start')}>
            ← Categories / {branch}
          </button>
          {branches[branch].map((v, i) => (
            <button key={v} onClick={() => set(1, i ? 'Second' : 'First')}>
              {v}
            </button>
          ))}
        </>
      )}
      {dest && (
        <output className="w-inset">
          {branch} → {dest} · {dest === 'Hall calendar' ? 'Target found' : 'Try another branch'}
        </output>
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './tree-testing-a-navigation-structure.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Start","None"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Branch"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Start","Spaces","Events","Members"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Selection"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["None","First","Second"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Explore the text branches and choose where the hall calendar should live. Use a plain text hierarchy, a specific target and a clear finish action. Record the first path separately from a recovery through another branch.

[Lesson](../guides/lab-ux-design.md#tree-testing-a-navigation-structure) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tree-testing-a-navigation-structure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tree-testing-a-navigation-structure/SKILL.md) · [↑ Contents](#contents)

## Card sorting agreements

<!-- entry: card-sorting-agreements -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node card-sorting-agreements.mjs
```

**File** · `card-sorting-agreements.mjs`

```js
// Card sorting agreements
const preview = (a, b) => ({
  title: 'Eight completed sorts',
  bars: { 'Renew + Loans': a * 12.5, 'Renew + Events': b * 12.5 },
  total: 100,
  unit: '%',
  note: 'Every sorter saw all three cards and could put them in one group. These percentages need not add to 100.',
})

const result = preview(
  6, // Renew with Loans · 0–8
  2, // Renew with Events · 0–8
)
console.log(result)
```

**Apply** · Change the observed pairing count and compare agreement across the two pairs. For each item pair divide the number of participants who grouped it together by the number who sorted both. Keep the sample size visible.

[Lesson](../guides/lab-ux-design.md#card-sorting-agreements) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/card-sorting-agreements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/card-sorting-agreements/SKILL.md) · [↑ Contents](#contents)

## Task success with and without help

<!-- entry: task-success-with-and-without-help -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node task-success-with-and-without-help.mjs
```

**File** · `task-success-with-and-without-help.mjs`

```js
// Task success with and without help
const preview = (a, b, c) => {
  const n = a + b + c,
    pct = (x) => ((100 * x) / n).toFixed(1) + '%'
  return {
    title: a + ' of ' + n + ' finished independently',
    slices: { Independent: a, Assisted: b, Unfinished: c },
    metrics: { Unaided: pct(a), 'With or without help': pct(a + b) },
    note: 'A hint changes the type of success. These are observations from this sample only.',
  }
}

const result = preview(
  5, // Independent · 1–10
  3, // Assisted · 0–8
  2, // Unfinished · 0–8
)
console.log(result)
```

**Apply** · Change how many people finish after a hint. Compare independent and total completion. Define success before the session. Code each attempt as independent, assisted or unfinished, then report both counts and denominators.

[Lesson](../guides/lab-ux-design.md#task-success-with-and-without-help) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/task-success-with-and-without-help) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/task-success-with-and-without-help/SKILL.md) · [↑ Contents](#contents)

## Typical time on task

<!-- entry: typical-time-on-task -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node typical-time-on-task.mjs
```

**File** · `typical-time-on-task.mjs`

```js
// Typical time on task
const preview = (last) => {
  const times = [17, 20, 24, 29, last]
  return {
    title: 'Five completed route searches',
    bars: times.map((t, i) => ['P' + (i + 1), t]),
    unit: ' s',
    metrics: { Median: '24 s', Mean: ((90 + last) / 5).toFixed(1) + ' s' },
    note: 'The slowest journey is still evidence worth investigating. The middle session is unchanged.',
  }
}

const result = preview(
  120, // Last session · 32–300s
)
console.log(result)
```

**Apply** · Lengthen the final session and compare the middle time with the mean. Use consistent start and end events. Sort successful attempts numerically and report the median with the range, sample size and separate failed attempts.

[Lesson](../guides/lab-ux-design.md#typical-time-on-task) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/typical-time-on-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/typical-time-on-task/SKILL.md) · [↑ Contents](#contents)

## Prioritising observed usability issues

<!-- entry: prioritising-observed-usability-issues -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node prioritising-observed-usability-issues.mjs
```

**File** · `prioritising-observed-usability-issues.mjs`

```js
// Prioritising observed usability issues
const preview = (blocked, confused, work) => ({
  title: work ? 'Compare recovery costs' : 'Review the blocker first',
  table: [
    ['Issue', 'People', 'Impact'],
    ['Submission', blocked + '/10', work ? 'Extra steps' : 'Cannot finish'],
    ['Label', confused + '/10', 'Brief delay'],
  ],
  note: work
    ? 'Watch how long the detour takes before prioritising.'
    : 'Even one person prevented from finishing deserves investigation. These observations do not predict population rates.',
})

const result = preview(
  2, // Blocked out of ten · 1–10
  8, // Label confusion · 1–10
  false, // Workaround available
)
console.log(result)
```

**Apply** · Change how many people see each problem and whether a workaround exists. Define impact levels in advance, count affected participants once per issue and record the evidence behind a proposed priority.

[Lesson](../guides/lab-ux-design.md#prioritising-observed-usability-issues) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prioritising-observed-usability-issues) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/prioritising-observed-usability-issues/SKILL.md) · [↑ Contents](#contents)

## Separating observation from interpretation

<!-- entry: separating-observation-from-interpretation -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-observation-from-interpretation.mjs
```

**File** · `separating-observation-from-interpretation.mjs`

```js
// Separating observation from interpretation
const preview = (event) => {
  const [seen, guess, ask] = {
    Pause: [
      'Waited 12 seconds at the filter list.',
      'The categories might be unfamiliar.',
      'What were you looking for here?',
    ],
    Return: [
      'Returned to the results three times.',
      'They might be comparing titles.',
      'What led you back to the list?',
    ],
    'Repeated tap': [
      'Tapped Reserve twice in two seconds.',
      'The first response may have been hard to notice.',
      'What did you expect after that tap?',
    ],
  }[event]
  return { title: 'Observed · ' + seen, quote: ask, note: 'Hypothesis to check · ' + guess }
}

const result = preview(
  "Pause", // Event · Pause / Return / Repeated tap
)
console.log(result)
```

**Apply** · Select a session note and compare what was seen with the possible explanation. Write a behaviour, time or quote first. Add a labelled hypothesis and one neutral follow-up question that could disprove it.

[Lesson](../guides/lab-ux-design.md#separating-observation-from-interpretation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-observation-from-interpretation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-observation-from-interpretation/SKILL.md) · [↑ Contents](#contents)
