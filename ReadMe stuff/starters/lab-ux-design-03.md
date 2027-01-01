[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# First use and permissions

## Contents

[First task from an empty screen](#first-task-from-an-empty-screen) · [A removable sample workspace](#a-removable-sample-workspace) · [Ask for permission in context](#ask-for-permission-in-context) · [Optional onboarding checklists](#optional-onboarding-checklists) · [Resume a partially completed setup](#resume-a-partially-completed-setup) · [Feature hints that retire themselves](#feature-hints-that-retire-themselves) · [Guest access before registration](#guest-access-before-registration) · [Choosing notification frequency](#choosing-notification-frequency)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## First task from an empty screen

<!-- entry: first-task-from-an-empty-screen -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `first-task-from-an-empty-screen.jsx`

```jsx
export const renderExample = ([saved, bird], set) => (
  <div className="w-paper">
    <span className="w-label">Meadow notebook · {saved ? 1 : 0}</span>
    {saved ? (
      <div className="w-line">
        <b>{bird}</b>
        <span>North hedge · 08:15</span>
      </div>
    ) : (
      <>
        <div style={{ fontSize: 38, color: 'var(--wc)' }} aria-hidden="true">
          ⌁
        </div>
        <div className="w-head">What flew by?</div>
        <p>Keep a dated record of the birds in this meadow.</p>
        <button className="w-cta" onClick={() => set(0, true)}>
          Log a {bird.toLowerCase()}
        </button>
      </>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './first-task-from-an-empty-screen.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,"Robin"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"First sighting"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Bird"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Robin","Swift","Sparrow"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Create a first sighting. Check how the empty screen changes into a working log. Show the invitation only after a successful empty response. Replace it with the real record once the first action succeeds.

[Lesson](../guides/lab-ux-design.md#first-task-from-an-empty-screen) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/first-task-from-an-empty-screen) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/first-task-from-an-empty-screen/SKILL.md) · [↑ Contents](#contents)

## A removable sample workspace

<!-- entry: a-removable-sample-workspace -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `a-removable-sample-workspace.jsx`

```jsx
export const renderExample = ([demo, added], set) => {
  const squares = [
    ['Indigo', false, '#23386e'],
    ['Lemon', true, '#b38316'],
    ['Peach', true, '#bd5840'],
    ['Moss', false, '#196354'],
  ]
  return (
    <div className="w-paper">
      <div className="w-grid">
        {squares
          .filter(([, sample], i) => (sample ? demo : i === 0 || added))
          .map(([name, sample, c]) => (
            <div className="w-stack" key={name}>
              <div
                style={{
                  aspectRatio: '1.7',
                  background:
                    'conic-gradient(' + c + ' 25%,#eee 25% 50%,' + c + ' 50% 75%,#eee 75%)',
                }}
              />
              {name} · {sample ? 'Sample' : 'Mine'}
            </div>
          ))}
      </div>
      <button onClick={() => set(0, !demo)}>{demo ? 'Clear samples' : 'Load samples'}</button>
      <button disabled={added} onClick={() => set(1, true)}>
        Add my moss block
      </button>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './a-removable-sample-workspace.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Sample blocks"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Extra personal block"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Remove the samples after adding a personal block. Bring the samples back. Separate sample data from user records by origin. Filter on origin when hiding or clearing it and preserve any user additions.

[Lesson](../guides/lab-ux-design.md#a-removable-sample-workspace) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-removable-sample-workspace) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-removable-sample-workspace/SKILL.md) · [↑ Contents](#contents)

## Ask for permission in context

<!-- entry: ask-for-permission-in-context -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `ask-for-permission-in-context.jsx`

```jsx
export const renderExample = ([phase], set) => (
  <div className="w-paper">
    <b>Add a seed packet</b>
    {phase === 'Start' ? (
      <button onClick={() => set(0, 'Explain')}>Scan label</button>
    ) : phase === 'Explain' ? (
      <>
        <p>The camera would read the packet number. This preview has no device access.</p>
        <button onClick={() => set(0, 'Scan')}>Simulate allow</button>
      </>
    ) : phase === 'Manual' ? (
      <label>
        Printed number
        <input placeholder="S-207" />
      </label>
    ) : (
      <div className="w-ok">Sample scan · S-207 · fennel</div>
    )}
    {phase !== 'Manual' && (
      <button className="w-inline" onClick={() => set(0, 'Manual')}>
        {phase === 'Explain' ? 'Decline and type number' : 'Enter manually'}
      </button>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './ask-for-permission-in-context.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Start"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Stage"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Start","Explain","Manual","Scan"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Open the scan option, decline the simulated camera request and enter a number instead. Request access only after a deliberate interaction. Provide an alternative for denied or unavailable devices and avoid repeating requests on page load.

[Lesson](../guides/lab-ux-design.md#ask-for-permission-in-context) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ask-for-permission-in-context) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ask-for-permission-in-context/SKILL.md) · [↑ Contents](#contents)

## Optional onboarding checklists

<!-- entry: optional-onboarding-checklists -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `optional-onboarding-checklists.jsx`

```jsx
export const renderExample = ([a, b, c], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Book swap</b>
      <span className="w-chip">{Number(a) + Number(b)} / 2 essentials</span>
    </div>
    {['Set meeting place', 'Choose a date', 'Upload poster · optional'].map((label, i) => (
      <label className="w-row" key={label}>
        <input type="checkbox" checked={[a, b, c][i]} onChange={(e) => set(i, e.target.checked)} />
        {label}
      </label>
    ))}
    <output className={a && b ? 'w-ok' : 'w-inset'}>
      {a && b ? 'Ready for invitations' : 'Complete the essential steps'}
    </output>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './optional-onboarding-checklists.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,false,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Place set"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Date set"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
      <label>{"Poster uploaded"} <input type="checkbox" checked={values[2]} onChange={e => set(2, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Complete the first two tasks and leave the poster blank. Mark completion from real actions. Derive readiness from required tasks only and allow extra steps to be skipped.

[Lesson](../guides/lab-ux-design.md#optional-onboarding-checklists) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/optional-onboarding-checklists) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/optional-onboarding-checklists/SKILL.md) · [↑ Contents](#contents)

## Resume a partially completed setup

<!-- entry: resume-a-partially-completed-setup -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node resume-a-partially-completed-setup.mjs
```

**File** · `resume-a-partially-completed-setup.mjs`

```js
// Resume a partially completed setup
const preview = (shop, range, pickup) => {
  const sections = ['Shop name', 'Product range', 'Pickup details'],
    saved = [shop, range, pickup],
    next = saved.indexOf(false)
  return {
    title: next === -1 ? 'Review the stall' : 'Resume at ' + sections[next],
    check: sections.map((s, i) => [s, saved[i]]),
    note: saved.some(Boolean)
      ? 'Saved sections remain available for editing. Start at the first gap.'
      : 'No details saved yet. Begin with a shop name.',
  }
}

const result = preview(
  true, // Shop saved
  true, // Range saved
  false, // Pickup saved
)
console.log(result)
```

**Apply** · Change the saved sections and compare the suggested next action. Use stable section IDs and consider a step complete only after saving it. Recheck prerequisites before resuming a later step.

[Lesson](../guides/lab-ux-design.md#resume-a-partially-completed-setup) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resume-a-partially-completed-setup) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resume-a-partially-completed-setup/SKILL.md) · [↑ Contents](#contents)

## Feature hints that retire themselves

<!-- entry: feature-hints-that-retire-themselves -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `feature-hints-that-retire-themselves.jsx`

```jsx
export const renderExample = ([hint, pin], set) => (
  <div className="w-paper">
    <span className="w-label">Piano scores</span>
    <div className="w-line">
      <b>Opal · Etude</b>
      <button
        onClick={() => {
          set(1, !pin)
          set(0, false)
        }}
        aria-pressed={pin}
      >
        {pin ? 'Unpin' : 'Pin score'}
      </button>
    </div>
    {hint ? (
      <aside className="w-inset">
        Pin a score to keep it above the rest.{' '}
        <button className="w-inline" onClick={() => set(0, false)}>
          Got it
        </button>
      </aside>
    ) : (
      <button className="w-inline" onClick={() => set(0, true)}>
        How does pinning work?
      </button>
    )}
    <span className="w-note">{pin ? 'Pinned above recent scores' : 'In recent scores'}</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './feature-hints-that-retire-themselves.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Show hint"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Pinned"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Pin the score, unpin it and reopen the help tip. Track completion separately from dismissal. Scope the hint to this action and keep a way to reopen it.

[Lesson](../guides/lab-ux-design.md#feature-hints-that-retire-themselves) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/feature-hints-that-retire-themselves) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/feature-hints-that-retire-themselves/SKILL.md) · [↑ Contents](#contents)

## Guest access before registration

<!-- entry: guest-access-before-registration -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `guest-access-before-registration.jsx`

```jsx
export const renderExample = ([stage, text], set) => (
  <div className="w-paper">
    <div className="w-art" style={{ padding: 15, minHeight: 155 }}>
      <b style={{ background: '#fffbea', padding: 4, lineHeight: 2 }}>{text || 'Add a greeting'}</b>
    </div>
    {stage === 'Guest' ? (
      <>
        <small>Guest draft · this visit only</small>
        <button onClick={() => set(0, 'Save request')}>Save to my shelf</button>
      </>
    ) : stage === 'Save request' ? (
      <>
        <p>Sign in to keep this card across visits. Your draft stays here while you decide.</p>
        <button onClick={() => set(0, 'Saved')}>Simulate sign-in and save</button>
        <button onClick={() => set(0, 'Guest')}>Keep editing as guest</button>
      </>
    ) : (
      <div className="w-ok">Sample shelf · card saved</div>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './guest-access-before-registration.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Guest","See you by the sea"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Stage"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Guest","Save request","Saved"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Greeting"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Edit the greeting and move through the simulated sign-in step. Keep temporary work in a local draft. Carry its identifier through sign-in and confirm a successful save before removing it.

[Lesson](../guides/lab-ux-design.md#guest-access-before-registration) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/guest-access-before-registration) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/guest-access-before-registration/SKILL.md) · [↑ Contents](#contents)

## Choosing notification frequency

<!-- entry: choosing-notification-frequency -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-notification-frequency.mjs
```

**File** · `choosing-notification-frequency.mjs`

```js
// Choosing notification frequency
const preview = (mode, n, other) => {
  const values = [n, other ? 2 : 0, 0, 0, other ? 1 : 0, 0, 0],
    sum = values.reduce((a, b) => a + b),
    messages =
      mode === 'Each post'
        ? sum
        : mode === 'Daily'
          ? values.filter(Boolean).length
          : mode === 'Weekly'
            ? Number(sum > 0)
            : 0
  return {
    title: messages + ' messages this week',
    bars: { Mon: n, Tue: values[1], Fri: values[4] },
    unit: ' posts',
    note:
      mode === 'Off'
        ? 'No alerts. Posts remain in the garden feed.'
        : mode === 'Weekly'
          ? 'One Sunday summary if there is news.'
          : mode === 'Daily'
            ? 'One evening digest on each active day.'
            : 'A message is sent whenever someone posts.',
  }
}

const result = preview(
  "Each post", // Delivery · Each post / Daily / Weekly / Off
  3, // Monday posts · 0–8
  true, // Other days active
)
console.log(result)
```

**Apply** · Compare every update with a daily digest, a weekly summary and no alerts. Make notification choices explicit and reversible. Preview the delivery pattern using realistic timestamps before saving a preference.

[Lesson](../guides/lab-ux-design.md#choosing-notification-frequency) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-notification-frequency) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-notification-frequency/SKILL.md) · [↑ Contents](#contents)
