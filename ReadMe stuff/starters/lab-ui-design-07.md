[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Lists and tables

## Contents

[Sortable column headings](#sortable-column-headings) · [Row headers that stay in view](#row-headers-that-stay-in-view) · [Inline expansion for row details](#inline-expansion-for-row-details) · [Summary rows with filtered totals](#summary-rows-with-filtered-totals) · [Comparing only different features](#comparing-only-different-features) · [Grouping activity by date](#grouping-activity-by-date) · [Row striping for long scans](#row-striping-for-long-scans) · [Showing unknown values honestly](#showing-unknown-values-honestly)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Sortable column headings

<!-- entry: sortable-column-headings -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `sortable-column-headings.jsx`

```jsx
export const renderExample = ([by, rev], set) => {
  const rows = [
    ['Peas', 9],
    ['Leek', 14],
    ['Cress', 4],
  ].sort((a, b) => (by === 'Days' ? a[1] - b[1] : a[0].localeCompare(b[0])) * (rev ? -1 : 1))
  return (
    <div className="w-card">
      <table>
        <caption>Seed tray</caption>
        <thead>
          <tr>
            {['Crop', 'Days'].map((k) => (
              <th key={k} aria-sort={k === by ? (rev ? 'descending' : 'ascending') : undefined}>
                <button
                  onClick={() => {
                    set(0, k)
                    set(1, k === by ? !rev : false)
                  }}
                >
                  {k}
                  {by === k ? (rev ? ' ↓' : ' ↑') : ''}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, d]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{d}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './sortable-column-headings.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Days",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Sort by"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Days","Crop"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Reverse"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Press Days twice. Switch to Crop and check where the slower seeds move. Sort a copy of the data. Put a button inside the column header and set aria-sort only on the active header.

[Lesson](../guides/lab-ui-design.md#sortable-column-headings) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sortable-column-headings) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sortable-column-headings/SKILL.md) · [↑ Contents](#contents)

## Row headers that stay in view

<!-- entry: row-headers-that-stay-in-view -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `row-headers-that-stay-in-view.jsx`

```jsx
export const renderExample = ([pinned]) => (
  <div className="w-card">
    <div className="w-line">
      <span className={pinned ? 'w-chip' : 'w-note'}>
        {pinned ? 'Station names pinned' : 'Names scroll with the grid'}
      </span>
      <button
        onClick={(e) => {
          const pane = e.currentTarget.parentElement.nextElementSibling
          pane.scrollLeft = pane.scrollWidth
        }}
      >
        See 10 am
      </button>
    </div>
    <div className="w-scroll" tabIndex={0} role="region" aria-label="Station schedule">
      <table style={{ minWidth: 760 }}>
        <colgroup>
          <col style={{ width: 70 }} />
          <col span={4} />
          <col style={{ width: 79 }} />
        </colgroup>
        <thead>
          <tr>
            {['Station', '6 am', '7 am', '8 am', '9 am', '10 am'].map((t) => (
              <th
                key={t}
                scope="col"
                style={
                  t === 'Station' && pinned
                    ? { position: 'sticky', insetInlineStart: 0, background: 'var(--wt)' }
                    : {}
                }
              >
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['FM 1', 'Jazz', 'Soul', 'News', 'Folk', 'Country'],
            ['FM 9', 'News', 'Pop', 'House', 'Talk', 'Rock'],
          ].map(([s, ...slots]) => (
            <tr key={s}>
              <th
                scope="row"
                style={{
                  position: pinned ? 'sticky' : 'static',
                  insetInlineStart: 0,
                  background: pinned ? 'var(--wt)' : 'var(--wp)',
                }}
              >
                {s}
              </th>
              {slots.map((t) => (
                <td key={t}>{t}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './row-headers-that-stay-in-view.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Pin station names"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Select See 10 am, then toggle the pinned column. Can you tell which station is playing Rock? Use position sticky at the inline start of each row header, with an opaque background and a bounded scroll area.

[Lesson](../guides/lab-ui-design.md#row-headers-that-stay-in-view) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/row-headers-that-stay-in-view) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/row-headers-that-stay-in-view/SKILL.md) · [↑ Contents](#contents)

## Inline expansion for row details

<!-- entry: inline-expansion-for-row-details -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `inline-expansion-for-row-details.jsx`

```jsx
export const renderExample = ([open], set) => (
  <div className="w-paper">
    <b>Stage plan</b>
    {[
      ['Nila', '09:10', 'Two chairs and a lapel mic'],
      ['Omar', '10:00', 'A lectern with a reading light'],
      ['Lee', '12:15', 'HDMI adapter and a stool'],
    ].map(([name, time, note]) => (
      <div key={name} className="w-stack">
        <button
          aria-expanded={open === name}
          onClick={() => set(0, name === open ? 'None' : name)}
          style={{ justifyContent: 'space-between' }}
        >
          {name} · {time}
          <span>{open === name ? '−' : '+'}</span>
        </button>
        {open === name && <div className="w-inset">{note}</div>}
      </div>
    ))}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './inline-expansion-for-row-details.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Nila"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Open speaker"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Nila","Omar","Lee","None"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Open a speaker, then open another. Check which notes stay on screen. Keep the expanded text beside its trigger in reading order and preserve the record identity through changes in order.

[Lesson](../guides/lab-ui-design.md#inline-expansion-for-row-details) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inline-expansion-for-row-details) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inline-expansion-for-row-details/SKILL.md) · [↑ Contents](#contents)

## Summary rows with filtered totals

<!-- entry: summary-rows-with-filtered-totals -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `summary-rows-with-filtered-totals.jsx`

```jsx
export const renderExample = ([branch]) => {
  const rows = [
    ['East', 'Fiction', 12],
    ['West', 'Maps', 7],
    ['East', 'Poetry', 6],
  ].filter((r) => branch === 'All' || r[0] === branch)
  return (
    <div className="w-card">
      <table>
        <caption>Book drive</caption>
        <thead>
          <tr>
            <th>Branch</th>
            <th>Box</th>
            <th>Books</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([b, t, n]) => (
            <tr key={t}>
              <td>{b}</td>
              <td>{t}</td>
              <td>{n}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th colSpan={2}>Shown</th>
            <td>
              <b>{rows.reduce((a, x) => a + x[2], 0)}</b>
            </td>
          </tr>
        </tfoot>
      </table>
      <div className="w-note">All locations · 25 books</div>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './summary-rows-with-filtered-totals.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["All"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Branch"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["All","East","West"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Filter to a single branch and compare the subtotal with the total for all branches. Filter first, then reduce the selected records. Keep a separate grand total if both numbers matter.

[Lesson](../guides/lab-ui-design.md#summary-rows-with-filtered-totals) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/summary-rows-with-filtered-totals) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/summary-rows-with-filtered-totals/SKILL.md) · [↑ Contents](#contents)

## Comparing only different features

<!-- entry: comparing-only-different-features -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `comparing-only-different-features.jsx`

```jsx
export const renderExample = ([diff, second], set) => {
  const data = [
      ['Mount', 'Q', 'Q'],
      ['Weight', '620 g', second === 'Travel' ? '430 g' : '620 g'],
      ['Sensor', '24 MP', '24 MP'],
    ],
    rows = data.filter((r) => !diff || r[1] !== r[2])
  return (
    <div className="w-card">
      <table>
        <caption>Camera bodies</caption>
        <thead>
          <tr>
            <th>Spec</th>
            <th>Studio</th>
            <th>{second}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, a, b]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <b>These specifications match</b>}
      <button onClick={() => set(0, !diff)}>
        {diff ? 'Show all 3 specs' : 'Differences only'}
      </button>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './comparing-only-different-features.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,"Travel"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Only differences"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Second model"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Travel","Studio"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Show only differences. Compare the travel model against a second configuration. Compare normalised values with explicit units and preserve unknown values. Keep product headers when filtering rows.

[Lesson](../guides/lab-ui-design.md#comparing-only-different-features) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-only-different-features) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-only-different-features/SKILL.md) · [↑ Contents](#contents)

## Grouping activity by date

<!-- entry: grouping-activity-by-date -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `grouping-activity-by-date.jsx`

```jsx
export const renderExample = ([group, latest]) => {
  const days = [
    ['Mon 6', ['08:30 · Sow peas', '11:20 · Fill tank']],
    ['Tue 7', ['09:10 · Turn soil']],
  ]
  return (
    <div className="w-paper">
      <b>Allotment diary · April</b>
      {(latest ? days.reverse() : days).map(([date, jobs]) => (
        <div className="w-stack" key={date}>
          {group && <b className="w-label">{date}</b>}
          {jobs.map((job) => (
            <div key={job} style={{ borderLeft: '3px solid var(--wc)', paddingLeft: 8 }}>
              {!group && date + ' · '}
              {job}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './grouping-activity-by-date.jsx'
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
      <label>{"Group by day"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Newest day first"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Toggle grouping and reverse the day order. Keep the morning jobs in sequence within each day. Group by the reader’s local calendar day with a stable sort within each group. Include dated labels for older activity.

[Lesson](../guides/lab-ui-design.md#grouping-activity-by-date) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grouping-activity-by-date) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grouping-activity-by-date/SKILL.md) · [↑ Contents](#contents)

## Row striping for long scans

<!-- entry: row-striping-for-long-scans -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `row-striping-for-long-scans.jsx`

```jsx
export const renderExample = ([bands, lane]) => (
  <div className="w-card">
    <table>
      <caption>50 m heat</caption>
      <thead>
        <tr>
          <th>Lane</th>
          <th>Runner</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        {['Eden', 'Flo', 'Rio', 'Paz', 'Ali'].map((x, i) => (
          <tr
            key={x}
            style={{
              background: bands && i % 2 ? '#e7ecf1' : 'white',
              fontWeight: i + 1 === lane ? 770 : 460,
            }}
          >
            <th scope="row">
              {i + 1 === lane ? '→ ' : ''}
              {i + 1}
            </th>
            <td>{x}</td>
            <td>{[7.2, 7.1, 7.4, 6.9, 7.3][i]} s</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './row-striping-for-long-scans.jsx'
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
      <label>{"Stripes"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Lane"} <input type="range" min={1} max={5} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Turn stripes on and off, then highlight a lane. Compare the selected row with the shading. Apply striping to visible body rows and use another cue for a selected record. Check text against both surfaces.

[Lesson](../guides/lab-ui-design.md#row-striping-for-long-scans) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/row-striping-for-long-scans) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/row-striping-for-long-scans/SKILL.md) · [↑ Contents](#contents)

## Showing unknown values honestly

<!-- entry: showing-unknown-values-honestly -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `showing-unknown-values-honestly.jsx`

```jsx
export const renderExample = ([status, rain]) => (
  <div className="w-paper">
    <b className="w-label">Ridge station · 06:00</b>
    <div className="w-number">
      {status === 'Reporting' ? rain + ' mm' : status === 'No signal' ? 'Unknown' : 'Offline'}
    </div>
    <div>
      {status !== 'Reporting'
        ? status + ' · excluded from totals'
        : rain === 0
          ? 'No rain measured'
          : 'Measured rainfall'}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './showing-unknown-values-honestly.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Reporting",0])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Station"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Reporting","No signal","Under repair"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Rain"} <input type="range" min={0} max={10} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Change the station state and compare the reading and its explanation. Test for null or undefined explicitly. Use a separate state for values that do not apply and document how each affects totals.

[Lesson](../guides/lab-ui-design.md#showing-unknown-values-honestly) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/showing-unknown-values-honestly) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/showing-unknown-values-honestly/SKILL.md) · [↑ Contents](#contents)
