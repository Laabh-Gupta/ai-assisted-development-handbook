[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Charts and comparisons

## Contents

[Zero baselines for bars](#zero-baselines-for-bars) · [Direct labels on a line chart](#direct-labels-on-a-line-chart) · [Part to whole strips](#part-to-whole-strips) · [Inline sparklines](#inline-sparklines) · [Range bands for uncertain estimates](#range-bands-for-uncertain-estimates) · [Small multiples on a shared scale](#small-multiples-on-a-shared-scale) · [Dot plots for close comparisons](#dot-plots-for-close-comparisons) · [Accessible chart summaries](#accessible-chart-summaries)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Zero baselines for bars

<!-- entry: zero-baselines-for-bars -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `zero-baselines-for-bars.jsx`

```jsx
export const renderExample = ([start, sun]) => {
  const base = start === 'Zero' ? 0 : 95
  return (
    <div className="w-paper">
      <b>Books sold · starts at {base}</b>
      {[
        ['Sat', 98],
        ['Sun', sun],
      ].map(([day, n]) => (
        <div key={day}>
          <div className="w-line">
            {day}
            <b>{n}</b>
          </div>
          <div
            style={{
              width: (100 * (n - base)) / (110 - base) + '%',
              background: 'var(--wc)',
              height: 18,
            }}
          />
        </div>
      ))}
      <div className={base ? 'w-error' : 'w-ok'}>
        {base ? 'Cropped scale · misleading bar lengths' : 'Full length from zero'} · Change{' '}
        {sun - 98}
      </div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './zero-baselines-for-bars.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Zero",103])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Baseline"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Zero","Cropped"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Sunday"} <input type="range" min={96} max={110} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Switch the baseline from zero to 95. Notice what happens to the relative lengths. Start quantitative bars at zero. If a tighter scale is needed, consider a labelled dot plot and show exact values.

[Lesson](../guides/lab-ui-design.md#zero-baselines-for-bars) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/zero-baselines-for-bars) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/zero-baselines-for-bars/SKILL.md) · [↑ Contents](#contents)

## Direct labels on a line chart

<!-- entry: direct-labels-on-a-line-chart -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `direct-labels-on-a-line-chart.jsx`

```jsx
export const renderExample = ([mode]) => (
  <div className="w-card">
    <b>Arrivals · noon</b>
    {mode === 'Legend' && <div>— Lake · – – Hill</div>}
    <svg
      width="440"
      viewBox="0 0 285 130"
      role="img"
      aria-label="Lake climbs from 20 to 80. Hill falls from 75 to 25."
    >
      <path d="M8 105L72 82 132 76 193 20" stroke="#195677" strokeWidth="4" fill="none" />
      <path
        d="M8 25L72 33 132 92 193 101"
        stroke="#a34121"
        strokeDasharray="6 5"
        strokeWidth="4"
        fill="none"
      />
      {mode === 'At end' && (
        <g fill="#172632" fontSize="15">
          <text x="201" y="24">
            Lake 80
          </text>
          <text x="201" y="105">
            Hill 25
          </text>
        </g>
      )}
    </svg>
    <div className="w-note">Lake 20 → 80 · Hill 75 → 25</div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './direct-labels-on-a-line-chart.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["At end"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Labels"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["At end","Legend"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch the legend to endpoint labels and follow the lines through their crossing. Reserve space at the right edge and stagger labels if endpoints approach. Supply a text equivalent with the series and final values.

[Lesson](../guides/lab-ui-design.md#direct-labels-on-a-line-chart) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/direct-labels-on-a-line-chart) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/direct-labels-on-a-line-chart/SKILL.md) · [↑ Contents](#contents)

## Part to whole strips

<!-- entry: part-to-whole-strips -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node part-to-whole-strips.mjs
```

**File** · `part-to-whole-strips.mjs`

```js
// Part to whole strips
const preview = (forest, water) => ({
  title: '100 hectares in use',
  slices: { Forest: forest, Meadow: 100 - forest - water, Ponds: water },
  unit: ' ha',
  note:
    'The meadow occupies the remaining ' +
    (100 - forest - water) +
    ' hectares after trees and ponds are counted.',
})

const result = preview(
  55, // Forest · 0–80ha
  10, // Ponds · 5–20ha
)
console.log(result)
```

**Apply** · Move land between trees and pasture. The pond area and total stay constant. Compute segment widths from unrounded values. Handle a zero total explicitly and use labels outside narrow slices.

[Lesson](../guides/lab-ui-design.md#part-to-whole-strips) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/part-to-whole-strips) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/part-to-whole-strips/SKILL.md) · [↑ Contents](#contents)

## Inline sparklines

<!-- entry: inline-sparklines -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `inline-sparklines.jsx`

```jsx
export const renderExample = ([key]) => {
  const values = {
    Recovered: [64, 65, 12, 22, 44, 60],
    'Steady climb': [10, 20, 30, 40, 50, 60],
    Decline: [94, 90, 82, 75, 71, 60],
  }[key]
  return (
    <div className="w-paper">
      <span className="w-label">Pump 2 · 6 minutes</span>
      <div className="w-line">
        <strong className="w-number">60</strong>
        <svg width="138" viewBox="0 0 126 65" role="img" aria-label={values.join(', ')}>
          <polyline
            points={values.map((v, i) => i * 24 + 3 + ',' + (62 - v * 0.6)).join(' ')}
            fill="none"
            stroke="#225e54"
            strokeWidth="3"
          />
          <circle cx="123" cy="26" r="3" fill="#225e54" />
        </svg>
      </div>
      <span>{key} · L/min</span>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './inline-sparklines.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Recovered"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"History"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Recovered","Steady climb","Decline"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose each history. Both end at 60 litres per minute. Trace what happened before that. Use a shared time interval and a comparable vertical scale. Include the latest value and a concise statement of the trend.

[Lesson](../guides/lab-ui-design.md#inline-sparklines) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inline-sparklines) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inline-sparklines/SKILL.md) · [↑ Contents](#contents)

## Range bands for uncertain estimates

<!-- entry: range-bands-for-uncertain-estimates -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `range-bands-for-uncertain-estimates.jsx`

```jsx
export const renderExample = ([x, m]) => (
  <div className="w-paper">
    <b>Attendance planning range</b>
    <div className="w-head">
      {x - m} – {x + m} people
    </div>
    <div style={{ background: '#e6e8eb', height: 16, position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          insetBlock: 0,
          left: (x - m) / 4 + '%',
          width: m / 2 + '%',
          background: '#79ada3',
        }}
      />
      <div
        style={{
          position: 'absolute',
          insetBlock: -9,
          left: x / 4 + '%',
          borderLeft: '3px solid #162741',
        }}
      />
    </div>
    <div className="w-line">
      <span>0</span>
      <b>Estimate {x}</b>
      <span>400</span>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './range-bands-for-uncertain-estimates.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([200,40])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Expected guests"} <input type="range" min={100} max={300} step={10} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Margin"} <input type="range" min={0} max={100} step={10} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Increase the margin and observe the shaded band without moving the central estimate. Use a labelled interval and the same scale for the centre marker. Explain what the bounds mean and avoid implying a confidence level without evidence.

[Lesson](../guides/lab-ui-design.md#range-bands-for-uncertain-estimates) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/range-bands-for-uncertain-estimates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/range-bands-for-uncertain-estimates/SKILL.md) · [↑ Contents](#contents)

## Small multiples on a shared scale

<!-- entry: small-multiples-on-a-shared-scale -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `small-multiples-on-a-shared-scale.jsx`

```jsx
export const renderExample = ([scale]) => (
  <div className="w-grid" style={{ width: '100%' }}>
    {[
      ['North', [20, 40, 65, 80]],
      ['Harbour', [5, 10, 15, 20]],
    ].map(([place, v]) => {
      const max = scale === 'Shared' ? 80 : Math.max(...v)
      return (
        <div key={place} className="w-card">
          <b>{place}</b>
          <span>0–{max} visits</span>
          <div style={{ height: 92, display: 'flex', alignItems: 'end', gap: 4 }}>
            {v.map((n) => (
              <span
                key={n}
                style={{ flex: 1, height: (n * 100) / max + '%', background: 'var(--wc)' }}
              />
            ))}
          </div>
          <div>{v.join(' · ')}</div>
        </div>
      )
    })}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './small-multiples-on-a-shared-scale.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Shared"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Scale"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Shared","Independent"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch between independent and shared scales. Compare the heights of the busiest hour. Use the same time window and common range for direct comparisons. Label a local scale when the focus is only on shape.

[Lesson](../guides/lab-ui-design.md#small-multiples-on-a-shared-scale) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/small-multiples-on-a-shared-scale) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/small-multiples-on-a-shared-scale/SKILL.md) · [↑ Contents](#contents)

## Dot plots for close comparisons

<!-- entry: dot-plots-for-close-comparisons -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `dot-plots-for-close-comparisons.jsx`

```jsx
export const renderExample = ([b]) => (
  <div className="w-paper">
    <b>Completion · 80% to 100%</b>
    {[
      ['Screen A', 92],
      ['Screen B', b],
    ].map(([key, value]) => (
      <div className="w-stack" key={key}>
        <div className="w-line">
          {key}
          <b>{value}%</b>
        </div>
        <div style={{ margin: 8, height: 2, background: '#a6b1bf', position: 'relative' }}>
          <span
            className="w-dot"
            style={{
              position: 'absolute',
              top: -5,
              left: (value - 80) * 5 + '%',
              transform: 'translateX(-50%)',
            }}
          />
        </div>
      </div>
    ))}
    <span>Gap · {Math.abs(b - 92)} percentage points</span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './dot-plots-for-close-comparisons.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([94])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Screen B"} <input type="range" min={80} max={100} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Move the second score to each side of the reference and compare the marker positions. Use a common horizontal axis and label the scale limits. Keep item names and exact values available in text.

[Lesson](../guides/lab-ui-design.md#dot-plots-for-close-comparisons) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/dot-plots-for-close-comparisons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/dot-plots-for-close-comparisons/SKILL.md) · [↑ Contents](#contents)

## Accessible chart summaries

<!-- entry: accessible-chart-summaries -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `accessible-chart-summaries.jsx`

```jsx
export const renderExample = ([place, show], set) => {
  const v = place === 'Square' ? [40, 65, 52] : [28, 36, 72],
    days = ['Friday', 'Saturday', 'Sunday']
  return (
    <figure className="w-paper">
      <div aria-hidden="true" style={{ height: 94, display: 'flex', gap: 10, alignItems: 'end' }}>
        {v.map((n, i) => (
          <span key={i} style={{ height: n, background: 'var(--wc)', flex: 1 }} />
        ))}
      </div>
      <figcaption>
        {place} market sold {v.reduce((a, b) => a + b, 0)} loaves from Friday to Sunday.{' '}
        {days[v.indexOf(Math.max(...v))]} led with {Math.max(...v)}.
      </figcaption>
      <button aria-expanded={show} onClick={() => set(1, !show)}>
        Daily values
      </button>
      {show &&
        days.map((d, i) => (
          <div key={d}>
            {d} · {v[i]} loaves
          </div>
        ))}
    </figure>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './accessible-chart-summaries.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Square",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Market"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Square","River"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Show data"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Switch markets and check that the caption describes the new peak. Open the values for detail. Use a short figure caption and a data table for exact readings. Recalculate both when filters change.

[Lesson](../guides/lab-ui-design.md#accessible-chart-summaries) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/accessible-chart-summaries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/accessible-chart-summaries/SKILL.md) · [↑ Contents](#contents)
