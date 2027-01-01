[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# CSS layout techniques

## Contents

[Auto-fitting CSS grid tracks](#auto-fitting-css-grid-tracks) · [Shared row alignment with subgrid](#shared-row-alignment-with-subgrid) · [Logical spacing for mirrored layouts](#logical-spacing-for-mirrored-layouts) · [Flex children that can shrink](#flex-children-that-can-shrink) · [Fluid type with CSS clamp](#fluid-type-with-css-clamp) · [Reserving image space with aspect ratio](#reserving-image-space-with-aspect-ratio) · [Sticky footers for short content](#sticky-footers-for-short-content) · [CSS text wrapping for long identifiers](#css-text-wrapping-for-long-identifiers)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Auto-fitting CSS grid tracks

<!-- entry: auto-fitting-css-grid-tracks -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `auto-fitting-css-grid-tracks.jsx`

```jsx
export const renderExample = ([min, width]) => (
  <div className="w-card" style={{ width }}>
    <span className="w-mono">auto-fit · {min}px minimum</span>
    <div
      style={{
        display: 'grid',
        gap: 7,
        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%, ' + min + 'px),1fr))',
      }}
    >
      {['Thyme', 'Dill', 'Basil', 'Chive', 'Sage', 'Parsley'].map((n, i) => (
        <div
          key={n}
          style={{
            background: ['#efe9ca', '#c5e3d6', '#f2d0af'][i % 3],
            padding: 13,
            borderRadius: 6,
          }}
        >
          <small>0{i + 1}</small>
          <div>
            <b>{n}</b>
          </div>
        </div>
      ))}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './auto-fitting-css-grid-tracks.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([126,510])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Minimum"} <input type="range" min={86} max={226} step={10} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Shelf"} <input type="range" min={220} max={660} step={10} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Increase the minimum track size and watch the grid choose fewer columns. Combine repeat, auto-fit and minmax. Wrap the preferred minimum in min with 100 percent so a single column can shrink on a narrow phone.

[Lesson](../guides/lab-frontend.md#auto-fitting-css-grid-tracks) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/auto-fitting-css-grid-tracks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/auto-fitting-css-grid-tracks/SKILL.md) · [↑ Contents](#contents)

## Shared row alignment with subgrid

<!-- entry: shared-row-alignment-with-subgrid -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `shared-row-alignment-with-subgrid.jsx`

```jsx
export const renderExample = ([share, long]) => (
  <div className="w-card">
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 8 }}>
      {[long ? 'Two-day letterpress and paper making workshop' : 'Press pass', 'Gallery pass'].map(
        (name, i) => (
          <div
            key={name}
            style={{
              display: 'grid',
              gridRow: 'span 3',
              gridTemplateRows: share ? 'subgrid' : 'auto auto auto',
              alignContent: 'start',
              gap: 8,
              padding: 12,
              background: 'var(--wt)',
              borderRadius: 8,
            }}
          >
            <b>{name}</b>
            <div style={{ fontSize: 22 }}>{i ? 18 : 65} cr</div>
            <small>{i ? 'Single entry' : 'Includes lunch'}</small>
          </div>
        ),
      )}
    </div>
    <span className="w-mono">{share ? 'grid-template-rows: subgrid' : 'Separate row sizes'}</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './shared-row-alignment-with-subgrid.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Use subgrid"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Long title"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Enable the shared rows, then lengthen the first title and compare price positions. Make each child span the parent rows it needs. Use grid-template-rows subgrid on the child and keep a readable fallback layout.

[Lesson](../guides/lab-frontend.md#shared-row-alignment-with-subgrid) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/shared-row-alignment-with-subgrid) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/shared-row-alignment-with-subgrid/SKILL.md) · [↑ Contents](#contents)

## Logical spacing for mirrored layouts

<!-- entry: logical-spacing-for-mirrored-layouts -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `logical-spacing-for-mirrored-layouts.jsx`

```jsx
export const renderExample = ([lang, pad]) => {
  const ar = lang === 'Arabic'
  return (
    <div className="w-paper">
      <div
        dir={ar ? 'rtl' : 'ltr'}
        lang={ar ? 'ar' : 'en'}
        style={{
          textAlign: 'start',
          borderInlineStart: '6px solid var(--wc)',
          paddingInlineStart: pad,
        }}
      >
        <b>{ar ? 'تغيير المسار' : 'Route change'}</b>
        <p>{ar ? 'الحافلة 18 من الرصيف 3' : 'Bus 18 from platform 3'}</p>
      </div>
      <code className="w-mono">padding-inline-start: {pad}px</code>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './logical-spacing-for-mirrored-layouts.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["English",16])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Language"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["English","Arabic"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Inset"} <input type="range" min={4} max={36} step={4} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Switch language and watch the accent follow the beginning of the alert. Use border-inline-start and padding-inline-start with an appropriate dir attribute. Avoid reversing arrays to imitate bidirectional text.

[Lesson](../guides/lab-frontend.md#logical-spacing-for-mirrored-layouts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/logical-spacing-for-mirrored-layouts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/logical-spacing-for-mirrored-layouts/SKILL.md) · [↑ Contents](#contents)

## Flex children that can shrink

<!-- entry: flex-children-that-can-shrink -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `flex-children-that-can-shrink.jsx`

```jsx
export const renderExample = ([shrink, width]) => {
  const name = 'expedition_notes_master_2027_edited_proof_final.pdf'
  return (
    <div className="w-paper" style={{ width }}>
      <div className="w-scroll" tabIndex={0} role="region" aria-label="File and status">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ flex: '1 1 auto', minWidth: shrink ? 0 : 'auto' }}>
            <span
              style={{
                display: 'block',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {name}
            </span>
          </span>
          <b className="w-chip" style={{ flex: 'none' }}>
            Ready
          </b>
        </div>
      </div>
      <small>min-width · {shrink ? '0' : 'auto'}</small>
      <details>
        <summary>Full filename</summary>
        <p className="w-mono">{name}</p>
      </details>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './flex-children-that-can-shrink.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,320])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Allow shrinking"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Available width"} <input type="range" min={180} max={460} step={20} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Switch the minimum width rule and narrow the container. Check if the status stays visible. Set min-width to zero on the flexible child and define overflow behaviour on the text. Keep a full value available for inspection.

[Lesson](../guides/lab-frontend.md#flex-children-that-can-shrink) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/flex-children-that-can-shrink) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/flex-children-that-can-shrink/SKILL.md) · [↑ Contents](#contents)

## Fluid type with CSS clamp

<!-- entry: fluid-type-with-css-clamp -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `fluid-type-with-css-clamp.jsx`

```jsx
export const renderExample = ([width, max]) => (
  <div
    style={{
      width,
      containerType: 'inline-size',
      background: '#f3e5cf',
      color: '#512d26',
      padding: 18,
      border: '1px solid #ad7754',
    }}
  >
    <span className="w-label">Friday theatre</span>
    <div
      style={{
        fontFamily: 'Georgia,serif',
        fontWeight: 700,
        fontSize: 'clamp(1.125rem, .6rem + 8cqi, ' + max / 16 + 'rem)',
        lineHeight: 1.06,
        marginBlock: 16,
      }}
    >
      Midnight at the Pier
    </div>
    <small>
      18px to {max}px at a 16px root · frame {width}px
    </small>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './fluid-type-with-css-clamp.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([320,42])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Frame"} <input type="range" min={160} max={620} step={20} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Maximum"} <input type="range" min={28} max={62} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Adjust frame width, then lift the upper limit and watch the title wrap. Use a relative minimum and maximum with a fluid preferred size that includes a text-relative contribution. Check zoom and wrapping in the final layout.

[Lesson](../guides/lab-frontend.md#fluid-type-with-css-clamp) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/fluid-type-with-css-clamp) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/fluid-type-with-css-clamp/SKILL.md) · [↑ Contents](#contents)

## Reserving image space with aspect ratio

<!-- entry: reserving-image-space-with-aspect-ratio -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `reserving-image-space-with-aspect-ratio.jsx`

```jsx
export const renderExample = ([reserve, loaded]) => (
  <figure className="w-paper" style={{ maxWidth: 320 }}>
    <div
      style={{
        aspectRatio: reserve || loaded ? '16/9' : 'auto',
        borderRadius: 8,
        background: '#e2e9ee',
        overflow: 'hidden',
      }}
    >
      {loaded ? (
        <div className="w-art" style={{ height: '100%', minHeight: 0 }} />
      ) : (
        <small style={{ padding: 5 }}>Loading landscape…</small>
      )}
    </div>
    <figcaption>
      <b>Coastal range</b>
      <div className="w-note">{reserve ? '16 : 9 reserved' : 'No reserved height'}</div>
    </figcaption>
  </figure>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './reserving-image-space-with-aspect-ratio.jsx'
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
      <label>{"Reserve space"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Loaded"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Toggle the illustration with and without a reserved box. Watch the name below it. Use the real image dimensions or aspect-ratio on the wrapper. Fill that box with the loaded image and match any intentional crop.

[Lesson](../guides/lab-frontend.md#reserving-image-space-with-aspect-ratio) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reserving-image-space-with-aspect-ratio) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reserving-image-space-with-aspect-ratio/SKILL.md) · [↑ Contents](#contents)

## Sticky footers for short content

<!-- entry: sticky-footers-for-short-content -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `sticky-footers-for-short-content.jsx`

```jsx
export const renderExample = ([n, h]) => (
  <div
    className="w-scroll"
    style={{
      height: h,
      width: 360,
      background: '#fff',
      border: '4px solid #29384b',
      borderRadius: 10,
    }}
    tabIndex={0}
    aria-label="Kiosk preview"
  >
    <div style={{ minHeight: '100%', display: 'grid', gridTemplateRows: 'auto 1fr auto' }}>
      <b className="w-inset">Today in the park</b>
      <ol>
        {[
          'Bird walk',
          'Pontoon tour',
          'Art trail',
          'Story time',
          'Boats',
          'Market',
          'Garden club',
          'Sketch hour',
          'Dusk walk',
          'Stargazing',
        ]
          .slice(0, n)
          .map((x) => (
            <li style={{ paddingBlock: 5 }} key={x}>
              {x}
            </li>
          ))}
      </ol>
      <div style={{ background: 'var(--wc)', color: 'white', padding: 10 }}>
        Information desk · gate 2
      </div>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './sticky-footers-for-short-content.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([2,240])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Activities"} <input type="range" min={1} max={10} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Kiosk height"} <input type="range" min={175} max={320} step={5} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Switch the number of activities and scroll inside the kiosk. Give the page a minimum viewport height and use grid rows auto, one flexible fraction and auto. Keep the footer in normal flow.

[Lesson](../guides/lab-frontend.md#sticky-footers-for-short-content) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sticky-footers-for-short-content) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sticky-footers-for-short-content/SKILL.md) · [↑ Contents](#contents)

## CSS text wrapping for long identifiers

<!-- entry: css-text-wrapping-for-long-identifiers -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `css-text-wrapping-for-long-identifiers.jsx`

```jsx
export const renderExample = ([mode, width]) => (
  <div className="w-paper" style={{ width }}>
    <b>Parcel label · reference</b>
    <div className="w-scroll" tabIndex={0} role="region" aria-label="Parcel reference">
      <div className="w-mono" style={{ overflowWrap: mode === 'Anywhere' ? 'anywhere' : 'normal' }}>
        TRACK20270328EASTWAREHOUSE04090815417822
      </div>
    </div>
    <span className="w-note">
      overflow-wrap: {mode.toLowerCase()} · {width}px
    </span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './css-text-wrapping-for-long-identifiers.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Anywhere",280])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Wrap"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Anywhere","Normal"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Label width"} <input type="range" min={160} max={440} step={20} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Reduce the label width and compare natural wrapping with the emergency break rule. Use overflow-wrap anywhere for unpredictable strings. Keep the source text unchanged so copying returns the original identifier.

[Lesson](../guides/lab-frontend.md#css-text-wrapping-for-long-identifiers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/css-text-wrapping-for-long-identifiers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/css-text-wrapping-for-long-identifiers/SKILL.md) · [↑ Contents](#contents)
