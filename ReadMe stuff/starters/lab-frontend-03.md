[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# Motion mechanics

## Contents

[Easing curves for movement](#easing-curves-for-movement) · [Staggered entrance without a long wait](#staggered-entrance-without-a-long-wait) · [Transform origins for hinged motion](#transform-origins-for-hinged-motion) · [Animating a path reveal](#animating-a-path-reveal) · [Crossfading persistent layers](#crossfading-persistent-layers) · [Expanding content of unknown height](#expanding-content-of-unknown-height) · [Animation play state and resuming](#animation-play-state-and-resuming) · [Seamless looping backgrounds](#seamless-looping-backgrounds)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Easing curves for movement

<!-- entry: easing-curves-for-movement -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `easing-curves-for-movement.jsx`

```jsx
export const renderExample = ([curve, go, ms], set) => (
  <div className="w-paper">
    {['linear', curve].map((name, i) => (
      <div key={i} className="w-stack">
        <span className="w-mono">{name}</span>
        <div style={{ background: '#eef0f4', borderRadius: 9 }}>
          <div
            style={{
              width: '15%',
              transform: 'translateX(' + (go ? 566.666 : 0) + '%)',
              transition: 'transform ' + ms + 'ms ' + name,
              background: i ? 'var(--wc)' : '#657384',
              borderRadius: 7,
              height: 26,
            }}
          />
        </div>
      </div>
    ))}
    <button onClick={() => set(1, !go)}>{go ? 'Return' : 'Send both carts'}</button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './easing-curves-for-movement.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["ease-out",false,1000])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Curve"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["ease-out","ease-in","ease-in-out"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Travel"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
      <label>{"Duration"} <input type="range" min={300} max={1800} step={100} value={values[2]} onChange={e => set(2, Number(e.target.value))} />{values[2]}</label>
    </main>
  )
}
```

**Apply** · Choose a curve, then send both carts across and back. Compare the middle of each run. Transition a transform between two known positions. Compare one timing function at a time, include a linear reference and respect reduced motion.

[Lesson](../guides/lab-frontend.md#easing-curves-for-movement) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/easing-curves-for-movement) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/easing-curves-for-movement/SKILL.md) · [↑ Contents](#contents)

## Staggered entrance without a long wait

<!-- entry: staggered-entrance-without-a-long-wait -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `staggered-entrance-without-a-long-wait.jsx`

```jsx
export const renderExample = ([delay, replay], set) => (
  <div className="w-paper">
    <style>
      {
        '@keyframes hbDeparture{from{transform:translateY(12px);opacity:.3}to{transform:translateY(0);opacity:1}}'
      }
    </style>
    <div key={String(replay)} className="w-stack">
      {['East pier', 'Quay', 'Gardens', 'Lake', 'Cove', 'Plaza'].map((x, i) => (
        <div
          key={x}
          className="w-line"
          style={{ animation: 'hbDeparture 280ms ease-out ' + Math.min(i, 3) * delay + 'ms both' }}
        >
          <b>{x}</b>
          <span className="w-mono">+{Math.min(i, 3) * delay}ms</span>
        </div>
      ))}
    </div>
    <button onClick={() => set(1, !replay)}>Replay entrance</button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './staggered-entrance-without-a-long-wait.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([70,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Offset"} <input type="range" min={0} max={150} step={10} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Replay"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Change the stagger and replay the entrance. Compare the last three start times. Cap the per-item delay after a few elements. Render usable content immediately and use the replay control to demonstrate the optional entrance.

[Lesson](../guides/lab-frontend.md#staggered-entrance-without-a-long-wait) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/staggered-entrance-without-a-long-wait) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/staggered-entrance-without-a-long-wait/SKILL.md) · [↑ Contents](#contents)

## Transform origins for hinged motion

<!-- entry: transform-origins-for-hinged-motion -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `transform-origins-for-hinged-motion.jsx`

```jsx
export const renderExample = ([pivot, angle]) => (
  <div className="w-paper">
    <div
      style={{
        position: 'relative',
        aspectRatio: '1.45',
        background: 'var(--wt)',
        borderRadius: 8,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '21%',
          top: '30%',
          height: '45%',
          borderLeft: '4px solid #495369',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '29%',
          left: '21%',
          width: '40%',
          height: 6,
          background: 'var(--wc)',
          transformOrigin: pivot === 'Left' ? 'left center' : 'center',
          transform: 'rotate(' + angle + 'deg)',
          transition: 'transform .25s',
        }}
      />
      <i
        style={{
          position: 'absolute',
          top: '29%',
          left: '21%',
          width: 12,
          height: 12,
          transform: 'translate(-50%,-25%)',
          background: '#aa481b',
          borderRadius: 12,
        }}
      />
    </div>
    <code>
      {pivot} pivot · {angle}°
    </code>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './transform-origins-for-hinged-motion.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Left",45])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Pivot"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Left","Centre"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Opening"} <input type="range" min={0} max={90} step={5} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Switch between a centre pivot and a left hinge, then open the door slowly. Set transform-origin in the same coordinate system as the animated element. Mark the pivot while tuning and constrain the travel to the available space.

[Lesson](../guides/lab-frontend.md#transform-origins-for-hinged-motion) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/transform-origins-for-hinged-motion) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/transform-origins-for-hinged-motion/SKILL.md) · [↑ Contents](#contents)

## Animating a path reveal

<!-- entry: animating-a-path-reveal -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `animating-a-path-reveal.jsx`

```jsx
export const renderExample = ([n, ms], set) => {
  const d = 'M15 108C38 15 76 136 101 62S184 140 216 56Q230 18 280 22'
  return (
    <div className="w-paper">
      <svg viewBox="0 0 300 130" role="img" aria-label={n + ' percent of the ridge'}>
        <path d={d} fill="none" stroke="#dedfe0" strokeWidth="8" />
        <path
          d={d}
          fill="none"
          pathLength="100"
          stroke="var(--wc)"
          strokeWidth="6"
          strokeDasharray="100"
          strokeDashoffset={100 - n}
          style={{ transition: 'stroke-dashoffset ' + ms + 'ms ease' }}
        />
        <circle cx="15" cy="108" r="7" fill="var(--wc)" />
        <circle cx="280" cy="22" r="7" fill="#b54c28" />
      </svg>
      <div className="w-line">
        <b>Camp → Lookout · {n}%</b>
        <button onClick={() => set(0, n === 100 ? 0 : 100)}>
          {n === 100 ? 'Return' : 'Trace route'}
        </button>
      </div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './animating-a-path-reveal.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([35,1100])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Complete"} <input type="range" min={0} max={100} step={5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Duration"} <input type="range" min={300} max={1800} step={100} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Drag the completion value or use Trace route to reveal the whole trail. Give the SVG path a normalised pathLength, set the dash length to that scale and animate the remaining dash offset. Keep a text equivalent beside it.

[Lesson](../guides/lab-frontend.md#animating-a-path-reveal) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/animating-a-path-reveal) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/animating-a-path-reveal/SKILL.md) · [↑ Contents](#contents)

## Crossfading persistent layers

<!-- entry: crossfading-persistent-layers -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `crossfading-persistent-layers.jsx`

```jsx
export const renderExample = ([mode, time], set) => (
  <div className="w-paper">
    <div
      role="img"
      aria-label={mode + ' map with a central station'}
      style={{
        position: 'relative',
        height: 175,
        borderRadius: 11,
        overflow: 'hidden',
        background:
          'repeating-radial-gradient(ellipse at 80% 25%,#e3ecc8 0 12px,#a1ba83 13px 14px)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'repeating-linear-gradient(90deg,transparent 0 31px,white 32px 37px),repeating-linear-gradient(0deg,#c8d8da 0 22px,white 23px 28px)',
          opacity: mode === 'Streets' ? 1 : 0,
          transition: 'opacity ' + time + 'ms',
        }}
      />
      <span
        className="w-avatar"
        style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}
      >
        S
      </span>
    </div>
    <button onClick={() => set(0, mode === 'Streets' ? 'Terrain' : 'Streets')}>
      Show {mode === 'Streets' ? 'terrain' : 'streets'} · {time} ms
    </button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './crossfading-persistent-layers.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Terrain",450])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"View"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Terrain","Streets"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Duration"} <input type="range" min={150} max={1200} step={50} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Switch layers and slow the transition to inspect the intermediate view. Stack two preloaded layers in the same box. Animate the top layer only and hide decorative duplicates from the accessibility tree.

[Lesson](../guides/lab-frontend.md#crossfading-persistent-layers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/crossfading-persistent-layers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/crossfading-persistent-layers/SKILL.md) · [↑ Contents](#contents)

## Expanding content of unknown height

<!-- entry: expanding-content-of-unknown-height -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `expanding-content-of-unknown-height.jsx`

```jsx
export const renderExample = ([open, length], set) => (
  <div className="w-paper">
    <button aria-expanded={open} onClick={() => set(0, !open)}>
      Assembly notes · {open ? '−' : '+'}
    </button>
    <div
      style={{
        display: 'grid',
        gridTemplateRows: open ? '1fr' : '0fr',
        transition: 'grid-template-rows .45s ease',
      }}
      aria-hidden={!open}
      inert={!open}
    >
      <div style={{ minHeight: 0, overflow: 'hidden' }}>
        <p>
          Lay out both shelves on a soft cloth.{' '}
          {length === 'Long' &&
            'Match each lettered peg with the same letter on the bracket. Fit the lower shelf first, then line up the upper shelf. Keep the spare parts in the envelope. '}
          Check the finished alignment.
        </p>
      </div>
    </div>
    <small>
      {length} instructions · {open ? '1fr' : '0fr'}
    </small>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './expanding-content-of-unknown-height.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,"Short"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Expanded"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Note"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Short","Long"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Open the note and swap in the longer version. Close and reopen it. Transition grid-template-rows from 0fr to 1fr. Give the inner element zero minimum height, clip its overflow and keep closed content out of keyboard navigation.

[Lesson](../guides/lab-frontend.md#expanding-content-of-unknown-height) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expanding-content-of-unknown-height) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/expanding-content-of-unknown-height/SKILL.md) · [↑ Contents](#contents)

## Animation play state and resuming

<!-- entry: animation-play-state-and-resuming -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `animation-play-state-and-resuming.jsx`

```jsx
export const renderExample = ([play, s], set) => (
  <div className="w-paper" style={{ alignItems: 'center' }}>
    <style>{'@keyframes hbDisc{to{transform:rotate(360deg)}}'}</style>
    <div
      aria-hidden="true"
      style={{
        width: 154,
        aspectRatio: '1',
        borderRadius: '50%',
        background:
          'radial-gradient(circle,#fff 0 4%,#de7954 5% 34%,transparent 35%),repeating-radial-gradient(circle,#172338 0 5px,#445169 6px 7px)',
        animation: 'hbDisc ' + s + 's linear infinite',
        animationPlayState: play ? 'running' : 'paused',
      }}
    >
      <div
        style={{
          margin: '9% auto',
          width: 12,
          height: 12,
          background: '#ffe384',
          borderRadius: '50%',
        }}
      />
    </div>
    <button onClick={() => set(0, !play)}>
      {play ? 'Pause' : 'Play'} · {s}s per turn
    </button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './animation-play-state-and-resuming.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,5])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Playing"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Seconds per turn"} <input type="range" min={2} max={9} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Start rotation, pause with the dot off centre and resume. Change the speed to compare. Keep the animation name stable and switch animation-play-state. Limit motion, offer a stop button and respect the device preference.

[Lesson](../guides/lab-frontend.md#animation-play-state-and-resuming) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/animation-play-state-and-resuming) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/animation-play-state-and-resuming/SKILL.md) · [↑ Contents](#contents)

## Seamless looping backgrounds

<!-- entry: seamless-looping-backgrounds -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `seamless-looping-backgrounds.jsx`

```jsx
export const renderExample = ([shift, play], set) => (
  <div className="w-paper">
    <style>
      {'@keyframes hbBelt{from{background-position:0 0}to{background-position:var(--shift) 0}}'}
    </style>
    <div
      style={{
        height: 72,
        background: 'linear-gradient(90deg,#27444a 0 60%,#eac169 60% 100%) 0 0 / 48px 100%',
        borderBlock: '8px solid #162a32',
        '--shift': shift === 'Full tile' ? '48px' : '30px',
        animation: 'hbBelt 1.2s linear infinite',
        animationPlayState: play ? 'running' : 'paused',
      }}
    />
    <div className="w-stack">
      <b>First and last frames</b>
      {[0, shift === 'Full tile' ? 48 : 30].map((x) => (
        <div
          key={x}
          style={{
            height: 18,
            background:
              'linear-gradient(90deg,#27444a 0 60%,#eac169 60% 100%) ' + x + 'px 0 / 48px 100%',
          }}
        />
      ))}
    </div>
    <code>Tile 48px · move {shift === 'Full tile' ? 48 : 30}px</code>
    <div className={shift === 'Full tile' ? 'w-ok' : 'w-inset'}>
      {shift === 'Full tile'
        ? 'The stripes align when the loop restarts.'
        : 'The stripes jump by 18px when the loop restarts.'}
    </div>
    <button onClick={() => set(1, !play)}>{play ? 'Stop' : 'Start'} belt</button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './seamless-looping-backgrounds.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Full tile",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Shift"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Full tile","Partial tile"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Playing"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Start the belt, then compare a full tile with a partial tile at the loop boundary. Define one tile width and use the same dimension for background size and final offset. Offer a paused state and a motion-reduced alternative.

[Lesson](../guides/lab-frontend.md#seamless-looping-backgrounds) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/seamless-looping-backgrounds) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/seamless-looping-backgrounds/SKILL.md) · [↑ Contents](#contents)
