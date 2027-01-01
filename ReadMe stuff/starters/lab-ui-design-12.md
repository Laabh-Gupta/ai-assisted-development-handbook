[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Maps and diagrams

## Contents

[Route diagrams with transfer points](#route-diagrams-with-transfer-points) · [A labelled floor plan](#a-labelled-floor-plan) · [Direction of flow in diagrams](#direction-of-flow-in-diagrams) · [Hierarchy trees with collapsed branches](#hierarchy-trees-with-collapsed-branches) · [Clustered points on a small map](#clustered-points-on-a-small-map) · [Radial scales with labelled ticks](#radial-scales-with-labelled-ticks) · [Timeline intervals and overlaps](#timeline-intervals-and-overlaps) · [Legends for proportional symbols](#legends-for-proportional-symbols)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Route diagrams with transfer points

<!-- entry: route-diagrams-with-transfer-points -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `route-diagrams-with-transfer-points.jsx`

```jsx
export const renderExample = ([line]) => (
  <div className="w-paper">
    <b>Change at Birch Square</b>
    <svg
      width="400"
      viewBox="0 0 280 155"
      role="img"
      aria-label="Two tram lines meet at the centre"
    >
      <path d="M20 77H260" stroke="#1b5481" strokeWidth={line === 'Coast' ? 9 : 4} />
      <path
        d="M74 16L140 77 212 139"
        stroke="#983e22"
        strokeWidth={line === 'Forest' ? 9 : 4}
        strokeDasharray="13 4"
        fill="none"
      />
      {[
        [20, 77],
        [260, 77],
        [74, 16],
        [212, 139],
        [140, 77],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={x === 140 ? 14 : 7}
          fill="#fff"
          stroke="#152335"
          strokeWidth="3"
        />
      ))}
      <circle cx="140" cy="77" r="7" fill="none" stroke="#152335" strokeWidth="2" />
    </svg>
    <b>{line === 'Coast' ? 'Port → Birch Square → Beach' : 'Lake → Birch Square → Woods'}</b>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './route-diagrams-with-transfer-points.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Coast"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Line"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Coast","Forest"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Highlight either line and follow it to the double ring. Read the matching route below. Draw shared stations at the same coordinates and label the interchange in adjacent text. Keep line patterns distinguishable in monochrome.

[Lesson](../guides/lab-ui-design.md#route-diagrams-with-transfer-points) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/route-diagrams-with-transfer-points) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/route-diagrams-with-transfer-points/SKILL.md) · [↑ Contents](#contents)

## A labelled floor plan

<!-- entry: a-labelled-floor-plan -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `a-labelled-floor-plan.jsx`

```jsx
export const renderExample = ([room], set) => {
  const names = ['Studio', 'Office', 'Kiln']
  return (
    <div className="w-paper">
      <svg role="img" aria-label={room + ' highlighted'} width="340" viewBox="0 0 240 140">
        {[
          [2, 2, 132, 136],
          [138, 2, 100, 64],
          [138, 70, 100, 68],
        ].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              stroke="#2d3943"
              fill={room === names[i] ? '#b5dfbf' : '#ede7dd'}
            />
            <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fill="#172433">
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="w-row">
        {names.map((k, i) => (
          <button key={k} aria-pressed={k === room} onClick={() => set(0, k)}>
            {i + 1} · {k}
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
import { renderExample } from './a-labelled-floor-plan.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Studio"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Room"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Studio","Office","Kiln"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Pick a room in the key and follow the corresponding area on the floor plan. Use the same coordinate system for rooms and markers. Offer a keyboard-operable list alongside the drawing.

[Lesson](../guides/lab-ui-design.md#a-labelled-floor-plan) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-labelled-floor-plan) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-labelled-floor-plan/SKILL.md) · [↑ Contents](#contents)

## Direction of flow in diagrams

<!-- entry: direction-of-flow-in-diagrams -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `direction-of-flow-in-diagrams.jsx`

```jsx
export const renderExample = ([action]) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Library</b>
      <svg width="96" viewBox="0 0 96 35" aria-hidden="true">
        <path
          d="M4 17H88L74 5M88 17L74 29"
          transform={action === 'Return' ? 'rotate(180 48 17)' : undefined}
          stroke="#283759"
          strokeWidth="4"
          fill="none"
        />
      </svg>
      <b>Reader</b>
    </div>
    <div className="w-inset">
      {action === 'Borrow'
        ? 'The library lends a book to the reader.'
        : 'The reader returns the book to the library.'}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './direction-of-flow-in-diagrams.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Borrow"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Action"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Borrow","Return"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch the action and follow both the arrowhead and the sentence below. Keep arrowheads visible outside node boundaries. Provide a short text description of the same relationship and direction.

[Lesson](../guides/lab-ui-design.md#direction-of-flow-in-diagrams) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/direction-of-flow-in-diagrams) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/direction-of-flow-in-diagrams/SKILL.md) · [↑ Contents](#contents)

## Hierarchy trees with collapsed branches

<!-- entry: hierarchy-trees-with-collapsed-branches -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `hierarchy-trees-with-collapsed-branches.jsx`

```jsx
export const renderExample = ([root, branch], set) => (
  <div className="w-paper">
    <button aria-expanded={root} onClick={() => set(0, !root)}>
      Orchestra {root ? '−' : '+'}
    </button>
    {root && (
      <ul style={{ borderLeft: '2px solid var(--wb)' }}>
        <li>
          <button aria-expanded={branch} onClick={() => set(1, !branch)}>
            Strings {branch ? '−' : '+'}
          </button>
          {branch && (
            <ul>
              <li>Violin</li>
              <li>Cello</li>
            </ul>
          )}
        </li>
        <li>Winds</li>
        <li>Percussion</li>
      </ul>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './hierarchy-trees-with-collapsed-branches.jsx'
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
      <label>{"Orchestra"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Strings"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Open the strings branch, then collapse its parent. Reopen the parent and look for the same child state. Use nested lists and disclosure buttons for simple exploration. Use the full tree widget pattern only when its richer keyboard behaviour is needed.

[Lesson](../guides/lab-ui-design.md#hierarchy-trees-with-collapsed-branches) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/hierarchy-trees-with-collapsed-branches) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/hierarchy-trees-with-collapsed-branches/SKILL.md) · [↑ Contents](#contents)

## Clustered points on a small map

<!-- entry: clustered-points-on-a-small-map -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `clustered-points-on-a-small-map.jsx`

```jsx
export const renderExample = ([zoom], set) => (
  <div className="w-paper">
    <div
      style={{
        background: 'linear-gradient(120deg,#e1ebcc 51%,#99c8dd 51% 59%,#ede5c8 59%)',
        padding: 12,
        borderRadius: 8,
        display: 'grid',
        gap: 16,
      }}
    >
      <div className="w-row">
        {zoom === 'District' ? (
          <button aria-label="3 bakeries · Expand group" onClick={() => set(0, 'Block')}>
            3
          </button>
        ) : (
          ['Rye', 'Roll', 'Bun'].map((k) => (
            <b className="w-chip" key={k}>
              {k}
            </b>
          ))
        )}
      </div>
      <b className="w-chip" style={{ justifySelf: 'end' }}>
        Cafe
      </b>
    </div>
    <button onClick={() => set(0, zoom === 'District' ? 'Block' : 'District')}>
      {zoom === 'District' ? 'Zoom in' : 'Zoom out'} · 4 places
    </button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './clustered-points-on-a-small-map.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["District"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Zoom"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["District","Block"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Zoom into the group marked three and check the names. Zoom back to compare the total. Group nearby markers in screen coordinates at the current zoom. Make a cluster keyboard accessible and expose its member names when expanded.

[Lesson](../guides/lab-ui-design.md#clustered-points-on-a-small-map) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/clustered-points-on-a-small-map) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/clustered-points-on-a-small-map/SKILL.md) · [↑ Contents](#contents)

## Radial scales with labelled ticks

<!-- entry: radial-scales-with-labelled-ticks -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `radial-scales-with-labelled-ticks.jsx`

```jsx
export const renderExample = ([v]) => (
  <div className="w-paper" style={{ alignItems: 'center' }}>
    <svg width="270" viewBox="0 0 200 112" role="img" aria-label={v + ' percent of full speed'}>
      <path d="M18 95A82 82 0 0 1 182 95" stroke="#d3dedc" strokeWidth="13" fill="none" />
      {Array.from({ length: 11 }, (_, i) => (
        <path
          key={i}
          d="M18 95H27"
          stroke="#1c564e"
          strokeWidth="3"
          transform={'rotate(' + i * 18 + ' 100 95)'}
        />
      ))}
      <path
        d="M100 95H31"
        stroke="#a7411a"
        strokeWidth="5"
        transform={'rotate(' + v * 1.8 + ' 100 95)'}
      />
      <circle cx="100" cy="95" r="7" fill="#16304a" />
    </svg>
    <div className="w-line" style={{ width: '100%' }}>
      <span>0</span>
      <b>{v}% speed</b>
      <span>100</span>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './radial-scales-with-labelled-ticks.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([60])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Speed"} <input type="range" min={0} max={100} step={5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Move the speed control from minimum to halfway and then maximum. Check the needle angles. Map the bounded value to an angle with a constant radius. Keep a plain numeric equivalent and identify the endpoints.

[Lesson](../guides/lab-ui-design.md#radial-scales-with-labelled-ticks) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/radial-scales-with-labelled-ticks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/radial-scales-with-labelled-ticks/SKILL.md) · [↑ Contents](#contents)

## Timeline intervals and overlaps

<!-- entry: timeline-intervals-and-overlaps -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `timeline-intervals-and-overlaps.jsx`

```jsx
export const renderExample = ([start, len]) => {
  const n = Math.max(0, Math.min(12, start + len) - Math.max(10, start))
  return (
    <div className="w-paper">
      <div className="w-line">
        <span>08:00</span>
        <span>17:00</span>
      </div>
      {[
        [10, 2],
        [start, len],
      ].map(([s, d], i) => (
        <div key={i}>
          <b>
            {i ? 'Choir' : 'Piano'} · {s}:00–{s + d}:00
          </b>
          <div style={{ background: '#e2e6e8' }}>
            <div
              style={{
                height: 18,
                marginLeft: ((s - 8) / 9) * 100 + '%',
                width: (d / 9) * 100 + '%',
                background: i ? '#903d26' : '#28546d',
              }}
            />
          </div>
        </div>
      ))}
      <span className={n ? 'w-error' : 'w-ok'}>{n ? n + ' h overlap' : 'No overlap'}</span>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './timeline-intervals-and-overlaps.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([11,2])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Second start"} <input type="range" min={8} max={14} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Duration"} <input type="range" min={1} max={3} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Move the second booking until the bars just touch. Check the overlap notice. Map start to the left edge and duration to width. Compare exclusive end times so back-to-back events can share a boundary.

[Lesson](../guides/lab-ui-design.md#timeline-intervals-and-overlaps) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/timeline-intervals-and-overlaps) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/timeline-intervals-and-overlaps/SKILL.md) · [↑ Contents](#contents)

## Legends for proportional symbols

<!-- entry: legends-for-proportional-symbols -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `legends-for-proportional-symbols.jsx`

```jsx
export const renderExample = ([n]) => (
  <div className="w-paper">
    <b>Trees per grove</b>
    <svg role="img" aria-label={'Elm 25, Birch ' + n} viewBox="0 0 270 154" width="320">
      <circle cx="56" cy="74" r="23" fill="#305555" />
      <circle cx="185" cy="74" r={23 * Math.sqrt(n / 25)} fill="#537358" />
    </svg>
    <div className="w-line">
      Elm · 25 <b>Birch · {n}</b>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './legends-for-proportional-symbols.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([100])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Second grove"} <input type="range" min={25} max={225} step={25} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Set the second count to four times the first. Check the diameters of the two circles. Keep the unit area per item constant and label reference circles with real values. Supply the counts in text as well.

[Lesson](../guides/lab-ui-design.md#legends-for-proportional-symbols) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/legends-for-proportional-symbols) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/legends-for-proportional-symbols/SKILL.md) · [↑ Contents](#contents)
