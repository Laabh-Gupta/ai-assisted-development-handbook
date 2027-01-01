[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# Accessibility regression checks

## Contents

[Checking page titles after navigation](#checking-page-titles-after-navigation) · [Reviewing a page outline beyond font sizes](#reviewing-a-page-outline-beyond-font-sizes) · [Testing the declared page language](#testing-the-declared-page-language) · [Testing navigation landmark names](#testing-navigation-landmark-names) · [Testing focus behind a sticky bar](#testing-focus-behind-a-sticky-bar) · [Checking form labels after a component repeats](#checking-form-labels-after-a-component-repeats) · [Testing table header associations](#testing-table-header-associations) · [Reviewing caption timing and sound cues](#reviewing-caption-timing-and-sound-cues)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Checking page titles after navigation

<!-- entry: checking-page-titles-after-navigation -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `checking-page-titles-after-navigation.jsx`

```jsx
export const renderExample = ([ok, dest]) => (
  <div className="w-paper">
    <div className="w-inset">
      <span className="w-chip">{ok ? dest : 'Catalogue'} · Lark Library</span>
      <div className="w-card">
        <span className="w-label">Page heading</span>
        <b className="w-head">{dest}</b>
      </div>
    </div>
    <b className={ok ? 'w-ok' : 'w-error'}>
      {ok ? 'Tab describes the destination' : 'Previous tab title still shown'}
    </b>
    <code>await expect(page).toHaveTitle(/{dest}/)</code>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './checking-page-titles-after-navigation.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,"Saved books"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Update tab title"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Destination"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Saved books","Book details"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Change the destination and toggle whether the tab title follows the new screen. Drive a real route change and assert a descriptive document title for each destination, including error states. Check history navigation too.

[Lesson](../guides/lab-deployment.md#checking-page-titles-after-navigation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-page-titles-after-navigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-page-titles-after-navigation/SKILL.md) · [↑ Contents](#contents)

## Reviewing a page outline beyond font sizes

<!-- entry: reviewing-a-page-outline-beyond-font-sizes -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reviewing-a-page-outline-beyond-font-sizes.mjs
```

**File** · `reviewing-a-page-outline-beyond-font-sizes.mjs`

```js
// Reviewing a page outline beyond font sizes
const preview = (choice) => {
  const h = choice === 'Third-level heading' ? 3 : choice === 'Second-level heading' ? 2 : 0
  return {
    title:
      h === 3
        ? 'Subsection nested correctly'
        : h === 2
          ? 'Materials became a sibling'
          : 'Missing from the outline',
    tree:
      'H1 · Field guide\n└─ H2 · Making paper' +
      (h === 3 ? '\n   └─ H3 · Materials' : h === 2 ? '\n└─ H2 · Materials' : ''),
    code: h ? '<h' + h + '>Materials</h' + h + '>' : '<p class="large">Materials</p>',
    note: 'The intended relationship determines the heading level. Visual styling can be applied separately.',
  }
}

const result = preview(
  "Styled paragraph", // Materials markup · Styled paragraph / Second-level heading / Third-level heading
)
console.log(result)
```

**Apply** · Change the markup for Materials and inspect the resulting outline. Inspect heading roles and levels in document order. Compare them with the intended nesting, including headings added by reusable components.

[Lesson](../guides/lab-deployment.md#reviewing-a-page-outline-beyond-font-sizes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reviewing-a-page-outline-beyond-font-sizes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reviewing-a-page-outline-beyond-font-sizes/SKILL.md) · [↑ Contents](#contents)

## Testing the declared page language

<!-- entry: testing-the-declared-page-language -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node testing-the-declared-page-language.mjs
```

**File** · `testing-the-declared-page-language.mjs`

```js
// Testing the declared page language
const preview = (root, quote) => ({
  title: root === 'English' && quote ? 'Both language cues present' : 'Review the language markup',
  code:
    '<html' +
    (root === 'Missing' ? '' : ' lang="' + (root === 'French' ? 'fr' : 'en') + '"') +
    '>\n<p>Welcome to the gallery.</p>\n<q' +
    (quote ? ' lang="fr"' : '') +
    '>La visite commence ici.</q>',
  check: [
    ['Main text identified as English', root === 'English'],
    ['French quote marked', quote],
  ],
  note: 'This panel inspects the intended markup. Actual speech depends on the reader, voices and device settings.',
})

const result = preview(
  "Missing", // Root language · Missing / French / English
  true, // Mark French quote
)
console.log(result)
```

**Apply** · Switch the document language and the French quote marker. Inspect which part needs review. Inspect the html lang attribute for each locale and language attributes on meaningful passages in another language. Verify pronunciation with appropriate assistive technology.

[Lesson](../guides/lab-deployment.md#testing-the-declared-page-language) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-the-declared-page-language) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-the-declared-page-language/SKILL.md) · [↑ Contents](#contents)

## Testing navigation landmark names

<!-- entry: testing-navigation-landmark-names -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node testing-navigation-landmark-names.mjs
```

**File** · `testing-navigation-landmark-names.mjs`

```js
// Testing navigation landmark names
const preview = (v) => {
  const labels =
    v === 'Missing' ? ['', ''] : v === 'Repeated' ? ['Menu', 'Menu'] : ['Site', 'In this chapter']
  return {
    title: v === 'Distinct' ? 'Navigation groups distinguishable' : 'Landmarks need clearer names',
    list: [
      'Navigation · ' + (labels[0] || 'unnamed'),
      'Main',
      'Navigation · ' + (labels[1] || 'unnamed'),
    ],
    code: labels[1] ? '<nav aria-label="' + labels[1] + '">' : '<nav>',
    note: 'These menus contain different destinations. Identical repeated sets of links can intentionally share a name.',
  }
}

const result = preview(
  "Missing", // Landmark labels · Missing / Repeated / Distinct
)
console.log(result)
```

**Apply** · Switch between repeated and purpose-specific names. Compare the list a reader would hear. Inspect the landmark list using accessibility tools. Give different navigation groups distinct accessible names and use a visible heading as the label when appropriate.

[Lesson](../guides/lab-deployment.md#testing-navigation-landmark-names) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-navigation-landmark-names) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-navigation-landmark-names/SKILL.md) · [↑ Contents](#contents)

## Testing focus behind a sticky bar

<!-- entry: testing-focus-behind-a-sticky-bar -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `testing-focus-behind-a-sticky-bar.jsx`

```jsx
export const renderExample = ([h, clear]) => {
  const pos = clear ? h + 10 : 22
  return (
    <div className="w-paper">
      <div
        style={{
          position: 'relative',
          height: 175,
          border: '1px solid #bac2ca',
          borderRadius: 8,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: pos,
            left: 16,
            right: 16,
            padding: 6,
            height: 38,
            outline: '3px solid var(--wc)',
            borderRadius: 5,
          }}
        >
          Coupon field
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            width: '100%',
            background: '#293144',
            color: 'white',
            height: h,
            display: 'grid',
            placeItems: 'center',
            fontSize: 12,
          }}
        >
          Sticky footer
        </div>
      </div>
      <b>{h >= pos + 38 ? 'Completely covered' : h > pos ? 'Partly covered' : 'Field visible'}</b>
      <span className="w-note">
        Layout model. Verify real keyboard focus and scrolling with the footer open.
      </span>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './testing-focus-behind-a-sticky-bar.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([72,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Footer height"} <input type="range" min={16} max={96} step={8} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Leave clearance"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Increase the footer height and enable space for the focused control. Tab through controls with persistent bars present. Inspect the focused rectangle, scroll containers and actual visual overlap at narrow sizes and zoom levels.

[Lesson](../guides/lab-deployment.md#testing-focus-behind-a-sticky-bar) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-focus-behind-a-sticky-bar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-focus-behind-a-sticky-bar/SKILL.md) · [↑ Contents](#contents)

## Checking form labels after a component repeats

<!-- entry: checking-form-labels-after-a-component-repeats -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-form-labels-after-a-component-repeats.mjs
```

**File** · `checking-form-labels-after-a-component-repeats.mjs`

```js
// Checking form labels after a component repeats
const preview = (mode) => {
  const unique = mode === 'Unique'
  return {
    title: unique ? 'Second label targets passenger 2' : 'First matching ID wins',
    table: [
      ['Passenger', 'Label for', 'Input ID'],
      [1, 'mail-1', 'mail-1'],
      [2, unique ? 'mail-2' : 'mail-1', unique ? 'mail-2' : 'mail-1'],
    ],
    trail: ['Label 2', unique ? 'mail-2' : 'mail-1', unique ? 'Input 2' : 'Input 1'],
    note: 'The failing markup is represented as data to keep the handbook itself accessible. Test the real label click in a browser.',
  }
}

const result = preview(
  "Repeated", // Field IDs · Repeated / Unique
)
console.log(result)
```

**Apply** · Switch the identifier policy and inspect the destination of the second label. Check unique IDs in the rendered page. Activate each label and verify the expected input gains focus and has the intended accessible name.

[Lesson](../guides/lab-deployment.md#checking-form-labels-after-a-component-repeats) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-form-labels-after-a-component-repeats) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-form-labels-after-a-component-repeats/SKILL.md) · [↑ Contents](#contents)

## Testing table header associations

<!-- entry: testing-table-header-associations -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node testing-table-header-associations.mjs
```

**File** · `testing-table-header-associations.mjs`

```js
// Testing table header associations
const preview = (row, col) => ({
  title: [row ? 'Bay' : 'Missing station', col ? 'Friday' : 'Missing day', '18'].join(' · '),
  table: [
    ['Station', 'Tue', 'Fri'],
    ['Pier', 12, 16],
    ['Bay', 14, 18],
  ],
  code:
    (row ? '<th scope="row">Bay</th>' : '<td>Bay</td>') +
    '\n' +
    (col ? '<th scope="col">Friday</th>' : '<td>Friday</td>'),
  note: 'The title illustrates the intended context for this cell. Actual announcements vary by combination.',
})

const result = preview(
  true, // Row headings
  true, // Column headings
)
console.log(result)
```

**Apply** · Remove either header relationship and inspect the remaining context for the value 18. For a simple two-way table, identify row and column headers with th and suitable scope values. Verify navigation with a screen reader on the actual page.

[Lesson](../guides/lab-deployment.md#testing-table-header-associations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-table-header-associations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-table-header-associations/SKILL.md) · [↑ Contents](#contents)

## Reviewing caption timing and sound cues

<!-- entry: reviewing-caption-timing-and-sound-cues -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reviewing-caption-timing-and-sound-cues.mjs
```

**File** · `reviewing-caption-timing-and-sound-cues.mjs`

```js
// Reviewing caption timing and sound cues
const preview = (delay, bell) => ({
  title: delay ? 'Captions ' + delay + ' s late' : bell ? 'Cues aligned' : 'Sound cue missing',
  table: [
    ['Event', 'Source', 'Caption'],
    ['Bell', '2 s', bell ? 2 + delay + ' s' : 'Absent'],
    ['Turn the page', '4 s', 4 + delay + ' s'],
  ],
  check: [
    ['Important sound included', bell],
    ['Speech starts with cue', delay === 0],
  ],
  note: 'The fictional cue sheet illustrates timing and coverage. Check reading speed, overlap and placement on the real video as well.',
})

const result = preview(
  1, // Caption delay · 0–3s
  true, // Include bell
)
console.log(result)
```

**Apply** · Delay the captions or omit the bell cue. Compare the source and caption timelines. Compare a time-coded cue list with the video at normal speed and while seeking. Check speech, speaker changes and important non-speech audio manually.

[Lesson](../guides/lab-deployment.md#reviewing-caption-timing-and-sound-cues) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reviewing-caption-timing-and-sound-cues) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reviewing-caption-timing-and-sound-cues/SKILL.md) · [↑ Contents](#contents)
