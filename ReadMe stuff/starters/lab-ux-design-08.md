[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Writing for the screen

## Contents

[Button labels that name the outcome](#button-labels-that-name-the-outcome) · [Error messages that point to a fix](#error-messages-that-point-to-a-fix) · [Purpose statements for personal fields](#purpose-statements-for-personal-fields) · [Front-loading distinguishing words](#front-loading-distinguishing-words) · [Status copy for delayed work](#status-copy-for-delayed-work) · [Clear choices without double negatives](#clear-choices-without-double-negatives) · [Explaining unfamiliar abbreviations](#explaining-unfamiliar-abbreviations) · [Specific date and time promises](#specific-date-and-time-promises)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Button labels that name the outcome

<!-- entry: button-labels-that-name-the-outcome -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `button-labels-that-name-the-outcome.jsx`

```jsx
export const renderExample = ([state, n]) => (
  <div className="w-paper">
    <span className="w-label">Weekly letter · {state}</span>
    <b>{n} subscribers</b>
    <div className="w-grid">
      <div className="w-stack">
        <small>Unclear</small>
        <span className="w-btn">Continue</span>
      </div>
      <div className="w-stack">
        <small>Specific</small>
        <span className="w-btn w-cta">
          {
            {
              Draft: 'Preview email',
              Review: 'Send to ' + n + ' readers',
              Scheduled: 'Change send time',
            }[state]
          }
        </span>
      </div>
    </div>
    <p className="w-note">
      {state === 'Review'
        ? 'This step sends the letter.'
        : 'No message leaves the editor at this step.'}
    </p>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './button-labels-that-name-the-outcome.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Draft",30])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"State"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Draft","Review","Scheduled"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Recipients"} <input type="range" min={10} max={90} step={10} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Move between draft, review and scheduled states and read the primary action aloud. Map each workflow state to its actual next operation. Keep the visible wording and accessible name consistent.

[Lesson](../guides/lab-ux-design.md#button-labels-that-name-the-outcome) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/button-labels-that-name-the-outcome) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/button-labels-that-name-the-outcome/SKILL.md) · [↑ Contents](#contents)

## Error messages that point to a fix

<!-- entry: error-messages-that-point-to-a-fix -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node error-messages-that-point-to-a-fix.mjs
```

**File** · `error-messages-that-point-to-a-fix.mjs`

```js
// Error messages that point to a fix
const preview = (reason) => {
  const [code, result, step] = {
    'Large file': ['SIZE_LIMIT', 'The photo is 9 MB.', 'Choose a photo up to 5 MB.'],
    'Wrong format': ['BAD_TYPE', 'This file is a PDF.', 'Choose a JPG or PNG photo.'],
    Connection: [
      'OFFLINE',
      'The upload paused. Your file is still selected.',
      'Reconnect and try again.',
    ],
    Unknown: [
      'UNKNOWN',
      'We could not confirm the upload.',
      'Check the archive before trying again.',
    ],
  }[reason]
  return {
    title: 'Archive upload',
    before: 'Operation failed · ' + code,
    after: result + ' ' + step,
    note: 'The new message tells the photographer what happened and how to proceed.',
  }
}

const result = preview(
  "Large file", // Problem · Large file / Wrong format / Connection / Unknown
)
console.log(result)
```

**Apply** · Change the failure type and compare the original message with the suggested rewrite. Use a reviewed mapping from known failure codes to accurate messages. Keep an honest fallback for unknown outcomes and avoid exposing internals.

[Lesson](../guides/lab-ux-design.md#error-messages-that-point-to-a-fix) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/error-messages-that-point-to-a-fix) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/error-messages-that-point-to-a-fix/SKILL.md) · [↑ Contents](#contents)

## Purpose statements for personal fields

<!-- entry: purpose-statements-for-personal-fields -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `purpose-statements-for-personal-fields.jsx`

```jsx
export const renderExample = ([purpose]) => (
  <div className="w-paper">
    <b>Drop-off preferences</b>
    <span className="w-chip">{purpose}</span>
    {purpose === 'No contact' ? (
      <p>We will leave the parcel at reception. No number needed.</p>
    ) : (
      <div className="w-inset">
        <b>Phone number · example</b>
        <div className="w-card" style={{ marginBlock: 8 }}>
          000 000 0000
        </div>
        {purpose === 'Driver call'
          ? 'The driver will call if the entrance is closed.'
          : 'We will send a text when your parcel reaches reception.'}
      </div>
    )}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './purpose-statements-for-personal-fields.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Driver call"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Contact"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Driver call","Text update","No contact"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Compare the field explanation for each contact option and for no contact. Connect a concise purpose statement to the field. Mark optional fields clearly and verify the promise against the actual data flow.

[Lesson](../guides/lab-ux-design.md#purpose-statements-for-personal-fields) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/purpose-statements-for-personal-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/purpose-statements-for-personal-fields/SKILL.md) · [↑ Contents](#contents)

## Front-loading distinguishing words

<!-- entry: front-loading-distinguishing-words -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node front-loading-distinguishing-words.mjs
```

**File** · `front-loading-distinguishing-words.mjs`

```js
// Front-loading distinguishing words
const preview = (mode, limit) => {
  const names = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) =>
      mode === 'Quarter first' ? q + ' · Studio progress report' : 'Studio progress report · ' + q,
    ),
    clip = names.map((s) => (s.length <= limit ? s : s.slice(0, limit - 1) + '…'))
  return {
    title: new Set(clip).size + ' distinct labels out of 4',
    table: [['File', 'Visible in picker'], ...clip.map((x, i) => [i + 1, x])],
    note: 'The full report title remains available. Putting the quarter first helps even when very little text fits.',
  }
}

const result = preview(
  "Shared phrase first", // Order · Shared phrase first / Quarter first
  18, // Characters shown · 8–35
)
console.log(result)
```

**Apply** · Shrink the character budget and switch the order of the words. List common prefixes and move names or dates ahead of them. Keep the complete label available when visual text is clipped.

[Lesson](../guides/lab-ux-design.md#front-loading-distinguishing-words) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/front-loading-distinguishing-words) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/front-loading-distinguishing-words/SKILL.md) · [↑ Contents](#contents)

## Status copy for delayed work

<!-- entry: status-copy-for-delayed-work -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node status-copy-for-delayed-work.mjs
```

**File** · `status-copy-for-delayed-work.mjs`

```js
// Status copy for delayed work
const preview = (where, state) => {
  const ready = state === 'Ready'
  return {
    title: 'Rehearsal mix · ' + where,
    trail: ['Queued', 'Rendering', 'Ready'].map((s) => (s === state ? '● ' + s : s)),
    quote: ready
      ? 'Your mix is ready. Open Recordings to listen.'
      : (state === 'Queued' ? 'Your mix is waiting. ' : 'Preparing your mix. ') +
        (where === 'Local'
          ? 'Keep this page open until it finishes.'
          : 'You can leave. Find the result in Recordings.'),
    note: ready
      ? 'The destination replaces the waiting instruction.'
      : 'The message explains what will happen if you leave.',
  }
}

const result = preview(
  "Local", // Runner · Local / Background
  "Rendering", // Stage · Rendering / Queued / Ready
)
console.log(result)
```

**Apply** · Compare local rendering with background rendering. Move through the job states. Tie each message to a real job state. Offer a delivery promise or estimate only if the system supports it.

[Lesson](../guides/lab-ux-design.md#status-copy-for-delayed-work) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/status-copy-for-delayed-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/status-copy-for-delayed-work/SKILL.md) · [↑ Contents](#contents)

## Clear choices without double negatives

<!-- entry: clear-choices-without-double-negatives -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `clear-choices-without-double-negatives.jsx`

```jsx
export const renderExample = ([optOut], set) => (
  <div className="w-paper">
    <span className="w-label">Stored preference · opt out {String(optOut)}</span>
    <label className="w-row">
      <input type="checkbox" checked={optOut} onChange={(e) => set(0, e.target.checked)} />
      Do not send weekend issues
    </label>
    <div className="w-rule" />
    <label className="w-row">
      <input type="checkbox" checked={!optOut} onChange={(e) => set(0, !e.target.checked)} />
      Send me the weekend issue
    </label>
    <output className="w-inset">{optOut ? 'No weekend email' : 'Weekend email on'}</output>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './clear-choices-without-double-negatives.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Old opt out"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Change the saved opt-out setting and compare the two checkbox labels. Name the enabled behaviour in the label. When migrating a negative setting, invert the stored value exactly once at the boundary.

[Lesson](../guides/lab-ux-design.md#clear-choices-without-double-negatives) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/clear-choices-without-double-negatives) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/clear-choices-without-double-negatives/SKILL.md) · [↑ Contents](#contents)

## Explaining unfamiliar abbreviations

<!-- entry: explaining-unfamiliar-abbreviations -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node explaining-unfamiliar-abbreviations.mjs
```

**File** · `explaining-unfamiliar-abbreviations.mjs`

```js
// Explaining unfamiliar abbreviations
const preview = (term) => {
  const [full, use] = {
    DPI: ['dots per inch', 'This describes how densely a printer can place dots.'],
    CMYK: ['cyan, magenta, yellow and black', 'These four ink colours combine on paper.'],
    SVG: ['scalable vector graphics', 'The shapes can be resized without a fixed pixel grid.'],
  }[term]
  return {
    title: 'A note for the printer',
    quote: full + ' (' + term + '). ' + use,
    metrics: { 'Later reference': term },
    note: 'Explain the term in its first appearance, then use the short form consistently.',
  }
}

const result = preview(
  "DPI", // Term · DPI / CMYK / SVG
)
console.log(result)
```

**Apply** · Select a print term and see the first mention beside a later, shorter reference. Keep a terminology list for the audience. Define each uncommon abbreviation at first use in every standalone page or shared message.

[Lesson](../guides/lab-ux-design.md#explaining-unfamiliar-abbreviations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/explaining-unfamiliar-abbreviations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/explaining-unfamiliar-abbreviations/SKILL.md) · [↑ Contents](#contents)

## Specific date and time promises

<!-- entry: specific-date-and-time-promises -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node specific-date-and-time-promises.mjs
```

**File** · `specific-date-and-time-promises.mjs`

```js
// Specific date and time promises
const preview = (city) => {
  const zones = {
      London: 'Europe/London',
      Delhi: 'Asia/Kolkata',
      Tokyo: 'Asia/Tokyo',
      Honolulu: 'Pacific/Honolulu',
    },
    when = new Date('2027-06-10T20:00:00Z'),
    local = new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: zones[city],
    }).format(when)
  return {
    title: 'Film club vote · ' + city,
    before: 'Voting closes tomorrow evening.',
    after: 'Vote by ' + local + ' (' + city + ' time).',
    note: 'Every city uses the same deadline of 10 June 2027 at 20:00 UTC.',
  }
}

const result = preview(
  "London", // City · London / Delhi / Tokyo / Honolulu
)
console.log(result)
```

**Apply** · Change the reader’s city and compare the local cutoff with the original UTC time. Render a single stored instant in a named zone. Include the calendar date when converting might cross midnight and preserve the source deadline.

[Lesson](../guides/lab-ux-design.md#specific-date-and-time-promises) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/specific-date-and-time-promises) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/specific-date-and-time-promises/SKILL.md) · [↑ Contents](#contents)
