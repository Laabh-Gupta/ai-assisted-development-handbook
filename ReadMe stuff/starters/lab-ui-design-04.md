[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Images and identity

## Contents

[Focal points in image crops](#focal-points-in-image-crops) · [Image containment for product grids](#image-containment-for-product-grids) · [Initials for missing portraits](#initials-for-missing-portraits) · [Overflow in avatar groups](#overflow-in-avatar-groups) · [Consistent icon strokes](#consistent-icon-strokes) · [A thumbnail strip with selected state](#a-thumbnail-strip-with-selected-state) · [Responsive wordmarks](#responsive-wordmarks) · [Custom map markers](#custom-map-markers)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Focal points in image crops

<!-- entry: focal-points-in-image-crops -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `focal-points-in-image-crops.jsx`

```jsx
export const renderExample = ([anchor, frame]) => {
  const tall = frame === 'Portrait',
    position = anchor === 'Middle' ? 'center' : anchor.toLowerCase(),
    visible = !tall || anchor === 'Right',
    scene =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" width="480" height="240"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#7ca8b8"/><stop offset=".58" stop-color="#fbd79f"/><stop offset=".97" stop-color="#ef926f"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#50878c"/><stop offset="1" stop-color="#145465"/></linearGradient></defs><rect width="480" height="240" fill="url(#sky)"/><circle cx="93" cy="101" r="32" fill="#fff3bb"/><path d="M0 96L31 106 59 127 102 139 165 119 202 137 251 117 271 123 340 143V174H0" fill="#7d8890" opacity=".67"/><path d="M0 115L65 137 136 145 194 134 275 152V164H0" fill="#506a73"/><path d="M0 151H480V240H0Z" fill="url(#water)"/><path d="M78 154h28m-52 6h53m-33 6h60m-116 11h69m-26 7h52m-37 12h9m-33 7h50m-80 20h132" stroke="#f8d59b" stroke-width="3" stroke-linecap="round" opacity=".65"/><path d="M151 209l68-16 43-29 59-11 29-18 120-23 10 9v119H144Z" fill="#213d48"/><path d="M214 197l43-34 53-13 40-20 43-6 87-22v27l-59 8-66 14-28 12-56 11Z" fill="#647350"/><path d="M386 47h21l11 84h-44Z" fill="#fff8db"/><path d="M397 47h10l11 84h-16Z" fill="#d7bc9e"/><path d="M383 65h26l3 18h-32ZM378 103h36l2 15h-40Z" fill="#bd4435"/><path d="M378 48h37v6h-37zM383 47V27h27v20Z" fill="#203645"/><path d="M378 28l19-15 19 15Z" fill="#b2392d"/><path d="M388 32h8v10h-8zm11 0h6v10h-6z" fill="#fff7ac"/><path d="M392 91h6v9h-6zm-3 29h10v11h-10z" fill="#263c44"/><path d="M330 114h43v24h-43Z" fill="#f0dfc3"/><path d="M324 115l9-14h37l8 14z" fill="#a73e32"/><path d="M337 122h6v7h-6zm16 0h8v15h-8z" fill="#1d3941"/><path d="M193 167h39l-7 7h-25Z" fill="#70352a"/><path d="M213 126v37h-21zm4 10v27h14z" fill="#fffae1"/><path d="M181 182h29m5-3h16M97 226h47m26-9h19m74-38h14M1 211h20m116-14h18" stroke="#d7ece1" stroke-width="2"/><path d="M157 57q8-4 16 4 8-9 16-7M205 48q6-3 11 2 5-7 13-5M272 78q8-4 16 4 8-9 16-7" stroke="#254450" stroke-width="3" fill="none"/><path d="M275 240l38-50 83-9 12-19 72-14v92" fill="#142f39"/><path d="M426 189L480 158v82h-80" fill="#ba7550" opacity=".6"/></svg>',
      )
  return (
    <div className="w-paper" style={{ maxWidth: 630 }}>
      <div
        className="w-grid"
        style={{
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,186px),1fr))',
          gap: 20,
          alignItems: 'center',
        }}
      >
        <div className="w-stack">
          <b className="w-label">Original · 2 to 1</b>
          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 8 }}>
            <img
              alt="Small sailboat in the middle and a striped lighthouse on the far right"
              src={scene}
              style={{ width: '100%', display: 'block' }}
            />
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                height: '100%',
                width: tall ? '37.5%' : '100%',
                left: !tall
                  ? '0'
                  : position === 'center'
                    ? '31.25%'
                    : position === 'right'
                      ? '62.5%'
                      : '0',
                top: 0,
                border: '2px solid #fff',
                boxShadow: '0 0 0 400px #071c3599,inset 0 0 0 1px #1237',
              }}
            />
          </div>
          <div className="w-note">The white frame shows the part you keep.</div>
        </div>
        <div className="w-stack">
          <b className="w-label">{frame} crop</b>
          <img
            src={scene}
            alt={
              visible
                ? 'Lighthouse visible on the rocky headland'
                : anchor === 'Left'
                  ? 'Setting sun without the tower'
                  : 'Sailboat without the tower'
            }
            style={{
              width: tall ? 'min(100%,150px)' : '100%',
              aspectRatio: tall ? '3 / 4' : '2 / 1',
              height: 'auto',
              objectFit: 'cover',
              objectPosition: position,
              justifySelf: 'center',
              borderRadius: 8,
            }}
          />
        </div>
      </div>
      <div className={visible ? 'w-ok' : 'w-inset'} role="status">
        {visible
          ? 'The lantern and tower fit inside this frame.'
          : 'The tower is outside the crop. Try the right anchor.'}
      </div>
      <div className="w-mono">{'object-fit: cover; object-position: ' + position + ';'}</div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './focal-points-in-image-crops.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Middle","Portrait"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Anchor"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Middle","Right","Left"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Frame"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Portrait","Wide"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose a tall card and move the crop toward the lighthouse. Then try a wide banner. Set a focal point with object-position on a cover image. Preview every published aspect ratio with real artwork.

[Lesson](../guides/lab-ui-design.md#focal-points-in-image-crops) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focal-points-in-image-crops) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/focal-points-in-image-crops/SKILL.md) · [↑ Contents](#contents)

## Image containment for product grids

<!-- entry: image-containment-for-product-grids -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `image-containment-for-product-grids.jsx`

```jsx
export const renderExample = ([fit, slot]) => (
  <div className="w-card" style={{ maxWidth: 220 }}>
    <svg
      viewBox="0 0 260 80"
      style={{ aspectRatio: slot === 'Square' ? '1' : '4 / 5', background: '#f2ebdb' }}
      preserveAspectRatio={'xMidYMid ' + (fit === 'Cover' ? 'slice' : 'meet')}
      aria-label="Drawing pencil"
      role="img"
    >
      <rect x="20" y="29" width="200" height="22" fill="#efad3a" />
      <rect x="10" y="29" width="24" height="22" fill="#da795b" />
      <path d="M220 29L250 40 220 51" fill="#cea27a" />
      <path d="M239 36L250 40 239 44" fill="#222" />
    </svg>
    <b>Studio pencil · 2B</b>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './image-containment-for-product-grids.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Contain","Square"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Fit"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Contain","Cover"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Slot"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Square","Portrait"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Compare Contain and Cover. Look for the eraser and the pencil point. Use contain for product pack shots and reserve the wrapper dimensions. Let the background fill any empty margin.

[Lesson](../guides/lab-ui-design.md#image-containment-for-product-grids) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/image-containment-for-product-grids) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/image-containment-for-product-grids/SKILL.md) · [↑ Contents](#contents)

## Initials for missing portraits

<!-- entry: initials-for-missing-portraits -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `initials-for-missing-portraits.jsx`

```jsx
export const renderExample = ([name, photo]) => (
  <div className="w-paper">
    <span className="w-label">Volunteer desk</span>
    <div className="w-row">
      <span aria-hidden="true" className="w-avatar">
        {photo ? (
          <svg width="30" viewBox="0 0 30 30">
            <circle cx="15" cy="10" r="6" fill="#ffdfa9" />
            <path d="M4 28Q15 4 26 28" fill="#f0efe7" />
          </svg>
        ) : name === 'Guest' ? (
          '?'
        ) : (
          name
            .split(' ')
            .map((part) => Array.from(part)[0])
            .join('')
        )}
      </span>
      <div>
        <b>{name}</b>
        <div className="w-note">Morning shift</div>
      </div>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './initials-for-missing-portraits.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Kei Morgan",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Volunteer"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Kei Morgan","Nur","玲 Chen","Guest"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Portrait available"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Change the display name and remove the portrait. See how the fallback handles a guest. Derive initials from a display name with a fallback for empty input. Hide repeated decorative initials from screen readers.

[Lesson](../guides/lab-ui-design.md#initials-for-missing-portraits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/initials-for-missing-portraits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/initials-for-missing-portraits/SKILL.md) · [↑ Contents](#contents)

## Overflow in avatar groups

<!-- entry: overflow-in-avatar-groups -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `overflow-in-avatar-groups.jsx`

```jsx
export const renderExample = ([n, open], set) => {
  const people = ['Eli', 'Mia', 'Jo', 'Aya', 'Dev', 'Uma']
  return (
    <div className="w-paper">
      <b>Saturday print circle</b>
      <div className="w-row" style={{ gap: 0 }}>
        {people.slice(0, n).map((p) => (
          <span
            className="w-avatar"
            key={p}
            title={p}
            style={{ marginInlineEnd: -7, border: '2px solid white', width: 34, height: 34 }}
          >
            {p[0]}
          </span>
        ))}
        <button style={{ marginLeft: 12 }} aria-expanded={open} onClick={() => set(1, !open)}>
          {open ? 'Hide names' : '+' + (people.length - n) + ' more'}
        </button>
      </div>
      {open && <div>{people.join(' · ')}</div>}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './overflow-in-avatar-groups.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([3,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Visible"} <input type="range" min={1} max={5} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Show everyone"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Set the visible limit, then open the full roll call with the remaining count. Calculate remaining members from the actual visible slice. Provide an explicit expansion control with an accessible name.

[Lesson](../guides/lab-ui-design.md#overflow-in-avatar-groups) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/overflow-in-avatar-groups) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/overflow-in-avatar-groups/SKILL.md) · [↑ Contents](#contents)

## Consistent icon strokes

<!-- entry: consistent-icon-strokes -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `consistent-icon-strokes.jsx`

```jsx
export const renderExample = ([n, fixed]) => (
  <div className="w-paper">
    <b>Landmark icons</b>
    <div className="w-row" style={{ alignItems: 'end', gap: 23 }}>
      {[24, n].map((s) => (
        <svg
          key={s}
          width={s}
          viewBox="0 0 24 24"
          role="img"
          aria-label={'Home at ' + s + ' pixels'}
        >
          <path
            d="M3 11L12 3 21 11V21H15V14H9V21H3Z"
            stroke="#1f425a"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect={fixed ? 'non-scaling-stroke' : 'none'}
            fill="none"
          />
        </svg>
      ))}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './consistent-icon-strokes.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([72,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Icon size"} <input type="range" min={32} max={96} step={8} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Constant stroke"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Enlarge the second icon and switch to a constant stroke. Compare the roof lines. In SVG compare the normal scale with vector-effect non-scaling-stroke. Check diagonal lines and tight corners at the smallest size.

[Lesson](../guides/lab-ui-design.md#consistent-icon-strokes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/consistent-icon-strokes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/consistent-icon-strokes/SKILL.md) · [↑ Contents](#contents)

## A thumbnail strip with selected state

<!-- entry: a-thumbnail-strip-with-selected-state -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `a-thumbnail-strip-with-selected-state.jsx`

```jsx
export const renderExample = ([pattern], set) => {
  const art = { Herringbone: 45, Reed: 90, Stripe: 0 },
    paint = (k) =>
      'repeating-linear-gradient(' +
      art[k] +
      'deg,#803b26 0 8px,#ffe3ad 8px 16px,#263838 16px 20px)'
  return (
    <div className="w-paper">
      <div style={{ height: 124, background: paint(pattern) }} />
      <b>{pattern} · Cotton runner</b>
      <div className="w-row">
        {Object.keys(art).map((k) => (
          <button
            aria-label={k + ' weave'}
            key={k}
            aria-pressed={k === pattern}
            onClick={() => set(0, k)}
            style={{
              width: 46,
              background: paint(k),
              outline: k === pattern ? '3px solid #192841' : undefined,
              outlineOffset: 2,
            }}
          />
        ))}
      </div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './a-thumbnail-strip-with-selected-state.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Herringbone"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Pattern"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Herringbone","Reed","Stripe"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Select a swatch under the rug. Look for the matching outline and pattern name. Use selectable buttons with pressed state. Draw the ring outside the thumbnail to avoid changing its dimensions.

[Lesson](../guides/lab-ui-design.md#a-thumbnail-strip-with-selected-state) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-thumbnail-strip-with-selected-state) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-thumbnail-strip-with-selected-state/SKILL.md) · [↑ Contents](#contents)

## Responsive wordmarks

<!-- entry: responsive-wordmarks -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `responsive-wordmarks.jsx`

```jsx
export const renderExample = ([w]) => (
  <div
    style={{
      maxWidth: '100%',
      width: w,
      background: '#fffbe9',
      padding: 13,
      border: '1px dashed #7a7564',
      containerType: 'inline-size',
    }}
  >
    <style>{'@container (max-width:175px){.w-coop-name{display:none}}'}</style>
    <div
      role="img"
      aria-label="Wheelhouse bicycle repair"
      className="w-row"
      style={{ justifyContent: 'center' }}
    >
      <svg width="43" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="18" fill="none" stroke="#2c503b" strokeWidth="3" />
        {[0, 45, 90, 135].map((a) => (
          <path
            key={a}
            d="M20 1V39"
            stroke="#2c503b"
            strokeWidth="2"
            transform={'rotate(' + a + ' 20 20)'}
          />
        ))}
      </svg>
      <b className="w-coop-name">Wheelhouse</b>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './responsive-wordmarks.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([260])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Label width"} <input type="range" min={90} max={370} step={10} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Shrink the available label and watch the lettering change while the wheel stays the same size. Give full and compact marks the same accessible name. Choose the switch point from the actual width required by the artwork.

[Lesson](../guides/lab-ui-design.md#responsive-wordmarks) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/responsive-wordmarks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/responsive-wordmarks/SKILL.md) · [↑ Contents](#contents)

## Custom map markers

<!-- entry: custom-map-markers -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `custom-map-markers.jsx`

```jsx
export const renderExample = ([stop, n]) => (
  <div className="w-card">
    <svg viewBox="0 0 300 147" width="420" aria-label={'Selected stop ' + stop} role="img">
      <rect width="300" height="147" fill="#efe9d7" />
      <path d="M0 42L116 95 300 75" stroke="#7db4c2" strokeWidth="23" fill="none" />
      <path
        d="M41 124L88 82 165 35 241 114"
        fill="none"
        stroke="#474944"
        strokeDasharray="6 4"
        strokeWidth="3"
      />
      {[
        ['Bridge', 88, 82],
        ['Park', 165, 35],
        ['Market', 241, 114],
      ].map(([name, x, y]) => (
        <circle
          key={name}
          cx={x}
          cy={y}
          r={name === stop ? n : 6}
          fill={name === stop ? '#a22e14' : '#234353'}
          stroke="white"
          strokeWidth="3"
        />
      ))}
    </svg>
    <b>Next stop · {stop}</b>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './custom-map-markers.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Bridge",14])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Stop"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Bridge","Park","Market"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Highlight size"} <input type="range" min={8} max={22} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Choose a stop and watch the marker move without shifting the map. Anchor each point by its centre. Use a separate details area and provide the same choices outside the map.

[Lesson](../guides/lab-ui-design.md#custom-map-markers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/custom-map-markers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/custom-map-markers/SKILL.md) · [↑ Contents](#contents)
