[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# Browser test patterns

## Contents

[Scoping browser locators to a row](#scoping-browser-locators-to-a-row) · [Waiting for a visible outcome](#waiting-for-a-visible-outcome) · [Mocking one browser response](#mocking-one-browser-response) · [Using an isolated browser context per test](#using-an-isolated-browser-context-per-test) · [Stabilising visual comparisons](#stabilising-visual-comparisons) · [Interpreting browser test retries](#interpreting-browser-test-retries) · [Reading an action trace at failure](#reading-an-action-trace-at-failure) · [Configuring browser projects for different devices](#configuring-browser-projects-for-different-devices)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Scoping browser locators to a row

<!-- entry: scoping-browser-locators-to-a-row -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `scoping-browser-locators-to-a-row.jsx`

```jsx
export const renderExample = ([mode, reverse]) => {
  const a = reverse ? ['South', 'North'] : ['North', 'South'],
    selected = mode === 'Named row' ? 'North' : a[0]
  return (
    <div className="w-paper">
      <span className="w-label">Target · North</span>
      {a.map((x) => (
        <div
          key={x}
          className="w-line"
          style={{
            border: '2px solid ' + (selected === x ? 'var(--wc)' : 'transparent'),
            padding: 10,
            borderRadius: 9,
          }}
        >
          <b>{x}</b>
          <span className="w-chip">Edit</span>
        </div>
      ))}
      <code>
        {mode === 'Named row'
          ? "getByRole('row', { name: /North/ }).getByRole('button', { name: 'Edit' })"
          : "getByRole('button', { name: 'Edit' }).first()"}
      </code>
      <b>{selected === 'North' ? 'Correct track' : 'Wrong track selected'}</b>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './scoping-browser-locators-to-a-row.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["First button",true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Locator"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["First button","Named row"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Reverse rows"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Switch the locator strategy and reverse the order. See which track receives the edit. Locate the row by role and accessible name and then find its button. Assert the row is unique before clicking when names can overlap.

[Lesson](../guides/lab-deployment.md#scoping-browser-locators-to-a-row) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoping-browser-locators-to-a-row) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoping-browser-locators-to-a-row/SKILL.md) · [↑ Contents](#contents)

## Waiting for a visible outcome

<!-- entry: waiting-for-a-visible-outcome -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node waiting-for-a-visible-outcome.mjs
```

**File** · `waiting-for-a-visible-outcome.mjs`

```js
// Waiting for a visible outcome
const preview = (ms) => ({
  title:
    ms > 1500
      ? 'Both checks miss the deadline'
      : ms > 500
        ? 'Only the retrying check passes'
        : 'Both checks pass',
  bars: { 'Saved appears': ms, 'Fixed wait': 500, 'Assertion budget': 1500 },
  unit: ' ms',
  code: "await expect(page.getByRole('status')).toHaveText('Saved', { timeout: 1500 })",
  note: 'The timeline assumes ideal observation. Polling and scheduling add overhead near a real timeout boundary.',
})

const result = preview(
  900, // Saved appears · 100–2000ms
)
console.log(result)
```

**Apply** · Delay the response beyond the fixed wait and compare when each test can finish. Use a locator with an auto-retrying assertion such as toHaveText. Set a meaningful timeout and inspect failures when the state never arrives.

[Lesson](../guides/lab-deployment.md#waiting-for-a-visible-outcome) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/waiting-for-a-visible-outcome) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/waiting-for-a-visible-outcome/SKILL.md) · [↑ Contents](#contents)

## Mocking one browser response

<!-- entry: mocking-one-browser-response -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `mocking-one-browser-response.jsx`

```jsx
export const renderExample = ([s]) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Today at Fern</b>
      <code>{s === 'Unavailable' ? '503' : '200'}</code>
    </div>
    {s === 'Menu' ? (
      <div className="w-card">
        <b>Lemon soup</b>
        <span>Soup of the day</span>
      </div>
    ) : s === 'Empty' ? (
      <p>Today’s menu has yet to be posted.</p>
    ) : (
      <div className="w-inset">
        <b className="w-error">Menu temporarily unavailable</b>
        <span>Try loading the menu again.</span>
      </div>
    )}
    <code>
      GET /api/menu → {s === 'Unavailable' ? 'service error' : s === 'Empty' ? '[]' : '[one dish]'}
    </code>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './mocking-one-browser-response.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Menu"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Response"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Menu","Empty","Unavailable"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch between a populated response, an empty menu and a service error. Register a narrow page.route before navigation. Fulfil it with a realistic status and body and keep a separate test against the actual integration.

[Lesson](../guides/lab-deployment.md#mocking-one-browser-response) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mocking-one-browser-response) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mocking-one-browser-response/SKILL.md) · [↑ Contents](#contents)

## Using an isolated browser context per test

<!-- entry: using-an-isolated-browser-context-per-test -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node using-an-isolated-browser-context-per-test.mjs
```

**File** · `using-an-isolated-browser-context-per-test.mjs`

```js
// Using an isolated browser context per test
const preview = (scope, login) => {
  const seen = scope === 'Same context' && login
  return {
    title: seen ? 'Unexpected signed-in page' : 'Guest welcome visible',
    tree:
      'Context A · ' +
      (login ? 'session present' : 'guest') +
      '\n' +
      (scope === 'Same context'
        ? '└─ Second page shares cookies'
        : 'Context B · independent cookies'),
    check: [['Guest test starts signed out', !seen]],
    note: 'The example uses a session cookie on one origin. Browser isolation alone cannot separate shared records on a server.',
  }
}

const result = preview(
  "Same context", // Second test · Same context / Fresh context
  true, // First test signs in
)
console.log(result)
```

**Apply** · Compare a new tab with a fresh context after the first test signs in. Use the test runner’s isolated page fixture or create separate contexts for distinct users. Keep server-side test records isolated as well.

[Lesson](../guides/lab-deployment.md#using-an-isolated-browser-context-per-test) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-an-isolated-browser-context-per-test) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-an-isolated-browser-context-per-test/SKILL.md) · [↑ Contents](#contents)

## Stabilising visual comparisons

<!-- entry: stabilising-visual-comparisons -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `stabilising-visual-comparisons.jsx`

```jsx
export const renderExample = ([fixed, wrap]) => (
  <div className="w-paper">
    <div className="w-grid">
      {['Baseline', 'Current'].map((x, i) => (
        <div key={x} className="w-card">
          <span className="w-label">{x}</span>
          <b>Order {i === 1 && wrap && <br />}#248</b>
          <span className="w-note">{i === 1 && !fixed ? '09:42' : '09:41'}</span>
        </div>
      ))}
    </div>
    <b>
      {wrap ? 'Inspect title wrapping' : fixed ? 'Stable comparison' : 'Only the clock changed'}
    </b>
    <span className="w-note">
      Use the same clock input for both captures and keep the title visible to the comparison.
    </span>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './stabilising-visual-comparisons.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Fixed clock"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Title wraps"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Freeze the clock and toggle the layout change. Compare the two cards. Use consistent browser settings, fixtures, fonts and time. Mask only unimportant dynamic areas and review each changed baseline against the intended design.

[Lesson](../guides/lab-deployment.md#stabilising-visual-comparisons) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stabilising-visual-comparisons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stabilising-visual-comparisons/SKILL.md) · [↑ Contents](#contents)

## Interpreting browser test retries

<!-- entry: interpreting-browser-test-retries -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node interpreting-browser-test-retries.mjs
```

**File** · `interpreting-browser-test-retries.mjs`

```js
// Interpreting browser test retries
const preview = (n, recover) => {
  const ok = n > 0 && recover
  return {
    title: ok ? 'Flaky · passed on retry' : 'Failed · no successful attempt',
    log: ok
      ? ['Attempt 1 · failed', 'Attempt 2 · passed']
      : Array.from({ length: n + 1 }, (_, i) => 'Attempt ' + (i + 1) + ' · failed'),
    metrics: { Retries: n, Attempts: ok ? 2 : n + 1 },
    note: 'A recovered failure still deserves attention. Use traces from the affected runs to find the unstable condition.',
  }
}

const result = preview(
  1, // Retries allowed · 0–2
  true, // Recovers on second attempt
)
console.log(result)
```

**Apply** · Change the retry allowance and choose whether the test recovers. Track passed, flaky and failed outcomes separately. Capture a trace for a retry and investigate tests that need repeated fresh workers.

[Lesson](../guides/lab-deployment.md#interpreting-browser-test-retries) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-browser-test-retries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-browser-test-retries/SKILL.md) · [↑ Contents](#contents)

## Reading an action trace at failure

<!-- entry: reading-an-action-trace-at-failure -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-an-action-trace-at-failure.mjs
```

**File** · `reading-an-action-trace-at-failure.mjs`

```js
// Reading an action trace at failure
const preview = (m) => {
  const click = m !== 'Button covered',
    ok = m === 'None'
  return {
    title: !click ? 'Inspect actionability' : ok ? 'Confirmation visible' : 'Inspect the response',
    log: [
      'Open editor',
      'Fill title',
      ...(!click
        ? ['Overlay intercepts click']
        : [
            'Click Save',
            ok ? 'Response 200' : 'Response 422',
            ok ? 'Saved appears' : 'Validation message appears',
          ]),
    ],
    metrics: {
      'Request sent': click ? 'Yes' : 'No',
      'Expected confirmation': ok ? 'Seen' : 'Missing',
    },
    note: 'The earliest unexpected event determines which part of the trace to inspect. These events are fictional.',
  }
}

const result = preview(
  "Button covered", // Failure · Button covered / Request rejected / None
)
console.log(result)
```

**Apply** · Change the outcome and inspect the last completed action before the trace stops. Open a locally captured trace, select the failing step and compare before and after snapshots with related network events. Keep trace data private when it includes user details.

[Lesson](../guides/lab-deployment.md#reading-an-action-trace-at-failure) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-an-action-trace-at-failure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-an-action-trace-at-failure/SKILL.md) · [↑ Contents](#contents)

## Configuring browser projects for different devices

<!-- entry: configuring-browser-projects-for-different-devices -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node configuring-browser-projects-for-different-devices.mjs
```

**File** · `configuring-browser-projects-for-different-devices.mjs`

```js
// Configuring browser projects for different devices
const preview = (phone, broken) => ({
  title:
    phone && broken
      ? 'Phone project catches the bug'
      : phone
        ? 'Both projects pass'
        : 'Desktop only',
  table: [
    ['Project', 'Width', 'Result'],
    ['Desktop Chromium', '1280', 'Pass'],
    ...(phone ? [['Phone WebKit', '390', broken ? 'Menu missing' : 'Pass']] : []),
  ],
  note: 'A browser profile emulates selected properties of a device. Real hardware can still differ in performance and input behaviour.',
})

const result = preview(
  false, // Include phone profile
  true, // Menu hidden on phone
)
console.log(result)
```

**Apply** · Enable the small-screen project and toggle the mobile menu defect. Choose browser engines and device profiles for the supported audience. Give projects distinct names and isolate output paths for their snapshots.

[Lesson](../guides/lab-deployment.md#configuring-browser-projects-for-different-devices) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/configuring-browser-projects-for-different-devices) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/configuring-browser-projects-for-different-devices/SKILL.md) · [↑ Contents](#contents)
