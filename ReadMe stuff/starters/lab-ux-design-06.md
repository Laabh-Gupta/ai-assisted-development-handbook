[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Inclusive interaction

## Contents

[Alternative text that fits the context](#alternative-text-that-fits-the-context) · [Text transcripts for recorded speech](#text-transcripts-for-recorded-speech) · [Text zoom and reflow](#text-zoom-and-reflow) · [Visible labels for voice input](#visible-labels-for-voice-input) · [Live announcements without interruption](#live-announcements-without-interruption) · [Reading order in rearranged layouts](#reading-order-in-rearranged-layouts) · [Pause automatically changing content](#pause-automatically-changing-content) · [Distinguishable link destinations](#distinguishable-link-destinations)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Alternative text that fits the context

<!-- entry: alternative-text-that-fits-the-context -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `alternative-text-that-fits-the-context.jsx`

```jsx
export const renderExample = ([use, sent], set) => {
  const alt =
    use === 'Instruction'
      ? 'Paper plane with a dashed line along its folded wing.'
      : use === 'Action'
        ? 'Send letter'
        : ''
  const plane = (
    <svg
      viewBox="0 0 160 90"
      width="140"
      aria-hidden={use !== 'Instruction'}
      role={use === 'Instruction' ? 'img' : undefined}
      aria-label={use === 'Instruction' ? alt : undefined}
    >
      <path d="M5 29L150 4 48 84 61 43Z" fill="#7aaee3" stroke="#24406a" strokeWidth="3" />
      <path d="M48 84L88 56 150 4 61 43" fill="#334b89" />
      <path d="M61 43L150 4" stroke="white" strokeDasharray="5 4" />
    </svg>
  )
  return (
    <div className="w-paper">
      <b>
        {use === 'Instruction'
          ? 'Fold along the dashed line'
          : use === 'Action'
            ? 'Ready to send'
            : 'Welcome to Paper Post'}
      </b>
      {use === 'Action' ? (
        <button aria-label={alt} onClick={() => set(1, true)}>
          {plane}
        </button>
      ) : (
        plane
      )}
      <span className="w-inset">Accessible text · {alt || 'Skipped as decoration'}</span>
      {use === 'Action' && sent && <output>Example sent locally.</output>}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './alternative-text-that-fits-the-context.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Instruction",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Role"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Instruction","Decoration","Action"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Simulate sending"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Change the image role and compare the displayed alternative with the surrounding content. Use empty alt text for decoration, describe the relevant detail for information and give an image-only control an action name. Avoid duplicating nearby text.

[Lesson](../guides/lab-ux-design.md#alternative-text-that-fits-the-context) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/alternative-text-that-fits-the-context) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/alternative-text-that-fits-the-context/SKILL.md) · [↑ Contents](#contents)

## Text transcripts for recorded speech

<!-- entry: text-transcripts-for-recorded-speech -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `text-transcripts-for-recorded-speech.jsx`

```jsx
export const renderExample = ([time, show], set) => {
  const cues = [
      [0, 'Jo', 'Listen for the crossing.'],
      [5, 'Sound', 'Two bell strikes.'],
      [8, 'Ira', 'The gate is open now.'],
    ],
    current = cues.findLastIndex((x) => x[0] <= time)
  return (
    <div className="w-paper">
      <b>Canal walk · text simulation</b>
      <div className="w-line">
        <span className="w-mono">0:{String(time).padStart(2, '0')}</span>
        <button aria-expanded={show} onClick={() => set(1, !show)}>
          Transcript
        </button>
      </div>
      {cues.map(
        ([t, name, line], i) =>
          (show || current === i) && (
            <div
              key={t}
              className={current === i ? 'w-inset' : 'w-card'}
              aria-current={i === current ? 'time' : undefined}
            >
              <button className="w-inline" onClick={() => set(0, t)}>
                0:0{t} · {name}
              </button>{' '}
              {line}
            </div>
          ),
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './text-transcripts-for-recorded-speech.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([6,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Playhead"} <input type="range" min={0} max={14} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Full transcript"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Move the playhead through the illustrated transcript and hide or show the full text. Put the transcript close to the recording. Use timestamps where seeking matters, distinguish speakers and describe relevant sounds.

[Lesson](../guides/lab-ux-design.md#text-transcripts-for-recorded-speech) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/text-transcripts-for-recorded-speech) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/text-transcripts-for-recorded-speech/SKILL.md) · [↑ Contents](#contents)

## Text zoom and reflow

<!-- entry: text-zoom-and-reflow -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `text-zoom-and-reflow.jsx`

```jsx
export const renderExample = ([size, width]) => (
  <div className="w-paper" style={{ width, fontSize: size + '%' }}>
    <span className="w-label">Collection ticket</span>
    <div className="w-line">
      <b>Replace zipper</b>
      <span className="w-chip">14:30</span>
    </div>
    <p>Collect at the alterations counter on the ground floor.</p>
    <div className="w-rule" />
    <b style={{ fontSize: '1.35em' }}>No. 7402</b>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './text-zoom-and-reflow.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([125,390])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Text size"} <input type="range" min={100} max={200} step={25} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Ticket width"} <input type="range" min={190} max={440} step={10} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Enlarge the text and reduce the available width. Follow every word down the ticket. Use flexible rows, relative type sizes and content-driven height. Test browser zoom and narrow viewports as well as text-only scaling.

[Lesson](../guides/lab-ux-design.md#text-zoom-and-reflow) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/text-zoom-and-reflow) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/text-zoom-and-reflow/SKILL.md) · [↑ Contents](#contents)

## Visible labels for voice input

<!-- entry: visible-labels-for-voice-input -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `visible-labels-for-voice-input.jsx`

```jsx
export const renderExample = ([book], set) => (
  <div className="w-paper">
    <b>Library requests</b>
    {['Wild Clay', 'The Narrows'].map((x) => (
      <div className="w-line" key={x}>
        <span>{x}</span>
        <button aria-label={'Reserve ' + x} aria-pressed={book === x} onClick={() => set(0, x)}>
          Reserve
        </button>
      </div>
    ))}
    <output className="w-inset">Spoken target · Reserve {book}</output>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './visible-labels-for-voice-input.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Wild Clay"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Book"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Wild Clay","The Narrows"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose a book and inspect the full name a voice user can speak. Start the accessible name with the visible words. Append context when several buttons share the same visible action.

[Lesson](../guides/lab-ux-design.md#visible-labels-for-voice-input) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/visible-labels-for-voice-input) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/visible-labels-for-voice-input/SKILL.md) · [↑ Contents](#contents)

## Live announcements without interruption

<!-- entry: live-announcements-without-interruption -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `live-announcements-without-interruption.jsx`

```jsx
export const renderExample = ([all], set) => (
  <div className="w-paper">
    <label className="w-row">
      <input type="checkbox" checked={all} onChange={(e) => set(0, e.target.checked)} />
      Include reference copies
    </label>
    <div role="status" aria-atomic="true" className="w-inset">
      {all ? 4 : 2} copies found
    </div>
    {[
      'Main floor',
      'West annex',
      ...(all ? ['Map room · reference', 'Reading room · reference'] : []),
    ].map((x) => (
      <span key={x}>{x}</span>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './live-announcements-without-interruption.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Include reference copies"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Toggle the checkbox and watch the status text beside the results. Mount a persistent status region before changing its content. Coalesce rapid updates and announce a short, meaningful result after the action.

[Lesson](../guides/lab-ux-design.md#live-announcements-without-interruption) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/live-announcements-without-interruption) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/live-announcements-without-interruption/SKILL.md) · [↑ Contents](#contents)

## Reading order in rearranged layouts

<!-- entry: reading-order-in-rearranged-layouts -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `reading-order-in-rearranged-layouts.jsx`

```jsx
export const renderExample = ([mode]) => (
  <div className="w-paper">
    <b>Before printing</b>
    <div className={mode === 'Columns' ? 'w-grid' : 'w-stack'}>
      {['Load paper', 'Roll ink', 'Check proof'].map((x, i) => (
        <label className="w-card" key={x}>
          <span className="w-chip">Step {i + 1}</span>
          {x}
          <input type="checkbox" />
        </label>
      ))}
    </div>
    <span className="w-note">Reading order · 1 → 2 → 3</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './reading-order-in-rearranged-layouts.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Columns"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Arrangement"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Columns","Stack"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch between columns and a stack, then Tab through the checkboxes. Write content in task order. Change the number of columns with CSS and keep focusable items in the same sequence without positive tabIndex values.

[Lesson](../guides/lab-ux-design.md#reading-order-in-rearranged-layouts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-order-in-rearranged-layouts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-order-in-rearranged-layouts/SKILL.md) · [↑ Contents](#contents)

## Pause automatically changing content

<!-- entry: pause-automatically-changing-content -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `pause-automatically-changing-content.jsx`

```jsx
export const renderExample = ([tick, paused, held], set) => {
  const i = paused ? held - 1 : tick % 3
  return (
    <div className="w-paper">
      <span className="w-label">Museum today · {i + 1} / 3</span>
      <div className="w-head">{['12:00 · Ceramics', '14:00 · Textiles', '16:00 · Drawing'][i]}</div>
      <div className="w-row">
        <button
          onClick={() => {
            set(2, i + 1)
            set(1, !paused)
          }}
        >
          {paused ? 'Resume' : 'Pause'}
        </button>
        <button
          onClick={() => {
            set(2, ((i + 1) % 3) + 1)
            set(1, true)
          }}
        >
          Next notice
        </button>
      </div>
      <small>{paused ? 'Holding this notice' : 'Each simulated tick advances one notice'}</small>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './pause-automatically-changing-content.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([1,false,1])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Clock tick"} <input type="range" min={0} max={8} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Paused"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
      <label>{"Held notice"} <input type="range" min={1} max={3} step={1} value={values[2]} onChange={e => set(2, Number(e.target.value))} />{values[2]}</label>
    </main>
  )
}
```

**Apply** · Advance the clock, pause at a notice and advance again. Try the manual next button. Provide a persistent stop control, stop on interaction and honour reduced motion. Use a controlled clock in tests to avoid flaky timing.

[Lesson](../guides/lab-ux-design.md#pause-automatically-changing-content) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pause-automatically-changing-content) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pause-automatically-changing-content/SKILL.md) · [↑ Contents](#contents)

## Distinguishable link destinations

<!-- entry: distinguishable-link-destinations -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distinguishable-link-destinations.mjs
```

**File** · `distinguishable-link-destinations.mjs`

```js
// Distinguishable link destinations
const preview = (style, alone) => {
  const names = ['Autumn timetable', 'Download tool list (PDF)', 'Book a wheel'],
    labels = names.map(
      (name, i) =>
        (alone ? '' : ['Class dates · ', 'What to bring · ', 'Reserve equipment · '][i]) +
        (style === 'Specific' ? name : 'More'),
    )
  return {
    title: alone ? 'Link list' : 'In page context',
    list: labels,
    note:
      style === 'Specific'
        ? 'Each label carries its destination with it.'
        : 'All three links have the same short label. Remove the surrounding words to hear the ambiguity.',
  }
}

const result = preview(
  "Specific", // Wording · Specific / Generic
  true, // Links only
)
console.log(result)
```

**Apply** · Switch to a links-only view and try to identify the booking link with each wording choice. Write the destination or action in the link itself. When two documents sound similar, include a useful difference such as file type or edition.

[Lesson](../guides/lab-ux-design.md#distinguishable-link-destinations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishable-link-destinations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishable-link-destinations/SKILL.md) · [↑ Contents](#contents)
