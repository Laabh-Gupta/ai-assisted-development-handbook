[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Space and composition

## Contents

[Proximity in grouped settings](#proximity-in-grouped-settings) · [Asymmetric editorial grids](#asymmetric-editorial-grids) · [Aligning text by baseline](#aligning-text-by-baseline) · [Card density modes](#card-density-modes) · [Optical centring of icons](#optical-centring-of-icons) · [Negative space around a focal point](#negative-space-around-a-focal-point) · [Matching uneven card actions](#matching-uneven-card-actions) · [Rhythm across repeated sections](#rhythm-across-repeated-sections)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Proximity in grouped settings

<!-- entry: proximity-in-grouped-settings -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `proximity-in-grouped-settings.jsx`

```jsx
export const renderExample = ([groups, inside]) => (
  <div className="w-paper" style={{ gap: groups }}>
    {[
      ['Downloads', 'Wi-Fi only', 'Keep five episodes'],
      ['Listening', 'Skip silence', 'Auto play'],
    ].map(([title, ...list]) => (
      <div key={title} className="w-stack" style={{ gap: inside }}>
        <b className="w-label">{title}</b>
        {list.map((item, i) => (
          <div key={item} className="w-line">
            {item}
            <span className="w-chip">{i ? 'Off' : 'On'}</span>
          </div>
        ))}
      </div>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './proximity-in-grouped-settings.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([28,8])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Section gap"} <input type="range" min={6} max={42} step={2} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Inside gap"} <input type="range" min={4} max={16} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Increase the section gap and compare it with the space between related rows. Use one gap inside each field group and a larger margin between groups. Preserve headings for people navigating with assistive technology.

[Lesson](../guides/lab-ui-design.md#proximity-in-grouped-settings) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/proximity-in-grouped-settings) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/proximity-in-grouped-settings/SKILL.md) · [↑ Contents](#contents)

## Asymmetric editorial grids

<!-- entry: asymmetric-editorial-grids -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `asymmetric-editorial-grids.jsx`

```jsx
export const renderExample = ([mode]) => (
  <div
    style={{
      display: 'grid',
      width: '100%',
      gap: 12,
      gridTemplateColumns:
        mode === 'Stack' ? '1fr' : mode === 'Equal' ? '1fr 1fr' : 'minmax(0,2fr) minmax(0,1fr)',
    }}
  >
    <div className="w-card">
      <div className="w-art" />
      <b className="w-head">Into the marsh</b>
    </div>
    <div className="w-stack">
      <div className="w-card">
        Local
        <br />
        <b>Night trains return</b>
      </div>
      <div className="w-card">
        Food
        <br />
        <b>Seven ways with pears</b>
      </div>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './asymmetric-editorial-grids.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Lead wide"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Layout"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Lead wide","Equal","Stack"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch the lead between equal and wider columns. Stack the stories to check the reading sequence. Use minmax with a zero minimum for flexible tracks. Retain source order and stack the rail when space gets tight.

[Lesson](../guides/lab-ui-design.md#asymmetric-editorial-grids) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/asymmetric-editorial-grids) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/asymmetric-editorial-grids/SKILL.md) · [↑ Contents](#contents)

## Aligning text by baseline

<!-- entry: aligning-text-by-baseline -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `aligning-text-by-baseline.jsx`

```jsx
export const renderExample = ([align, n]) => (
  <div className="w-paper">
    <b className="w-label">Evening ride</b>
    <div
      className="w-row"
      style={{ alignItems: align === 'Baseline' ? 'baseline' : 'center', gap: 6 }}
    >
      <strong style={{ fontSize: n, lineHeight: 1 }}>24.8</strong>
      <b>km/h</b>
      <span className="w-note">avg</span>
    </div>
    <div className="w-rule" />
    <span>East canal · 19 km</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './aligning-text-by-baseline.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Baseline",48])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Alignment"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Baseline","Centre"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Reading size"} <input type="range" min={30} max={64} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Increase the reading size and switch between centred and baseline alignment. Apply align-items baseline to a flex row. Use compatible line heights and inspect descenders such as g and y.

[Lesson](../guides/lab-ui-design.md#aligning-text-by-baseline) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/aligning-text-by-baseline) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/aligning-text-by-baseline/SKILL.md) · [↑ Contents](#contents)

## Card density modes

<!-- entry: card-density-modes -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `card-density-modes.jsx`

```jsx
export const renderExample = ([mode, current], set) => (
  <div className="w-paper" style={{ gap: 6 }}>
    {[
      ['Drizzle', '02:14', 'Pines'],
      ['Swallows', '00:38', 'Farm'],
      ['Ferry', '01:03', 'Bay'],
    ].map(([file, time, place]) => (
      <button
        key={file}
        aria-pressed={file === current}
        style={{ paddingBlock: mode === 'Compact' ? 6 : 16, justifyContent: 'space-between' }}
        onClick={() => set(1, file)}
      >
        {file}
        {(mode === 'Comfortable' || current === file) && (
          <span>
            {place} · {time}
          </span>
        )}
      </button>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './card-density-modes.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Comfortable","Drizzle"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Density"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Comfortable","Compact"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Track"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Drizzle","Swallows","Ferry"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Compare the space used by three sound files. Pick a file to see its details even in compact mode. Use density variables for row padding and metadata. Preserve button hit areas and expose omitted information on selection.

[Lesson](../guides/lab-ui-design.md#card-density-modes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/card-density-modes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/card-density-modes/SKILL.md) · [↑ Contents](#contents)

## Optical centring of icons

<!-- entry: optical-centring-of-icons -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `optical-centring-of-icons.jsx`

```jsx
export const renderExample = ([offset, guides]) => (
  <svg
    width="170"
    viewBox="0 0 120 120"
    role="img"
    aria-label={'Play triangle offset ' + offset + ' pixels'}
  >
    <circle cx="60" cy="60" r="50" fill="#173b45" />
    <path d="M40 35L80 60 40 85Z" fill="#fdf6dc" transform={'translate(' + offset + ' 0)'} />
    {guides && <path d="M60 3V117M3 60H117" stroke="#df6925" strokeDasharray="3 3" />}
  </svg>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './optical-centring-of-icons.jsx'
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
      <label>{"Offset"} <input type="range" min={-6} max={8} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Guides"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Move the triangle two or three pixels to the right. Hide the guides and judge the result. Keep the button box centred. Move only the inner drawing by a fraction of its width and compare with a centre guide at several sizes.

[Lesson](../guides/lab-ui-design.md#optical-centring-of-icons) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/optical-centring-of-icons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/optical-centring-of-icons/SKILL.md) · [↑ Contents](#contents)

## Negative space around a focal point

<!-- entry: negative-space-around-a-focal-point -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `negative-space-around-a-focal-point.jsx`

```jsx
export const renderExample = ([space]) => (
  <div className="w-paper" style={{ alignItems: 'center', gap: space, background: '#f9f3e6' }}>
    <b className="w-label">Studio No. 6</b>
    <svg width="120" height="134" viewBox="0 0 120 134" aria-label="Brass wristwatch" role="img">
      <rect x="42" y="0" width="36" height="134" fill="#6f4735" />
      <circle cx="60" cy="67" r="41" fill="#fffbf1" stroke="#bc9855" strokeWidth="6" />
      <path d="M42 56L60 67 76 44" stroke="#392616" strokeWidth="3" fill="none" />
    </svg>
    <div>Brass · 86 credits</div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './negative-space-around-a-focal-point.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([28])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Breathing room"} <input type="range" min={4} max={54} step={2} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Change the margin around the watch while keeping the dial fixed. Control internal padding separately from image dimensions. Let the surrounding space contract before the subject becomes too small.

[Lesson](../guides/lab-ui-design.md#negative-space-around-a-focal-point) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/negative-space-around-a-focal-point) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/negative-space-around-a-focal-point/SKILL.md) · [↑ Contents](#contents)

## Matching uneven card actions

<!-- entry: matching-uneven-card-actions -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `matching-uneven-card-actions.jsx`

```jsx
export const renderExample = ([align, pick], set) => (
  <div
    className="w-grid"
    style={{
      width: '100%',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      fontSize: 'clamp(14px,4.5cqi,16px)',
    }}
  >
    {[
      ['Ink', 'An hour with a brush.'],
      ['Clay', 'Try the wheel and glaze a small cup. Pick it up after the second firing.'],
    ].map(([name, desc]) => (
      <div key={name} className="w-card">
        <b>{name}</b>
        <p>{desc}</p>
        <button
          style={{ marginBlockStart: align ? 'auto' : 0, paddingInline: 3 }}
          aria-pressed={pick === name}
          onClick={() => set(1, name)}
        >
          {pick === name ? 'Selected' : 'Choose'}
        </button>
      </div>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './matching-uneven-card-actions.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,"None"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Align actions"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Pick"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["None","Ink","Clay"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Toggle edge alignment and compare the lower corners. Select a place to mark your preference. Use a stretching grid and flex columns. Place margin-block-start auto on the action and let the group grow with its contents.

[Lesson](../guides/lab-ui-design.md#matching-uneven-card-actions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-uneven-card-actions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-uneven-card-actions/SKILL.md) · [↑ Contents](#contents)

## Rhythm across repeated sections

<!-- entry: rhythm-across-repeated-sections -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `rhythm-across-repeated-sections.jsx`

```jsx
export const renderExample = ([u, dates]) => (
  <div className="w-paper" style={{ gap: 4 * u }}>
    {[
      ['19:00', 'String trio'],
      ['20:15', 'The harbour orchestra'],
    ].map(([time, act]) => (
      <div key={time} className="w-stack" style={{ gap: u }}>
        <span className="w-label">
          {time}
          {dates ? ' · 6 May' : ''}
        </span>
        <div className="w-head">{act}</div>
        <div className="w-note">Main hall · Set {time === '19:00' ? 1 : 2}</div>
      </div>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './rhythm-across-repeated-sections.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([6,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Base unit"} <input type="range" min={3} max={12} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Include dates"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Adjust the base unit and compare the gaps within and between sets. Express related gaps as multiples of a shared space value. Limit very large gaps on phones so labels stay beside their content.

[Lesson](../guides/lab-ui-design.md#rhythm-across-repeated-sections) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rhythm-across-repeated-sections) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rhythm-across-repeated-sections/SKILL.md) · [↑ Contents](#contents)
