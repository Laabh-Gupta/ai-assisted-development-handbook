[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Editorial typography

## Contents

[Balanced headlines](#balanced-headlines) · [Comfortable reading width](#comfortable-reading-width) · [Tabular figures in a price list](#tabular-figures-in-a-price-list) · [Typographic drop caps](#typographic-drop-caps) · [Truncation with full text access](#truncation-with-full-text-access) · [Label tracking for small capitals](#label-tracking-for-small-capitals) · [Hanging quotation marks](#hanging-quotation-marks) · [Footnote and reference styling](#footnote-and-reference-styling)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Balanced headlines

<!-- entry: balanced-headlines -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `balanced-headlines.jsx`

```jsx
export const renderExample = ([mode, w]) => (
  <div className="w-paper" style={{ maxWidth: w, background: '#ffe8b3', color: '#382014' }}>
    <b className="w-label">Gallery 03 · March</b>
    <div
      style={{
        font: 'bold 2.15rem/1.04 Georgia',
        textWrap: mode === 'Balanced' ? 'balance' : 'wrap',
      }}
    >
      A quiet history of the moving image
    </div>
    <div style={{ borderTop: '6px solid', paddingTop: 8 }}>New works from the archive</div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './balanced-headlines.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Balanced",330])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Wrapping"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Balanced","Normal"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Poster width"} <input type="range" min={180} max={440} step={10} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Narrow the poster and switch from normal to balanced wrapping. Watch the last line. Use text-wrap balance for headings. Check the longest translation and leave paragraph wrapping alone.

[Lesson](../guides/lab-ui-design.md#balanced-headlines) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/balanced-headlines) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/balanced-headlines/SKILL.md) · [↑ Contents](#contents)

## Comfortable reading width

<!-- entry: comfortable-reading-width -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `comfortable-reading-width.jsx`

```jsx
export const renderExample = ([measure, size]) => (
  <div
    style={{
      maxInlineSize: measure + 'ch',
      fontSize: size,
      fontFamily: 'Georgia',
      lineHeight: 1.6,
      margin: 'auto',
    }}
  >
    <b className="w-label">Notes from the trail</b>
    <p>
      At first light the narrow path disappeared into the pines. We followed the sound of running
      water until the trees opened onto a shallow stream.
    </p>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './comfortable-reading-width.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([36,18])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Line length"} <input type="range" min={18} max={64} step={2} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Text size"} <input type="range" min={14} max={22} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Adjust the line length and size, then read the same sentence twice. Notice the return to the left edge. Set max-inline-size in ch units and let the container shrink further on small screens. One ch reflects the zero glyph in the current font.

[Lesson](../guides/lab-ui-design.md#comfortable-reading-width) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comfortable-reading-width) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comfortable-reading-width/SKILL.md) · [↑ Contents](#contents)

## Tabular figures in a price list

<!-- entry: tabular-figures-in-a-price-list -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `tabular-figures-in-a-price-list.jsx`

```jsx
export const renderExample = ([kind, amount]) => (
  <div className="w-paper">
    <b className="w-label">PAPER & INK / Estimate 18</b>
    {[
      ['Print run', amount + '.11'],
      ['Binding', '18.88'],
      ['Freight', '11.11'],
    ].map(([k, v]) => (
      <div className="w-line" key={k}>
        <span>{k}</span>
        <strong
          style={{
            fontFamily: kind === 'Tabular' ? 'monospace' : 'Georgia',
            fontVariantNumeric: kind === 'Tabular' ? 'tabular-nums' : 'proportional-nums',
            fontSize: 23,
          }}
        >
          {v}
        </strong>
      </div>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './tabular-figures-in-a-price-list.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Tabular",41])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Figures"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Tabular","Proportional"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Print cost"} <input type="range" min={11} max={99} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Change the price and compare the digit spacing with the fixed reference rows. Use tabular-nums on the numeric column with a font that supports it. Align the end edges and keep the same decimal precision.

[Lesson](../guides/lab-ui-design.md#tabular-figures-in-a-price-list) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tabular-figures-in-a-price-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tabular-figures-in-a-price-list/SKILL.md) · [↑ Contents](#contents)

## Typographic drop caps

<!-- entry: typographic-drop-caps -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `typographic-drop-caps.jsx`

```jsx
export const renderExample = ([size, ink]) => (
  <div className="w-paper">
    <style>
      {
        '.w-story::first-letter{float:left;font-size:var(--cap);line-height:.88;padding-inline-end:var(--capgap);color:var(--ruby)}'
      }
    </style>
    <p
      className="w-story"
      style={{
        '--ruby': ink === 'Red' ? '#9e2c24' : '#363179',
        '--cap': size === 'Large' ? '3.8em' : size === 'Small' ? '2.4em' : '1em',
        '--capgap': size === 'Plain' ? 0 : '5px',
        font: '19px/1.52 Georgia',
        maxWidth: '33ch',
      }}
    >
      When the mail boat came around the point, the whole island knew a letter had finally arrived.
      Someone rang the bell by the harbour.
    </p>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './typographic-drop-caps.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Large","Red"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Initial"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Large","Small","Plain"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Ink"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Red","Indigo"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose a small or large initial. Watch where the second line starts and copy the first word. Apply the first-letter pseudo-element to the opening paragraph only. Match the float height to the line spacing and test the font fallback.

[Lesson](../guides/lab-ui-design.md#typographic-drop-caps) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/typographic-drop-caps) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/typographic-drop-caps/SKILL.md) · [↑ Contents](#contents)

## Truncation with full text access

<!-- entry: truncation-with-full-text-access -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `truncation-with-full-text-access.jsx`

```jsx
export const renderExample = ([district, open], set) => (
  <div className="w-paper">
    <span className="w-label">Reports · PDF</span>
    <strong
      style={{
        display: 'block',
        width: open ? '100%' : '19ch',
        maxWidth: '100%',
        whiteSpace: open ? 'normal' : 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}
    >
      Neighbourhood survey and recommendations — {district} district.pdf
    </strong>
    <button aria-expanded={open} onClick={() => set(1, !open)}>
      {open ? 'Shorten name' : 'Show full name'}
    </button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './truncation-with-full-text-access.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["North",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"District"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["North","South"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Full title"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Reveal the names and switch districts. Check which detail the shorter view conceals. Constrain the text box with min-width zero in a flex row. Use overflow and text-overflow on the text, then remove the constraint when expanded.

[Lesson](../guides/lab-ui-design.md#truncation-with-full-text-access) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/truncation-with-full-text-access) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/truncation-with-full-text-access/SKILL.md) · [↑ Contents](#contents)

## Label tracking for small capitals

<!-- entry: label-tracking-for-small-capitals -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `label-tracking-for-small-capitals.jsx`

```jsx
export const renderExample = ([tracking, label]) => (
  <div className="w-paper" style={{ background: '#19263e', color: '#fff' }}>
    <span
      style={{
        letterSpacing: tracking / 100 + 'em',
        textTransform: 'uppercase',
        fontSize: 14,
        color: '#ffdd88',
        fontWeight: 700,
      }}
    >
      {label}
    </span>
    <div style={{ fontSize: '2rem', fontWeight: 650 }}>Brighton ↗</div>
    <div>Departing at 16:20</div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './label-tracking-for-small-capitals.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([12,"Platform four"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Letter spacing"} <input type="range" min={0} max={28} step={2} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Label"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Platform four","North entrance"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Move the spacing control and choose a different label. The destination should keep its own spacing. Use letter-spacing in em units for the label and scope text-transform to it. Verify the actual typeface at its smallest intended size.

[Lesson](../guides/lab-ui-design.md#label-tracking-for-small-capitals) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/label-tracking-for-small-capitals) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/label-tracking-for-small-capitals/SKILL.md) · [↑ Contents](#contents)

## Hanging quotation marks

<!-- entry: hanging-quotation-marks -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `hanging-quotation-marks.jsx`

```jsx
export const renderExample = ([hang, size]) => (
  <div className="w-paper" style={{ paddingInlineStart: 38 }}>
    <div style={{ borderInlineStart: '1px dashed #9e8466' }}>
      <div
        style={{
          fontFamily: 'Georgia',
          fontSize: size,
          textIndent: hang ? '-.44em' : 0,
          lineHeight: 1.23,
        }}
      >
        “I shape every bowl with the morning light coming through the window.”
      </div>
      <div className="w-label" style={{ marginTop: 16 }}>
        June · Ceramicist
      </div>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './hanging-quotation-marks.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,26])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Hang mark"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Quote size"} <input type="range" min={20} max={32} step={2} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Toggle the hanging mark and compare the first word with the vertical guide. Use a small negative text-indent on the first line with enough inline padding for the hanging glyph. Test punctuation in the chosen font.

[Lesson](../guides/lab-ui-design.md#hanging-quotation-marks) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/hanging-quotation-marks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/hanging-quotation-marks/SKILL.md) · [↑ Contents](#contents)

## Footnote and reference styling

<!-- entry: footnote-and-reference-styling -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `footnote-and-reference-styling.jsx`

```jsx
export const renderExample = ([open, kind], set) => (
  <div className="w-paper">
    <p style={{ fontFamily: 'Georgia', fontSize: 19, lineHeight: 1.55 }}>
      The pier first appeared in the {kind === 'Journal' ? 'dock log' : 'harbour plan'} in 1874.
      <button
        className="w-inline"
        aria-expanded={open}
        aria-label="[1] Source note"
        onClick={() => set(0, !open)}
      >
        [1]
      </button>{' '}
      The lighthouse followed two years later.
    </p>
    {open && (
      <div className="w-inset">
        1 · {kind === 'Map' ? 'Harbour plan · Sheet 7' : 'Dock journal · Folio 12'} · Sample archive
      </div>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './footnote-and-reference-styling.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,"Journal"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Show note"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Archive"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Journal","Map"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Open the numbered reference in the paragraph, then close it and check the lines above. Use an ordinary inline link or button with a descriptive name. Keep superscripts from raising the line box and use the same number in the note.

[Lesson](../guides/lab-ui-design.md#footnote-and-reference-styling) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/footnote-and-reference-styling) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/footnote-and-reference-styling/SKILL.md) · [↑ Contents](#contents)
