[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Keyboard navigation

## Contents

[Skip repeated navigation](#skip-repeated-navigation) · [Roving focus in a toolbar](#roving-focus-in-a-toolbar) · [Escape to close a popup](#escape-to-close-a-popup) · [Returning focus after a dialog](#returning-focus-after-a-dialog) · [Scoped keyboard shortcuts](#scoped-keyboard-shortcuts) · [Keyboard movement in a grid](#keyboard-movement-in-a-grid) · [Enter and multiline messages](#enter-and-multiline-messages) · [Focus after removing an item](#focus-after-removing-an-item)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Skip repeated navigation

<!-- entry: skip-repeated-navigation -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `skip-repeated-navigation.jsx`

```jsx
export const renderExample = ([n, open], set) => (
  <div className="w-paper">
    <button
      className="w-inline"
      onClick={(e) => e.currentTarget.parentElement.querySelector('h3').focus()}
    >
      Skip categories ↓
    </button>
    <div className="w-row">
      {['Local', 'Books', 'Nature', 'Craft', 'World', 'Drama'].slice(0, n).map((x) => (
        <details key={x}>
          <summary>{x}</summary>Archive · {x}
        </details>
      ))}
    </div>
    <h3 className="w-head" tabIndex={-1}>
      Record of the week
    </h3>
    <button aria-expanded={open} onClick={() => set(1, !open)}>
      Field notes · 14 May
    </button>
    {open && <p>A dawn chorus recorded from the old bridge.</p>}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './skip-repeated-navigation.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([4,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Categories"} <input type="range" min={3} max={6} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Details"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Use Skip categories, then press Tab to reach the recording control. Place a real skip link first in a page. In a nested preview move focus to a local heading with tabIndex minus one so the page route stays intact.

[Lesson](../guides/lab-ux-design.md#skip-repeated-navigation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/skip-repeated-navigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/skip-repeated-navigation/SKILL.md) · [↑ Contents](#contents)

## Roving focus in a toolbar

<!-- entry: roving-focus-in-a-toolbar -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `roving-focus-in-a-toolbar.jsx`

```jsx
export const renderExample = ([style, focus], set) => {
  const names = ['Normal', 'Italic', 'Bold', 'Caps']
  return (
    <div className="w-paper">
      <div
        className="w-row"
        role="toolbar"
        aria-label="Type style"
        onKeyDown={(e) => {
          const i = names.indexOf(focus),
            to = { Home: 0, End: 3, ArrowLeft: (i + 3) % 4, ArrowRight: (i + 1) % 4 }[e.key]
          if (typeof to === 'number') {
            e.preventDefault()
            e.currentTarget.children[to].focus()
          }
        }}
      >
        {names.map((x) => (
          <button
            key={x}
            tabIndex={x === focus ? 0 : -1}
            onFocus={() => set(1, x)}
            onClick={() => set(0, x)}
            aria-pressed={style === x}
          >
            {x}
          </button>
        ))}
      </div>
      <p
        style={{
          font: '28px Georgia',
          fontStyle: style === 'Italic' ? 'italic' : 'normal',
          fontWeight: style === 'Bold' ? 800 : 400,
          textTransform: style === 'Caps' ? 'uppercase' : 'none',
        }}
      >
        The curious gardener
      </p>
      <span className="w-note">Tab enters at {focus}</span>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './roving-focus-in-a-toolbar.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Normal","Normal"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Applied"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Normal","Italic","Bold","Caps"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Last tool"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Normal","Italic","Bold","Caps"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Tab into the tools and move to another one with an arrow. Press Space to apply it. Keep one tabIndex at zero. Update it on focus and handle Home, End and the horizontal arrow keys within the toolbar.

[Lesson](../guides/lab-ux-design.md#roving-focus-in-a-toolbar) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/roving-focus-in-a-toolbar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/roving-focus-in-a-toolbar/SKILL.md) · [↑ Contents](#contents)

## Escape to close a popup

<!-- entry: escape-to-close-a-popup -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `escape-to-close-a-popup.jsx`

```jsx
export const renderExample = ([open], set) => (
  <div
    className="w-paper"
    onKeyDown={(e) => {
      if (open && e.key === 'Escape') {
        e.stopPropagation()
        e.preventDefault()
        e.currentTarget.querySelector('button').focus()
        set(0, false)
      }
    }}
  >
    <div className="w-line">
      <b>Paper · A5</b>
      <button aria-expanded={open} onClick={() => set(0, !open)}>
        Size guide
      </button>
    </div>
    {open && (
      <div className="w-inset w-stack">
        <b>148 × 210 mm</b>Half of an A4 sheet.
        <button
          onClick={(e) => {
            e.currentTarget.closest('.w-paper').querySelector('button').focus()
            set(0, false)
          }}
        >
          Close guide · Esc
        </button>
      </div>
    )}
    <div className="w-rule" />
    20 invitation cards
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './escape-to-close-a-popup.jsx'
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
      <label>{"Guide visible"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Open the guide, focus the inner button and press Escape. Handle Escape inside the open widget only. Stop propagation when handled and focus the trigger before hiding the content.

[Lesson](../guides/lab-ux-design.md#escape-to-close-a-popup) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/escape-to-close-a-popup) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/escape-to-close-a-popup/SKILL.md) · [↑ Contents](#contents)

## Returning focus after a dialog

<!-- entry: returning-focus-after-a-dialog -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `returning-focus-after-a-dialog.jsx`

```jsx
export const renderExample = ([chosen], set) => (
  <div className="w-paper">
    <b>Last preview · {chosen}</b>
    {['North', 'South'].map((k, i) => (
      <div className="w-line" key={k}>
        <span>Proof 0{i + 1}</span>
        <button
          data-proof={k}
          onClick={(e) => {
            set(0, k)
            e.currentTarget.closest('.w-paper').querySelector('dialog').showModal()
          }}
        >
          Preview {k}
        </button>
      </div>
    ))}
    <dialog
      style={{
        width: 'min(300px,80vw)',
        margin: 'auto',
        padding: 20,
        borderRadius: 14,
        border: 0,
        background: 'white',
        color: '#182336',
      }}
      aria-label="Print proof"
      onClose={(e) =>
        e.currentTarget.parentElement.querySelector('[data-proof="' + chosen + '"]')?.focus()
      }
    >
      <div className="w-stack">
        <div
          className="w-art"
          style={{ filter: chosen === 'South' ? 'hue-rotate(105deg)' : 'none' }}
        />
        Proof · {chosen}
        <button onClick={(e) => e.currentTarget.closest('dialog').close()}>Return to queue</button>
      </div>
    </dialog>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './returning-focus-after-a-dialog.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["North"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Selected proof"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["North","South"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Preview the lower sheet, close it, then check which button receives focus. Open a native dialog from the active button and remember the trigger for close. Pick a nearby fallback if that trigger is removed.

[Lesson](../guides/lab-ux-design.md#returning-focus-after-a-dialog) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/returning-focus-after-a-dialog) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/returning-focus-after-a-dialog/SKILL.md) · [↑ Contents](#contents)

## Scoped keyboard shortcuts

<!-- entry: scoped-keyboard-shortcuts -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `scoped-keyboard-shortcuts.jsx`

```jsx
export const renderExample = ([on, flag], set) => (
  <div className="w-paper">
    <button
      onClick={() => set(1, !flag)}
      onKeyDown={(e) => {
        if (
          on &&
          e.key.toLowerCase() === 'f' &&
          !e.nativeEvent.isComposing &&
          !e.repeat &&
          !e.altKey &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.shiftKey
        ) {
          e.stopPropagation()
          e.preventDefault()
          set(1, !flag)
        }
      }}
      aria-pressed={flag}
    >
      Take 12 · {flag ? 'Flagged' : 'Flag take'}
      {on ? ' [F]' : ''}
    </button>
    <label>
      Note
      <input placeholder="Faint light…" />
    </label>
    <span className="w-note">
      {on ? 'F works on the clip button only.' : 'Use the clip button directly.'}
    </span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './scoped-keyboard-shortcuts.jsx'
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
      <label>{"Shortcut enabled"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Flagged"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Focus the clip and press F, then type F in the note. Turn shortcuts off and try again. Check the event target, composition, modifiers and repeated keys. Always provide a visible button for the action.

[Lesson](../guides/lab-ux-design.md#scoped-keyboard-shortcuts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoped-keyboard-shortcuts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoped-keyboard-shortcuts/SKILL.md) · [↑ Contents](#contents)

## Keyboard movement in a grid

<!-- entry: keyboard-movement-in-a-grid -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `keyboard-movement-in-a-grid.jsx`

```jsx
export const renderExample = ([plant, spot], set) => (
  <div className="w-paper">
    <b>Greenhouse beds · mint in {plant}</b>
    <div
      role="grid"
      aria-label="Beds"
      className="w-stack"
      onKeyDown={(e) => {
        const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.key]
        if (typeof d !== 'number') return
        e.preventDefault()
        if ((d === 1 && spot % 3 === 0) || (d === -1 && spot % 3 === 1)) return
        e.currentTarget.querySelectorAll('button')[spot - 1 + d]?.focus()
      }}
    >
      {[0, 3, 6].map((k) => (
        <div
          key={k}
          role="row"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}
        >
          {[1, 2, 3].map((j) => (
            <div key={j} role="gridcell">
              <button
                style={{ width: '100%' }}
                tabIndex={k + j === spot ? 0 : -1}
                onFocus={() => set(1, k + j)}
                aria-pressed={k + j === plant}
                onClick={() => set(0, k + j)}
              >
                {k + j === plant ? 'Mint' : k + j}
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
    <span className="w-note">Tab enters at bed {spot}</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './keyboard-movement-in-a-grid.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([5,5])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Planted bed"} <input type="range" min={1} max={9} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Starting bed"} <input type="range" min={1} max={9} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Focus a bed and move with arrow keys. Press Enter to plant there. Keep a single focusable cell, calculate row and column separately and bound each coordinate. Separate focus from selection with a visible cue.

[Lesson](../guides/lab-ux-design.md#keyboard-movement-in-a-grid) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keyboard-movement-in-a-grid) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keyboard-movement-in-a-grid/SKILL.md) · [↑ Contents](#contents)

## Enter and multiline messages

<!-- entry: enter-and-multiline-messages -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `enter-and-multiline-messages.jsx`

```jsx
export const renderExample = ([mode, sent], set) => (
  <form
    className="w-paper"
    onSubmit={(e) => {
      e.preventDefault()
      set(1, true)
    }}
  >
    <b>{mode} to Pilar</b>
    <label>
      Draft
      {mode === 'Postcard' ? (
        <textarea rows={4} required onChange={() => set(1, false)} defaultValue="Hola Pilar," />
      ) : (
        <input required onChange={() => set(1, false)} defaultValue="Hasta mañana" />
      )}
    </label>
    <small>{mode === 'Postcard' ? 'Enter starts a new line.' : 'Enter sends this example.'}</small>
    <button className="w-cta" type="submit">
      Send preview
    </button>
    <output>{sent ? 'Preview sent locally' : 'Draft'}</output>
  </form>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './enter-and-multiline-messages.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Quick reply",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Writing mode"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Quick reply","Postcard"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Preview sent"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Press Enter in each mode. Use the visible button for the postcard. Use normal form submission for a single line and keep Enter for newlines in a textarea. Ignore composition keystrokes.

[Lesson](../guides/lab-ux-design.md#enter-and-multiline-messages) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/enter-and-multiline-messages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/enter-and-multiline-messages/SKILL.md) · [↑ Contents](#contents)

## Focus after removing an item

<!-- entry: focus-after-removing-an-item -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `focus-after-removing-an-item.jsx`

```jsx
export const renderExample = ([a, b, c], set) => (
  <div className="w-paper">
    <b>Up next · {[a, b, c].filter(Boolean).length}</b>
    <div className="w-stack">
      {['News', 'Waves', 'Orchard'].map(
        (x, i) =>
          [a, b, c][i] && (
            <button
              key={x}
              onClick={(e) => {
                const el = e.currentTarget
                ;(
                  el.nextElementSibling ||
                  el.previousElementSibling ||
                  el.parentElement.nextElementSibling
                ).focus()
                set(i, false)
              }}
            >
              Remove {x}
            </button>
          ),
      )}
    </div>
    <button onClick={() => [0, 1, 2].forEach((i) => set(i, true))}>Restore queue</button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './focus-after-removing-an-item.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,true,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"News"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Waves"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
      <label>{"Orchard"} <input type="checkbox" checked={values[2]} onChange={e => set(2, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Use Tab and Space to remove the middle podcast and then the last two. Before removing a row, identify its next sibling or previous sibling. Focus a persistent restore button when the last row goes away.

[Lesson](../guides/lab-ux-design.md#focus-after-removing-an-item) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focus-after-removing-an-item) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/focus-after-removing-an-item/SKILL.md) · [↑ Contents](#contents)
