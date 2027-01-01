[All examples](README.md) · [Chapter](../guides/lab-ux-design.md)

# Helping people fill forms

## Contents

[Form errors with jump links](#form-errors-with-jump-links) · [Conditional follow-up questions](#conditional-follow-up-questions) · [Counters for a text limit](#counters-for-a-text-limit) · [Review answers before submission](#review-answers-before-submission) · [Flexible reference number entry](#flexible-reference-number-entry) · [Personal names without forced splitting](#personal-names-without-forced-splitting) · [Form progress that accounts for branching](#form-progress-that-accounts-for-branching) · [Repeatable form sections](#repeatable-form-sections)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Form errors with jump links

<!-- entry: form-errors-with-jump-links -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `form-errors-with-jump-links.jsx`

```jsx
export const renderExample = ([team, contact], set) => {
  const fields = [
      ['Team name', team],
      ['Contact person', contact],
    ],
    missing = fields.filter((x) => !x[1].trim())
  return (
    <div className="w-paper">
      {missing.length ? (
        <div className="w-error w-stack">
          <b>
            Check {missing.length} {missing.length === 1 ? 'field' : 'fields'}
          </b>
          {missing.map(([name]) => (
            <button
              className="w-inline"
              key={name}
              onClick={(e) =>
                e.currentTarget
                  .closest('.w-paper')
                  .querySelectorAll('input')
                  [name === 'Team name' ? 0 : 1].focus()
              }
            >
              Enter {name.toLowerCase()}
            </button>
          ))}
        </div>
      ) : (
        <div className="w-ok">Both fields complete</div>
      )}
      {fields.map(([name, value], i) => (
        <label key={name}>
          {name}
          <input
            aria-invalid={!value.trim()}
            onChange={(e) => set(i, e.target.value)}
            value={value}
            maxLength={64}
          />
          {!value.trim() && <small>Enter {name.toLowerCase()}</small>}
        </label>
      ))}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './form-errors-with-jump-links.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["",""])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Team"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
      <label>{"Contact"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Select either error, fill the focused field and watch the list shrink. Build the summary and inline errors from the same validation results. Focus the summary on failed submit, then use each control reference for the jump.

[Lesson](../guides/lab-ux-design.md#form-errors-with-jump-links) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/form-errors-with-jump-links) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/form-errors-with-jump-links/SKILL.md) · [↑ Contents](#contents)

## Conditional follow-up questions

<!-- entry: conditional-follow-up-questions -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `conditional-follow-up-questions.jsx`

```jsx
export const renderExample = ([method, shelf], set) => (
  <div className="w-paper">
    <b>Finished pottery</b>
    <label>
      Handover
      <select value={method} onChange={(e) => set(0, e.target.value)}>
        <option>Collection</option>
        <option>Delivery</option>
      </select>
    </label>
    {method === 'Collection' && (
      <label>
        Shelf number
        <input value={shelf} onChange={(e) => set(1, e.target.value)} />
      </label>
    )}
    <div className="w-inset">
      Dispatch note · {method}
      {method === 'Collection' ? ' / ' + (shelf.trim() || 'Shelf needed') : ''}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './conditional-follow-up-questions.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Collection","B7"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Handover"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Collection","Delivery"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Shelf"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Switch to delivery and back. Compare the dispatch note in both cases. Keep draft values locally but omit unrelated fields from the outgoing object. Put the extra field directly below the choice.

[Lesson](../guides/lab-ux-design.md#conditional-follow-up-questions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-follow-up-questions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-follow-up-questions/SKILL.md) · [↑ Contents](#contents)

## Counters for a text limit

<!-- entry: counters-for-a-text-limit -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `counters-for-a-text-limit.jsx`

```jsx
export const renderExample = ([limit, name], set) => {
  const n = Array.from(
    new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(name),
  ).length
  return (
    <div className="w-paper">
      <label>
        Wall label
        <textarea
          rows={3}
          value={name}
          onChange={(e) => set(1, e.target.value)}
          aria-invalid={n > limit}
        />
      </label>
      <progress
        max={limit}
        value={Math.min(n, limit)}
        aria-label="Label space used"
        style={{ width: '100%', accentColor: 'var(--wc)' }}
      />
      <span className={n > limit ? 'w-error' : 'w-note'}>
        {n > limit ? 'Remove ' + (n - limit) : limit - n + ' left'} · {n} of {limit}
      </span>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './counters-for-a-text-limit.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([20,"Evening by the river"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Label length"} <input type="range" min={8} max={36} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Painting label"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Edit the title and lower the limit until it is too long. Try an emoji with a skin tone. Count user-perceived characters with Intl.Segmenter and use the same rule in validation. Announce near-limit changes sparingly.

[Lesson](../guides/lab-ux-design.md#counters-for-a-text-limit) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/counters-for-a-text-limit) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/counters-for-a-text-limit/SKILL.md) · [↑ Contents](#contents)

## Review answers before submission

<!-- entry: review-answers-before-submission -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `review-answers-before-submission.jsx`

```jsx
export const renderExample = ([step, name, finish], set) => {
  const data = { Credit: name, Finish: finish }
  return (
    <div className="w-paper">
      <b>{step === 'Review' ? 'Check your exhibition listing' : 'Edit ' + step}</b>
      {step === 'Review' ? (
        Object.entries(data).map(([k, v]) => (
          <div className="w-line" key={k}>
            <span>
              {k} · {v || 'Missing'}
            </span>
            <button className="w-inline" data-answer={k} onClick={() => set(0, k)}>
              Change {k.toLowerCase()}
            </button>
          </div>
        ))
      ) : (
        <>
          <label>
            {step}
            {step === 'Credit' ? (
              <input autoFocus value={name} onChange={(e) => set(1, e.target.value)} />
            ) : (
              <select autoFocus value={finish} onChange={(e) => set(2, e.target.value)}>
                <option>Oak</option>
                <option>Black</option>
              </select>
            )}
          </label>
          <button
            onClick={(e) => {
              const box = e.currentTarget.parentElement
              set(0, 'Review')
              requestAnimationFrame(() =>
                box.querySelector('[data-answer="' + step + '"]')?.focus(),
              )
            }}
          >
            Return to review
          </button>
        </>
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './review-answers-before-submission.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Review","M. Liao","Oak"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Page"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Review","Credit","Finish"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Credit"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
      <label>{"Finish"} <select value={values[2]} onChange={e => set(2, e.target.value)}>{["Oak","Black"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Select Change next to an answer and return to the review with a new value. Store one draft for the task. Render the confirmation from those values, then place focus on the edited row when the change is saved.

[Lesson](../guides/lab-ux-design.md#review-answers-before-submission) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/review-answers-before-submission) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/review-answers-before-submission/SKILL.md) · [↑ Contents](#contents)

## Flexible reference number entry

<!-- entry: flexible-reference-number-entry -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `flexible-reference-number-entry.jsx`

```jsx
export const renderExample = ([raw], set) => {
  const v = raw.replace(/[ -]/g, ''),
    ok = /^[0-9]{6}$/.test(v)
  return (
    <div className="w-paper">
      <span className="w-label">Cloakroom · collect a coat</span>
      <label>
        Six digit ticket
        <input inputMode="numeric" value={raw} onChange={(e) => set(0, e.target.value)} />
      </label>
      {ok ? (
        <div className="w-number">{v.match(/../g).join(' ')}</div>
      ) : (
        <p className="w-error">
          {/[^0-9]/.test(v)
            ? 'Use digits, spaces or dashes.'
            : 'Enter all six digits, including any leading zeroes.'}
        </p>
      )}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './flexible-reference-number-entry.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["00-42 18"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Ticket"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Type the ticket with spaces, then with dashes. Insert a letter to see the correction. Keep the original input as a string. Strip only allowed separators, preserve leading zeroes and validate the entire remaining pattern.

[Lesson](../guides/lab-ux-design.md#flexible-reference-number-entry) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/flexible-reference-number-entry) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/flexible-reference-number-entry/SKILL.md) · [↑ Contents](#contents)

## Personal names without forced splitting

<!-- entry: personal-names-without-forced-splitting -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `personal-names-without-forced-splitting.jsx`

```jsx
export const renderExample = ([name, short]) => (
  <div className="w-paper">
    <div
      style={{
        padding: 22,
        borderRadius: 9,
        borderTop: '14px solid var(--wc)',
        background: 'var(--wt)',
      }}
    >
      <span className="w-label">Writers week · guest</span>
      <div className="w-head" style={{ marginTop: 15 }}>
        {short.trim() || name.trim() || 'Name needed'}
      </div>
    </div>
    <div className="w-note">Full credit · {name.trim() || 'Awaiting name'}</div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './personal-names-without-forced-splitting.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Ayu",""])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Full name"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
      <label>{"Display as"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Enter one name, then try a longer one and add a preferred display name. Use one full name field when splitting serves no business need. Preserve spelling, spaces and punctuation in the stored name.

[Lesson](../guides/lab-ux-design.md#personal-names-without-forced-splitting) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/personal-names-without-forced-splitting) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/personal-names-without-forced-splitting/SKILL.md) · [↑ Contents](#contents)

## Form progress that accounts for branching

<!-- entry: form-progress-that-accounts-for-branching -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node form-progress-that-accounts-for-branching.mjs
```

**File** · `form-progress-that-accounts-for-branching.mjs`

```js
// Form progress that accounts for branching
const preview = (choice, step) => {
  const route = ['Contact', 'Stall', ...(choice === 'Needed' ? ['Power'] : []), 'Review']
  return {
    title:
      choice === 'Undecided'
        ? step + ' · length still open'
        : 'Step ' + (1 + route.indexOf(step)) + ' of ' + route.length + ' · ' + step,
    trail:
      choice === 'Undecided' ? ['Contact', 'Stall', 'Possible extra section', 'Review'] : route,
    note:
      choice === 'Undecided'
        ? 'Choose whether the stall needs power before promising a step count.'
        : 'Each section in this path counts once, including the final review.',
  }
}

const result = preview(
  "Needed", // Power · Needed / None / Undecided
  "Contact", // Section · Contact / Stall / Review
)
console.log(result)
```

**Apply** · Switch stall types and see where the review step falls on each path. Derive the current index and total from a filtered route list. Use the section name alone while the route is uncertain.

[Lesson](../guides/lab-ux-design.md#form-progress-that-accounts-for-branching) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/form-progress-that-accounts-for-branching) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/form-progress-that-accounts-for-branching/SKILL.md) · [↑ Contents](#contents)

## Repeatable form sections

<!-- entry: repeatable-form-sections -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `repeatable-form-sections.jsx`

```jsx
export const renderExample = ([extra, one, two], set) => (
  <div className="w-paper">
    <b>
      Viola desk · {extra ? 2 : 1} {extra ? 'players' : 'player'}
    </b>
    {['Lead', 'Partner'].slice(0, extra ? 2 : 1).map((part, i) => (
      <fieldset key={part} style={{ padding: 12, border: '1px solid var(--wb)' }}>
        <legend>{part}</legend>
        <label>
          Player name
          <input value={i ? two : one} onChange={(e) => set(i + 1, e.target.value)} />
        </label>
      </fieldset>
    ))}
    <button onClick={() => set(0, !extra)}>{extra ? 'Remove' : 'Add'} partner</button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './repeatable-form-sections.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,"Ravi","Noa"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Second player"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"First name"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
      <label>{"Partner name"} <input value={values[2]} maxLength={96} onChange={e => set(2, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Add or remove the partner and edit the first name. Reopen the partner field. Key each section by a stable identifier and use a fieldset with a named legend. Avoid using the current row number as the identity.

[Lesson](../guides/lab-ux-design.md#repeatable-form-sections) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/repeatable-form-sections) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/repeatable-form-sections/SKILL.md) · [↑ Contents](#contents)
