[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Wayfinding

## Contents

[Breadcrumbs for deep pages](#breadcrumbs-for-deep-pages) · [Active section in a sidebar](#active-section-in-a-sidebar) · [Pagination with ellipses](#pagination-with-ellipses) · [Overflow actions in a toolbar](#overflow-actions-in-a-toolbar) · [Step indicators for multi-page tasks](#step-indicators-for-multi-page-tasks) · [Nested disclosure navigation](#nested-disclosure-navigation) · [Bottom navigation labels](#bottom-navigation-labels) · [Previous and next links with context](#previous-and-next-links-with-context)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Breadcrumbs for deep pages

<!-- entry: breadcrumbs-for-deep-pages -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `breadcrumbs-for-deep-pages.jsx`

```jsx
export const renderExample = ([page], set) => {
  const path = ['Museum', 'Collection', 'Ceramics', 'Tea bowl'],
    i = path.indexOf(page)
  return (
    <div className="w-paper">
      <nav aria-label="Museum trail">
        <ol className="w-row" style={{ listStyle: 'none', padding: 0 }}>
          {path.slice(0, i + 1).map((name, j) => (
            <li key={name}>
              {j > 0 ? ' / ' : ''}
              {j === i ? (
                <span aria-current="page">{name}</span>
              ) : (
                <button className="w-inline" onClick={() => set(0, name)}>
                  {name}
                </button>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <div className="w-head">{page}</div>
      {i < 3 && <button onClick={() => set(0, path[i + 1])}>Open {path[i + 1]}</button>}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './breadcrumbs-for-deep-pages.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Tea bowl"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Page"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Tea bowl","Ceramics","Collection","Museum"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose an earlier level in the trail, then return to the object. Watch which levels remain visible. Use a labelled navigation region and an ordered list. Mark the current page and make parent levels actionable.

[Lesson](../guides/lab-ui-design.md#breadcrumbs-for-deep-pages) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/breadcrumbs-for-deep-pages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/breadcrumbs-for-deep-pages/SKILL.md) · [↑ Contents](#contents)

## Active section in a sidebar

<!-- entry: active-section-in-a-sidebar -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `active-section-in-a-sidebar.jsx`

```jsx
export const renderExample = ([selected], set) => {
  const data = { Objects: '17 sightings', Nights: '4 clear skies', Gear: '2 telescopes' }
  return (
    <div className="w-paper">
      <span className="w-label">Sky log</span>
      <div className="w-row">
        <nav aria-label="Sky log views" className="w-stack">
          {Object.keys(data).map((k) => (
            <button
              key={k}
              aria-current={k === selected ? 'page' : undefined}
              onClick={() => set(0, k)}
              style={{
                border: 0,
                borderLeft: '4px solid ' + (k === selected ? 'var(--wc)' : 'transparent'),
                background: k === selected ? 'var(--wt)' : 'transparent',
                borderRadius: 2,
                fontWeight: k === selected ? 750 : 450,
              }}
            >
              {k}
            </button>
          ))}
        </nav>
        <div style={{ flex: '1 1 110px' }} className="w-head">
          {data[selected]}
        </div>
      </div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './active-section-in-a-sidebar.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Objects"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Section"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Objects","Nights","Gear"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose an entry in the rail, then move keyboard focus away. Watch the current mark stay in place. Expose the current page with aria-current. Style it independently from keyboard focus and hover.

[Lesson](../guides/lab-ui-design.md#active-section-in-a-sidebar) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/active-section-in-a-sidebar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/active-section-in-a-sidebar/SKILL.md) · [↑ Contents](#contents)

## Pagination with ellipses

<!-- entry: pagination-with-ellipses -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `pagination-with-ellipses.jsx`

```jsx
export const renderExample = ([n], set) => {
  const pages = Array.from({ length: 18 }, (_, i) => i + 1).filter(
    (x) => x === 1 || x === 18 || Math.abs(n - x) < 2,
  )
  return (
    <div className="w-paper">
      <b>Poster archive · {n} of 18</b>
      <nav aria-label="Poster pages" className="w-row">
        {pages.map((v, i) => (
          <span key={v}>
            {v - pages[i - 1] > 1 ? '… ' : ''}
            <button
              aria-current={n === v ? 'page' : undefined}
              aria-label={'Page ' + v}
              className={n === v ? 'w-cta' : ''}
              onClick={() => set(0, v)}
            >
              {v}
            </button>
          </span>
        ))}
      </nav>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './pagination-with-ellipses.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([9])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Current page"} <input type="range" min={1} max={18} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Jump to the first, middle and last pages. Notice how the page numbers follow your choice. Treat an ellipsis as a gap in the range. Use labelled page controls and identify the current page with aria-current.

[Lesson](../guides/lab-ui-design.md#pagination-with-ellipses) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pagination-with-ellipses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pagination-with-ellipses/SKILL.md) · [↑ Contents](#contents)

## Overflow actions in a toolbar

<!-- entry: overflow-actions-in-a-toolbar -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `overflow-actions-in-a-toolbar.jsx`

```jsx
export const renderExample = ([size, open, last], set) => {
  const buttons = ['Crop', 'Adjust', 'Rotate', 'Export'],
    n = size === 'Compact' ? 2 : 4,
    button = (k) => (
      <button
        key={k}
        onClick={() => {
          set(2, k)
          set(1, false)
        }}
      >
        {k}
      </button>
    )
  return (
    <div className="w-paper">
      <div className="w-art" />
      <div className="w-row">
        {buttons.slice(0, n).map(button)}
        {n < 4 && (
          <button aria-expanded={open} onClick={() => set(1, !open)}>
            More …
          </button>
        )}
      </div>
      {open && n < 4 && <div className="w-inset w-row">{buttons.slice(n).map(button)}</div>}
      <span role="status">Selected tool · {last}</span>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './overflow-actions-in-a-toolbar.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Compact",false,"None"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Toolbar"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Compact","Wide"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"More open"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
      <label>{"Last action"} <select value={values[2]} onChange={e => set(2, e.target.value)}>{["None","Crop","Adjust","Rotate","Export"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose the compact toolbar, open More and run an action. Look for the same action on the wide version. Keep action order stable and give the disclosure a text label and expanded state. Use ordinary buttons when a menu keyboard model is unnecessary.

[Lesson](../guides/lab-ui-design.md#overflow-actions-in-a-toolbar) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/overflow-actions-in-a-toolbar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/overflow-actions-in-a-toolbar/SKILL.md) · [↑ Contents](#contents)

## Step indicators for multi-page tasks

<!-- entry: step-indicators-for-multi-page-tasks -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `step-indicators-for-multi-page-tasks.jsx`

```jsx
export const renderExample = ([n], set) => (
  <div className="w-paper">
    <b>Join the club · {n}/4</b>
    <ol style={{ listStyle: 'none', padding: 0 }} className="w-stack">
      {['Details', 'Interests', 'Schedule', 'Review'].map((t, i) => (
        <li
          key={t}
          aria-current={n === i + 1 ? 'step' : undefined}
          style={{ fontWeight: n === i + 1 ? 760 : 430 }}
        >
          {i + 1 < n ? '✓ Done' : i + 1 === n ? '● Now' : '○ Later'} · {t}
        </li>
      ))}
    </ol>
    <div className="w-line">
      <button disabled={n === 1} onClick={() => set(0, n - 1)}>
        Back
      </button>
      <button className="w-cta" disabled={n === 4} onClick={() => set(0, n + 1)}>
        Next
      </button>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './step-indicators-for-multi-page-tasks.jsx'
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
      <label>{"Stage"} <input type="range" min={1} max={4} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Move through the membership stages. Compare the current number with the list of steps. Use an ordered list with aria-current step. Keep navigation independent from the progress graphic and mark completed steps explicitly.

[Lesson](../guides/lab-ui-design.md#step-indicators-for-multi-page-tasks) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/step-indicators-for-multi-page-tasks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/step-indicators-for-multi-page-tasks/SKILL.md) · [↑ Contents](#contents)

## Nested disclosure navigation

<!-- entry: nested-disclosure-navigation -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `nested-disclosure-navigation.jsx`

```jsx
export const renderExample = ([open, dish], set) => (
  <div className="w-paper">
    {[
      ['Breakfast', 'Toast', 'Porridge'],
      ['Supper', 'Stew', 'Soup'],
    ].map(([group, ...dishes]) => (
      <div key={group} className="w-stack">
        <button
          aria-expanded={group === open}
          onClick={() => set(0, group === open ? 'Closed' : group)}
        >
          {group === open ? '−' : '+'} {group}
        </button>
        {group === open && (
          <div className="w-row" style={{ paddingLeft: 18 }}>
            {dishes.map((d) => (
              <button key={d} aria-pressed={dish === d} onClick={() => set(1, d)}>
                {d}
              </button>
            ))}
          </div>
        )}
      </div>
    ))}
    <b>Reading · {dish}</b>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './nested-disclosure-navigation.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Breakfast","Toast"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Branch"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Breakfast","Supper","Closed"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Recipe"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Toast","Porridge","Stew","Soup"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Open a meal, choose a dish and collapse the group. The dish should remain selected. Use a button with aria-expanded for the parent. Remove collapsed children from the tab order and keep selection persistent.

[Lesson](../guides/lab-ui-design.md#nested-disclosure-navigation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nested-disclosure-navigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nested-disclosure-navigation/SKILL.md) · [↑ Contents](#contents)

## Bottom navigation labels

<!-- entry: bottom-navigation-labels -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `bottom-navigation-labels.jsx`

```jsx
export const renderExample = ([labels, tab], set) => (
  <div className="w-paper" style={{ maxWidth: 340 }}>
    <b className="w-label">City tram</b>
    <div className="w-head">{tab}</div>
    <div className="w-inset">
      {{ Routes: 'Line 5 · 6 stops', Tickets: '1 day pass', Alerts: 'West stop closed' }[tab]}
    </div>
    <nav aria-label="Tram sections" style={{ display: 'flex', gap: 4 }}>
      {['Routes', 'Tickets', 'Alerts'].map((x, i) => (
        <button
          key={x}
          aria-label={x}
          aria-pressed={tab === x}
          style={{ flex: 1, padding: 5, flexDirection: 'column' }}
          onClick={() => set(1, x)}
        >
          <span aria-hidden="true" style={{ fontSize: 20 }}>
            {['⇆', '▤', '!'][i]}
          </span>
          <span
            style={{
              visibility: labels === 'All' || x === tab ? 'visible' : 'hidden',
              fontSize: 12,
            }}
          >
            {x}
          </span>
        </button>
      ))}
    </nav>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './bottom-navigation-labels.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["All","Routes"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Labels"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["All","Selected"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Page"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Routes","Tickets","Alerts"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose an icon, then reveal every caption. Compare your guess with the selected destination. Give each destination a stable name and preserve the active indicator when the bar shrinks. Avoid moving a button as it becomes selected.

[Lesson](../guides/lab-ui-design.md#bottom-navigation-labels) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bottom-navigation-labels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bottom-navigation-labels/SKILL.md) · [↑ Contents](#contents)

## Previous and next links with context

<!-- entry: previous-and-next-links-with-context -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `previous-and-next-links-with-context.jsx`

```jsx
export const renderExample = ([lesson, names], set) => {
  const lessons = ['First knot', 'Warp threads', 'Weave rows', 'Trim ends'],
    i = lessons.indexOf(lesson)
  return (
    <div className="w-paper">
      <b className="w-label">Weave / {i + 1}</b>
      <div className="w-head">{lesson}</div>
      <div className="w-rule" />
      <nav aria-label="Weaving lessons" className="w-line">
        {i > 0 && (
          <button onClick={() => set(0, lessons[i - 1])}>
            ← {names ? lessons[i - 1] : 'Previous'}
          </button>
        )}
        {i < 3 && (
          <button onClick={() => set(0, lessons[i + 1])}>
            {names ? lessons[i + 1] : 'Next'} →
          </button>
        )}
      </nav>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './previous-and-next-links-with-context.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Warp threads",true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Lesson"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Warp threads","First knot","Weave rows","Trim ends"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Show names"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Follow the labelled links and switch off the names to compare the two experiences. Name each destination in the link text. Omit the unavailable direction at the boundaries and retain consistent placement.

[Lesson](../guides/lab-ui-design.md#previous-and-next-links-with-context) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/previous-and-next-links-with-context) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/previous-and-next-links-with-context/SKILL.md) · [↑ Contents](#contents)
