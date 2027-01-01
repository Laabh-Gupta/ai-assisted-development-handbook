[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Safe changes and recovery

## Contents

[Undo an accidental archive](#undo-an-accidental-archive) · [Explicit confirmation for a destructive action](#explicit-confirmation-for-a-destructive-action) · [Warning about an unsaved draft](#warning-about-an-unsaved-draft) · [Retry just the failed items](#retry-just-the-failed-items) · [Correcting a failed optimistic update](#correcting-a-failed-optimistic-update) · [Restore a previous version](#restore-a-previous-version) · [Grace period before a session ends](#grace-period-before-a-session-ends) · [Resolving conflicting edits](#resolving-conflicting-edits)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Undo an accidental archive

<!-- entry: undo-an-accidental-archive -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `undo-an-accidental-archive.jsx`

```jsx
export const renderExample = ([gone], set) => (
  <div className="w-paper">
    <span className="w-label">Island trips · {gone ? 2 : 3}</span>
    <b>Cliff walk</b>
    {!gone && (
      <div className="w-line w-card" style={{ flexDirection: 'row' }}>
        <b>Ferry guide</b>
        <button onClick={() => set(0, true)}>Archive</button>
      </div>
    )}
    <b>Old lighthouse</b>
    {gone && (
      <div role="status" className="w-line w-inset">
        Ferry guide archived<button onClick={() => set(0, false)}>Undo</button>
      </div>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './undo-an-accidental-archive.jsx'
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
      <label>{"Archived"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Archive the ferry guide and bring it back with Undo. Keep the original record ID and position. Restore by identity and avoid inserting the record twice if Undo is pressed again.

[Lesson](../guides/lab-ux-design.md#undo-an-accidental-archive) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/undo-an-accidental-archive) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/undo-an-accidental-archive/SKILL.md) · [↑ Contents](#contents)

## Explicit confirmation for a destructive action

<!-- entry: explicit-confirmation-for-a-destructive-action -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `explicit-confirmation-for-a-destructive-action.jsx`

```jsx
export const renderExample = ([stage, n], set) => (
  <div className="w-paper">
    <b>Courtyard dinner</b>
    <div>
      {stage === 'Removed' ? 0 : n} seat assignments · {n} guests
    </div>
    {stage === 'Ready' ? (
      <button onClick={() => set(0, 'Review')}>Remove seating chart</button>
    ) : stage === 'Review' ? (
      <>
        <div className="w-error">
          Remove all {n} seat assignments from Courtyard dinner? Guest names will stay.
        </div>
        <button autoFocus onClick={() => set(0, 'Ready')}>
          Keep chart
        </button>
        <button style={{ color: '#952916' }} onClick={() => set(0, 'Removed')}>
          Remove {n} assignments
        </button>
      </>
    ) : (
      <div role="status" className="w-ok">
        Chart removed from this preview.
      </div>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './explicit-confirmation-for-a-destructive-action.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Ready",32])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Stage"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Ready","Review","Removed"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Seats"} <input type="range" min={10} max={80} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Review the removal, cancel once, then complete the simulated action. Calculate the affected records at review time. Offer a safe way back and keep the final action specific to the operation.

[Lesson](../guides/lab-ux-design.md#explicit-confirmation-for-a-destructive-action) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/explicit-confirmation-for-a-destructive-action) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/explicit-confirmation-for-a-destructive-action/SKILL.md) · [↑ Contents](#contents)

## Warning about an unsaved draft

<!-- entry: warning-about-an-unsaved-draft -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `warning-about-an-unsaved-draft.jsx`

```jsx
export const renderExample = ([draft, page], set) => {
  const clean = draft === 'June notes'
  return (
    <div className="w-paper">
      {page === 'Calendar' ? (
        <>
          <b>Calendar · Friday</b>Saved subject · June notes
          <button onClick={() => set(1, 'Editor')}>Return to editor</button>
        </>
      ) : (
        <>
          <label>
            Subject
            <input
              value={draft}
              onChange={(e) => set(0, e.target.value)}
              readOnly={page === 'Confirm'}
            />
          </label>
          {page === 'Confirm' && !clean ? (
            <div className="w-stack w-inset">
              Leave and lose the new subject?
              <button onClick={() => set(1, 'Editor')}>Keep editing</button>
              <button
                onClick={() => {
                  set(0, 'June notes')
                  set(1, 'Calendar')
                }}
              >
                Discard and leave
              </button>
            </div>
          ) : (
            <button onClick={() => set(1, clean ? 'Calendar' : 'Confirm')}>Calendar</button>
          )}
        </>
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './warning-about-an-unsaved-draft.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["June notes revised","Editor"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Draft"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
      <label>{"Screen"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Editor","Confirm","Calendar"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Edit the subject, choose Calendar and try staying before discarding. Compare the draft with its saved snapshot. Intercept an internal navigation request while dirty and resume the original destination on discard.

[Lesson](../guides/lab-ux-design.md#warning-about-an-unsaved-draft) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/warning-about-an-unsaved-draft) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/warning-about-an-unsaved-draft/SKILL.md) · [↑ Contents](#contents)

## Retry just the failed items

<!-- entry: retry-just-the-failed-items -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `retry-just-the-failed-items.jsx`

```jsx
export const renderExample = ([retried, ok], set) => (
  <div className="w-paper">
    <b>Zine export · {retried && ok ? 3 : 2} / 3</b>
    {['Cover', 'Interview', 'Credits'].map((k, i) => (
      <div className="w-line" key={k}>
        <b>{k}</b>
        <span>{i === 0 && retried ? '2 tries' : '1 try'}</span>
        <span className={i === 0 && !(retried && ok) ? 'w-error' : 'w-ok'}>
          {i === 0 && !(retried && ok) ? 'Failed' : 'Done'}
        </span>
      </div>
    ))}
    {!retried ? (
      <button onClick={() => set(0, true)}>Retry cover only</button>
    ) : (
      <small>{ok ? 'All spreads ready.' : 'Cover still missing. Check the source file.'}</small>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './retry-just-the-failed-items.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Cover retried"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Retry succeeds"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Retry the cover and compare the attempt counts for all three spreads. Track an outcome for each stable item ID. Reuse the same operation identity on retry and merge results into the existing rows.

[Lesson](../guides/lab-ux-design.md#retry-just-the-failed-items) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/retry-just-the-failed-items) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/retry-just-the-failed-items/SKILL.md) · [↑ Contents](#contents)

## Correcting a failed optimistic update

<!-- entry: correcting-a-failed-optimistic-update -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `correcting-a-failed-optimistic-update.jsx`

```jsx
export const renderExample = ([state], set) => {
  const active = ['Pending', 'Accepted'].includes(state)
  return (
    <div className="w-paper">
      <span className="w-label">My tour · {active ? 4 : 3} exhibits</span>
      <div className="w-line">
        <span className="w-avatar">04</span>
        <b>The tidal clock</b>
        <b>{active ? '★' : '☆'}</b>
      </div>
      <output className={state === 'Rejected' ? 'w-error' : 'w-inset'}>
        {
          {
            Idle: 'Available to add',
            Pending: 'Added on screen · waiting for confirmation',
            Rejected: 'Could not save the clock. Your 3 earlier stops are safe.',
            Accepted: 'Clock saved to your tour.',
          }[state]
        }
      </output>
      {!active && (
        <button onClick={() => set(0, 'Pending')}>
          {state === 'Rejected' ? 'Try again' : 'Add to tour'}
        </button>
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './correcting-a-failed-optimistic-update.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Pending"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Response"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Pending","Rejected","Accepted","Idle"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Move from pending to rejected, then try again and confirm success. Keep the last confirmed value while a request is pending. On failure restore it, name what failed and offer a deliberate retry.

[Lesson](../guides/lab-ux-design.md#correcting-a-failed-optimistic-update) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/correcting-a-failed-optimistic-update) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/correcting-a-failed-optimistic-update/SKILL.md) · [↑ Contents](#contents)

## Restore a previous version

<!-- entry: restore-a-previous-version -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node restore-a-previous-version.mjs
```

**File** · `restore-a-previous-version.mjs`

```js
// Restore a previous version
const preview = (day, restore) => {
  const times = { Monday: '18:30', Tuesday: '19:00', Wednesday: '19:30' },
    now = 'Curtain at 19:30'
  return {
    title: restore ? 'Revision 4 · copied from ' + day : 'Preview ' + day,
    before: now,
    after: 'Curtain at ' + times[day],
    trail: ['Mon · 1', 'Tue · 2', 'Wed · 3', ...(restore ? ['New · 4'] : [])],
    note: restore
      ? 'Revision 3 is still available. The copy carries the chosen curtain time.'
      : 'The published line remains unchanged during preview.',
  }
}

const result = preview(
  "Monday", // Revision · Monday / Tuesday / Wednesday
  false, // Restore as new
)
console.log(result)
```

**Apply** · Choose a revision and compare the old line with the current programme. Preview restoration. Treat a restore as a new revision linked to its source. Preview the exact changes and keep later revisions available for recovery.

[Lesson](../guides/lab-ux-design.md#restore-a-previous-version) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/restore-a-previous-version) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/restore-a-previous-version/SKILL.md) · [↑ Contents](#contents)

## Grace period before a session ends

<!-- entry: grace-period-before-a-session-ends -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `grace-period-before-a-session-ends.jsx`

```jsx
export const renderExample = ([seconds, renew], set) => {
  const time = renew && seconds ? 300 : seconds
  return (
    <div className="w-paper">
      <b>Seed inventory · saved rows 18</b>
      <div className="w-number">
        {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
      </div>
      <progress max="300" value={time} aria-label="Seconds left" style={{ width: '100%' }} />
      {!time ? (
        <span className="w-error">Session ended. Sign in to continue from row 19.</span>
      ) : time <= 30 ? (
        <>
          <p>Session ending soon. Your 18 saved rows will stay.</p>
          <button onClick={() => set(1, true)}>Simulate 5 more minutes</button>
        </>
      ) : (
        <span>{renew ? 'Extension confirmed' : 'Session active'}</span>
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './grace-period-before-a-session-ends.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([25,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Seconds to expiry"} <input type="range" min={0} max={120} step={5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Extension confirmed"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Reduce the remaining time, then simulate an accepted extension before expiry. Use the server deadline for the countdown. Offer an extension where the session policy permits it and confirm renewal before dismissing the warning.

[Lesson](../guides/lab-ux-design.md#grace-period-before-a-session-ends) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grace-period-before-a-session-ends) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grace-period-before-a-session-ends/SKILL.md) · [↑ Contents](#contents)

## Resolving conflicting edits

<!-- entry: resolving-conflicting-edits -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node resolving-conflicting-edits.mjs
```

**File** · `resolving-conflicting-edits.mjs`

```js
// Resolving conflicting edits
const preview = (pick) => {
  const mine = 'Meet at the fountain.',
    theirs = 'Use the east gate.'
  return {
    title: 'Proposed directions',
    table: [
      ['Version', 'Text'],
      ['Original', 'Meet at the gate.'],
      ['Mine', mine],
      ['Theirs', theirs],
    ],
    quote: pick === 'Both' ? theirs + ' ' + mine : pick === 'My edit' ? mine : theirs,
    note:
      pick === 'Both'
        ? 'Both changes are included. Read them together before confirming.'
        : 'The other instruction is left out. Check with the other guide before saving.',
  }
}

const result = preview(
  "Both", // Keep · Both / My edit / Their edit
)
console.log(result)
```

**Apply** · Compare the two suggestions and choose a merged version with both landmarks. Compare a version identifier at save time. Preserve both drafts on conflict and let the editor choose a combined result before saving again.

[Lesson](../guides/lab-ux-design.md#resolving-conflicting-edits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resolving-conflicting-edits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resolving-conflicting-edits/SKILL.md) · [↑ Contents](#contents)
