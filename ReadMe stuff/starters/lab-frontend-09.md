[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# Drawing with SVG

## Contents

[Scaling an SVG with viewBox](#scaling-an-svg-with-viewbox) · [Cutouts with the evenodd fill rule](#cutouts-with-the-evenodd-fill-rule) · [Vector clipping regions](#vector-clipping-regions) · [Gradients in shared coordinates](#gradients-in-shared-coordinates) · [Reusing SVG symbols](#reusing-svg-symbols) · [Non-scaling strokes for zoomed diagrams](#non-scaling-strokes-for-zoomed-diagrams) · [Quadratic Bézier control points](#quadratic-bézier-control-points) · [Accessible names for complex SVGs](#accessible-names-for-complex-svgs)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Scaling an SVG with viewBox

<!-- entry: scaling-an-svg-with-viewbox -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `scaling-an-svg-with-viewbox.jsx`

```jsx
export const renderExample = ([width, frame]) => {
  const box = frame === 'Whole' ? '0 0 200 125' : '45 20 110 70'
  return (
    <div className="w-paper">
      <svg
        viewBox={box}
        style={{ background: '#d5eff7', width, aspectRatio: '8/5', overflow: 'hidden' }}
        aria-label="Sun and cloud"
        role="img"
      >
        <circle cx="80" cy="48" r="35" fill="#ed9d39" />
        <path d="M50 100a20 20 0 0 1 5-40a40 40 0 0 1 74 4a20 20 0 0 1 6 36Z" fill="white" />
      </svg>
      <code className="w-mono">
        viewBox="{box}" · {width}px
      </code>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './scaling-an-svg-with-viewbox.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([280,"Whole"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Width"} <input type="range" min={120} max={400} step={20} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Frame"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Whole","Detail"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Change the sign width and compare the full view with a closer view of the same shapes. Set a correctly bounded viewBox, make the SVG responsive and choose a preserveAspectRatio policy. Leave space for the outermost stroke.

[Lesson](../guides/lab-frontend.md#scaling-an-svg-with-viewbox) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scaling-an-svg-with-viewbox) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scaling-an-svg-with-viewbox/SKILL.md) · [↑ Contents](#contents)

## Cutouts with the evenodd fill rule

<!-- entry: cutouts-with-the-evenodd-fill-rule -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `cutouts-with-the-evenodd-fill-rule.jsx`

```jsx
export const renderExample = ([rule, r]) => (
  <div className="w-paper">
    <svg
      viewBox="0 0 240 130"
      style={{ background: 'repeating-linear-gradient(45deg,#ffe7b4 0 6px,#f2bd78 6px 12px)' }}
      role="img"
      aria-label={'Stamp using ' + rule}
    >
      <path
        fillRule={rule}
        d={
          'M38 10H202V120H38Z M' +
          (120 - r) +
          ' ' +
          (65 - r) +
          'h' +
          2 * r +
          'v' +
          2 * r +
          'h' +
          -2 * r +
          'Z'
        }
        fill="var(--wc)"
      />
    </svg>
    <code>
      fillRule · {rule} · {2 * r} units
    </code>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './cutouts-with-the-evenodd-fill-rule.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["evenodd",22])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Rule"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["evenodd","nonzero"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Half width"} <input type="range" min={10} max={36} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Change the fill rule and adjust the window size. Inspect the stripes behind the stamp. Draw closed subpaths and compare nonzero winding with the evenodd rule. Use the same subpath direction when demonstrating the difference.

[Lesson](../guides/lab-frontend.md#cutouts-with-the-evenodd-fill-rule) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cutouts-with-the-evenodd-fill-rule) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cutouts-with-the-evenodd-fill-rule/SKILL.md) · [↑ Contents](#contents)

## Vector clipping regions

<!-- entry: vector-clipping-regions -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `vector-clipping-regions.jsx`

```jsx
export const renderExample = ([shape, x], set, uid) => (
  <div className="w-paper">
    <svg viewBox="0 0 260 160" role="img" aria-label={shape + ' window with passing hills'}>
      <defs>
        <clipPath id={uid}>
          {shape === 'Round' ? (
            <circle cx="130" cy="80" r="76" />
          ) : (
            <rect x="54" y="4" width="152" height="152" rx="5" />
          )}
        </clipPath>
      </defs>
      <g clipPath={'url(#' + uid + ')'}>
        <rect width="260" height="160" fill="#efc789" />
        <g transform={'translate(' + x + ' 0)'}>
          <circle cx="99" cy="46" r="22" fill="#fcf9c9" />
          <path d="M0 118L64 59 123 107 175 38 260 111V160H0Z" fill="#476772" />
          <path d="M0 150Q110 45 260 140V160H0Z" fill="#235656" />
        </g>
      </g>
    </svg>
    <small>
      Window · {shape} · offset {x}
    </small>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './vector-clipping-regions.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Round",10])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Window"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Round","Square"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Shift"} <input type="range" min={-40} max={40} step={5} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Switch between a round and rectangular window, then slide the landscape sideways. Define a unique clipPath in the SVG definitions and reference it on a group. Keep the boundary and the artwork in the same coordinate system.

[Lesson](../guides/lab-frontend.md#vector-clipping-regions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/vector-clipping-regions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/vector-clipping-regions/SKILL.md) · [↑ Contents](#contents)

## Gradients in shared coordinates

<!-- entry: gradients-in-shared-coordinates -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `gradients-in-shared-coordinates.jsx`

```jsx
export const renderExample = ([mode, colour], set, uid) => (
  <div className="w-paper">
    <svg viewBox="0 0 248 140" role="img" aria-label={mode + ' colour transition'}>
      <defs>
        <linearGradient
          id={uid}
          gradientUnits={mode === 'Shared' ? 'userSpaceOnUse' : 'objectBoundingBox'}
          x1="0"
          y1="0"
          x2={mode === 'Shared' ? 248 : 1}
          y2="0"
        >
          <stop stopColor="#f5a13c" />
          <stop offset="1" stopColor={colour === 'Teal' ? '#165769' : '#5f318a'} />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={i * 63} y="5" width="58" height="130" rx="26" fill={'url(#' + uid + ')'} />
      ))}
    </svg>
    <code className="w-mono">{mode === 'Shared' ? 'userSpaceOnUse' : 'objectBoundingBox'}</code>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './gradients-in-shared-coordinates.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Shared","Teal"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Units"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Shared","Per pane"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"End colour"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Teal","Violet"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Compare a single gradient across the window with one gradient per pane. Pick gradientUnits explicitly and define endpoints in the matching units. Keep a unique paint server identifier for every mounted illustration.

[Lesson](../guides/lab-frontend.md#gradients-in-shared-coordinates) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/gradients-in-shared-coordinates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/gradients-in-shared-coordinates/SKILL.md) · [↑ Contents](#contents)

## Reusing SVG symbols

<!-- entry: reusing-svg-symbols -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `reusing-svg-symbols.jsx`

```jsx
export const renderExample = ([n, ink], set, uid) => (
  <div className="w-paper">
    <b>Snowfall · level {n}</b>
    <svg viewBox="0 0 300 65" role="img" aria-label={n + ' snowflakes'}>
      <defs>
        <symbol id={uid} viewBox="0 0 40 40">
          <path
            d="M20 2V38M4 11L36 29M4 29L36 11M14 7L20 12 26 7M14 33L20 28 26 33"
            stroke="currentColor"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </symbol>
      </defs>
      {Array.from({ length: n }, (_, i) => (
        <use
          key={i}
          href={'#' + uid}
          x={i * 50}
          y="10"
          width="44"
          height="44"
          color={ink === 'Blue' ? '#175887' : '#77467f'}
        />
      ))}
    </svg>
    <span className="w-note">One definition · {n} references</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './reusing-svg-symbols.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([3,"Blue"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Flakes"} <input type="range" min={1} max={6} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Ink"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Blue","Purple"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Change the number and colour of flakes. Look at how one symbol produces every instance. Put the shape in a symbol with its own viewBox and reference its local ID from use elements. Apply colour to each instance and name the overall graphic.

[Lesson](../guides/lab-frontend.md#reusing-svg-symbols) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reusing-svg-symbols) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reusing-svg-symbols/SKILL.md) · [↑ Contents](#contents)

## Non-scaling strokes for zoomed diagrams

<!-- entry: non-scaling-strokes-for-zoomed-diagrams -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `non-scaling-strokes-for-zoomed-diagrams.jsx`

```jsx
export const renderExample = ([zoom, w]) => (
  <div className="w-paper">
    {['Fixed', 'Scaled'].map((label) => (
      <div key={label} className="w-stack">
        <b>
          {label} · {zoom}×
        </b>
        <svg
          viewBox="0 0 250 65"
          role="img"
          aria-label={label + ' trail'}
          style={{ overflow: 'hidden', background: 'var(--wt)' }}
        >
          <path
            d="M0 40Q45 1 90 35T175 24T250 32"
            transform={'translate(125 32) scale(' + zoom + ') translate(-125 -32)'}
            fill="none"
            stroke="var(--wc)"
            strokeWidth={w}
            vectorEffect={label === 'Fixed' ? 'non-scaling-stroke' : 'none'}
          />
        </svg>
      </div>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './non-scaling-strokes-for-zoomed-diagrams.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([2,3])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Zoom"} <input type="range" min={1} max={4} step={0.5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Thickness"} <input type="range" min={1} max={5} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Increase the magnification and compare the upper constant-width trail with the scaled copy. Use vector-effect non-scaling-stroke on the path that needs constant visual thickness. Check endpoints and joins at multiple zoom levels.

[Lesson](../guides/lab-frontend.md#non-scaling-strokes-for-zoomed-diagrams) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/non-scaling-strokes-for-zoomed-diagrams) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/non-scaling-strokes-for-zoomed-diagrams/SKILL.md) · [↑ Contents](#contents)

## Quadratic Bézier control points

<!-- entry: quadratic-b-zier-control-points -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `quadratic-b-zier-control-points.jsx`

```jsx
export const renderExample = ([x, y]) => {
  const d = 'M15 120 Q' + x + ' ' + y + ' 265 120'
  return (
    <div className="w-paper">
      <svg viewBox="0 0 280 150" role="img" aria-label="Adjustable arch with construction guides">
        <polyline
          points={'15,120 ' + x + ',' + y + ' 265,120'}
          stroke="#737780"
          strokeDasharray="5 4"
          fill="none"
        />
        <path d={d} stroke="var(--wc)" strokeWidth="5" fill="none" />
        <circle cx={x} cy={y} r="7" fill="#bd4d26" />
        {[15, 265].map((cx) => (
          <rect key={cx} x={cx - 5} y="115" width="10" height="10" fill="#20324d" />
        ))}
      </svg>
      <code className="w-mono">{d}</code>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './quadratic-b-zier-control-points.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([140,30])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Control X"} <input type="range" min={30} max={250} step={5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Control Y"} <input type="range" min={10} max={135} step={5} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Move the control point upward and sideways. Compare the dashed guides with the actual curve. Write the starting move followed by Q, the control point and the end coordinate. Show the guide lines while adjusting the shape.

[Lesson](../guides/lab-frontend.md#quadratic-bézier-control-points) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quadratic-b-zier-control-points) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quadratic-b-zier-control-points/SKILL.md) · [↑ Contents](#contents)

## Accessible names for complex SVGs

<!-- entry: accessible-names-for-complex-svgs -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `accessible-names-for-complex-svgs.jsx`

```jsx
export const renderExample = ([n], set, uid) => {
  const text = n + ' freshwater, ' + (12 - n) + ' salt water tanks.'
  return (
    <figure className="w-paper">
      <b>Aquarium collection</b>
      <svg
        role="img"
        aria-labelledby={uid + '-title'}
        aria-describedby={uid + '-desc'}
        viewBox="0 0 300 94"
      >
        <title id={uid + '-title'}>Tanks by water type</title>
        <desc id={uid + '-desc'}>{text}</desc>
        {Array.from({ length: 12 }, (_, i) => (
          <g
            key={i}
            transform={'translate(' + ((i % 6) * 50 + 2) + ' ' + (Math.floor(i / 6) * 46 + 2) + ')'}
          >
            <rect rx="6" width="43" height="40" fill={i < n ? '#246354' : '#225781'} />
            <text x="21" y="26" fill="white" textAnchor="middle">
              {i < n ? 'F' : 'S'}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>{text}</figcaption>
    </figure>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './accessible-names-for-complex-svgs.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([7])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Freshwater tanks"} <input type="range" min={0} max={12} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Change the tank mix and check both the visible legend and the text alternative. Associate title and desc with the SVG through unique labelledby and describedby IDs. Include a visible equivalent for important information.

[Lesson](../guides/lab-frontend.md#accessible-names-for-complex-svgs) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/accessible-names-for-complex-svgs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/accessible-names-for-complex-svgs/SKILL.md) · [↑ Contents](#contents)
