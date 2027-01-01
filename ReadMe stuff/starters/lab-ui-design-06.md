[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Selection controls

## Contents

[Radio cards for a single choice](#radio-cards-for-a-single-choice) · [Mixed checkbox states](#mixed-checkbox-states) · [Quantity steppers with limits](#quantity-steppers-with-limits) · [Filter chips with removal](#filter-chips-with-removal) · [Segmented view selectors](#segmented-view-selectors) · [Switches with an immediate effect](#switches-with-an-immediate-effect) · [Rating controls with named levels](#rating-controls-with-named-levels) · [Swatches with readable names](#swatches-with-readable-names)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Radio cards for a single choice

<!-- entry: radio-cards-for-a-single-choice -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `radio-cards-for-a-single-choice.jsx`

```jsx
export const renderExample = ([paper], set) => (
  <form className="w-paper" onSubmit={(e) => e.preventDefault()}>
    <fieldset className="w-stack" style={{ border: 0, padding: 0 }}>
      <legend>Choose a finish</legend>
      {[
        ['Matte', 'Soft texture, low glare'],
        ['Glossy', 'Sharp reflections'],
      ].map(([k, d]) => (
        <label
          className="w-card"
          style={{
            cursor: 'pointer',
            borderColor: k === paper ? 'var(--wc)' : 'var(--wb)',
            background: k === paper ? 'var(--wt)' : 'white',
          }}
          key={k}
        >
          <span className="w-row">
            <input type="radio" name="finish" checked={k === paper} onChange={() => set(0, k)} />
            <b>{k}</b>
          </span>
          {d}
        </label>
      ))}
    </fieldset>
  </form>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './radio-cards-for-a-single-choice.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Matte"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Paper"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Matte","Glossy"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Select the description instead of the small circle. Try the arrow keys inside the group. Put radios in a fieldset with a legend. Use a shared name inside the form and wrap the whole card in a label.

[Lesson](../guides/lab-ui-design.md#radio-cards-for-a-single-choice) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/radio-cards-for-a-single-choice) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/radio-cards-for-a-single-choice/SKILL.md) · [↑ Contents](#contents)

## Mixed checkbox states

<!-- entry: mixed-checkbox-states -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `mixed-checkbox-states.jsx`

```jsx
export const renderExample = ([a, b, c], set) => {
  const values = [a, b, c]
  return (
    <div className="w-paper">
      <label className="w-row">
        <input
          type="checkbox"
          checked={values.every(Boolean)}
          ref={(el) => {
            if (el) el.indeterminate = values.some(Boolean) && !values.every(Boolean)
          }}
          onChange={(e) => values.forEach((_, i) => set(i, e.target.checked))}
        />
        <b>Include all · {values.filter(Boolean).length}/3</b>
      </label>
      <div className="w-rule" />
      {['Notes', 'Sketches', 'References'].map((x, i) => (
        <label className="w-row" key={x}>
          <input type="checkbox" checked={values[i]} onChange={(e) => set(i, e.target.checked)} />
          {x}
        </label>
      ))}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './mixed-checkbox-states.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,false,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Notes"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Sketches"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
      <label>{"References"} <input type="checkbox" checked={values[2]} onChange={e => set(2, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Switch one note on, then select the group. Compare the dash with the check mark. Set the native indeterminate property from the selected count after each update. Store the child selections rather than the parent appearance.

[Lesson](../guides/lab-ui-design.md#mixed-checkbox-states) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mixed-checkbox-states) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mixed-checkbox-states/SKILL.md) · [↑ Contents](#contents)

## Quantity steppers with limits

<!-- entry: quantity-steppers-with-limits -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `quantity-steppers-with-limits.jsx`

```jsx
export const renderExample = ([n], set) => (
  <div className="w-paper">
    <b>Guest bike rack</b>
    <div style={{ display: 'flex', gap: 7 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            width: '20%',
            height: 44,
            border: '2px solid var(--wc)',
            borderRadius: '16px 16px 3px 3px',
            background: i <= n ? 'var(--wc)' : 'transparent',
          }}
        />
      ))}
    </div>
    <div className="w-line">
      <button aria-label="Remove bicycle" disabled={!n} onClick={() => set(0, Math.max(0, n - 1))}>
        −
      </button>
      <output>{n} of 5</output>
      <button
        aria-label="Add bicycle"
        disabled={n === 5}
        onClick={() => set(0, Math.min(5, n + 1))}
      >
        +
      </button>
    </div>
    <span>{n === 5 ? 'Rack full' : 5 - n + ' spaces left'}</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './quantity-steppers-with-limits.jsx'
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
      <label>{"Bicycles"} <input type="range" min={0} max={5} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Add bicycles until the rack fills. Remove them until the count reaches zero. Use named buttons around a numeric output. Clamp changes in the update function as well as disabling unavailable directions.

[Lesson](../guides/lab-ui-design.md#quantity-steppers-with-limits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quantity-steppers-with-limits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quantity-steppers-with-limits/SKILL.md) · [↑ Contents](#contents)

## Filter chips with removal

<!-- entry: filter-chips-with-removal -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `filter-chips-with-removal.jsx`

```jsx
export const renderExample = ([a, b, c], set) => {
  const v = [a, b, c],
    filters = ['Local', 'Open', 'Step free'],
    shops = [
      ['Pin', 1, 1, 1],
      ['Foam', 0, 1, 1],
      ['Dye', 1, 0, 0],
      ['Glass', 1, 1, 0],
    ]
  return (
    <div className="w-paper">
      <div className="w-row">
        {filters.map(
          (x, i) =>
            v[i] && (
              <button key={x} aria-label={'Remove ' + x} onClick={() => set(i, false)}>
                {x} ×
              </button>
            ),
        )}
        {v.some(Boolean) ? (
          <button className="w-inline" onClick={() => v.forEach((_, i) => set(i, false))}>
            Clear all
          </button>
        ) : (
          'All studios'
        )}
      </div>
      <b>
        {shops
          .filter((row) => v.every((val, i) => !val || row[i + 1]))
          .map((r) => r[0])
          .join(' · ')}
      </b>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './filter-chips-with-removal.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,true,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Local"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Open"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
      <label>{"Step free"} <input type="checkbox" checked={values[2]} onChange={e => set(2, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Remove one active chip and watch the studio list change. Then clear the rest. Derive each chip from active filter state. Give every remove button a specific name and let users clear the whole set.

[Lesson](../guides/lab-ui-design.md#filter-chips-with-removal) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filter-chips-with-removal) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/filter-chips-with-removal/SKILL.md) · [↑ Contents](#contents)

## Segmented view selectors

<!-- entry: segmented-view-selectors -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `segmented-view-selectors.jsx`

```jsx
export const renderExample = ([view], set) => (
  <div className="w-paper">
    <div role="group" aria-label="Album display" className="w-row" style={{ gap: 0 }}>
      {['Tiles', 'List'].map((x) => (
        <button
          key={x}
          style={{ borderRadius: 3 }}
          aria-pressed={view === x}
          onClick={() => set(0, x)}
        >
          {x}
        </button>
      ))}
    </div>
    <div className={view === 'List' ? 'w-stack' : 'w-grid'}>
      {['Fjord', 'Teal', 'Gale'].map((x, i) => (
        <div key={x} className={view === 'List' ? 'w-row' : 'w-stack'}>
          <div
            style={{
              width: view === 'List' ? 35 : '100%',
              aspectRatio: '1.5',
              background:
                'repeating-radial-gradient(circle at 22% 48%,#fff7da 0 3px,' +
                ['#8c533b', '#205950', '#4a4188'][i] +
                ' 4px 13px)',
            }}
          />
          <b>{x}</b>
        </div>
      ))}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './segmented-view-selectors.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Tiles"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"View"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Tiles","List"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Change the view inside the player and watch the same albums rearrange. Use pressed buttons in a labelled group for display modes. Keep the same selection and record identifiers across views.

[Lesson](../guides/lab-ui-design.md#segmented-view-selectors) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/segmented-view-selectors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/segmented-view-selectors/SKILL.md) · [↑ Contents](#contents)

## Switches with an immediate effect

<!-- entry: switches-with-an-immediate-effect -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `switches-with-an-immediate-effect.jsx`

```jsx
export const renderExample = ([active], set) => (
  <div className="w-paper">
    <b>Interview · 00:12</b>
    <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', height: 82, gap: 3 }}>
      {[3, 8, 6, 4, 1, 1, 1, 7, 6, 9, 4, 7, 1, 1, 3, 6].map((h, i) => (
        <span
          key={i}
          style={{
            flex: 1,
            height: h * 8,
            background: h === 1 && active ? '#c45022' : '#375467',
            boxShadow: h === 1 && active ? '0 0 0 4px #ffcd98' : 'none',
          }}
        />
      ))}
    </div>
    <div className="w-line">
      <button role="switch" aria-checked={active} onClick={() => set(0, !active)}>
        <span className="w-dot" style={{ background: active ? '#187048' : '#89939c' }} /> Mark
        silence
      </button>
      <span>{active ? 'On · 2 gaps' : 'Off'}</span>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './switches-with-an-immediate-effect.jsx'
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
      <label>{"Mark silence"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Turn pause highlighting on and off in the recorder. Compare the two quiet sections. Keep the accessible label stable. Use role switch with aria-checked and separate visible text for the current state.

[Lesson](../guides/lab-ui-design.md#switches-with-an-immediate-effect) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/switches-with-an-immediate-effect) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/switches-with-an-immediate-effect/SKILL.md) · [↑ Contents](#contents)

## Rating controls with named levels

<!-- entry: rating-controls-with-named-levels -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `rating-controls-with-named-levels.jsx`

```jsx
export const renderExample = ([n], set) => (
  <form className="w-paper">
    <fieldset style={{ border: 0, padding: 0 }}>
      <legend>Chilli level</legend>
      <div className="w-row">
        {['Gentle', 'Mild', 'Warm', 'Hot', 'Fiery'].map((label, i) => (
          <label
            key={label}
            className="w-stack"
            style={{ textAlign: 'center', color: i < n ? '#8a321f' : '#4b5462' }}
          >
            <span aria-hidden="true" style={{ fontSize: 24 }}>
              {i < n ? '◆' : '◇'}
            </span>
            <input
              type="radio"
              aria-label={i + 1 + ' ' + label}
              name="heat"
              checked={n === i + 1}
              onChange={() => set(0, i + 1)}
            />
          </label>
        ))}
      </div>
    </fieldset>
    <output>
      {n} of 5 · {['Gentle', 'Mild', 'Warm', 'Hot', 'Fiery'][n - 1]}
    </output>
  </form>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './rating-controls-with-named-levels.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([3])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Heat"} <input type="range" min={1} max={5} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Choose a level and read its name. Test the first and last levels with arrow keys. Use native radio inputs with descriptive labels. Present the selected level as text so the result survives a missing icon font.

[Lesson](../guides/lab-ui-design.md#rating-controls-with-named-levels) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rating-controls-with-named-levels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rating-controls-with-named-levels/SKILL.md) · [↑ Contents](#contents)

## Swatches with readable names

<!-- entry: swatches-with-readable-names -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `swatches-with-readable-names.jsx`

```jsx
export const renderExample = ([glaze], set) => {
  const colors = { Lagoon: '#40768a', Petrol: '#205065', Spruce: '#245449' }
  return (
    <div className="w-paper" style={{ alignItems: 'center' }}>
      <svg width="125" viewBox="0 0 110 130" aria-label={glaze + ' vase'} role="img">
        <path fill={colors[glaze]} d="M38 8H72V36C112 68 101 90 81 120H29C9 90 -2 68 38 36Z" />
        <path d="M19 69Q55 88 91 69" stroke="#f4d9ae" strokeWidth="4" fill="none" />
      </svg>
      <b>Glaze · {glaze}</b>
      <div className="w-row">
        {Object.entries(colors).map(([name, c]) => (
          <button
            key={name}
            aria-label={name + ' glaze'}
            aria-pressed={name === glaze}
            onClick={() => set(0, name)}
            style={{
              background: c,
              color: 'white',
              width: 38,
              borderRadius: '50%',
              boxShadow: name === glaze ? '0 0 0 2px white,0 0 0 4px #243043' : 'none',
            }}
          >
            {name === glaze ? '✓' : ''}
          </button>
        ))}
      </div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './swatches-with-readable-names.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Lagoon"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Glaze"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Lagoon","Petrol","Spruce"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose a glaze under the vase. Compare the selected name and the filled shape. Use a real labelled button for each swatch and give the selected button a pressed state. Reflect the choice in the main product preview.

[Lesson](../guides/lab-ui-design.md#swatches-with-readable-names) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/swatches-with-readable-names) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/swatches-with-readable-names/SKILL.md) · [↑ Contents](#contents)
