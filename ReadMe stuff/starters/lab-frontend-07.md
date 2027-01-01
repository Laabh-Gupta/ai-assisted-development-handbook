[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# Browser events

## Contents

[Handling nested clicks with delegation](#handling-nested-clicks-with-delegation) · [Capture and bubble event order](#capture-and-bubble-event-order) · [Preventing native form navigation](#preventing-native-form-navigation) · [Tracking a pointer outside its handle](#tracking-a-pointer-outside-its-handle) · [Composition-safe text events](#composition-safe-text-events) · [Distinguishing keyboard repeat events](#distinguishing-keyboard-repeat-events) · [Cleaning up event listeners](#cleaning-up-event-listeners) · [Settling asynchronous responses in order](#settling-asynchronous-responses-in-order)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Handling nested clicks with delegation

<!-- entry: handling-nested-clicks-with-delegation -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `handling-nested-clicks-with-delegation.jsx`

```jsx
export const renderExample = ([bin, origin], set) => (
  <div className="w-paper">
    <b>Return bins</b>
    <div
      className="w-row"
      onClick={(e) => {
        const btn = e.target.closest('button[data-bin]')
        if (!btn || !e.currentTarget.contains(btn)) return
        set(0, btn.dataset.bin)
        set(1, e.target === btn ? 'Button' : 'Symbol')
      }}
    >
      {['Red', 'Green', 'Blue'].map((b) => (
        <button key={b} data-bin={b}>
          <span style={{ fontSize: 23 }} aria-hidden="true">
            ↩
          </span>{' '}
          {b}
        </button>
      ))}
    </div>
    <output className="w-inset">
      {origin} → button → {bin} bin
    </output>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './handling-nested-clicks-with-delegation.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Red","Button"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Last bin"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Red","Green","Blue"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Origin"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["Button","Symbol"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Click a symbol inside a button, then its text. Compare the raw target and resolved bin. Use closest on the event target and check that the matched control belongs to the current list. Keep the event on a meaningful button for keyboard support.

[Lesson](../guides/lab-frontend.md#handling-nested-clicks-with-delegation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-nested-clicks-with-delegation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-nested-clicks-with-delegation/SKILL.md) · [↑ Contents](#contents)

## Capture and bubble event order

<!-- entry: capture-and-bubble-event-order -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `capture-and-bubble-event-order.jsx`

```jsx
export const renderExample = ([stop, trace], set) => (
  <div className="w-paper">
    <div
      className="w-card"
      onClickCapture={() => set(1, 'Board capture')}
      onClick={() => set(1, (t) => t + ' → Board bubble')}
    >
      <button
        onClick={(e) => {
          set(1, (t) => t + ' → Tile action')
          if (stop) e.stopPropagation()
        }}
      >
        Click tile · {stop ? 'stop' : 'continue'}
      </button>
    </div>
    <output>{trace || 'Press the tile to record a click.'}</output>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './capture-and-bubble-event-order.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([false,""])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Stop at target"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Trace"} <input value={values[1]} maxLength={96} onChange={e => set(1, e.target.value)} /></label>
    </main>
  )
}
```

**Apply** · Run the click with and without propagation stopped at the action. Inspect the trace. Add a capture listener on the outer region and a normal listener on its action. Avoid using propagation control where a clearer control structure works.

[Lesson](../guides/lab-frontend.md#capture-and-bubble-event-order) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/capture-and-bubble-event-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/capture-and-bubble-event-order/SKILL.md) · [↑ Contents](#contents)

## Preventing native form navigation

<!-- entry: preventing-native-form-navigation -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `preventing-native-form-navigation.jsx`

```jsx
export const renderExample = ([weight, submitted], set) => {
  const valid = /^[1-9]$/.test(weight)
  return (
    <form
      className="w-paper"
      onSubmit={(e) => {
        e.preventDefault()
        set(1, e.defaultPrevented)
      }}
    >
      <label>
        Pumpkins · kilograms
        <input
          type="text"
          pattern="[1-9]"
          inputMode="numeric"
          maxLength={2}
          title="Use one whole number from 1 to 9"
          required
          value={weight}
          onChange={(e) => {
            set(0, e.target.value)
            set(1, false)
          }}
        />
      </label>
      <button type="submit">Make label</button>
      <output className={!valid ? 'w-error' : submitted ? 'w-ok' : 'w-inset'}>
        {!valid ? (
          'Enter one whole number from 1 to 9.'
        ) : submitted ? (
          <>
            <b>Farm stall · {Number(weight) * 1000} grams</b>
            <div className="w-mono">defaultPrevented = true</div>
          </>
        ) : (
          'Ready to calculate · press Enter'
        )}
      </output>
    </form>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './preventing-native-form-navigation.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["3",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Weight in kg"} <input value={values[0]} maxLength={96} onChange={e => set(0, e.target.value)} /></label>
      <label>{"Preview submitted state"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Change the weight, press Enter inside the field and inspect the defaultPrevented value. Handle submit on the form, call preventDefault before asynchronous work and use the submitted field values. Do not rely only on button clicks.

[Lesson](../guides/lab-frontend.md#preventing-native-form-navigation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preventing-native-form-navigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preventing-native-form-navigation/SKILL.md) · [↑ Contents](#contents)

## Tracking a pointer outside its handle

<!-- entry: tracking-a-pointer-outside-its-handle -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `tracking-a-pointer-outside-its-handle.jsx`

```jsx
export const renderExample = ([capture, value], set) => (
  <div className="w-paper">
    <b>Desk mixer · {value}%</b>
    <div
      style={{
        position: 'relative',
        height: 16,
        background: 'var(--wt)',
        borderRadius: 14,
        margin: 16,
      }}
    >
      <button
        aria-label="Channel handle"
        style={{
          position: 'absolute',
          left: value + '%',
          top: '50%',
          transform: 'translate(-50%,-50%)',
          background: 'var(--wc)',
          padding: 0,
          width: 32,
          touchAction: 'none',
          color: 'white',
        }}
        onPointerDown={(e) => {
          if (capture) e.currentTarget.setPointerCapture(e.pointerId)
          else if (e.currentTarget.hasPointerCapture(e.pointerId))
            e.currentTarget.releasePointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!(e.buttons & 1)) return
          const b = e.currentTarget.parentElement.getBoundingClientRect()
          set(1, Math.round(Math.max(0, Math.min(100, ((e.clientX - b.left) * 100) / b.width))))
        }}
        onClick={(e) => {
          if (e.detail === 0) set(1, (v) => Math.min(100, v + 1))
        }}
      >
        ↔
      </button>
    </div>
    <small>{capture ? 'Pointer captured during drag' : 'Only moves over the thumb'}</small>
    <label>
      Keyboard control
      <input type="range" value={value} onChange={(e) => set(1, Number(e.target.value))} />
    </label>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './tracking-a-pointer-outside-its-handle.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,42])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Capture"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Level"} <input type="range" min={0} max={100} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Drag the handle above the track without releasing. Compare movement with capture enabled and disabled. Set pointer capture on pointerdown. Use the track bounds to clamp values, handle pointer cancellation and provide a native keyboard alternative.

[Lesson](../guides/lab-frontend.md#tracking-a-pointer-outside-its-handle) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-a-pointer-outside-its-handle) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-a-pointer-outside-its-handle/SKILL.md) · [↑ Contents](#contents)

## Composition-safe text events

<!-- entry: composition-safe-text-events -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node composition-safe-text-events.mjs
```

**File** · `composition-safe-text-events.mjs`

```js
// Composition-safe text events
const preview = (phase, key) => {
  const active = phase === 'Composing',
    submit = !active && key === 'Enter'
  return {
    title: submit ? 'Add word' : 'Keep editing',
    trail: ['compositionstart', active ? 'yama' : '山', ...(active ? [] : ['compositionend']), key],
    metrics: { isComposing: String(active), 'Added entries': Number(submit) },
    note: active
      ? 'Enter may confirm the input method choice. Let the keyboard finish.'
      : 'The input method has finished. A separate Enter can now submit.',
  }
}

const result = preview(
  "Composing", // Phase · Composing / Committed
  "Enter", // Key · Enter / Letter
)
console.log(result)
```

**Apply** · Step through composing and committed text, then compare the effect of Enter. Track compositionstart and compositionend, and check isComposing before treating a key as a command. Test with a real input method in supported browsers.

[Lesson](../guides/lab-frontend.md#composition-safe-text-events) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/composition-safe-text-events) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/composition-safe-text-events/SKILL.md) · [↑ Contents](#contents)

## Distinguishing keyboard repeat events

<!-- entry: distinguishing-keyboard-repeat-events -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distinguishing-keyboard-repeat-events.mjs
```

**File** · `distinguishing-keyboard-repeat-events.mjs`

```js
// Distinguishing keyboard repeat events
const preview = (n, cmd) => {
  const single = cmd === 'Toggle grid'
  return {
    title: single ? 'Grid switched on' : 'Cursor at column ' + (2 + n),
    tokens: [
      'Initial',
      ...Array.from({ length: n }, (_, i) => (single ? 'Skip ' + (i + 1) : 'Move ' + (i + 1))),
    ],
    metrics: { 'Keydown events': 1 + n, 'Accepted actions': single ? 1 : 1 + n },
    note: 'The cursor begins in column one. Ignore repeats only for commands intended to fire once per press.',
  }
}

const result = preview(
  4, // Repeated events · 0–8
  "Toggle grid", // Command · Toggle grid / Move right
)
console.log(result)
```

**Apply** · Change the command and simulated repeat count, then compare the accepted event total. Inspect KeyboardEvent.repeat for one-shot commands. Keep continuous commands separate and handle events only while the control has focus.

[Lesson](../guides/lab-frontend.md#distinguishing-keyboard-repeat-events) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-keyboard-repeat-events) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-keyboard-repeat-events/SKILL.md) · [↑ Contents](#contents)

## Cleaning up event listeners

<!-- entry: cleaning-up-event-listeners -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node cleaning-up-event-listeners.mjs
```

**File** · `cleaning-up-event-listeners.mjs`

```js
// Cleaning up event listeners
const preview = (n, clean, open) => {
  const live = clean ? Number(open) : n
  return {
    title: live + (live === 1 ? ' resize callback' : ' resize callbacks'),
    bars: { Registered: n, Removed: clean ? n - Number(open) : 0, Active: live },
    code: 'const scope = new AbortController()\nwindow.addEventListener("resize", resizeChart, { signal: scope.signal })\n// On unmount\nscope.abort()',
    note: 'Each visit registers a fresh function. Cleanup removes the earlier ones when their panels close.',
  }
}

const result = preview(
  4, // Visits · 1–8
  true, // Cleanup enabled
  true, // Last panel open
)
console.log(result)
```

**Apply** · Increase the number of visits and compare callbacks from one resize event. Remove the same function with matching capture settings or attach listeners to an AbortController and abort it during cleanup. Verify mount and unmount cycles.

[Lesson](../guides/lab-frontend.md#cleaning-up-event-listeners) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cleaning-up-event-listeners) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cleaning-up-event-listeners/SKILL.md) · [↑ Contents](#contents)

## Settling asynchronous responses in order

<!-- entry: settling-asynchronous-responses-in-order -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node settling-asynchronous-responses-in-order.mjs
```

**File** · `settling-asynchronous-responses-in-order.mjs`

```js
// Settling asynchronous responses in order
const preview = (a, b, guard) => {
  const events = [
    ['Port', a],
    ['Hill', 50 + b],
  ].sort((x, y) => x[1] - y[1])
  return {
    title: 'Visible forecast · ' + (guard ? 'Hill' : events.at(-1)[0]),
    log: [
      '0 ms · request Port',
      '50 ms · request Hill',
      ...events.map(
        ([city, t]) => t + ' ms · ' + city + (guard && city === 'Port' ? ' ignored' : ' displayed'),
      ),
    ],
    note: 'Hill is the current selection. Compare response identity before changing the screen, even if Port finishes last.',
  }
}

const result = preview(
  600, // First duration · 50–800ms
  150, // Second duration · 50–800ms
  true, // Latest only
)
console.log(result)
```

**Apply** · Slow down the first lookup and switch the latest-request guard off and on. Give each request an incrementing identity, ignore outdated results and cancel unnecessary work where supported. Apply the same check to loading and error state.

[Lesson](../guides/lab-frontend.md#settling-asynchronous-responses-in-order) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/settling-asynchronous-responses-in-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/settling-asynchronous-responses-in-order/SKILL.md) · [↑ Contents](#contents)
