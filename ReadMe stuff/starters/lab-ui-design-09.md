[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Status and feedback

## Contents

[Progress with an unknown total](#progress-with-an-unknown-total) · [Save status that follows edits](#save-status-that-follows-edits) · [Inline validation with correction](#inline-validation-with-correction) · [Notification count badges](#notification-count-badges) · [Multi-stage file status](#multi-stage-file-status) · [Scoped service notices](#scoped-service-notices) · [Reconnecting without hiding work](#reconnecting-without-hiding-work) · [Task completion receipts](#task-completion-receipts)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Progress with an unknown total

<!-- entry: progress-with-an-unknown-total -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `progress-with-an-unknown-total.jsx`

```jsx
export const renderExample = ([known, n]) => (
  <div className="w-paper">
    <b>Photo library</b>
    <progress
      aria-label="Photos copied"
      max={20}
      value={known ? n : undefined}
      style={{ width: '100%', accentColor: 'var(--wc)' }}
    />
    <div role="status">
      {known
        ? n === 20
          ? 'All 20 photos copied'
          : n + ' of 20 photos · ' + n * 5 + '%'
        : 'Finding photos…'}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './progress-with-an-unknown-total.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,7])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Total known"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Copied"} <input type="range" min={0} max={20} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Toggle file discovery and change the completed count. Look for the moment an exact percentage becomes meaningful. Omit the value attribute on an indeterminate progress element. Set a real maximum and update the accompanying status once a total arrives.

[Lesson](../guides/lab-ui-design.md#progress-with-an-unknown-total) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/progress-with-an-unknown-total) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/progress-with-an-unknown-total/SKILL.md) · [↑ Contents](#contents)

## Save status that follows edits

<!-- entry: save-status-that-follows-edits -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node save-status-that-follows-edits.mjs
```

**File** · `save-status-that-follows-edits.mjs`

```js
// Save status that follows edits
const preview = (v, sent, busy) => ({
  title:
    sent > v
      ? 'Check revision order'
      : sent === v
        ? 'Saved'
        : busy
          ? 'Saving changes'
          : 'Unsaved edits',
  trail: ['Writing v' + v, 'Confirmed v' + sent],
  note:
    sent > v
      ? 'The server has a newer version. Reload before merging.'
      : v === sent
        ? 'The current text is on the server.'
        : busy
          ? 'Keep the dirty flag until this version is confirmed.'
          : 'The confirmation covers only version ' + sent + '.',
})

const result = preview(
  4, // Current version · 3–7
  3, // Confirmed · 0–4
  false, // Sending
)
console.log(result)
```

**Apply** · Change the acknowledged version, then add one edit. Check which version the badge describes. Track the edit revision separately from the last acknowledged revision. Prevent older acknowledgements from clearing newer edits.

[Lesson](../guides/lab-ui-design.md#save-status-that-follows-edits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/save-status-that-follows-edits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/save-status-that-follows-edits/SKILL.md) · [↑ Contents](#contents)

## Inline validation with correction

<!-- entry: inline-validation-with-correction -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `inline-validation-with-correction.jsx`

```jsx
export const renderExample = ([v, tried], set, uid) => {
  const ok = /^[0-9]{4}$/.test(v)
  return (
    <div className="w-paper">
      <label>
        Collection number
        <input
          inputMode="numeric"
          maxLength={4}
          value={v}
          aria-describedby={uid}
          aria-invalid={tried && !ok}
          onChange={(e) => {
            set(0, e.target.value)
            set(1, false)
          }}
        />
      </label>
      <span id={uid} className={tried ? (ok ? 'w-ok' : 'w-error') : 'w-note'}>
        {tried
          ? ok
            ? 'Ready to collect'
            : 'Enter exactly four digits, including the first zero.'
          : 'Four digits from your collection slip'}
      </span>
      <button onClick={() => set(1, true)}>Check number</button>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './inline-validation-with-correction.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["043",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Code"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
      <label>{"Attempted"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Enter three digits and try to continue. Add the final digit and try again. Connect help and error text to the input with aria-describedby. Avoid announcing errors before a person has tried to continue.

[Lesson](../guides/lab-ui-design.md#inline-validation-with-correction) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inline-validation-with-correction) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inline-validation-with-correction/SKILL.md) · [↑ Contents](#contents)

## Notification count badges

<!-- entry: notification-count-badges -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `notification-count-badges.jsx`

```jsx
export const renderExample = ([n, open], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Team desk</b>
      <button
        onClick={() => set(1, !open)}
        aria-expanded={open}
        style={{ position: 'relative', margin: 9 }}
      >
        Inbox{' '}
        <span
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            overflow: 'hidden',
            clipPath: 'inset(50%)',
            whiteSpace: 'nowrap',
          }}
        >
          {n} unread {n === 1 ? 'message' : 'messages'}
        </span>
        {n > 0 && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: -13,
              top: -15,
              padding: '2px 6px',
              borderRadius: 14,
              background: '#9d223a',
              color: 'white',
              fontSize: 12,
            }}
          >
            {n > 99 ? '99+' : n}
          </span>
        )}
      </button>
    </div>
    {open && (
      <div className="w-inset">
        {n
          ? 'You have ' + n + (n === 1 ? ' unread message.' : ' unread messages.')
          : 'You are caught up.'}
      </div>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './notification-count-badges.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([105,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Unread"} <input type="range" min={0} max={180} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Inbox open"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Increase unread mail past the visible limit and open the inbox to see the full count. Hide an empty badge and give the parent control an accessible name containing the uncapped count. Use a live region only for material changes.

[Lesson](../guides/lab-ui-design.md#notification-count-badges) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/notification-count-badges) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/notification-count-badges/SKILL.md) · [↑ Contents](#contents)

## Multi-stage file status

<!-- entry: multi-stage-file-status -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `multi-stage-file-status.jsx`

```jsx
export const renderExample = ([state], set) => (
  <div className="w-paper">
    <b>Harbour walk.mp4</b>
    {['Transfer', 'Convert', 'Preview'].map((name, i) => (
      <div key={name} className="w-line">
        {name}
        <span className="w-chip">
          {state === 'Ready' || (i === 0 && state !== 'Uploading')
            ? 'Done'
            : state === 'Uploading'
              ? i === 0
                ? 'Sending'
                : 'Waiting'
              : i === 1
                ? state
                : 'Waiting'}
        </span>
      </div>
    ))}
    {state === 'Failed' && <button onClick={() => set(0, 'Processing')}>Retry conversion</button>}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './multi-stage-file-status.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Processing"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"State"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Processing","Failed","Ready","Uploading"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Set the conversion to failed, then retry that step. The upload should remain complete. Track transfer and processing independently. Retry only the failed step when the original upload is still available.

[Lesson](../guides/lab-ui-design.md#multi-stage-file-status) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/multi-stage-file-status) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/multi-stage-file-status/SKILL.md) · [↑ Contents](#contents)

## Scoped service notices

<!-- entry: scoped-service-notices -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `scoped-service-notices.jsx`

```jsx
export const renderExample = ([on, edited], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Photo desk</b>
      <button onClick={() => set(1, !edited)}>{edited ? 'Undo edit' : 'Crop locally'}</button>
    </div>
    <div className="w-art" style={{ marginInline: edited ? '15%' : 0 }} />
    {!on && <p className="w-error">Sharing is paused. Keep editing this draft here.</p>}
    <div className="w-line">
      Sharing<span className="w-chip">{on ? 'Ready' : 'Paused'}</span>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './scoped-service-notices.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Sharing available"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Draft edited"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Pause and restore sharing. Try editing while the sharing control is unavailable. Distinguish local panel states from site-wide alerts. Update the wording and available controls together when service recovers.

[Lesson](../guides/lab-ui-design.md#scoped-service-notices) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoped-service-notices) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoped-service-notices/SKILL.md) · [↑ Contents](#contents)

## Reconnecting without hiding work

<!-- entry: reconnecting-without-hiding-work -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `reconnecting-without-hiding-work.jsx`

```jsx
export const renderExample = ([state]) => (
  <div className="w-paper" style={{ background: '#132a37', color: '#fff' }}>
    <b className="w-label">Platform 6 · Local</b>
    <div className="w-number">{state === 'Fresh' ? '10:29' : '10:25'}</div>
    <div style={{ color: state === 'Fresh' ? '#a8f1d2' : '#ffdc99' }}>
      {state === 'Fresh' ? 'Updated at 10:16' : state + ' · Last updated 10:05'}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './reconnecting-without-hiding-work.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Offline"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Connection"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Offline","Reconnecting","Waiting for data","Fresh"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Move from offline through reconnecting to a fresh update. Check when the arrival time changes. Keep the last confirmed snapshot visible and distinguish an active connection from a successful synchronisation. Clear the warning only on fresh data.

[Lesson](../guides/lab-ui-design.md#reconnecting-without-hiding-work) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reconnecting-without-hiding-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reconnecting-without-hiding-work/SKILL.md) · [↑ Contents](#contents)

## Task completion receipts

<!-- entry: task-completion-receipts -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `task-completion-receipts.jsx`

```jsx
export const renderExample = ([state, show], set) => (
  <div className="w-paper">
    <b className="w-label">Street repairs</b>
    {state === 'Pending' ? (
      <p>Waiting for the repair desk to confirm…</p>
    ) : (
      <>
        <div className="w-ok">✓ Report received</div>
        <strong className="w-mono">Ref · LAMP-047</strong>
        <button aria-expanded={show} onClick={() => set(1, !show)}>
          Report details
        </button>
        {show && (
          <div>
            Streetlight 4 · Willow Lane
            <br />
            Keep your reference to check progress.
          </div>
        )}
      </>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './task-completion-receipts.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Accepted",true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Response"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Accepted","Pending"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Details"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Switch between pending and accepted. Expand the confirmed location and record number. Render confirmation from the accepted record. Keep the reference selectable and omit it when the submission is still pending.

[Lesson](../guides/lab-ui-design.md#task-completion-receipts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/task-completion-receipts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/task-completion-receipts/SKILL.md) · [↑ Contents](#contents)
