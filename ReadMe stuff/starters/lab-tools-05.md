[All examples](README.md) · [Chapter](../guides/lab-tools.md)

# Debugging with browser tools

## Contents

[Reading a request timing breakdown](#reading-a-request-timing-breakdown) · [Conditional JavaScript breakpoints](#conditional-javascript-breakpoints) · [Investigating crossed-out CSS declarations](#investigating-crossed-out-css-declarations) · [Filtering noisy browser console output](#filtering-noisy-browser-console-output) · [Finding blocking work in a performance trace](#finding-blocking-work-in-a-performance-trace) · [Comparing retained objects across heap snapshots](#comparing-retained-objects-across-heap-snapshots) · [Distinguishing device pixels from viewport width](#distinguishing-device-pixels-from-viewport-width) · [Tracing a preference across browser storage](#tracing-a-preference-across-browser-storage)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Reading a request timing breakdown

<!-- entry: reading-a-request-timing-breakdown -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-a-request-timing-breakdown.mjs
```

**File** · `reading-a-request-timing-breakdown.mjs`

```js
// Reading a request timing breakdown
const preview = (w, d) => ({
  title:
    40 +
    w +
    d +
    ' ms · ' +
    (w > d ? 'waiting dominates' : w === d ? 'equal wait and transfer' : 'download dominates'),
  slices: { Setup: 40, Waiting: w, Download: d },
  unit: ' ms',
  trail: ['Network', 'Request', 'Timing'],
  note: 'The waiting phase includes network travel and server processing. Use server measurements before attributing it all to backend code.',
})

const result = preview(
  600, // Wait for first byte · 40–900ms
  80, // Download · 40–900ms
)
console.log(result)
```

**Apply** · Adjust the initial wait and the download time. Look at which phase dominates the request. Select a request in the Network panel and inspect Timing. Compare connection, waiting and content download phases across repeated runs.

[Lesson](../guides/lab-tools.md#reading-a-request-timing-breakdown) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-a-request-timing-breakdown) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-a-request-timing-breakdown/SKILL.md) · [↑ Contents](#contents)

## Conditional JavaScript breakpoints

<!-- entry: conditional-javascript-breakpoints -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node conditional-javascript-breakpoints.mjs
```

**File** · `conditional-javascript-breakpoints.mjs`

```js
// Conditional JavaScript breakpoints
const preview = (when) => {
  const a = [2, 4, 1, -3, 12],
    i = a.findIndex(
      (q) => when === 'Every row' || (when === 'Quantity below zero' ? q < 0 : q > 10),
    )
  return {
    title: 'Paused on row ' + (i + 1),
    tokens: a.map((n, j) => (j === i ? '▶ ' + n : String(n))),
    code:
      when === 'Every row'
        ? 'Always pause'
        : when === 'Quantity below zero'
          ? 'row.quantity < 0'
          : 'row.quantity > 10',
    metrics: { 'Local quantity': a[i], 'Rows passed': i },
    note: 'The condition is evaluated each time the line is reached. The sample stops at the first match.',
  }
}

const result = preview(
  "Every row", // Break when · Every row / Quantity below zero / Quantity above ten
)
console.log(result)
```

**Apply** · Enable a condition and inspect the row where execution pauses. Set a conditional breakpoint at the line consuming the value. Keep the condition free of side effects and inspect local scope and the call stack when it pauses.

[Lesson](../guides/lab-tools.md#conditional-javascript-breakpoints) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-javascript-breakpoints) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-javascript-breakpoints/SKILL.md) · [↑ Contents](#contents)

## Investigating crossed-out CSS declarations

<!-- entry: investigating-crossed-out-css-declarations -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `investigating-crossed-out-css-declarations.jsx`

```jsx
export const renderExample = ([on]) => (
  <div className="w-paper">
    <div className="w-row">
      <span
        style={{
          padding: '12px 23px',
          background: on ? '#743960' : '#09665f',
          color: 'white',
          borderRadius: 9,
        }}
      >
        Read issue
      </span>
      <b>{on ? 'Plum' : 'Teal'}</b>
    </div>
    <code style={{ textDecoration: on ? 'none' : 'line-through' }}>
      .cover .action {'{ background: #743960 }'}
    </code>
    <code style={{ textDecoration: on ? 'line-through' : 'none' }}>
      .action {'{ background: #09665f }'}
    </code>
    <p className="w-note">
      {on ? 'Two classes outrank one here.' : 'Only the simple selector remains active.'}
    </p>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './investigating-crossed-out-css-declarations.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Specific rule enabled"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Disable the more specific selector and watch both the button and the crossed-out line. Inspect the property in Computed and follow it back to Styles. Compare selectors with the same origin, importance and layer before looking at source order.

[Lesson](../guides/lab-tools.md#investigating-crossed-out-css-declarations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/investigating-crossed-out-css-declarations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/investigating-crossed-out-css-declarations/SKILL.md) · [↑ Contents](#contents)

## Filtering noisy browser console output

<!-- entry: filtering-noisy-browser-console-output -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node filtering-noisy-browser-console-output.mjs
```

**File** · `filtering-noisy-browser-console-output.mjs`

```js
// Filtering noisy browser console output
const preview = (level, q) => {
  const rows = [
    ['Info', 'basket loaded'],
    ['Warning', 'basket stock low'],
    ['Error', 'basket unavailable'],
    ['Warning', 'map offline'],
  ].filter(([k, v]) => (level === 'All' || k === level) && v.includes(q.trim().toLowerCase()))
  return {
    title: rows.length + ' of 4 visible',
    log: rows.length ? rows.map((r) => r.join(' · ')) : ['No matching messages'],
    note: 'Filtering changes the view. The messages are still available when you clear the filters.',
  }
}

const result = preview(
  "All", // Level · All / Warning / Error
  "basket", // Contains
)
console.log(result)
```

**Apply** · Choose a message level and change the feature text. Try a word that matches nothing. Use a consistent label for related console messages. Filter the Console by text and log level and clear filters before checking for new failures.

[Lesson](../guides/lab-tools.md#filtering-noisy-browser-console-output) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filtering-noisy-browser-console-output) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/filtering-noisy-browser-console-output/SKILL.md) · [↑ Contents](#contents)

## Finding blocking work in a performance trace

<!-- entry: finding-blocking-work-in-a-performance-trace -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `finding-blocking-work-in-a-performance-trace.jsx`

```jsx
export const renderExample = ([duration, click]) => {
  const start = Math.max(duration, click)
  return (
    <div className="w-paper">
      <b>{start - click} ms waiting before handler</b>
      <svg
        viewBox="0 0 340 96"
        role="img"
        aria-label={
          'Parsing for ' +
          duration +
          ' milliseconds. Input at ' +
          click +
          '. Handler at ' +
          start +
          '.'
        }
      >
        <text x="8" y="15" fontSize="12">
          Parse
        </text>
        <rect x="8" y="22" width={duration} height="18" rx="4" fill="var(--wc)" />
        <path d={'M' + (click + 8) + ' 18v60'} stroke="currentColor" strokeDasharray="3 2" />
        <rect x={start + 8} y="54" width="16" height="18" rx="4" fill="#af542e" />
        <text x="8" y="92" fontSize="11">
          Click at {click} ms · handler at {start} ms
        </text>
      </svg>
      <span className="w-note">
        The handler needs 16 ms once it starts. Rendering time is outside this trace.
      </span>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './finding-blocking-work-in-a-performance-trace.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([160,40])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Parse duration"} <input type="range" min={20} max={300} step={10} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Click arrives"} <input type="range" min={0} max={300} step={10} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Increase the parsing duration and move the click into or beyond that task. Record a small interaction in Performance. Inspect the input event, the preceding main-thread task and its call tree before moving or splitting work.

[Lesson](../guides/lab-tools.md#finding-blocking-work-in-a-performance-trace) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-blocking-work-in-a-performance-trace) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-blocking-work-in-a-performance-trace/SKILL.md) · [↑ Contents](#contents)

## Comparing retained objects across heap snapshots

<!-- entry: comparing-retained-objects-across-heap-snapshots -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node comparing-retained-objects-across-heap-snapshots.mjs
```

**File** · `comparing-retained-objects-across-heap-snapshots.mjs`

```js
// Comparing retained objects across heap snapshots
const preview = (n, clean) => ({
  title: (clean ? 0 : n) + ' closed panels retained',
  series: Array.from({ length: n + 1 }, (_, i) => (clean ? 0 : i)),
  tree: clean
    ? 'Window\n└─ No panel listener'
    : 'Window\n└─ listener\n   └─ callback\n      └─ closed panel',
  note: 'This is a model of one retaining path after collection. Real heap totals also vary with caches and collection timing.',
})

const result = preview(
  5, // Open-close cycles · 1–10
  false, // Remove listener
)
console.log(result)
```

**Apply** · Repeat the open-close cycle, then enable listener cleanup and compare the retained panel count. Compare snapshots taken at equivalent idle states after repeated open and close cycles. Inspect retaining paths and remove unwanted listeners or references.

[Lesson](../guides/lab-tools.md#comparing-retained-objects-across-heap-snapshots) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-retained-objects-across-heap-snapshots) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-retained-objects-across-heap-snapshots/SKILL.md) · [↑ Contents](#contents)

## Distinguishing device pixels from viewport width

<!-- entry: distinguishing-device-pixels-from-viewport-width -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `distinguishing-device-pixels-from-viewport-width.jsx`

```jsx
export const renderExample = ([w, d]) => (
  <div className="w-paper">
    <b>
      {w} CSS px · {w * d} device px
    </b>
    <div
      style={{
        border: '2px solid currentColor',
        borderRadius: 12,
        width: (100 * w) / 640 + '%',
        margin: 'auto',
        padding: 8,
        display: 'grid',
        gridTemplateColumns: w >= 480 ? '1fr 1fr' : '1fr',
        gap: 5,
      }}
    >
      {['A', 'B', 'C', 'D'].map((x) => (
        <div
          key={x}
          style={{ padding: 8, textAlign: 'center', background: 'var(--wt)', borderRadius: 5 }}
        >
          {x}
        </div>
      ))}
    </div>
    <span className="w-note">
      Scaled preview · {w >= 480 ? 'Two columns' : 'One column'} at the current CSS width.
    </span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './distinguishing-device-pixels-from-viewport-width.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([390,2])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Viewport"} <input type="range" min={320} max={640} step={10} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Pixel ratio"} <input type="range" min={1} max={3} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Raise the pixel ratio while leaving width fixed, then cross the layout threshold. Use Device Mode to set a CSS viewport and device pixel ratio independently. Check a real device for touch behaviour, performance and browser-specific layout.

[Lesson](../guides/lab-tools.md#distinguishing-device-pixels-from-viewport-width) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-device-pixels-from-viewport-width) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-device-pixels-from-viewport-width/SKILL.md) · [↑ Contents](#contents)

## Tracing a preference across browser storage

<!-- entry: tracing-a-preference-across-browser-storage -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node tracing-a-preference-across-browser-storage.mjs
```

**File** · `tracing-a-preference-across-browser-storage.mjs`

```js
// Tracing a preference across browser storage
const preview = (kind, action) => {
  const saved = kind === 'Local storage' || (kind === 'Session storage' && action === 'Reload')
  return {
    title: saved ? 'Large text restored' : 'Default size used',
    trail: ['Choose large text', kind, action],
    metrics: { 'Initial size': '20 px', 'After action': saved ? '20 px' : '16 px' },
    note: 'This example assumes storage is available on one origin and the new tab has no opener. Private modes and cleared data can change persistence.',
  }
}

const result = preview(
  "Page memory", // Saved in · Page memory / Session storage / Local storage
  "Reload", // Action · Reload / Independent tab
)
console.log(result)
```

**Apply** · Select a storage location and compare a reload with a fresh tab on the same origin. Inspect the Application panel for the active origin and test a reload and an independent new tab. Handle unavailable storage and user-cleared data gracefully.

[Lesson](../guides/lab-tools.md#tracing-a-preference-across-browser-storage) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracing-a-preference-across-browser-storage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracing-a-preference-across-browser-storage/SKILL.md) · [↑ Contents](#contents)
