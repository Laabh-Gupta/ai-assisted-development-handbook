[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Working together

## Contents

[Presence that grows stale](#presence-that-grows-stale) · [Showing who can see a shared link](#showing-who-can-see-a-shared-link) · [Tracking resolved conversations](#tracking-resolved-conversations) · [Notifications that group related activity](#notifications-that-group-related-activity) · [A clear editing handoff](#a-clear-editing-handoff) · [Mentions with matching names](#mentions-with-matching-names) · [Unread markers in a busy feed](#unread-markers-in-a-busy-feed) · [Meaningful change histories](#meaningful-change-histories)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Presence that grows stale

<!-- entry: presence-that-grows-stale -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `presence-that-grows-stale.jsx`

```jsx
export const renderExample = ([age, ok]) => (
  <div className="w-paper">
    <b>Issue 14 · lettering</b>
    <div className="w-row">
      <div className="w-avatar">ME</div>
      <div className="w-stack">
        <b>Mel Ellis</b>
        <span className="w-row">
          <i
            className="w-dot"
            style={{ background: !ok || age >= 15 ? '#758191' : age >= 5 ? '#b57621' : '#26704e' }}
          />
          {!ok
            ? 'Updates paused'
            : age >= 15
              ? 'Presence unknown'
              : age >= 5
                ? 'Recently seen'
                : 'Recent activity'}
        </span>
      </div>
    </div>
    <span className="w-note">Last signal · {age === 0 ? 'just now' : age + ' minutes ago'}</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './presence-that-grows-stale.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([2,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Last signal"} <input type="range" min={0} max={60} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Connected"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Increase the time since the last signal and simulate a lost connection. Base presence on a dated signal with an expiry window. Describe it as recent activity and avoid claiming someone is reading the page.

[Lesson](../guides/lab-ux-design.md#presence-that-grows-stale) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/presence-that-grows-stale) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/presence-that-grows-stale/SKILL.md) · [↑ Contents](#contents)

## Showing who can see a shared link

<!-- entry: showing-who-can-see-a-shared-link -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node showing-who-can-see-a-shared-link.mjs
```

**File** · `showing-who-can-see-a-shared-link.mjs`

```js
// Showing who can see a shared link
const preview = (audience, permission) => {
  const people = [
    ['Invited editor', true],
    ['Studio member', audience !== 'Invite only'],
    ['Outside recipient', audience === 'Anyone with link'],
  ]
  return {
    title: audience + ' · ' + permission,
    table: [
      ['Recipient', 'With this link'],
      ...people.map(([name, ok]) => [name, ok ? permission : 'No access']),
    ],
    note:
      audience === 'Anyone with link'
        ? 'Forwarding extends access beyond the studio.'
        : 'The link alone does not establish membership. Verify access on every request.',
  }
}

const result = preview(
  "Invite only", // Audience · Invite only / Studio / Anyone with link
  "View", // Permission · View / Comment
)
console.log(result)
```

**Apply** · Change who can open the link and what they can do. Check the example recipients. Keep audience and allowed action as separate settings. Always enforce access on the server and show a concise effective access summary before sharing.

[Lesson](../guides/lab-ux-design.md#showing-who-can-see-a-shared-link) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/showing-who-can-see-a-shared-link) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/showing-who-can-see-a-shared-link/SKILL.md) · [↑ Contents](#contents)

## Tracking resolved conversations

<!-- entry: tracking-resolved-conversations -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `tracking-resolved-conversations.jsx`

```jsx
export const renderExample = ([done, show], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Open · {done ? 0 : 1}</b>
      <button aria-pressed={show} onClick={() => set(1, !show)}>
        Show closed
      </button>
    </div>
    {!done || show ? (
      <div className="w-card">
        <span className="w-chip">{done ? 'Resolved' : 'Open'}</span>
        <b>Ana · Include the year?</b>
        <p>Kim · Yes, use 1986 from the catalogue.</p>
        <button onClick={() => set(0, !done)}>
          {done ? 'Reopen thread' : 'Resolve conversation'}
        </button>
      </div>
    ) : (
      <p>No open questions. Show closed to see the decision.</p>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './tracking-resolved-conversations.jsx'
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
      <label>{"Resolved"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Show closed"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Resolve the question, include closed threads and reopen it from the archive. Keep resolution status separate from comment history. Update active counts and make closed threads reachable from a filter.

[Lesson](../guides/lab-ux-design.md#tracking-resolved-conversations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-resolved-conversations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-resolved-conversations/SKILL.md) · [↑ Contents](#contents)

## Notifications that group related activity

<!-- entry: notifications-that-group-related-activity -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `notifications-that-group-related-activity.jsx`

```jsx
export const renderExample = ([n, group]) => {
  const actions = [
    'Mina moved the title',
    'Jay placed a photo',
    'Mina changed the date',
    'Ari added a credit',
    'Mina fixed spacing',
    'Jay cropped the photo',
  ].slice(0, n)
  return (
    <div className="w-paper">
      <b>Inbox · {group ? 2 : n + 1}</b>
      <div className="w-inset">Direct request · Review page 9</div>
      {group ? (
        <details>
          <summary>Cover · {n} updates</summary>
          <ol>
            {actions.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        </details>
      ) : (
        actions.map((x) => (
          <div className="w-card" key={x}>
            {x}
          </div>
        ))
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './notifications-that-group-related-activity.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([4,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Cover edits"} <input type="range" min={1} max={6} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Group related"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Increase the number of cover edits, then open the summary to see the individual changes. Group events by object and time window. Keep direct requests separate and retain the underlying records in an expandable view.

[Lesson](../guides/lab-ux-design.md#notifications-that-group-related-activity) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/notifications-that-group-related-activity) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/notifications-that-group-related-activity/SKILL.md) · [↑ Contents](#contents)

## A clear editing handoff

<!-- entry: a-clear-editing-handoff -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `a-clear-editing-handoff.jsx`

```jsx
export const renderExample = ([state], set) => (
  <div className="w-paper">
    <span className="w-label">Live rundown · 18:00</span>
    <label>
      Opening line
      <textarea rows={2} readOnly={state !== 'You'} defaultValue="Welcome to River Week." />
    </label>
    <output>
      {
        {
          Imani: 'Imani is editing. You can read.',
          Requested: 'Waiting for Imani to hand over.',
          You: 'You have control. Edit the opening.',
          Expired: 'Control expired. Request it again.',
        }[state]
      }
    </output>
    {state !== 'You' && (
      <button disabled={state === 'Requested'} onClick={() => set(0, 'Requested')}>
        Request control
      </button>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './a-clear-editing-handoff.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Imani"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Control"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Imani","Requested","You","Expired"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Request control, then simulate approval. Compare the editable and read-only views. Use an explicit editing owner with server-side checks. Keep read access separate and show request, grant and expiry states.

[Lesson](../guides/lab-ux-design.md#a-clear-editing-handoff) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-clear-editing-handoff) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-clear-editing-handoff/SKILL.md) · [↑ Contents](#contents)

## Mentions with matching names

<!-- entry: mentions-with-matching-names -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `mentions-with-matching-names.jsx`

```jsx
export const renderExample = ([team], set) => (
  <div className="w-paper">
    <b>Call sheet · @Alex</b>
    {[
      ['Sound', 'S14'],
      ['Lighting', 'L08'],
    ].map(([k, id]) => (
      <button key={id} aria-pressed={team === k} onClick={() => set(0, k)}>
        <span className="w-avatar">{k[0]}</span>Alex Park · {k}
      </button>
    ))}
    <div className="w-inset">
      Notify @Alex · {team} · {team === 'Sound' ? 'S14' : 'L08'} only
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './mentions-with-matching-names.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Sound"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Recipient"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Sound","Lighting"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose either Alex and compare the recipient preview with the list. Resolve a mention to a stable member ID and render enough distinguishing context for the intended audience. Never route by display name alone.

[Lesson](../guides/lab-ux-design.md#mentions-with-matching-names) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mentions-with-matching-names) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mentions-with-matching-names/SKILL.md) · [↑ Contents](#contents)

## Unread markers in a busy feed

<!-- entry: unread-markers-in-a-busy-feed -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `unread-markers-in-a-busy-feed.jsx`

```jsx
export const renderExample = ([read], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>{5 - read} new</b>
      <button disabled={read === 5} onClick={() => set(0, 5)}>
        Mark all read
      </button>
    </div>
    {['Set arrived', 'Curtain hung', 'Sound check at 3', 'Doors at 6', 'All ready'].map((x, i) => (
      <div key={x} className="w-stack">
        {read === i && (
          <span
            className="w-label"
            style={{ borderTop: '2px solid var(--wc)', color: 'var(--wc)', paddingTop: 6 }}
          >
            New since your visit
          </span>
        )}
        <span style={{ fontWeight: i >= read ? 720 : 400 }}>
          {i + 1}. {x}
        </span>
      </div>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './unread-markers-in-a-busy-feed.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([2])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Read through"} <input type="range" min={0} max={5} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Move the last-read position and use Mark all read to clear the boundary. Store a per-reader position using a stable event order. Move it after messages are seen or when the reader explicitly marks them read.

[Lesson](../guides/lab-ux-design.md#unread-markers-in-a-busy-feed) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unread-markers-in-a-busy-feed) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unread-markers-in-a-busy-feed/SKILL.md) · [↑ Contents](#contents)

## Meaningful change histories

<!-- entry: meaningful-change-histories -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node meaningful-change-histories.mjs
```

**File** · `meaningful-change-histories.mjs`

```js
// Meaningful change histories
const preview = (step) => {
  const edits = [
      ['09:20', 'Paz', 'Gate', 'North', 'West'],
      ['09:45', 'Lee', 'Opening', '10:00', '10:30'],
      ['10:10', 'Uma', 'Gate', 'West', 'North'],
    ],
    row = edits[step - 1]
  return {
    title: row[1] + ' changed ' + row[2].toLowerCase() + ' at ' + row[0],
    before: row[3],
    after: row[4],
    log: edits.slice(0, step).map(([time, by, key]) => time + ' · ' + by + ' · ' + key),
    note:
      step === 3
        ? 'The gate is back to North. Both gate changes are still visible.'
        : 'This event describes one field. The earlier decisions remain in order.',
  }
}

const result = preview(
  2, // Change · 1–3
)
console.log(result)
```

**Apply** · Step through the history and inspect each old and new value. Record changes as immutable events. Render field-specific differences and preserve the chronology even when another edit reverses a change.

[Lesson](../guides/lab-ux-design.md#meaningful-change-histories) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/meaningful-change-histories) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/meaningful-change-histories/SKILL.md) · [↑ Contents](#contents)
