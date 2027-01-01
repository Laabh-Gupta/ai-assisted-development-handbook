[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Search and discovery

## Contents

[Suggest a spelling correction](#suggest-a-spelling-correction) · [Synonyms for everyday search terms](#synonyms-for-everyday-search-terms) · [Facet counts before filtering](#facet-counts-before-filtering) · [Highlighting the matched passage](#highlighting-the-matched-passage) · [Recovering from an empty search](#recovering-from-an-empty-search) · [Keeping a search on the way back](#keeping-a-search-on-the-way-back) · [Search within a chosen area](#search-within-a-chosen-area) · [Recent searches with private controls](#recent-searches-with-private-controls)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Suggest a spelling correction

<!-- entry: suggest-a-spelling-correction -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `suggest-a-spelling-correction.jsx`

```jsx
export const renderExample = ([q], set) => {
  const s = q.toLowerCase().trim(),
    items = ['helmet', 'harness', 'carabiner', 'chalk'],
    near = items.find((t) => {
      if (Math.abs(s.length - t.length) > 1) return false
      for (let i = 0; i <= s.length; i++) {
        if (
          s.slice(0, i) + s.slice(i + 1) === t ||
          t.slice(0, i) + t.slice(i + 1) === s ||
          (s.slice(0, i) === t.slice(0, i) && s.slice(i + 1) === t.slice(i + 1))
        )
          return true
      }
      return false
    })
  return (
    <div className="w-paper">
      <label>
        Climbing gear
        <input value={q} onChange={(e) => set(0, e.target.value)} />
      </label>
      {!s ? (
        'Type an item name'
      ) : items.includes(s) ? (
        <b className="w-ok">Found · {s}</b>
      ) : (
        <>
          <span>No match for “{q}”</span>
          {near && (
            <button className="w-inline" onClick={() => set(0, near)}>
              Did you mean {near}?
            </button>
          )}
        </>
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './suggest-a-spelling-correction.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["helmt"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Query"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Try helmt, then follow the suggestion. Type a completely unrelated word too. Rank close words from a known vocabulary. Keep the original visible and avoid rewriting exact matches or forcing an uncertain guess.

[Lesson](../guides/lab-ux-design.md#suggest-a-spelling-correction) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/suggest-a-spelling-correction) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/suggest-a-spelling-correction/SKILL.md) · [↑ Contents](#contents)

## Synonyms for everyday search terms

<!-- entry: synonyms-for-everyday-search-terms -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node synonyms-for-everyday-search-terms.mjs
```

**File** · `synonyms-for-everyday-search-terms.mjs`

```js
// Synonyms for everyday search terms
const preview = (raw, alias) => {
  const q = raw.trim().toLowerCase(),
    rows = [
      ['aubergine', 'eggplant'],
      ['courgette', 'zucchini'],
      ['coriander', 'cilantro'],
    ],
    hit = rows.find(([a, b]) => a === q || (alias && b === q))
  return {
    title: hit ? 'Found · ' + hit[0] : 'No matching produce',
    tokens: alias ? rows.map((r) => r.join(' / ')) : rows.map((r) => r[0]),
    note: !hit
      ? 'Try a term in the vocabulary above.'
      : hit[0] === q
        ? 'The product name matches directly.'
        : 'Matched because ' + q + ' is another name for ' + hit[0] + '.',
  }
}

const result = preview(
  "eggplant", // Search
  true, // Use local names
)
console.log(result)
```

**Apply** · Try eggplant or zucchini. Compare the item and the explanation for the match. Normalise case and compare complete aliases per item. Avoid broad substitutions that accidentally match pieces of unrelated words.

[Lesson](../guides/lab-ux-design.md#synonyms-for-everyday-search-terms) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/synonyms-for-everyday-search-terms) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/synonyms-for-everyday-search-terms/SKILL.md) · [↑ Contents](#contents)

## Facet counts before filtering

<!-- entry: facet-counts-before-filtering -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `facet-counts-before-filtering.jsx`

```jsx
export const renderExample = ([box, kind], set) => {
  const data = [
    ['Harp', 'Strings', true],
    ['Cello', 'Strings', false],
    ['Melodica', 'Keys', true],
    ['Flute', 'Wind', false],
  ].filter((x) => !box || x[2])
  const list = (k) => data.filter((x) => k === 'All' || x[1] === k)
  return (
    <div className="w-paper">
      <label className="w-row">
        <input type="checkbox" checked={box} onChange={(e) => set(0, e.target.checked)} />
        Includes a case
      </label>
      <div className="w-row">
        {['All', 'Keys', 'Strings', 'Wind'].map((k) => (
          <button
            key={k}
            aria-pressed={kind === k}
            disabled={!list(k).length}
            onClick={() => set(1, k)}
          >
            {k} ({list(k).length})
          </button>
        ))}
      </div>
      <ul>
        {list(kind).map(([n]) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      {!list(kind).length && (
        <button onClick={() => set(1, 'All')}>No matches · see all families</button>
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './facet-counts-before-filtering.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,"All"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Case required"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Family"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["All","Keys","Strings","Wind"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Turn on the case requirement and compare the number beside each family. Count each alternative using all active conditions except its own group. Keep unavailable choices labelled and show a route back.

[Lesson](../guides/lab-ux-design.md#facet-counts-before-filtering) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/facet-counts-before-filtering) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/facet-counts-before-filtering/SKILL.md) · [↑ Contents](#contents)

## Highlighting the matched passage

<!-- entry: highlighting-the-matched-passage -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `highlighting-the-matched-passage.jsx`

```jsx
export const renderExample = ([query]) => {
  const text =
      'In the winter of 1948 the ferry stopped twice a day. We waited beside the harbour office. A lantern in the window told us when the next boat could sail.',
    s = query.trim(),
    i = s ? text.toLowerCase().indexOf(s.toLowerCase()) : -1
  return (
    <article className="w-paper">
      <b>Memories of the harbour</b>
      <span className="w-label">Interview 28 · transcript</span>
      {i < 0 ? (
        <p>{s ? 'No matching passage' : 'Type a word to find a passage'}</p>
      ) : (
        <blockquote style={{ font: '20px/1.5 Georgia' }}>
          {i > 35 ? '…' : ''}
          {text.slice(Math.max(0, i - 35), i)}
          <mark>{text.slice(i, i + s.length)}</mark>
          {text.slice(i + s.length, i + s.length + 37)}
          {i + s.length + 37 < text.length ? '…' : ''}
        </blockquote>
      )}
    </article>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './highlighting-the-matched-passage.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["lantern"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Find in transcript"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Search for ferry, lantern or winter. See how the excerpt moves with the match. Locate a case-insensitive match and render text fragments around a mark element. Avoid inserting search text as raw HTML.

[Lesson](../guides/lab-ux-design.md#highlighting-the-matched-passage) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/highlighting-the-matched-passage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/highlighting-the-matched-passage/SKILL.md) · [↑ Contents](#contents)

## Recovering from an empty search

<!-- entry: recovering-from-an-empty-search -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `recovering-from-an-empty-search.jsx`

```jsx
export const renderExample = ([shade, power], set) => {
  const pitches = [
      ['Elm', 1, 0],
      ['Beech', 1, 0],
      ['Rock', 0, 1],
    ],
    find = (s, p) => pitches.filter((x) => (!s || x[1]) && (!p || x[2])),
    visible = find(shade, power)
  return (
    <div className="w-paper">
      <span className="w-label">Lakeside · {visible.length} pitches</span>
      <div className="w-head">{visible.map((x) => x[0]).join(' · ') || 'No pitch has both'}</div>
      {!visible.length && (
        <>
          <button onClick={() => set(0, false)}>
            Keep power only · {find(false, true).length} pitch
          </button>
          <button onClick={() => set(1, false)}>
            Keep shade only · {find(true, false).length} pitches
          </button>
        </>
      )}
      <small>
        Required · {[shade && 'Shade', power && 'Power'].filter(Boolean).join(' + ') || 'None'}
      </small>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './recovering-from-an-empty-search.jsx'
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
      <label>{"Shade"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Power"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Review the zero results and accept one suggested change. Recalculate results with one condition removed at a time. Offer only changes that recover items and keep the other choices intact.

[Lesson](../guides/lab-ux-design.md#recovering-from-an-empty-search) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recovering-from-an-empty-search) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recovering-from-an-empty-search/SKILL.md) · [↑ Contents](#contents)

## Keeping a search on the way back

<!-- entry: keeping-a-search-on-the-way-back -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `keeping-a-search-on-the-way-back.jsx`

```jsx
export const renderExample = ([area, view, stamp], set) => (
  <div className="w-paper">
    <div className="w-mono w-inset">
      /stamps?region={area.toLowerCase()}
      {view === 'Detail' ? '&item=' + stamp : ''}
    </div>
    {view === 'Detail' ? (
      <>
        <div className="w-art" style={{ width: 120, border: '5px dotted white' }} />
        <b>
          {area} · {stamp} · 1982
        </b>
        <button
          onClick={(e) => {
            const box = e.currentTarget.parentElement
            set(1, 'List')
            requestAnimationFrame(() => box.querySelector('[data-stamp="' + stamp + '"]')?.focus())
          }}
        >
          Back to {area}
        </button>
      </>
    ) : (
      ['Heron', 'Crane'].map((s) => (
        <button
          key={s}
          data-stamp={s}
          onClick={() => {
            set(2, s)
            set(1, 'Detail')
          }}
        >
          {area} · {s}
          {stamp === s ? ' ◀' : ''}
        </button>
      ))
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './keeping-a-search-on-the-way-back.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Coast","List","Heron"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Region"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Coast","Hills"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"View"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["List","Detail"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Stamp"} <select value={values[2]} onChange={e => set(2, e.target.value)}>{["Heron","Crane"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Change the region, inspect a stamp and return to the same filtered list. Give the search state a stable URL. Restore its list and focus the last opened result when navigating back.

[Lesson](../guides/lab-ux-design.md#keeping-a-search-on-the-way-back) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-a-search-on-the-way-back) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-a-search-on-the-way-back/SKILL.md) · [↑ Contents](#contents)

## Search within a chosen area

<!-- entry: search-within-a-chosen-area -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `search-within-a-chosen-area.jsx`

```jsx
export const renderExample = ([scope, query], set) => {
  const q = query.trim().toLowerCase(),
    all = [
      ['Scenery', 'Velvet curtain'],
      ['Costumes', 'Velvet cape'],
      ['Costumes', 'Velvet hat'],
      ['Scenery', 'Painted flats'],
    ].filter((x) => x[1].toLowerCase().includes(q)),
    hits = all.filter((x) => scope === 'All folders' || scope === x[0])
  return (
    <div className="w-paper">
      <b>
        {hits.length} in {scope} · {q || 'Everything'}
      </b>
      {hits.map(([dir, name]) => (
        <div key={name} className="w-line">
          {name}
          <small>{dir}</small>
        </div>
      ))}
      {hits.length < all.length && (
        <button onClick={() => set(0, 'All folders')}>Show {all.length} across all folders</button>
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './search-within-a-chosen-area.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Scenery","velvet"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Scope"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Scenery","Costumes","All folders"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Term"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Find velvet inside scenery, then expand to all folders. Include the scope in the search request, count and heading. Preserve the query while moving to a broader scope.

[Lesson](../guides/lab-ux-design.md#search-within-a-chosen-area) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/search-within-a-chosen-area) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/search-within-a-chosen-area/SKILL.md) · [↑ Contents](#contents)

## Recent searches with private controls

<!-- entry: recent-searches-with-private-controls -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node recent-searches-with-private-controls.mjs
```

**File** · `recent-searches-with-private-controls.mjs`

```js
// Recent searches with private controls
const preview = (remember, action, raw) => {
  const q = raw.toLowerCase().trim(),
    old = ['mint', 'thyme', 'sage'],
    recent =
      action === 'Clear'
        ? []
        : remember && action === 'New query' && q
          ? [q, ...old.filter((v) => v !== q)].slice(0, 3)
          : old
  return {
    title: recent.length ? 'Recent searches · ' + recent.length : 'History cleared',
    list: recent.length ? recent : ['No saved searches'],
    note: remember
      ? 'A new term moves to the front of the last three searches.'
      : 'Recording is off. Clear existing history separately.',
  }
}

const result = preview(
  true, // Remember
  "Previous", // History · Previous / New query / Clear
  "basil", // Next search
)
console.log(result)
```

**Apply** · Run the next query, then clear history. Repeat with remembering disabled. Separate clearing history from disabling future storage. Dedupe terms, limit the list length and avoid retaining sensitive queries.

[Lesson](../guides/lab-ux-design.md#recent-searches-with-private-controls) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recent-searches-with-private-controls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recent-searches-with-private-controls/SKILL.md) · [↑ Contents](#contents)
