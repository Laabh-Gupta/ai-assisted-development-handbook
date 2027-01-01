[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# Loading page resources

## Contents

[Preloading a late-discovered hero asset](#preloading-a-late-discovered-hero-asset) · [Matching a font preload to its request](#matching-a-font-preload-to-its-request) · [Choosing a preconnect target](#choosing-a-preconnect-target) · [Script ordering with async and defer](#script-ordering-with-async-and-defer) · [Loading a feature only when opened](#loading-a-feature-only-when-opened) · [Tracking duplicate resources in a waterfall](#tracking-duplicate-resources-in-a-waterfall) · [Font loading and text visibility](#font-loading-and-text-visibility) · [Sharing a fresh module request](#sharing-a-fresh-module-request)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Preloading a late-discovered hero asset

<!-- entry: preloading-a-late-discovered-hero-asset -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node preloading-a-late-discovered-hero-asset.mjs
```

**File** · `preloading-a-late-discovered-hero-asset.mjs`

```js
// Preloading a late-discovered hero asset
const preview = (preload, delay) => {
  const start = preload ? 0 : delay
  return {
    title: 'Pattern ready at ' + (start + 220) + ' ms',
    bars: { 'Discovered via CSS': delay + 220, 'With early hint': 220 },
    unit: ' ms',
    code: preload
      ? '<link rel="preload" as="image" href="/pattern.webp">'
      : 'background-image: url(/pattern.webp)',
    note: 'The example assumes a 220 ms transfer and enough bandwidth. An early hint can also compete with other page resources.',
  }
}

const result = preview(
  true, // Preload
  300, // Theme delay · 50–600ms
)
console.log(result)
```

**Apply** · Compare the request start with and without the hint and vary the theme delay. Use a matching href, as destination and request mode. Confirm reuse and an earlier start in the browser network panel before retaining the hint.

[Lesson](../guides/lab-frontend.md#preloading-a-late-discovered-hero-asset) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preloading-a-late-discovered-hero-asset) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preloading-a-late-discovered-hero-asset/SKILL.md) · [↑ Contents](#contents)

## Matching a font preload to its request

<!-- entry: matching-a-font-preload-to-its-request -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node matching-a-font-preload-to-its-request.mjs
```

**File** · `matching-a-font-preload-to-its-request.mjs`

```js
// Matching a font preload to its request
const preview = (mode, path) => ({
  title: path && mode === 'Anonymous' ? 'Eligible for reuse' : 'Possible extra request',
  check: [
    ['Font URL matches CSS', path],
    ['Anonymous CORS mode matches', mode === 'Anonymous'],
  ],
  code:
    '<link rel="preload" href="/' +
    (path ? 'sign' : 'label') +
    '.woff2" as="font" type="font/woff2"' +
    (mode === 'Anonymous' ? ' crossorigin' : '') +
    '>',
  note: 'The CSS uses /sign.woff2. Matching request metadata is necessary, and actual reuse still needs a network check.',
})

const result = preview(
  "Anonymous", // Mode · Anonymous / Missing attribute
  true, // Same URL
)
console.log(result)
```

**Apply** · Change the request mode or the path. Check whether reuse is possible. Set as font, the correct font type and matching crossorigin behaviour. Compare the final URL and initiator in browser tools and check that the face is used.

[Lesson](../guides/lab-frontend.md#matching-a-font-preload-to-its-request) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-a-font-preload-to-its-request) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-a-font-preload-to-its-request/SKILL.md) · [↑ Contents](#contents)

## Choosing a preconnect target

<!-- entry: choosing-a-preconnect-target -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-a-preconnect-target.mjs
```

**File** · `choosing-a-preconnect-target.mjs`

```js
// Choosing a preconnect target
const preview = (d, c, used) => ({
  title: (used ? Math.min(d, c) : 0) + ' ms possible overlap',
  bars: {
    'Setup duration': c,
    'Early time available': d,
    'Remaining wait': used ? Math.max(c - d, 0) : 0,
  },
  unit: ' ms',
  code: '<link rel="preconnect" href="https://images.example">',
  note: used
    ? 'This cold-connection model excludes transfer time and assumes compatible requests.'
    : 'The page never uses this origin. Remove the speculative connection.',
})

const result = preview(
  160, // Discovery delay · 0–400ms
  140, // Setup · 40–240ms
  true, // Origin used
)
console.log(result)
```

**Apply** · Change the discovery delay and compare early setup with waiting for the image request. Reserve preconnect for a small number of verified critical origins. Match the connection mode, review privacy implications and compare cold-load traces.

[Lesson](../guides/lab-frontend.md#choosing-a-preconnect-target) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-preconnect-target) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-preconnect-target/SKILL.md) · [↑ Contents](#contents)

## Script ordering with async and defer

<!-- entry: script-ordering-with-async-and-defer -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node script-ordering-with-async-and-defer.mjs
```

**File** · `script-ordering-with-async-and-defer.mjs`

```js
// Script ordering with async and defer
const preview = (mode, a, b) => {
  const order = mode === 'async' && a > b ? ['Plugin', 'Base'] : ['Base', 'Plugin']
  return {
    title: order[0] === 'Plugin' ? 'Dependency missing' : 'Base executes first',
    trail: order,
    bars: { Base: a, Plugin: b },
    unit: ' ms',
    note:
      mode === 'defer'
        ? 'The two classic scripts execute in document order after parsing.'
        : 'This simplified trace assumes the first download to finish runs first. Equal times do not guarantee order.',
  }
}

const result = preview(
  "async", // Attribute · async / defer
  300, // Base download · 50–500ms
  100, // Plugin download · 50–500ms
)
console.log(result)
```

**Apply** · Vary which file finishes first and compare the execution order under each attribute. Use defer for ordered classic scripts that depend on parsed markup. Use async for genuinely independent work and express module dependencies with imports.

[Lesson](../guides/lab-frontend.md#script-ordering-with-async-and-defer) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/script-ordering-with-async-and-defer) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/script-ordering-with-async-and-defer/SKILL.md) · [↑ Contents](#contents)

## Loading a feature only when opened

<!-- entry: loading-a-feature-only-when-opened -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node loading-a-feature-only-when-opened.mjs
```

**File** · `loading-a-feature-only-when-opened.mjs`

```js
// Loading a feature only when opened
const preview = (split, opened) => {
  const start = split ? 95 : 385,
    later = opened && split ? 290 : 0
  return {
    title: start + later + ' KiB for this visit',
    slices: { Initial: start, 'On demand': later },
    unit: ' KiB',
    code: split
      ? 'const editor = await import("./editor.js")'
      : 'import * as editor from "./editor.js"',
    note: 'The sizes are fictional. A split shifts some work to first use, so check both the initial page and the time to edit.',
  }
}

const result = preview(
  true, // Separate module
  false, // Opened editor
)
console.log(result)
```

**Apply** · Compare a reading-only visit with opening the editor. Inspect the initial bytes and total transferred. Split at a meaningful feature boundary and cache the imported module. Handle loading, failed import and retry without losing the surrounding page.

[Lesson](../guides/lab-frontend.md#loading-a-feature-only-when-opened) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/loading-a-feature-only-when-opened) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/loading-a-feature-only-when-opened/SKILL.md) · [↑ Contents](#contents)

## Tracking duplicate resources in a waterfall

<!-- entry: tracking-duplicate-resources-in-a-waterfall -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node tracking-duplicate-resources-in-a-waterfall.mjs
```

**File** · `tracking-duplicate-resources-in-a-waterfall.mjs`

```js
// Tracking duplicate resources in a waterfall
const preview = (url, match) => {
  const b =
      url === 'Different suffix'
        ? '/mark.svg?v=2'
        : url === 'Same path'
          ? '/mark.svg?v=1'
          : '/logo.svg',
    same = b === '/mark.svg?v=1'
  return {
    title:
      same && !match
        ? 'Cache identity conflict'
        : same
          ? 'One reusable URL'
          : match
            ? 'Duplicate content candidate'
            : 'Distinct assets',
    table: [
      ['Component', 'Source'],
      ['Header', '/mark.svg?v=1'],
      ['Receipt', b],
    ],
    note: !match
      ? 'Give different file contents distinct immutable identities.'
      : same
        ? 'Both components can use one cacheable response.'
        : 'Confirm equal contents and request options before unifying the references.',
  }
}

const result = preview(
  "Different suffix", // Second URL · Different suffix / Same path / Another file
  true, // Contents match
)
console.log(result)
```

**Apply** · Change the version suffix and inspect the set of distinct requests in a simplified cache. Group network records by resolved URL, request mode and content identity. Standardise only genuinely equivalent files and preserve required parameters.

[Lesson](../guides/lab-frontend.md#tracking-duplicate-resources-in-a-waterfall) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-duplicate-resources-in-a-waterfall) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-duplicate-resources-in-a-waterfall/SKILL.md) · [↑ Contents](#contents)

## Font loading and text visibility

<!-- entry: font-loading-and-text-visibility -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `font-loading-and-text-visibility.jsx`

```jsx
export const renderExample = ([display, state]) => {
  const hide = display === 'block' && state === 'Waiting'
  return (
    <div className="w-paper">
      <span className="w-label">Type preview · {display}</span>
      <div style={{ background: 'var(--wt)', padding: 14, borderRadius: 7 }}>
        <div
          style={{
            visibility: hide ? 'hidden' : 'visible',
            fontFamily: state === 'Loaded' ? 'Georgia,serif' : 'Arial,sans-serif',
            fontWeight: 700,
            fontSize: 29,
            lineHeight: 1.1,
          }}
        >
          Concerts by candlelight
        </div>
      </div>
      <small>
        {hide
          ? 'At the start of a block period'
          : state === 'Loaded'
            ? 'Display face available'
            : 'Readable fallback'}{' '}
        · simulated font state
      </small>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './font-loading-and-text-visibility.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["swap","Waiting"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Display"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["swap","block"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Phase"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Waiting","Loaded","Failed"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Step through the loading phases and compare blank text with a visible fallback. Select font-display deliberately and tune fallback metrics. Compare the initial view, final wrapping and a failed font download under throttling.

[Lesson](../guides/lab-frontend.md#font-loading-and-text-visibility) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/font-loading-and-text-visibility) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/font-loading-and-text-visibility/SKILL.md) · [↑ Contents](#contents)

## Sharing a fresh module request

<!-- entry: sharing-a-fresh-module-request -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sharing-a-fresh-module-request.mjs
```

**File** · `sharing-a-fresh-module-request.mjs`

```js
// Sharing a fresh module request
const preview = (n, share, outcome) => ({
  title: (share ? 1 : n) + (share || n === 1 ? ' initialisation run' : ' initialisation runs'),
  metrics: {
    Consumers: n,
    'Pending operations': share ? 1 : n,
    'Keep result': outcome === 'Ready' ? 'Yes' : 'No',
  },
  trail: [
    'Open panel',
    share ? 'Await shared task' : 'Start per caller',
    outcome === 'Ready' ? 'Show chart' : 'Clear failed entry',
  ],
  note: 'Native imports already cache modules. This exercise counts additional application setup such as building a chart index.',
})

const result = preview(
  2, // Callers · 1–6
  true, // Share promise
  "Ready", // Outcome · Ready / Failed
)
console.log(result)
```

**Apply** · Vary the number of callers and compare a shared loader with independent setup work. Cache a promise by module key, release failed entries for a later retry and separate shared module loading from instance-specific UI state.

[Lesson](../guides/lab-frontend.md#sharing-a-fresh-module-request) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sharing-a-fresh-module-request) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sharing-a-fresh-module-request/SKILL.md) · [↑ Contents](#contents)
