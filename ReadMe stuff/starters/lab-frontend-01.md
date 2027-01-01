[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# Native HTML features

## Contents

[Native disclosure with details and summary](#native-disclosure-with-details-and-summary) · [Suggestions with a datalist](#suggestions-with-a-datalist) · [Meters for bounded measurements](#meters-for-bounded-measurements) · [Browser constraint validation](#browser-constraint-validation) · [FormData and successful controls](#formdata-and-successful-controls) · [Machine-readable dates with time](#machine-readable-dates-with-time) · [Native calculated output](#native-calculated-output) · [Disabling a group with fieldset](#disabling-a-group-with-fieldset)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Native disclosure with details and summary

<!-- entry: native-disclosure-with-details-and-summary -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `native-disclosure-with-details-and-summary.jsx`

```jsx
export const renderExample = ([open], set) => (
  <div className="w-paper">
    <b>Handbound journal · linen</b>
    <details
      open={open}
      onToggle={(e) => {
        if (e.currentTarget.open !== open) set(0, e.currentTarget.open)
      }}
    >
      <summary>Care instructions</summary>
      <div className="w-inset" style={{ marginTop: 12 }}>
        Store flat and dry. Brush dust off the cover with a soft cloth.
      </div>
    </details>
    <span className="w-mono">details.open = {String(open)}</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './native-disclosure-with-details-and-summary.jsx'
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
      <label>{"Expanded"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Open the care instructions with Enter and compare the state shown below. Use summary as the first child of details. Listen for toggle only when another part of the page needs to know the open state.

[Lesson](../guides/lab-frontend.md#native-disclosure-with-details-and-summary) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/native-disclosure-with-details-and-summary) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/native-disclosure-with-details-and-summary/SKILL.md) · [↑ Contents](#contents)

## Suggestions with a datalist

<!-- entry: suggestions-with-a-datalist -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `suggestions-with-a-datalist.jsx`

```jsx
export const renderExample = ([fabric], set, uid) => {
  const names = ['Linen', 'Wool', 'Denim', 'Linen blend']
  return (
    <div className="w-paper">
      <label>
        Fabric name
        <input list={uid} value={fabric} onChange={(e) => set(0, e.target.value)} />
      </label>
      <datalist id={uid}>
        {names.map((x) => (
          <option value={x} key={x} />
        ))}
      </datalist>
      <div className="w-note">Suggestions · {names.join(', ')}</div>
      <output className="w-inset">
        {!fabric.trim()
          ? 'Enter a material'
          : names.includes(fabric)
            ? 'Listed material · ' + fabric
            : 'Custom material · ' + fabric}
      </output>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './suggestions-with-a-datalist.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Linen"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Material"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Type Li to look for Linen, then enter an unlisted material. Connect input list to a unique datalist id. Validate the actual text independently and keep the field usable in browsers without suggestion support.

[Lesson](../guides/lab-frontend.md#suggestions-with-a-datalist) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/suggestions-with-a-datalist) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/suggestions-with-a-datalist/SKILL.md) · [↑ Contents](#contents)

## Meters for bounded measurements

<!-- entry: meters-for-bounded-measurements -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `meters-for-bounded-measurements.jsx`

```jsx
export const renderExample = ([n]) => (
  <div className="w-paper">
    <label className="w-stack">
      <b>Indigo tank · {n}%</b>
      <meter
        min="0"
        low="20"
        high="80"
        optimum="100"
        max="100"
        value={n}
        style={{ width: '100%', height: 44 }}
      >
        {n}%
      </meter>
    </label>
    <span className={n < 20 ? 'w-error' : 'w-ok'}>
      {n < 20 ? 'Refill soon' : n >= 80 ? 'Well stocked' : 'Enough for the next sheet'}
    </span>
    <code className="w-mono">min 0 · low 20 · high 80 · max 100</code>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './meters-for-bounded-measurements.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([62])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Ink"} <input type="range" min={0} max={100} step={2} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Reduce the ink below the preferred range and compare the meter with its label. Use a meter for a reading and progress for work in flight. Provide the numeric value and a text explanation because browser colours vary.

[Lesson](../guides/lab-frontend.md#meters-for-bounded-measurements) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/meters-for-bounded-measurements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/meters-for-bounded-measurements/SKILL.md) · [↑ Contents](#contents)

## Browser constraint validation

<!-- entry: browser-constraint-validation -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `browser-constraint-validation.jsx`

```jsx
export const renderExample = ([n], set) => (
  <form className="w-paper" onSubmit={(e) => e.preventDefault()}>
    <label>
      Shirts · packs of 6
      <input
        required
        type="number"
        min="12"
        max="60"
        step="6"
        value={n}
        onChange={(e) => {
          if (e.target.value) set(0, Math.max(6, Math.min(66, Number(e.target.value))))
        }}
      />
    </label>
    <span className="w-mono">
      {n < 12 ? 'rangeUnderflow' : n > 60 ? 'rangeOverflow' : n % 6 ? 'stepMismatch' : 'valid'}
    </span>
    <button type="button" onClick={(e) => e.currentTarget.form.reportValidity()}>
      Check with browser
    </button>
    <small>Choose 12, 18, 24 … up to 60.</small>
  </form>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './browser-constraint-validation.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([19])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Quantity"} <input type="range" min={6} max={66} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Enter 19, check the field and then try 24 shirts. Set input attributes to match accepted values. Use checkValidity or reportValidity for the form and repeat the same checks on the server.

[Lesson](../guides/lab-frontend.md#browser-constraint-validation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/browser-constraint-validation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/browser-constraint-validation/SKILL.md) · [↑ Contents](#contents)

## FormData and successful controls

<!-- entry: formdata-and-successful-controls -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `formdata-and-successful-controls.jsx`

```jsx
export const renderExample = ([yes, state], set) => (
  <form
    className="w-paper"
    onSubmit={(e) => {
      e.preventDefault()
      const el = e.currentTarget
      el.querySelector('output').textContent = new URLSearchParams(new FormData(el)).toString()
    }}
    onChange={(e) => {
      e.currentTarget.querySelector('output').textContent = 'Inspect again'
    }}
  >
    <input type="hidden" name="batch" value="Spring" />
    <label>
      Paper code
      <input name="paper" readOnly value="A7" disabled={state === 'Disabled'} />
    </label>
    <label className="w-row">
      <input
        type="checkbox"
        name="lanyard"
        value="yes"
        checked={yes}
        onChange={(e) => set(0, e.target.checked)}
      />
      Lanyard
    </label>
    <button>Inspect submission</button>
    <output key={state + String(yes)} className="w-inset w-mono">
      Expected · batch=Spring{state !== 'Disabled' ? '&paper=A7' : ''}
      {yes ? '&lanyard=yes' : ''}
    </output>
  </form>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './formdata-and-successful-controls.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,"Read only"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Include lanyard"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Paper field"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Read only","Disabled"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Change the checkbox and compare a disabled paper code with a read-only one. Inspect the payload. Create FormData from the form element, inspect entries and handle absent keys explicitly. Use getAll for repeated field names.

[Lesson](../guides/lab-frontend.md#formdata-and-successful-controls) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/formdata-and-successful-controls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/formdata-and-successful-controls/SKILL.md) · [↑ Contents](#contents)

## Machine-readable dates with time

<!-- entry: machine-readable-dates-with-time -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `machine-readable-dates-with-time.jsx`

```jsx
export const renderExample = ([event]) => {
  const date = event === 'Open day' ? '2027-05-16' : '2027-05-16T10:00:00+01:00'
  return (
    <div className="w-paper">
      <span className="w-label">Observatory · {event}</span>
      <time className="w-head" dateTime={date}>
        Sunday 16 May 2027{event === 'Demo start' ? ' · 10 am BST' : ''}
      </time>
      <code className="w-mono w-inset">datetime="{date}"</code>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './machine-readable-dates-with-time.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Open day"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Event"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Open day","Demo start"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch between the day listing and the precise start time. Check the underlying value. Use a valid dateTime attribute matching the text. Include an offset for a specific instant and keep date-only values separate from instants.

[Lesson](../guides/lab-frontend.md#machine-readable-dates-with-time) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/machine-readable-dates-with-time) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/machine-readable-dates-with-time/SKILL.md) · [↑ Contents](#contents)

## Native calculated output

<!-- entry: native-calculated-output -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `native-calculated-output.jsx`

```jsx
export const renderExample = ([width, pad], set, uid) => (
  <div className="w-paper">
    <div
      style={{
        width: '90%',
        maxWidth: 250,
        padding: (pad / (width + 2 * pad)) * 90 + '%',
        background: '#f2eada',
        border: '4px solid #573419',
        margin: 'auto',
      }}
    >
      <div className="w-art" />
    </div>
    <label>
      Photo · {width} cm
      <input
        id={uid + '-photo'}
        type="range"
        min="10"
        max="40"
        value={width}
        onChange={(e) => set(0, Number(e.target.value))}
      />
    </label>
    <label>
      Mount · {pad} cm
      <input
        id={uid + '-mount'}
        type="range"
        min="0"
        max="10"
        value={pad}
        onChange={(e) => set(1, Number(e.target.value))}
      />
    </label>
    <output className="w-inset" htmlFor={uid + '-photo ' + uid + '-mount'}>
      Overall width · {width + 2 * pad} cm
    </output>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './native-calculated-output.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([22,4])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Photo"} <input type="range" min={10} max={40} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Mount"} <input type="range" min={0} max={10} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Change the photograph width and mount. Compare the drawn frame and the final width. Use output with htmlFor pointing to space-separated input IDs. Recompute from the current values and format the units in visible text.

[Lesson](../guides/lab-frontend.md#native-calculated-output) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/native-calculated-output) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/native-calculated-output/SKILL.md) · [↑ Contents](#contents)

## Disabling a group with fieldset

<!-- entry: disabling-a-group-with-fieldset -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `disabling-a-group-with-fieldset.jsx`

```jsx
export const renderExample = ([wrap], set) => (
  <form className="w-paper" onSubmit={(e) => e.preventDefault()}>
    <fieldset
      disabled={!wrap}
      className="w-stack"
      style={{ border: '1px solid var(--wb)', padding: 14 }}
    >
      <legend>
        <label className="w-row">
          <input type="checkbox" checked={wrap} onChange={(e) => set(0, e.target.checked)} />
          Gift wrapping
        </label>
      </legend>
      <label>
        Ribbon
        <select name="ribbon">
          <option>Blue</option>
          <option>Pink</option>
        </select>
      </label>
      <label>
        Gift note
        <input name="note" defaultValue="For you" />
      </label>
    </fieldset>
    <small>{wrap ? 'Ribbon and note included' : 'Wrapping fields skipped'}</small>
  </form>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './disabling-a-group-with-fieldset.jsx'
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
      <label>{"Gift wrap"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Toggle wrapping from the legend and try tabbing into the ribbon choice. Place the enable control inside the first legend. Apply disabled to the fieldset and remember that its disabled descendants are left out of form submission.

[Lesson](../guides/lab-frontend.md#disabling-a-group-with-fieldset) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/disabling-a-group-with-fieldset) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/disabling-a-group-with-fieldset/SKILL.md) · [↑ Contents](#contents)
