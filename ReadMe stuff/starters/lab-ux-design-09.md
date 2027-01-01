[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Dates and scheduling

## Contents

[Detect ambiguous numeric dates](#detect-ambiguous-numeric-dates) · [Nights versus calendar days](#nights-versus-calendar-days) · [Unavailable days with explanations](#unavailable-days-with-explanations) · [Month-end recurrence previews](#month-end-recurrence-previews) · [Default calendar week start](#default-calendar-week-start) · [Scheduling with preparation time](#scheduling-with-preparation-time) · [Editing one occurrence or a series](#editing-one-occurrence-or-a-series) · [Expired booking holds](#expired-booking-holds)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Detect ambiguous numeric dates

<!-- entry: detect-ambiguous-numeric-dates -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node detect-ambiguous-numeric-dates.mjs
```

**File** · `detect-ambiguous-numeric-dates.mjs`

```js
// Detect ambiguous numeric dates
const preview = (a, b) => {
  const read = (d, m) =>
      m <= 12 && d <= new Date(Date.UTC(2028, m, 0)).getUTCDate()
        ? new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(
            Date.UTC(2028, m - 1, d),
          )
        : 'Invalid',
    x = read(a, b),
    y = read(b, a)
  return {
    title: a + '/' + b + '/2028',
    table: [
      ['Field order', 'Result'],
      ['Day first', x],
      ['Month first', y],
    ],
    note:
      x === 'Invalid' && y === 'Invalid'
        ? 'Neither reading is valid. Check the source.'
        : x !== y && x !== 'Invalid' && y !== 'Invalid'
          ? 'Two dates fit. Ask the reader to confirm the month.'
          : 'Only one distinct date fits. Show the full month anyway.',
  }
}

const result = preview(
  3, // First number · 1–31
  7, // Second number · 1–31
)
console.log(result)
```

**Apply** · Compare the possible readings of 03/07 and change the first value above twelve. Use a labelled format or a date picker. Validate day, month and year separately and echo the parsed result with the month spelled out.

[Lesson](../guides/lab-ux-design.md#detect-ambiguous-numeric-dates) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/detect-ambiguous-numeric-dates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/detect-ambiguous-numeric-dates/SKILL.md) · [↑ Contents](#contents)

## Nights versus calendar days

<!-- entry: nights-versus-calendar-days -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `nights-versus-calendar-days.jsx`

```jsx
export const renderExample = ([a, b]) => (
  <div className="w-paper">
    <b>Canal hostel · May</b>
    <div className="w-row" style={{ gap: 5 }}>
      {[1, 2, 3, 4, 5, 6, 7].map((d) => (
        <div
          key={d}
          style={{
            minWidth: 28,
            padding: 5,
            textAlign: 'center',
            borderRadius: 5,
            border: '1px solid var(--wb)',
            background: d >= a && d < b ? 'var(--wc)' : 'white',
            color: d >= a && d < b ? 'white' : 'inherit',
          }}
        >
          {d}
          {d === b ? ' ↑' : ''}
        </div>
      ))}
    </div>
    {a < b ? (
      <>
        <span>↑ Check out on {b} May</span>
        <output className="w-inset">
          {b - a} × 30 = {(b - a) * 30} credits
        </output>
      </>
    ) : (
      <span className="w-error">Choose a departure after {a} May.</span>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './nights-versus-calendar-days.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([2,5])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Arrival"} <input type="range" min={1} max={6} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Departure"} <input type="range" min={1} max={7} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Choose an arrival and departure. Compare the night markers with the checkout day. Calculate differences in calendar days for the property’s local dates. Require the end to follow the start and keep checkout out of the nightly price.

[Lesson](../guides/lab-ux-design.md#nights-versus-calendar-days) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nights-versus-calendar-days) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nights-versus-calendar-days/SKILL.md) · [↑ Contents](#contents)

## Unavailable days with explanations

<!-- entry: unavailable-days-with-explanations -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `unavailable-days-with-explanations.jsx`

```jsx
export const renderExample = ([closure, day], set) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    cause = { Mon: 'Closed', Wed: 'Full', ...(closure ? { Fri: 'Repairs' } : {}) },
    next = days.slice(days.indexOf(day) + 1).find((x) => !cause[x])
  return (
    <div className="w-paper">
      <b>Glazing lessons · one week</b>
      <div className="w-row">
        {days.map((d) => (
          <div className="w-stack" key={d}>
            <button
              aria-pressed={day === d && !cause[d]}
              disabled={!!cause[d]}
              onClick={() => set(1, d)}
            >
              {d}
            </button>
            <small>{cause[d] || 'Open'}</small>
          </div>
        ))}
      </div>
      <output className="w-inset">
        {cause[day]
          ? day + ' · ' + cause[day] + (next ? '. Try ' + next : '. Check next week.')
          : day + ' · available'}
      </output>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './unavailable-days-with-explanations.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,"Mon"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Friday closed"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Requested day"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Mon","Tue","Wed","Thu","Fri"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch the extra closure on. Pick an available lesson or find the suggested later day. Derive labels and disabled states from one availability map. Provide reasons outside disabled controls so they remain discoverable.

[Lesson](../guides/lab-ux-design.md#unavailable-days-with-explanations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unavailable-days-with-explanations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unavailable-days-with-explanations/SKILL.md) · [↑ Contents](#contents)

## Month-end recurrence previews

<!-- entry: month-end-recurrence-previews -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node month-end-recurrence-previews.mjs
```

**File** · `month-end-recurrence-previews.mjs`

```js
// Month-end recurrence previews
const preview = (day, rule, year) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May']
  return {
    title: year + ' sketch exchange',
    trail: months.map((m, i) => {
      const end = new Date(Date.UTC(Number(year), i + 1, 0)).getUTCDate()
      return m + ' ' + (day > end && rule === 'Skip month' ? 'skipped' : Math.min(day, end))
    }),
    note:
      'Each month starts from the original day ' + day + '. Short months do not move later dates.',
  }
}

const result = preview(
  31, // Requested day · 28–31
  "Last available", // Rule · Last available / Skip month
  "2028", // Year · 2028 / 2027
)
console.log(result)
```

**Apply** · Select the 31st and compare skipping short months with using their final day. Retain the originally requested day for each calculation. Compute each target month independently to avoid drifting after February.

[Lesson](../guides/lab-ux-design.md#month-end-recurrence-previews) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/month-end-recurrence-previews) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/month-end-recurrence-previews/SKILL.md) · [↑ Contents](#contents)

## Default calendar week start

<!-- entry: default-calendar-week-start -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `default-calendar-week-start.jsx`

```jsx
export const renderExample = ([first, day], set) => {
  const s = { Monday: 1, Sunday: 0, Saturday: 6 }[first],
    names = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
  return (
    <div className="w-paper">
      <b>
        June 2027 · {names[(day + 1) % 7]} {day}
      </b>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7,1fr)',
          gap: 2,
          textAlign: 'center',
        }}
      >
        {names.map((_, i) => (
          <small key={i}>{names[(i + s) % 7]}</small>
        ))}
        {Array.from({ length: 30 }, (_, i) => (
          <button
            key={i}
            style={{
              gridColumn: i === 0 ? 1 + ((2 - s + 7) % 7) : undefined,
              padding: 0,
              minHeight: 29,
              fontSize: 13,
            }}
            aria-label={'June ' + (i + 1)}
            onClick={() => set(1, i + 1)}
            aria-pressed={day === i + 1}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './default-calendar-week-start.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Monday",12])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Week begins"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Monday","Sunday","Saturday"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Rehearsal"} <input type="range" min={1} max={30} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Toggle the start of the week and follow the same rehearsal date. Build a seven-day header from the chosen start and calculate the month offset modulo seven. Keep the selection stored as a date.

[Lesson](../guides/lab-ux-design.md#default-calendar-week-start) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/default-calendar-week-start) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/default-calendar-week-start/SKILL.md) · [↑ Contents](#contents)

## Scheduling with preparation time

<!-- entry: scheduling-with-preparation-time -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node scheduling-with-preparation-time.mjs
```

**File** · `scheduling-with-preparation-time.mjs`

```js
// Scheduling with preparation time
const preview = (hour, lead) => {
  const t = hour * 60 + lead,
    slots = Array.from({ length: 8 }, (_, i) => 600 + i * 60),
    next = slots.find((x) => x >= t),
    fmt = (n) => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')
  return {
    title: next ? 'Earliest collection · ' + fmt(next) : 'Choose another day',
    metrics: { Now: fmt(hour * 60), 'Ready by': fmt(t) },
    tokens: slots.filter((x) => x >= t).map(fmt),
    note: 'Collection runs hourly from 10:00 through 17:00. Wrapping takes ' + lead + ' minutes.',
  }
}

const result = preview(
  12, // Current hour · 9–17
  75, // Preparation · 15–120min
)
console.log(result)
```

**Apply** · Move the current time toward closing and change the wrap time. Compute a cutoff from the current time and lead time, then select the first available slot at or after it. Recheck at confirmation.

[Lesson](../guides/lab-ux-design.md#scheduling-with-preparation-time) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scheduling-with-preparation-time) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scheduling-with-preparation-time/SKILL.md) · [↑ Contents](#contents)

## Editing one occurrence or a series

<!-- entry: editing-one-occurrence-or-a-series -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node editing-one-occurrence-or-a-series.mjs
```

**File** · `editing-one-occurrence-or-a-series.mjs`

```js
// Editing one occurrence or a series
const preview = (scope, week) => {
  const times = [1, 2, 3, 4, 5].map((n) =>
    scope === 'All dates' || (scope === 'This and later' && n >= week) || n === week
      ? '17:00'
      : '16:00',
  )
  return {
    title: times.filter((x) => x === '17:00').length + ' of 5 sessions move',
    table: [
      ['January', 'New time'],
      ...times.map((t, i) => [i * 7 + 1 + ' Jan' + (i + 1 === week ? ' · selected' : ''), t]),
    ],
    note: 'The old time is 16:00. Only rows showing 17:00 will be changed.',
  }
}

const result = preview(
  "This date", // Apply to · This date / This and later / All dates
  3, // Selected week · 1–5
)
console.log(result)
```

**Apply** · Choose an occurrence and compare one meeting, future meetings and the full series. Track series identity, individual exceptions and the selected occurrence. Show affected dates before applying an update.

[Lesson](../guides/lab-ux-design.md#editing-one-occurrence-or-a-series) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/editing-one-occurrence-or-a-series) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/editing-one-occurrence-or-a-series/SKILL.md) · [↑ Contents](#contents)

## Expired booking holds

<!-- entry: expired-booking-holds -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node expired-booking-holds.mjs
```

**File** · `expired-booking-holds.mjs`

```js
// Expired booking holds
const preview = (elapsed, status) => {
  const left = Math.max(0, 600 - elapsed)
  return {
    title: left
      ? 'C7 held temporarily'
      : status === 'Free'
        ? 'C7 may be selected again'
        : 'C7 is no longer available',
    bars: { Elapsed: Math.min(elapsed, 600), Remaining: left },
    total: 600,
    unit: ' s',
    note: left
      ? 'The hold ends in ' + left + ' seconds. A hold is separate from a confirmed ticket.'
      : 'The hold has ended. ' +
        (status === 'Free'
          ? 'Request a fresh hold before checkout.'
          : 'Choose a different seat for this screening.'),
  }
}

const result = preview(
  599, // Seconds elapsed · 0–620
  "Free", // Current availability · Free / Taken
)
console.log(result)
```

**Apply** · Advance the clock to the last second and then past expiry. Change the latest seat status. Display the authoritative hold deadline and confirm availability again at checkout. On expiry keep harmless details and return to seat selection.

[Lesson](../guides/lab-ux-design.md#expired-booking-holds) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expired-booking-holds) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/expired-booking-holds/SKILL.md) · [↑ Contents](#contents)
