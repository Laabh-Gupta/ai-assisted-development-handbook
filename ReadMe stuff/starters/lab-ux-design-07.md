[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Touch and small screens

## Contents

[An alternative to dragging](#an-alternative-to-dragging) · [One-finger zoom controls](#one-finger-zoom-controls) · [Pointer cancellation before activation](#pointer-cancellation-before-activation) · [Touch targets beyond the icon](#touch-targets-beyond-the-icon) · [Actions without a long press](#actions-without-a-long-press) · [Safe space below a fixed action](#safe-space-below-a-fixed-action) · [Mobile keyboard clearance](#mobile-keyboard-clearance) · [Swipe alternatives for paging](#swipe-alternatives-for-paging)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## An alternative to dragging

<!-- entry: an-alternative-to-dragging -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `an-alternative-to-dragging.jsx`

```jsx
export const renderExample = ([pos], set) => {
  const pieces = ['Prelude', 'March', 'Waltz']
  pieces.splice(pos - 1, 0, 'Encore')
  return (
    <div className="w-paper">
      <b>Rehearsal order</b>
      {pieces.map((name, i) => (
        <div className={name === 'Encore' ? 'w-line w-inset' : 'w-line'} key={name}>
          <span>
            {i + 1} · {name}
          </span>
          {name === 'Encore' && (
            <span className="w-row">
              <button
                disabled={pos === 1}
                onClick={() => set(0, pos - 1)}
                aria-label="Move encore up"
              >
                ↑
              </button>
              <button
                disabled={pos === 4}
                onClick={() => set(0, pos + 1)}
                aria-label="Move encore down"
              >
                ↓
              </button>
            </span>
          )}
        </div>
      ))}
      <output>Encore · {pos} of 4</output>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './an-alternative-to-dragging.jsx'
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
      <label>{"Encore position"} <input type="range" min={1} max={4} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Move the encore to the top using only taps, then send it to the end. Represent order in data. Offer labelled move actions and prevent them from going beyond the first and last positions.

[Lesson](../guides/lab-ux-design.md#an-alternative-to-dragging) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/an-alternative-to-dragging) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/an-alternative-to-dragging/SKILL.md) · [↑ Contents](#contents)

## One-finger zoom controls

<!-- entry: one-finger-zoom-controls -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `one-finger-zoom-controls.jsx`

```jsx
export const renderExample = ([z], set) => (
  <div className="w-paper">
    <svg
      viewBox="0 0 240 110"
      role="img"
      aria-label={'Mosaic enlarged ' + z + ' times'}
      style={{ overflow: 'hidden', background: '#f2d8a5' }}
    >
      <g transform={'translate(120 55) scale(' + z + ')'}>
        {[43, 33, 24, 14, 7].map((v, i) => (
          <rect
            key={v}
            x={-v}
            y={-v}
            width={v * 2}
            height={v * 2}
            fill={['#20546c', '#e7ba70', '#883e27', '#fff1d4', '#20546c'][i]}
            transform="rotate(45)"
          />
        ))}
      </g>
    </svg>
    <div className="w-line">
      <button aria-label="Zoom out" onClick={() => set(0, z - 0.5)} disabled={z <= 1}>
        −
      </button>
      <button onClick={() => set(0, 1)}>Reset · {z}×</button>
      <button aria-label="Zoom in" disabled={z >= 4} onClick={() => set(0, z + 0.5)}>
        +
      </button>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './one-finger-zoom-controls.jsx'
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
      <label>{"Magnification"} <input type="range" min={1} max={4} step={0.5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Tap plus several times, then reset to the original view. Keep the zoom centre stable, cap the scale and offer a reset. Apply the same transform to both button and gesture input.

[Lesson](../guides/lab-ux-design.md#one-finger-zoom-controls) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/one-finger-zoom-controls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/one-finger-zoom-controls/SKILL.md) · [↑ Contents](#contents)

## Pointer cancellation before activation

<!-- entry: pointer-cancellation-before-activation -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `pointer-cancellation-before-activation.jsx`

```jsx
export const renderExample = ([count, down], set) => (
  <div className="w-paper">
    <span className="w-label">Lighting cue simulator</span>
    <div className="w-number">{count} fired</div>
    <button
      className="w-cta"
      style={{ minHeight: 70, transform: down ? 'scale(.96)' : 'none' }}
      disabled={count >= 8}
      onPointerDown={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId))
          e.currentTarget.releasePointerCapture(e.pointerId)
        set(1, true)
      }}
      onPointerUp={() => set(1, false)}
      onPointerLeave={() => set(1, false)}
      onPointerCancel={() => set(1, false)}
      onClick={() => {
        set(1, false)
        set(0, Math.min(8, count + 1))
      }}
    >
      {down ? 'Release here to fire' : count === 8 ? 'Sequence complete' : 'Run cue'}
    </button>
    <span className="w-note">Move away before release to cancel.</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './pointer-cancellation-before-activation.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([0,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Cue count"} <input type="range" min={0} max={8} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Pressed"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Press the button, move off it and release. Then click inside it once. Use a native button click for the action. Track pointerdown only for feedback, clearing it on leave, cancel and release.

[Lesson](../guides/lab-ux-design.md#pointer-cancellation-before-activation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pointer-cancellation-before-activation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pointer-cancellation-before-activation/SKILL.md) · [↑ Contents](#contents)

## Touch targets beyond the icon

<!-- entry: touch-targets-beyond-the-icon -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `touch-targets-beyond-the-icon.jsx`

```jsx
export const renderExample = ([size, active], set) => (
  <div className="w-paper">
    <b>Voice memo · 00:48</b>
    <div className="w-row">
      {['Play', 'Pause', 'Stop'].map((name, i) => (
        <button
          key={name}
          aria-label={name}
          aria-pressed={active === name}
          style={{
            width: size,
            height: size,
            minHeight: size,
            padding: 0,
            border: '1px dashed #52708d',
            fontSize: 15,
          }}
          onClick={() => set(1, name)}
        >
          {['▶', 'Ⅱ', '■'][i]}
        </button>
      ))}
    </div>
    <output>
      {active} · target {size} × {size} px
    </output>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './touch-targets-beyond-the-icon.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([44,"Play"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Target size"} <input type="range" min={28} max={60} step={4} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Transport"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Play","Pause","Stop"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Increase the target size while keeping the symbols the same. Tap near an edge. Pad the actual button and inspect its rendered bounds. Use a visible target overlay in the prototype to check for collisions.

[Lesson](../guides/lab-ux-design.md#touch-targets-beyond-the-icon) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/touch-targets-beyond-the-icon) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/touch-targets-beyond-the-icon/SKILL.md) · [↑ Contents](#contents)

## Actions without a long press

<!-- entry: actions-without-a-long-press -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `actions-without-a-long-press.jsx`

```jsx
export const renderExample = ([open, saved], set) => (
  <div className="w-paper">
    <div className="w-line">
      <div>
        <b>Silver birch</b>
        <div className="w-note">{saved ? 'Saved to walk' : 'Observation 17'}</div>
      </div>
      <button
        aria-expanded={open}
        aria-label="More actions for silver birch"
        onClick={() => set(0, !open)}
      >
        More actions
      </button>
    </div>
    {open && (
      <div className="w-inset w-stack">
        <button
          onClick={(e) => {
            e.currentTarget.closest('.w-paper').querySelector('button').focus()
            set(1, !saved)
            set(0, false)
          }}
        >
          {saved ? 'Remove from walk' : 'Save observation'}
        </button>
        <details>
          <summary>Share reference</summary>Local ID · TREE-17
        </details>
      </div>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './actions-without-a-long-press.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Menu open"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Saved"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Open More actions and choose Save observation, then reopen it to see the updated action. Keep secondary actions in a visible disclosure. Preserve focus on close and give each trigger the name of the object it affects.

[Lesson](../guides/lab-ux-design.md#actions-without-a-long-press) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/actions-without-a-long-press) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/actions-without-a-long-press/SKILL.md) · [↑ Contents](#contents)

## Safe space below a fixed action

<!-- entry: safe-space-below-a-fixed-action -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `safe-space-below-a-fixed-action.jsx`

```jsx
export const renderExample = ([inset, safe]) => (
  <div
    style={{
      position: 'relative',
      width: 250,
      background: 'white',
      border: '5px solid #283243',
      borderRadius: 24,
      overflow: 'hidden',
    }}
  >
    <div style={{ padding: 18 }}>
      <span className="w-label">Day admission</span>
      <div className="w-head">Museum pass</div>
    </div>
    <div
      style={{ padding: '12px 12px ' + (12 + (safe ? inset : 0)) + 'px', background: 'var(--wt)' }}
    >
      <div className="w-cta w-btn" style={{ width: '100%' }}>
        Show pass
      </div>
    </div>
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        bottom: 0,
        width: '100%',
        background: '#a3433050',
        height: inset,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {inset > 0 && (
        <div style={{ width: '34%', height: 4, borderRadius: 6, background: '#171e27' }} />
      )}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './safe-space-below-a-fixed-action.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([28,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Bottom inset"} <input type="range" min={0} max={48} step={4} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Protect action"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Change the simulated inset. Compare the button with and without the extra space. Add env(safe-area-inset-bottom) to the footer padding where applicable. Reserve matching scroll space for content behind a fixed footer.

[Lesson](../guides/lab-ux-design.md#safe-space-below-a-fixed-action) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/safe-space-below-a-fixed-action) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/safe-space-below-a-fixed-action/SKILL.md) · [↑ Contents](#contents)

## Mobile keyboard clearance

<!-- entry: mobile-keyboard-clearance -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `mobile-keyboard-clearance.jsx`

```jsx
export const renderExample = ([keys, mode]) => (
  <div
    style={{
      position: 'relative',
      width: 260,
      height: 322,
      overflow: 'hidden',
      background: '#fff',
      border: '5px solid #334155',
      borderRadius: 18,
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: '0 0 ' + (mode === 'Resize' ? keys : 0) + 'px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        gap: 9,
        padding: 12,
      }}
    >
      <label>
        Delivery note
        <input readOnly value="Side entrance" />
      </label>
      <div className="w-btn w-cta">Save note</div>
    </div>
    {keys > 0 && (
      <div
        style={{
          height: keys,
          position: 'absolute',
          bottom: 0,
          width: '100%',
          background: 'repeating-linear-gradient(90deg,#b6c0cf 0 2px,#d4dce7 2px 24px)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
        }}
      >
        <b style={{ background: 'white', padding: 4 }}>Keyboard</b>
      </div>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './mobile-keyboard-clearance.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([80,"Resize"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Keyboard height"} <input type="range" min={0} max={140} step={10} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Layout"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Resize","Overlay"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Increase the simulated keyboard height and compare the available writing area. Allow the form area to scroll, reserve space for persistent actions and use the visual viewport to measure actual overlap when necessary.

[Lesson](../guides/lab-ux-design.md#mobile-keyboard-clearance) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mobile-keyboard-clearance) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mobile-keyboard-clearance/SKILL.md) · [↑ Contents](#contents)

## Swipe alternatives for paging

<!-- entry: swipe-alternatives-for-paging -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `swipe-alternatives-for-paging.jsx`

```jsx
export const renderExample = ([n], set) => (
  <div className="w-paper">
    <span className="w-label">Paper fan · {n} / 3</span>
    <div
      style={{
        margin: '10px auto',
        width: [135, 100, 70][n - 1],
        height: 98,
        background:
          n === 1 ? '#e3b76f' : 'repeating-linear-gradient(90deg,#e3b76f 0 10px,#b2723b 10px 20px)',
        clipPath: n === 3 ? 'polygon(0 0,100% 0,54% 100%,46% 100%)' : 'none',
      }}
    />
    <output>{['Start with a sheet', 'Fold an accordion', 'Pinch the base'][n - 1]}</output>
    <div className="w-line">
      <button disabled={n === 1} onClick={() => set(0, n - 1)}>
        Previous
      </button>
      <button disabled={n === 3} onClick={() => set(0, n + 1)}>
        Next
      </button>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './swipe-alternatives-for-paging.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([1])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Page"} <input type="range" min={1} max={3} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Use the next and previous controls to follow the folds without swiping. Share one bounded page index across gestures and buttons. Include a short caption and an accessible page count after navigation.

[Lesson](../guides/lab-ux-design.md#swipe-alternatives-for-paging) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/swipe-alternatives-for-paging) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/swipe-alternatives-for-paging/SKILL.md) · [↑ Contents](#contents)
