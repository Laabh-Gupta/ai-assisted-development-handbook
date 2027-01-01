[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# React interaction patterns

## Contents

[Stable React keys during reordering](#stable-react-keys-during-reordering) · [Resetting a form with a React key](#resetting-a-form-with-a-react-key) · [Functional state updates in a batch](#functional-state-updates-in-a-batch) · [Deriving a filtered selection during render](#deriving-a-filtered-selection-during-render) · [Controlled and uncontrolled text inputs](#controlled-and-uncontrolled-text-inputs) · [Mutually exclusive component states](#mutually-exclusive-component-states) · [Immutable edits to nested records](#immutable-edits-to-nested-records) · [Preserving a draft across hidden panels](#preserving-a-draft-across-hidden-panels)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Stable React keys during reordering

<!-- entry: stable-react-keys-during-reordering -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `stable-react-keys-during-reordering.jsx`

```jsx
export const renderExample = ([method, reverse], set) => {
  const rows = [
    ['fl', 'Flute', 'Pad check'],
    ['vn', 'Violin', 'New strings'],
  ]
  if (reverse) rows.reverse()
  return (
    <div className="w-paper">
      <b>Repair notes · {method}</b>
      <div className="w-stack" key={method}>
        {rows.map(([id, name, draft], i) => (
          <label key={method === 'Record ID' ? id : i}>
            {name}
            <input defaultValue={draft} />
          </label>
        ))}
      </div>
      <button onClick={() => set(1, !reverse)}>Reverse list</button>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './stable-react-keys-during-reordering.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Record ID",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Keys"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Record ID","Position"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Reverse order"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Edit the flute note, then reverse the order. Repeat the experiment using position keys. Use a stable data ID on the outer mapped element. Check by typing in an uncontrolled field and sorting the list without saving.

[Lesson](../guides/lab-frontend.md#stable-react-keys-during-reordering) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stable-react-keys-during-reordering) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stable-react-keys-during-reordering/SKILL.md) · [↑ Contents](#contents)

## Resetting a form with a React key

<!-- entry: resetting-a-form-with-a-react-key -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `resetting-a-form-with-a-react-key.jsx`

```jsx
export const renderExample = ([photo], set) => (
  <div className="w-paper">
    <div className="w-row">
      {['Pier', 'Cove'].map((p) => (
        <button key={p} aria-pressed={p === photo} onClick={() => set(0, p)}>
          {p}
        </button>
      ))}
    </div>
    <div key={photo} className="w-card">
      <div className="w-art" style={{ filter: photo === 'Cove' ? 'hue-rotate(110deg)' : 'none' }} />
      <label>
        Temporary caption for {photo}
        <input defaultValue="" placeholder="Type here before switching" />
      </label>
    </div>
    <small>key = {photo} · changing photos discards this practice draft</small>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './resetting-a-form-with-a-react-key.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Pier"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Photo"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Pier","Cove"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Type a caption for Pier, switch to Cove and then switch back. Use a stable record identity as the key of the smallest resettable subtree. Confirm or persist valuable work before switching in a real editor.

[Lesson](../guides/lab-frontend.md#resetting-a-form-with-a-react-key) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resetting-a-form-with-a-react-key) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resetting-a-form-with-a-react-key/SKILL.md) · [↑ Contents](#contents)

## Functional state updates in a batch

<!-- entry: functional-state-updates-in-a-batch -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `functional-state-updates-in-a-batch.jsx`

```jsx
export const renderExample = ([mode, n], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Stamp card</b>
      <output>{n} / 12</output>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 6 }}>
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          style={{
            aspectRatio: '1',
            borderRadius: '50%',
            background: i < n ? 'var(--wc)' : 'var(--wt)',
          }}
        />
      ))}
    </div>
    <code>{mode === 'Updater' ? 'v => v + 1' : 'current + 1'} · ×3</code>
    <div className={mode === 'Updater' ? 'w-ok' : 'w-inset'}>
      {n > 9
        ? 'Clear the card for another trial.'
        : mode === 'Updater'
          ? 'Each addition uses the last total. The next pack adds three.'
          : 'All three calls read the same total. The next pack adds only one.'}
    </div>
    <button
      disabled={n > 9}
      onClick={() => {
        for (let i = 0; i < 3; i++) set(1, mode === 'Updater' ? (v) => v + 1 : n + 1)
      }}
    >
      Add one pack of three
    </button>
    <button className="w-inline" onClick={() => set(1, 0)}>
      Clear card
    </button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './functional-state-updates-in-a-batch.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Updater",0])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Strategy"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Updater","Snapshot"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Stamps"} <input type="range" min={0} max={12} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Start at zero, add a pack and compare snapshot replacement with functional updates. Use a functional update when the next value depends on the previous one. Keep updater functions pure and move external effects out of them.

[Lesson](../guides/lab-frontend.md#functional-state-updates-in-a-batch) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/functional-state-updates-in-a-batch) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/functional-state-updates-in-a-batch/SKILL.md) · [↑ Contents](#contents)

## Deriving a filtered selection during render

<!-- entry: deriving-a-filtered-selection-during-render -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `deriving-a-filtered-selection-during-render.jsx`

```jsx
export const renderExample = ([limit, language]) => {
  const films = [
    ['Paper boat', 'Hindi', 24],
    ['Radio Azul', 'Spanish', 68],
    ['Kites', 'Hindi', 92],
    ['Sol', 'Spanish', 32],
  ].filter(([, lang, m]) => m <= limit && (language === 'All' || language === lang))
  return (
    <div className="w-paper">
      <b>
        {language} · up to {limit} min
      </b>
      {films.map(([title, lang, m]) => (
        <div className="w-line" key={title}>
          <span>
            {title} · {lang}
          </span>
          <b>{m}m</b>
        </div>
      ))}
      <output className="w-inset">
        {films.length} films · {films.reduce((sum, f) => sum + f[2], 0)} minutes
      </output>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './deriving-a-filtered-selection-during-render.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([75,"All"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Maximum runtime"} <input type="range" min={15} max={100} step={5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Language"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["All","Hindi","Spanish"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Move the time limit and change language. Add up the displayed runtimes. Filter during render using current props and state. Derive totals from that result before considering memoisation or effects.

[Lesson](../guides/lab-frontend.md#deriving-a-filtered-selection-during-render) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deriving-a-filtered-selection-during-render) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deriving-a-filtered-selection-during-render/SKILL.md) · [↑ Contents](#contents)

## Controlled and uncontrolled text inputs

<!-- entry: controlled-and-uncontrolled-text-inputs -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `controlled-and-uncontrolled-text-inputs.jsx`

```jsx
export const renderExample = ([text], set) => (
  <div className="w-paper">
    <label>
      Linked sign · value
      <input value={text} onChange={(e) => set(0, e.target.value)} />
    </label>
    <label>
      Local proof · defaultValue
      <input defaultValue={text} />
    </label>
    <button onClick={() => set(0, text === 'Day Cafe' ? 'Moon Cafe' : 'Day Cafe')}>
      Update shared value
    </button>
    <output className="w-inset">React value · {text || 'empty'}</output>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './controlled-and-uncontrolled-text-inputs.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Moon Cafe"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Shared value"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Edit the shared value and then the local note. Try the update button. Use value with onChange for a controlled field or defaultValue for a browser-owned draft. Keep the mode stable for the lifetime of the input.

[Lesson](../guides/lab-frontend.md#controlled-and-uncontrolled-text-inputs) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/controlled-and-uncontrolled-text-inputs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/controlled-and-uncontrolled-text-inputs/SKILL.md) · [↑ Contents](#contents)

## Mutually exclusive component states

<!-- entry: mutually-exclusive-component-states -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `mutually-exclusive-component-states.jsx`

```jsx
export const renderExample = ([status], set) => {
  const paths = {
    Idle: [['Request map', 'Sending']],
    Sending: [
      ['Simulate success', 'Sent'],
      ['Simulate error', 'Failed'],
    ],
    Failed: [['Retry', 'Sending']],
    Sent: [['New request', 'Idle']],
  }
  return (
    <div className="w-paper">
      <span className="w-label">Archive · {status}</span>
      <div className={status === 'Failed' ? 'w-error' : status === 'Sent' ? 'w-ok' : 'w-inset'}>
        {
          {
            Idle: 'Map A14 available',
            Sending: 'Sending request…',
            Failed: 'Request failed. Try again.',
            Sent: 'Request received.',
          }[status]
        }
      </div>
      {paths[status].map(([label, next]) => (
        <button key={label} onClick={() => set(0, next)}>
          {label}
        </button>
      ))}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './mutually-exclusive-component-states.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Idle"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Status"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Idle","Sending","Failed","Sent"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Start a request, choose the failure path and then retry to completion. Represent idle, sending, success and failure as a single status. Derive text and available actions from that status and constrain transitions.

[Lesson](../guides/lab-frontend.md#mutually-exclusive-component-states) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mutually-exclusive-component-states) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mutually-exclusive-component-states/SKILL.md) · [↑ Contents](#contents)

## Immutable edits to nested records

<!-- entry: immutable-edits-to-nested-records -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node immutable-edits-to-nested-records.mjs
```

**File** · `immutable-edits-to-nested-records.mjs`

```js
// Immutable edits to nested records
const preview = (name, value) => {
  const before = [
      { name: 'Beacon', pos: { lat: 43, lon: 6 } },
      { name: 'Bridge', pos: { lat: 44, lon: 7 } },
    ],
    after = before.map((x) => (x.name === name ? { ...x, pos: { ...x.pos, lat: value } } : x))
  return {
    title: 'Changed branch · ' + name,
    table: [
      ['Landmark', 'Saved', 'Proposed', 'Identity'],
      ...before.map((x, i) => [
        x.name,
        x.pos.lat,
        after[i].pos.lat,
        x === after[i] ? 'Shared' : 'Copied',
      ]),
    ],
    code: '{ ...row, pos: { ...row.pos, lat: value } }',
    note: 'The root array and the edited position are new objects. The other row can be reused.',
  }
}

const result = preview(
  "Beacon", // Edit · Beacon / Bridge
  51, // New latitude · 40–56°
)
console.log(result)
```

**Apply** · Choose a landmark and adjust the latitude. Compare the saved and proposed coordinates. Use map to replace the selected record and object spread for its changed child. Check object identity for the changed branch and its neighbours.

[Lesson](../guides/lab-frontend.md#immutable-edits-to-nested-records) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/immutable-edits-to-nested-records) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/immutable-edits-to-nested-records/SKILL.md) · [↑ Contents](#contents)

## Preserving a draft across hidden panels

<!-- entry: preserving-a-draft-across-hidden-panels -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `preserving-a-draft-across-hidden-panels.jsx`

```jsx
export const renderExample = ([strategy, panel], set) => (
  <div className="w-paper">
    <div className="w-row">
      {['Notes', 'Schedule'].map((p) => (
        <button key={p} onClick={() => set(1, p)} aria-pressed={p === panel}>
          {p}
        </button>
      ))}
    </div>
    {(panel === 'Notes' || strategy === 'Keep mounted') && (
      <label hidden={panel !== 'Notes'}>
        Practice note
        <textarea rows={3} defaultValue="Start at bar 8" />
      </label>
    )}
    {panel === 'Schedule' && <div className="w-inset">Room C · 4:30 pm</div>}
    <small>{strategy} · practice notes only</small>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './preserving-a-draft-across-hidden-panels.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Keep mounted","Notes"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Strategy"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Keep mounted","Unmount"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Panel"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Notes","Schedule"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Type a note, switch to Schedule and return. Compare the two mounting strategies. Use hidden for a small persistent subtree or lift valuable data above panels that unmount. Keep hidden controls out of the keyboard path.

[Lesson](../guides/lab-frontend.md#preserving-a-draft-across-hidden-panels) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-a-draft-across-hidden-panels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-a-draft-across-hidden-panels/SKILL.md) · [↑ Contents](#contents)
