[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# Scroll and positioning

## Contents

[Scroll snapping for a horizontal shelf](#scroll-snapping-for-a-horizontal-shelf) · [Offset targets below a sticky header](#offset-targets-below-a-sticky-header) · [Nested scroll containment](#nested-scroll-containment) · [Scroll progress from actual dimensions](#scroll-progress-from-actual-dimensions) · [Detecting the end of a scrolling list](#detecting-the-end-of-a-scrolling-list) · [Keeping an anchor when prepending rows](#keeping-an-anchor-when-prepending-rows) · [Positioned children and containing blocks](#positioned-children-and-containing-blocks) · [Stacking contexts for overlapping layers](#stacking-contexts-for-overlapping-layers)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Scroll snapping for a horizontal shelf

<!-- entry: scroll-snapping-for-a-horizontal-shelf -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `scroll-snapping-for-a-horizontal-shelf.jsx`

```jsx
export const renderExample = ([mode, start]) => (
  <div className="w-paper">
    <b>Harbour tram · {mode}</b>
    <div
      tabIndex={0}
      aria-label="Tram stops"
      className="w-scroll"
      key={start}
      style={{ display: 'flex', gap: 8, scrollSnapType: mode === 'none' ? 'none' : 'x ' + mode }}
    >
      {['Market', 'Quayside', 'Abbey', 'Seafront', 'Terminal'].slice(start - 1).map((x, i) => (
        <div
          className="w-inset"
          key={x}
          style={{ scrollSnapAlign: 'start', flex: '0 0 82%', minHeight: 112 }}
        >
          <span className="w-number">{i + start}</span>
          <div>{x}</div>
        </div>
      ))}
    </div>
    <small>Scroll sideways for the next stop.</small>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './scroll-snapping-for-a-horizontal-shelf.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["mandatory",1])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Alignment"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["mandatory","proximity","none"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Start"} <input type="range" min={1} max={3} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Swipe or scroll the strip and compare free movement with snapping. Put scroll-snap-type on the scroll container and scroll-snap-align on its children. Avoid mandatory snapping when a child can exceed the viewport.

[Lesson](../guides/lab-frontend.md#scroll-snapping-for-a-horizontal-shelf) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scroll-snapping-for-a-horizontal-shelf) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scroll-snapping-for-a-horizontal-shelf/SKILL.md) · [↑ Contents](#contents)

## Offset targets below a sticky header

<!-- entry: offset-targets-below-a-sticky-header -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `offset-targets-below-a-sticky-header.jsx`

```jsx
export const renderExample = ([reserve, h]) => (
  <div className="w-paper">
    <button
      onClick={(e) => {
        const pane = e.currentTarget.nextElementSibling
        pane.scrollTop = pane.querySelector('h3').offsetTop - (reserve ? h : 0)
      }}
    >
      Jump to Tools
    </button>
    <div
      className="w-scroll"
      tabIndex={0}
      role="region"
      aria-label="Field manual"
      ref={(el) => {
        if (el) el.scrollTop = el.querySelector('h3').offsetTop - (reserve ? h : 0)
      }}
      style={{ height: 195, position: 'relative', border: '1px solid var(--wb)' }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: h,
          background: 'var(--wc)',
          color: 'white',
          padding: 6,
        }}
      >
        Field manual
      </div>
      <div style={{ height: 150, padding: 12 }}>
        Introduction · header offset {reserve ? h : 0}px
      </div>
      <h3 style={{ scrollMarginBlockStart: reserve ? h : 0 }}>Tools</h3>
      <p style={{ height: 250 }}>String, chalk and a ruler.</p>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './offset-targets-below-a-sticky-header.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,48])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Reserve header"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Header"} <input type="range" min={36} max={70} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Jump to Tools with the offset enabled, then repeat without it. Use scroll-margin-block-start on targets or scroll-padding on the scroller. Match the offset to the actual header height and account for text zoom.

[Lesson](../guides/lab-frontend.md#offset-targets-below-a-sticky-header) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/offset-targets-below-a-sticky-header) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/offset-targets-below-a-sticky-header/SKILL.md) · [↑ Contents](#contents)

## Nested scroll containment

<!-- entry: nested-scroll-containment -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `nested-scroll-containment.jsx`

```jsx
export const renderExample = ([mode]) => (
  <div className="w-paper">
    <span className="w-mono">overscroll-behavior-y: {mode}</span>
    <div
      className="w-scroll"
      style={{ height: 224, background: 'var(--wt)', padding: 12 }}
      tabIndex={0}
      aria-label="Shift report"
    >
      <b>Outer report · morning</b>
      <div
        className="w-card"
        style={{ height: 140, overflowY: 'auto', overscrollBehaviorY: mode, marginBlock: 10 }}
        tabIndex={0}
        aria-label="Machine log"
      >
        {Array.from({ length: 14 }, (_, i) => (
          <span className="w-mono" key={i}>
            Line {i + 1} · cycle {100 + i}
          </span>
        ))}
      </div>
      <div style={{ minHeight: 220 }}>Outer report · afternoon</div>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './nested-scroll-containment.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["contain"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Boundary"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["contain","auto"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Scroll the inner log to the end and keep scrolling. Compare the behaviour of the surrounding report. Use overscroll-behavior-y contain on an independently scrollable region. Preserve normal page navigation and keyboard access outside the region.

[Lesson](../guides/lab-frontend.md#nested-scroll-containment) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nested-scroll-containment) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nested-scroll-containment/SKILL.md) · [↑ Contents](#contents)

## Scroll progress from actual dimensions

<!-- entry: scroll-progress-from-actual-dimensions -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `scroll-progress-from-actual-dimensions.jsx`

```jsx
export const renderExample = ([count, progress], set) => {
  const p = count <= 3 ? 100 : progress
  return (
    <div className="w-paper">
      <div className="w-line">
        <b>Bake a loaf</b>
        <output>{p}%</output>
      </div>
      <progress max="100" value={p} style={{ width: '100%' }} aria-label="Reading progress" />
      <div
        className="w-scroll"
        tabIndex={0}
        aria-label="Recipe steps"
        style={{ height: 180 }}
        ref={(el) => {
          if (el && Math.abs(el.scrollTop - ((el.scrollHeight - el.clientHeight) * p) / 100) > 4)
            el.scrollTop = ((el.scrollHeight - el.clientHeight) * p) / 100
        }}
        onScroll={(e) => {
          const el = e.currentTarget,
            range = el.scrollHeight - el.clientHeight
          set(1, range ? Math.max(0, Math.min(100, Math.round((100 * el.scrollTop) / range))) : 100)
        }}
      >
        {[
          'Weigh',
          'Combine',
          'Rest',
          'Fold',
          'Prove',
          'Shape',
          'Cover',
          'Chill',
          'Score',
          'Bake',
          'Cool',
          'Slice',
        ]
          .slice(0, count)
          .map((t, i) => (
            <div key={t} style={{ height: 58, padding: 10, borderBottom: '1px solid var(--wb)' }}>
              {i + 1} · {t}
            </div>
          ))}
      </div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './scroll-progress-from-actual-dimensions.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([8,0])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Steps"} <input type="range" min={2} max={12} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Progress"} <input type="range" min={0} max={100} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Scroll the steps, then reduce the number of steps until they fit without scrolling. Divide scrollTop by scrollHeight minus clientHeight. Handle zero distance explicitly, clamp overscroll and update the measurement after reflow.

[Lesson](../guides/lab-frontend.md#scroll-progress-from-actual-dimensions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scroll-progress-from-actual-dimensions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scroll-progress-from-actual-dimensions/SKILL.md) · [↑ Contents](#contents)

## Detecting the end of a scrolling list

<!-- entry: detecting-the-end-of-a-scrolling-list -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node detecting-the-end-of-a-scrolling-list.mjs
```

**File** · `detecting-the-end-of-a-scrolling-list.mjs`

```js
// Detecting the end of a scrolling list
const preview = (gap, epsilon) => {
  const stick = gap <= epsilon
  return {
    title: stick ? 'Follow the new message' : 'Show a new-message button',
    bars: { 'Gap before insert': gap, 'Gap after insert': stick ? 0 : gap + 48 },
    unit: ' px',
    code: 'remaining = scrollHeight - clientHeight - scrollTop',
    note: stick
      ? 'The reader was already at the end within tolerance.'
      : 'The 48 px message is added below. Keep the reader in place.',
  }
}

const result = preview(
  8, // Distance to bottom · 0–120px
  4, // Tolerance · 0–12px
)
console.log(result)
```

**Apply** · Move close to the bottom, then compare the decision with a reader farther up. Measure the remaining scroll distance before appending. Use a small tolerance for fractional positions and show a jump action if the user is away.

[Lesson](../guides/lab-frontend.md#detecting-the-end-of-a-scrolling-list) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/detecting-the-end-of-a-scrolling-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/detecting-the-end-of-a-scrolling-list/SKILL.md) · [↑ Contents](#contents)

## Keeping an anchor when prepending rows

<!-- entry: keeping-an-anchor-when-prepending-rows -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `keeping-an-anchor-when-prepending-rows.jsx`

```jsx
export const renderExample = ([keep, n]) => (
  <div className="w-paper">
    <b>Receipt 41 · {n} rows prepended</b>
    <div
      key={n + '-' + keep}
      ref={(el) => {
        if (el) el.scrollTop = keep ? n * 44 : 0
      }}
      tabIndex={0}
      className="w-scroll"
      style={{ height: 174, overflowAnchor: 'none' }}
    >
      {Array.from({ length: n + 7 }, (_, i) => 41 + i - n).map((k) => (
        <div
          key={k}
          style={{
            height: 44,
            padding: 10,
            background: k === 41 ? 'var(--wt)' : 'white',
            borderBottom: '1px solid var(--wb)',
          }}
        >
          Receipt {k}
        </div>
      ))}
    </div>
    <small>Offset correction · {keep ? n * 44 : 0}px</small>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './keeping-an-anchor-when-prepending-rows.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,3])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Compensate"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Earlier rows"} <input type="range" min={0} max={6} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Add earlier records and compare the receipt position with compensation enabled and disabled. Measure a stable row before and after prepending. Correct scrollTop by the measured difference and avoid double compensation by browser anchoring.

[Lesson](../guides/lab-frontend.md#keeping-an-anchor-when-prepending-rows) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-an-anchor-when-prepending-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-an-anchor-when-prepending-rows/SKILL.md) · [↑ Contents](#contents)

## Positioned children and containing blocks

<!-- entry: positioned-children-and-containing-blocks -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `positioned-children-and-containing-blocks.jsx`

```jsx
export const renderExample = ([anchor, offset]) => (
  <div className="w-paper" style={{ position: 'relative' }}>
    <div className="w-label">Lot 72 · {anchor}</div>
    <div
      className="w-art"
      style={{ position: anchor === 'Artwork' ? 'relative' : 'static', margin: 10, height: 155 }}
    >
      <span
        style={{
          position: 'absolute',
          top: offset,
          insetInlineEnd: offset,
          background: '#722f27',
          color: 'white',
          padding: '5px 10px',
          borderRadius: 5,
        }}
      >
        Sold
      </span>
    </div>
    <b>Dusk at sea · woodcut</b>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './positioned-children-and-containing-blocks.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Artwork",8])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Anchor"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Artwork","Card"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Offset"} <input type="range" min={0} max={24} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Move the positioning reference from the whole card to the artwork. Set position relative on the intended containing block. Keep the same top and inline-end offsets while checking resized cards.

[Lesson](../guides/lab-frontend.md#positioned-children-and-containing-blocks) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/positioned-children-and-containing-blocks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/positioned-children-and-containing-blocks/SKILL.md) · [↑ Contents](#contents)

## Stacking contexts for overlapping layers

<!-- entry: stacking-contexts-for-overlapping-layers -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `stacking-contexts-for-overlapping-layers.jsx`

```jsx
export const renderExample = ([pos, z]) => (
  <div className="w-paper">
    <div style={{ position: 'relative', height: 184, isolation: 'isolate' }}>
      <div
        style={{
          position: 'absolute',
          inset: '0 25% 24% 0',
          background: '#efd3a6',
          padding: 12,
          zIndex: pos === 'Behind' ? 1 : 3,
        }}
      >
        Parcel A
        <div
          style={{
            position: 'absolute',
            zIndex: z,
            bottom: 18,
            right: '-22%',
            background: '#243551',
            color: 'white',
            padding: 10,
          }}
        >
          Label {z}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          inset: '32% 0 0 42%',
          zIndex: 2,
          background: '#96c5ba',
          padding: 9,
        }}
      >
        Parcel B
      </div>
    </div>
    <span className="w-mono">
      A ({pos === 'Behind' ? 1 : 3}) contains label ({z}) · B (2)
    </span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './stacking-contexts-for-overlapping-layers.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Behind",99])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"First parcel"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Behind","In front"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Label z-index"} <input type="range" min={1} max={999} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Raise the label’s layer alone, then bring its parent parcel to the front. Inspect the nearest stacking contexts first. Adjust the parent order or move an overlay to an appropriate shared layer instead of escalating child values.

[Lesson](../guides/lab-frontend.md#stacking-contexts-for-overlapping-layers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stacking-contexts-for-overlapping-layers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stacking-contexts-for-overlapping-layers/SKILL.md) · [↑ Contents](#contents)
