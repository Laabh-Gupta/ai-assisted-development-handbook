[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Colour and hierarchy

## Contents

[Readable text over artwork](#readable-text-over-artwork) · [Action colour priority](#action-colour-priority) · [Colour contrast ratios](#colour-contrast-ratios) · [Colour independent categories](#colour-independent-categories) · [Neutral surface elevation](#neutral-surface-elevation) · [Palette steps for a heat scale](#palette-steps-for-a-heat-scale) · [Diverging value colours](#diverging-value-colours) · [Brand accent restraint](#brand-accent-restraint)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Readable text over artwork

<!-- entry: readable-text-over-artwork -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `readable-text-over-artwork.jsx`

```jsx
export const renderExample = ([sky, type]) => (
  <div
    className="w-art"
    style={{
      width: '100%',
      minHeight: 205,
      display: 'flex',
      alignItems: 'end',
      background:
        sky === 'Snow'
          ? 'linear-gradient(150deg,#abd5df 32%,#fff 32% 58%,#dce4e7 58%)'
          : 'linear-gradient(25deg,#222d54 45%,#dd7254 45% 66%,#f4b98a 66%)',
    }}
  >
    <div
      style={{
        width: '100%',
        padding: type === 'Fade' ? '75px 18px 16px' : '12px 18px',
        color: '#fff',
        background: type === 'Fade' ? 'linear-gradient(transparent,#09172b 51%)' : '#19293c',
      }}
    >
      <strong style={{ fontSize: 22 }}>Glacier path</strong>
      <div>North ridge · 6 km</div>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './readable-text-over-artwork.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Snow","Fade"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Sky"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Snow","Dusk"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Backing"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Fade","Plate"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch from dusk to snow and compare a shaded edge with a solid nameplate. Use a local gradient or opaque plate. Test the lightest pixel underneath the text, including different crops.

[Lesson](../guides/lab-ui-design.md#readable-text-over-artwork) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/readable-text-over-artwork) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/readable-text-over-artwork/SKILL.md) · [↑ Contents](#contents)

## Action colour priority

<!-- entry: action-colour-priority -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `action-colour-priority.jsx`

```jsx
export const renderExample = ([primary, current], set) => (
  <div className="w-paper">
    <b className="w-label">Letter to the choir</b>
    <div>Dress rehearsal moves to Friday.</div>
    <div className="w-row">
      {['Save draft', 'Preview', 'Send'].map((x) => (
        <button key={x} className={x === primary ? 'w-cta' : ''} onClick={() => set(1, x)}>
          {x}
        </button>
      ))}
    </div>
    <div className="w-note" role="status">
      {current === 'Nothing'
        ? 'Choose an action to try it here.'
        : 'Selected ' + current + ' · demo only'}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './action-colour-priority.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Preview","Nothing"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Primary action"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Preview","Save draft","Send"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Selected"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Nothing","Preview","Save draft","Send"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose the main task and observe the emphasis move between the three buttons. Assign primary and secondary button styles by intent. Keep keyboard order aligned with the visible layout.

[Lesson](../guides/lab-ui-design.md#action-colour-priority) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/action-colour-priority) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/action-colour-priority/SKILL.md) · [↑ Contents](#contents)

## Colour contrast ratios

<!-- entry: colour-contrast-ratios -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node colour-contrast-ratios.mjs
```

**File** · `colour-contrast-ratios.mjs`

```js
// Colour contrast ratios
const preview = (grey, size) => {
  const c = grey / 255,
    l = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
    ratio = 1.05 / (l + 0.05),
    min = size === 'Large' ? 3 : 4.5
  return {
    title: ratio.toFixed(2) + ' to 1',
    metrics: {
      Foreground: '#' + grey.toString(16).padStart(2, '0').repeat(3),
      Background: '#ffffff',
    },
    bars: { Contrast: +ratio.toFixed(2), Target: min },
    total: 21,
    note:
      ratio >= min
        ? 'This pair meets the selected text threshold.'
        : 'Use a darker foreground on this white background.',
  }
}

const result = preview(
  130, // Grey channel · 0–255
  "Ordinary", // Text size · Ordinary / Large
)
console.log(result)
```

**Apply** · Darken the grey until the measured ratio meets the selected text threshold. Convert sRGB channels to relative luminance before taking the ratio. WCAG AA generally requires 4.5 to 1 for ordinary text and 3 to 1 for large text.

[Lesson](../guides/lab-ui-design.md#colour-contrast-ratios) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/colour-contrast-ratios) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/colour-contrast-ratios/SKILL.md) · [↑ Contents](#contents)

## Colour independent categories

<!-- entry: colour-independent-categories -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `colour-independent-categories.jsx`

```jsx
export const renderExample = ([grey, symbols]) => (
  <div className="w-paper" style={{ filter: grey ? 'grayscale(1)' : 'none' }}>
    <b>Dispatch list</b>
    {[
      ['P04', 'Express', '◆', '#8c271f'],
      ['P18', 'Standard', '●', '#0b674d'],
      ['P21', 'Collect', '■', '#453485'],
    ].map(([item, label, icon, color]) => (
      <div className="w-line" key={item}>
        <span>{item}</span>
        <b style={{ color }}>
          <span aria-hidden="true">{symbols ? icon : '●'}</span> {label}
        </b>
      </div>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './colour-independent-categories.jsx'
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
      <label>{"Monochrome"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Symbols"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Remove the colour, then hide the symbols. Compare which differences remain obvious. Keep a consistent shape for each category. Decorative marks can be hidden from assistive technology when equivalent text is beside them.

[Lesson](../guides/lab-ui-design.md#colour-independent-categories) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/colour-independent-categories) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/colour-independent-categories/SKILL.md) · [↑ Contents](#contents)

## Neutral surface elevation

<!-- entry: neutral-surface-elevation -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `neutral-surface-elevation.jsx`

```jsx
export const renderExample = ([theme, edge]) => (
  <div
    style={{
      width: '100%',
      position: 'relative',
      padding: 24,
      borderRadius: 8,
      background: theme === 'Night' ? '#131825' : '#e6e9ef',
    }}
  >
    <div
      style={{
        background: theme === 'Night' ? '#292f3f' : '#fff',
        color: theme === 'Night' ? '#fff' : '#182034',
        padding: '14px 14px 65px',
        borderRadius: 10,
      }}
    >
      Sketchbook · 03
    </div>
    <div
      style={{
        background:
          edge === 'Tint'
            ? theme === 'Night'
              ? '#474f69'
              : '#cfdefd'
            : theme === 'Night'
              ? '#292f3f'
              : '#fff',
        color: theme === 'Night' ? '#fff' : '#182034',
        padding: 14,
        margin: '-51px 0 0 18%',
        position: 'relative',
        borderRadius: 9,
        border: edge === 'Outline' ? '1px solid #8996ac' : 'none',
        boxShadow: edge === 'Shadow' ? '0 6px 18px #0005' : 'none',
      }}
    >
      <b>Pen tools</b>
      <div>Ink · Pencil · Chalk</div>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './neutral-surface-elevation.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Night","Outline"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Surface"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Night","Day"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Separation"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Outline","Shadow","Tint"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch between light and dark boards, then change the type of separation. Define background, panel and floating layers as separate colour roles. Check edge visibility on both light and dark backgrounds.

[Lesson](../guides/lab-ui-design.md#neutral-surface-elevation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/neutral-surface-elevation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/neutral-surface-elevation/SKILL.md) · [↑ Contents](#contents)

## Palette steps for a heat scale

<!-- entry: palette-steps-for-a-heat-scale -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `palette-steps-for-a-heat-scale.jsx`

```jsx
export const renderExample = ([p, n]) => (
  <div className="w-paper">
    <span className="w-label">Bed 4 · Moisture</span>
    <b className="w-number">{p}%</b>
    <div style={{ display: 'flex', gap: 4 }}>
      {Array.from({ length: n }, (_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: 36,
            background: 'hsl(194 60% ' + (92 - (i * 62) / (n - 1)) + '%)',
            outline:
              Math.min(n - 1, Math.floor((p * n) / 100)) === i ? '2px solid #17253a' : 'none',
            outlineOffset: 2,
          }}
        />
      ))}
    </div>
    <div className="w-line">
      <span>Dry · 0%</span>
      <span>Wet · 100%</span>
    </div>
    <div>
      Band {Math.min(n, 1 + Math.floor((p * n) / 100))} of {n}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './palette-steps-for-a-heat-scale.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([55,5])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Moisture"} <input type="range" min={0} max={100} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Bands"} <input type="range" min={3} max={6} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Change the reading and number of bands. Notice how the same value falls into a different interval. Clamp the bucket index at both ends. Use a sequential palette for quantities that increase in a single direction.

[Lesson](../guides/lab-ui-design.md#palette-steps-for-a-heat-scale) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/palette-steps-for-a-heat-scale) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/palette-steps-for-a-heat-scale/SKILL.md) · [↑ Contents](#contents)

## Diverging value colours

<!-- entry: diverging-value-colours -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `diverging-value-colours.jsx`

```jsx
export const renderExample = ([n, t]) => (
  <div className="w-paper">
    <div className="w-label">Loaf · {n} g</div>
    <div style={{ height: 34, position: 'relative', background: '#edf0f1' }}>
      <div
        style={{
          position: 'absolute',
          borderLeft: '2px solid #182338',
          left: '50%',
          insetBlock: -6,
        }}
      />
      <div
        style={{
          position: 'absolute',
          insetBlock: 4,
          left: 50 + Math.min(0, n - t) * 0.4 + '%',
          width: Math.abs(n - t) * 0.4 + '%',
          background: n < t ? '#ab5727' : '#076653',
        }}
      />
    </div>
    <div className="w-line">
      <b>{n === t ? 'On target' : Math.abs(n - t) + ' g ' + (n < t ? 'under' : 'over')}</b>
      <span>Goal {t} g</span>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './diverging-value-colours.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([480,500])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Loaf weight"} <input type="range" min={400} max={600} step={5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Target"} <input type="range" min={475} max={525} step={5} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Move the measured weight past the target and watch the direction of the bar change. Place a visible zero line at the reference. Use equal scales on either side and print the signed difference as text.

[Lesson](../guides/lab-ui-design.md#diverging-value-colours) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/diverging-value-colours) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/diverging-value-colours/SKILL.md) · [↑ Contents](#contents)

## Brand accent restraint

<!-- entry: brand-accent-restraint -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `brand-accent-restraint.jsx`

```jsx
export const renderExample = ([area, hue]) => {
  const c = { Moss: '#154a36', Cobalt: '#213f9c', Brick: '#8c381e' }[hue]
  return (
    <div
      className="w-paper"
      style={{
        background: area === 'Full' ? c : '#fff9eb',
        color: area === 'Full' ? 'white' : '#251c14',
        borderInlineStart: area === 'Edge' ? '14px solid ' + c : 'none',
      }}
    >
      <div className="w-line">
        <b className="w-label">Orion cinema</b>
        <span style={{ color: area === 'Full' ? 'white' : c, fontSize: 30 }}>✺</span>
      </div>
      <div className="w-head">Silent Sundays</div>
      <div style={{ borderTop: '1px dashed', paddingTop: 10 }}>07 March · Screen B</div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './brand-accent-restraint.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Edge","Moss"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Accent"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Edge","Full","Emblem"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Colour"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Moss","Cobalt","Brick"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Move the accent from the ticket edge to the whole pass. Try a different brand hue. Choose an accent role and a separate foreground for large filled areas. Check neutral content without relying on the brand colour for meaning.

[Lesson](../guides/lab-ui-design.md#brand-accent-restraint) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/brand-accent-restraint) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/brand-accent-restraint/SKILL.md) · [↑ Contents](#contents)
