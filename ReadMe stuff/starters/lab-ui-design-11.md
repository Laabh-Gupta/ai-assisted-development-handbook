[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Workspace panels

## Contents

[Resizable split panes](#resizable-split-panes) · [Contextual property inspectors](#contextual-property-inspectors) · [A master list with a detail view](#a-master-list-with-a-detail-view) · [Persistent tool selection](#persistent-tool-selection) · [Collapsible navigation rails](#collapsible-navigation-rails) · [Responsive tool palettes](#responsive-tool-palettes) · [Pinned context during long edits](#pinned-context-during-long-edits) · [Focus mode for writing](#focus-mode-for-writing)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Resizable split panes

<!-- entry: resizable-split-panes -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `resizable-split-panes.jsx`

```jsx
export const renderExample = ([width, layout]) => (
  <div className="w-card">
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: layout === 'Stacked' ? '1fr' : width + '% minmax(0,1fr)',
        gap: 10,
      }}
    >
      <div className="w-stack" style={{ alignContent: 'start' }}>
        <b>Inbox</b>
        <span className="w-inset">Band</span>
        <span>Studio</span>
      </div>
      <div style={{ borderInlineStart: '2px solid var(--wb)', padding: 10 }}>
        <b>Friday rehearsal</b>
        <p>Start at seven. The hall opens at six.</p>
      </div>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './resizable-split-panes.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([35,"Side by side"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Inbox width"} <input type="range" min={25} max={55} step={5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Layout"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Side by side","Stacked"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Resize the inbox, then move to the narrow layout. Watch the selected message remain available. Use a native range or a focusable separator with limits. Define minimum widths and stack the panes when both cannot fit.

[Lesson](../guides/lab-ui-design.md#resizable-split-panes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resizable-split-panes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resizable-split-panes/SKILL.md) · [↑ Contents](#contents)

## Contextual property inspectors

<!-- entry: contextual-property-inspectors -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `contextual-property-inspectors.jsx`

```jsx
export const renderExample = ([chosen, n, c], set) => (
  <div className="w-paper">
    <div className="w-row">
      <button
        aria-label="Select circle"
        onClick={() => set(0, 'Circle')}
        style={{
          width: 54,
          height: 54,
          borderRadius: 50,
          background: c === 'Brown' ? '#984527' : '#1b4c86',
          outline: chosen === 'Circle' ? '2px dashed #283856' : 'none',
          outlineOffset: 2,
        }}
      />
      <button
        onClick={() => set(0, 'Title')}
        style={{ fontSize: n, borderStyle: chosen === 'Title' ? 'dashed' : 'none' }}
      >
        Solstice
      </button>
    </div>
    <div className="w-inset">
      {chosen === 'Title' ? (
        <label>
          Title size · {n}px
          <input
            type="range"
            min={16}
            max={34}
            step={2}
            value={n}
            onChange={(e) => set(1, Number(e.target.value))}
          />
        </label>
      ) : (
        <button onClick={() => set(2, c === 'Brown' ? 'Blue' : 'Brown')}>
          Change circle colour
        </button>
      )}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './contextual-property-inspectors.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Title",24,"Brown"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Object"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Title","Circle"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Size"} <input type="range" min={16} max={34} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
      <label>{"Colour"} <select value={values[2]} onChange={e => set(2, e.target.value)}>{["Brown","Blue"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Select the circle or the title in the canvas, then edit the corresponding property underneath. Keep a stable selected object ID. Store its settings independently of other objects and remove irrelevant controls from the focus order.

[Lesson](../guides/lab-ui-design.md#contextual-property-inspectors) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/contextual-property-inspectors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/contextual-property-inspectors/SKILL.md) · [↑ Contents](#contents)

## A master list with a detail view

<!-- entry: a-master-list-with-a-detail-view -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `a-master-list-with-a-detail-view.jsx`

```jsx
export const renderExample = ([id], set) => {
  const manuscripts = {
    A17: ['Cloud atlas', 'Shelf 6'],
    B34: ['The red ledger', 'Shelf 1'],
    D09: ['Bird notes', 'Shelf 9'],
  }
  return (
    <div className="w-paper">
      <b>Special collections</b>
      <div className="w-row">
        {Object.keys(manuscripts).map((k) => (
          <button key={k} aria-pressed={k === id} onClick={() => set(0, id === k ? 'None' : k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="w-inset">
        {manuscripts[id] ? (
          <>
            <div className="w-head">{manuscripts[id][0]}</div>
            {manuscripts[id][1]}
          </>
        ) : (
          'Select a manuscript'
        )}
      </div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './a-master-list-with-a-detail-view.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["A17"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Selection"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["A17","B34","D09","None"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Select each manuscript, then turn off the highlighted record. Notice how the detail area responds. Use stable IDs for selection. When the current item disappears, explicitly choose an empty state or an adjacent item.

[Lesson](../guides/lab-ui-design.md#a-master-list-with-a-detail-view) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-master-list-with-a-detail-view) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-master-list-with-a-detail-view/SKILL.md) · [↑ Contents](#contents)

## Persistent tool selection

<!-- entry: persistent-tool-selection -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `persistent-tool-selection.jsx`

```jsx
export const renderExample = ([tool, full], set) => (
  <div className="w-paper">
    <div className="w-row">
      {['Brush', 'Eraser'].map((name) => (
        <button key={name} aria-pressed={tool === name} onClick={() => set(0, name)}>
          {name}
        </button>
      ))}
    </div>
    <button
      style={{
        minHeight: 124,
        background: full
          ? 'repeating-linear-gradient(45deg,#22475e 0 10px,#2a6571 10px 22px)'
          : '#fbf6eb',
        color: full ? '#fff' : '#263133',
      }}
      onClick={() => set(1, tool === 'Brush')}
    >
      {tool === 'Brush' ? 'Paint this tile' : 'Clear this tile'}
    </button>
    <output>
      {full ? 'Tile painted' : 'Blank tile'} · {tool} active
    </output>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './persistent-tool-selection.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Brush",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Tool"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Brush","Eraser"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Painted"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Choose the eraser or brush and apply it to the tile. Changing tools alone should leave the tile untouched. Separate selected tool state from command buttons. Announce the current tool and give the canvas a visible label for its next action.

[Lesson](../guides/lab-ui-design.md#persistent-tool-selection) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/persistent-tool-selection) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/persistent-tool-selection/SKILL.md) · [↑ Contents](#contents)

## Collapsible navigation rails

<!-- entry: collapsible-navigation-rails -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `collapsible-navigation-rails.jsx`

```jsx
export const renderExample = ([open, area], set) => (
  <div className="w-card" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr' }}>
    <div className="w-stack">
      <button
        aria-label={open ? 'Collapse rail' : 'Expand rail'}
        aria-expanded={open}
        onClick={() => set(0, !open)}
      >
        {open ? '«' : '»'}
      </button>
      {['Notes', 'Starred', 'Bin'].map((k, i) => (
        <button
          key={k}
          title={k}
          aria-label={k}
          aria-pressed={area === k}
          onClick={() => set(1, k)}
        >
          {['▤', '★', '×'][i]}
          {open && ' ' + k}
        </button>
      ))}
    </div>
    <div>
      <b>{area}</b>
      <p>
        {
          {
            Notes: 'On writing short stories',
            Starred: 'Book fair list',
            Bin: 'No discarded notes',
          }[area]
        }
      </p>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './collapsible-navigation-rails.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,"Notes"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Expanded"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Area"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Notes","Starred","Bin"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Collapse the rail and choose a destination by its icon. Expand it to review the label. Keep each control’s accessible name identical in both modes. Give the collapse control a descriptive label and preserve the active destination.

[Lesson](../guides/lab-ui-design.md#collapsible-navigation-rails) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/collapsible-navigation-rails) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/collapsible-navigation-rails/SKILL.md) · [↑ Contents](#contents)

## Responsive tool palettes

<!-- entry: responsive-tool-palettes -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `responsive-tool-palettes.jsx`

```jsx
export const renderExample = ([p, shape], set) => (
  <div
    className="w-card"
    style={{ display: 'grid', gridTemplateColumns: p === 'Top' ? '1fr' : 'auto 1fr' }}
  >
    <div
      role="group"
      aria-label="Shape tools"
      className="w-row"
      style={{ flexDirection: p === 'Top' ? 'row' : 'column' }}
    >
      {['Square', 'Dot', 'Line'].map((k, i) => (
        <button key={k} aria-label={k} aria-pressed={shape === k} onClick={() => set(1, k)}>
          {['□', '●', '╱'][i]}
        </button>
      ))}
    </div>
    <div className="w-inset" style={{ display: 'grid', placeItems: 'center', minHeight: 135 }}>
      <div
        aria-label={shape}
        role="img"
        style={{
          width: 54,
          height: shape === 'Line' ? 4 : 54,
          transform: shape === 'Line' ? 'rotate(-35deg)' : 'none',
          borderRadius: shape === 'Dot' ? '50%' : 2,
          background: 'var(--wc)',
        }}
      />
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './responsive-tool-palettes.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Top","Square"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Position"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Top","Left"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Shape"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Square","Dot","Line"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose a shape, then move the palette above the canvas. Confirm the shape stays selected. Change the placement of one group using CSS layout. Avoid duplicate toolbars that create extra focus stops or conflicting values.

[Lesson](../guides/lab-ui-design.md#responsive-tool-palettes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/responsive-tool-palettes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/responsive-tool-palettes/SKILL.md) · [↑ Contents](#contents)

## Pinned context during long edits

<!-- entry: pinned-context-during-long-edits -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `pinned-context-during-long-edits.jsx`

```jsx
export const renderExample = ([pin, name]) => (
  <div className="w-card">
    <div className="w-line">
      <span className={pin ? 'w-chip' : 'w-note'}>
        {pin ? 'Title pinned' : 'Title scrolls away'}
      </span>
      <button
        onClick={(e) => {
          const pane = e.currentTarget.parentElement.nextElementSibling
          pane.scrollTop = pane.scrollHeight
        }}
      >
        Last note
      </button>
    </div>
    <div
      className="w-scroll"
      role="region"
      aria-label="Condition report"
      tabIndex={0}
      style={{ maxHeight: 168 }}
    >
      <div className="w-inset" style={{ position: pin ? 'sticky' : 'static', top: 0 }}>
        <b>{name} · Condition report</b>
      </div>
      {[
        'Frame stable',
        'Surface dust',
        'Canvas intact',
        'Signature readable',
        'Backing replaced',
        'Next review in June',
      ].map((x, i) => (
        <div style={{ padding: 10, borderBottom: '1px solid var(--wb)' }} key={x}>
          {i + 1}. {x}
        </div>
      ))}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './pinned-context-during-long-edits.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,"Bridge"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Pin record"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Work"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Bridge","Mill"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Jump to the last note and switch pinning off. Can you still see which painting the note belongs to? Set top on a sticky element inside the intended scroll container. Use a solid background and allow room for focused fields below the header.

[Lesson](../guides/lab-ui-design.md#pinned-context-during-long-edits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pinned-context-during-long-edits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pinned-context-during-long-edits/SKILL.md) · [↑ Contents](#contents)

## Focus mode for writing

<!-- entry: focus-mode-for-writing -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `focus-mode-for-writing.jsx`

```jsx
export const renderExample = ([focus, text], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Draft 02</b>
      <button aria-pressed={focus} onClick={() => set(0, !focus)}>
        {focus ? 'Show tools' : 'Focus mode'}
      </button>
    </div>
    <textarea
      rows={3}
      aria-label="Poem"
      value={text}
      maxLength={96}
      style={{ fontFamily: 'Georgia', fontSize: 20 }}
      onChange={(e) => set(1, e.target.value)}
    />
    {!focus && (
      <div className="w-inset">
        {text.trim() ? text.trim().split(/\s+/).length : 0} words · Check the last line
      </div>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './focus-mode-for-writing.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,"Fog gathers at the river bend"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Focus mode"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Verse"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Edit the verse and enter focus mode. Return to the full view and check the word count. Separate presentation preferences from the document state. Leave a visible way to restore the interface and avoid moving focus into hidden controls.

[Lesson](../guides/lab-ui-design.md#focus-mode-for-writing) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focus-mode-for-writing) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/focus-mode-for-writing/SKILL.md) · [↑ Contents](#contents)
