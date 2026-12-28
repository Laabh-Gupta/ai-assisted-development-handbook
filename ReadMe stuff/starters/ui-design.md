[Handbook](../README.md) · [All starters](README.md)

# UI Design

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## 21st Design Skill

<!-- entry: 21st-design-skill -->

**Setup** · Use Node.js and a compatible coding assistant. Review the upstream skill before choosing your project and agent in the installer.

```sh
npx skills add 21st-dev/skill
npx skills list
```

**File** · `selector-brief.json`

```json
{
  "task": "Find a country in a list of 200 names",
  "compare": ["native select", "searchable combobox", "dialog picker"],
  "widths": [320, 768, 1280],
  "labels": ["Spain", "Saint Vincent and the Grenadines", "Côte d’Ivoire"],
  "states": ["no matches", "one match", "selection cleared"],
  "report": ["source", "license", "keyboard steps", "extra packages"]
}
```

**Apply** · Use the brief to shortlist three documented options, including a native baseline. Show the trade-offs, identify the import path and integrate the chosen control only after selection. If the catalogue is unavailable, label local prototypes clearly.

## design-anti-slop

<!-- entry: design-anti-slop -->

**Setup** · Run in a project with Node.js and a supported coding assistant. Review the proposed local installation before accepting it.

```sh
npx skills add prathameshagrawal/design-anti-slop --skill design-anti-slop
```

**File** · `OrderStatus.jsx`

```jsx
export default function OrderStatus({ delayed, eta, trackingUrl, children }) {
  return <main>
    <p>Order status</p>
    <h1>{delayed ? 'Your delivery is delayed' : 'Your delivery is on its way'}</h1>
    <p>{eta ? 'Expected ' + eta : 'We are confirming the new date.'}</p>
    {trackingUrl && <a href={trackingUrl}>Track parcel</a>}
    <details>
      <summary>Purchase history</summary>
      {children}
    </details>
  </main>
}
```

**Usage** · `App.jsx`

```jsx
import OrderStatus from './OrderStatus.jsx'

export default function App() {
  return <OrderStatus delayed eta="Thursday" trackingUrl="#tracking">
    <p id="tracking">Parcel 502 · Left the warehouse on Tuesday.</p>
  </OrderStatus>
}
```

**Apply** · Map the first question, next decision and supporting evidence before laying out the page. Replace the sample component with the project’s primitives and test delayed and missing dates.

## Taste Skill

<!-- entry: taste-skill -->

**Setup** · In a Node.js project, install the frontend design skill for your coding assistant. Apply the CSS to a dashboard containing an appointment and a weekly summary.

```sh
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
```

**File** · `appointments.css`

```css
.appointments {
  display: grid;
  gap: clamp(1rem, 3vw, 2.5rem);
  align-items: start;
  max-width: 72rem;
  margin-inline: auto;
}
.appointments h1 {
  font: 550 clamp(2rem, 5vw, 4rem)/1.05 Georgia, serif;
  overflow-wrap: anywhere;
}
.appointments time { font-variant-numeric: tabular-nums }
@media (min-width: 52rem) {
  .appointments { grid-template-columns: minmax(0, 2fr) minmax(14rem, 1fr) }
}
```

**Apply** · Use the next appointment as the dominant block and weekly totals as the second. Render both with actual label lengths at phone and desktop widths, then explain the spacing and type decisions.

## no-slop-design

<!-- entry: no-slop-design -->

**Setup** · These commands target Claude Code. Review the marketplace and plugin before installing. The design brief below also works by itself with another assistant.

```sh
claude plugin marketplace add agshinrajabov/no-slop-design
claude plugin install no-slop-design@no-slop-design
```

**File** · `bookshop-board.json`

```json
{
  "page": "Book detail",
  "references": [
    { "subject": "date stamp", "borrow": "small uppercase edition date" },
    { "subject": "catalogue card", "borrow": "aligned book metadata" },
    { "subject": "magazine spread", "borrow": "two-line serif title" }
  ],
  "palette": { "paper": "#faf3df", "ink": "#292016", "accent": "#843516" },
  "testTitle": "A Field Guide to the Birds of the Western Coast"
}
```

**Apply** · Use approved imagery for the board. Annotate one transferable decision per reference and get agreement on a direction before coding. Render the same book with a long title and an unavailable edition.

## Hallmark

<!-- entry: hallmark -->

**Setup** · Install at project scope with Node.js. Apply a data-style attribute of editorial or technical to the same rental page.

```sh
npx skills add Nutlope/hallmark
```

**File** · `rental-themes.css`

```css
[data-style="editorial"] {
  --surface: #fffaf0;
  --ink: #352819;
  --display: Georgia, serif;
  --radius: 2px;
}
[data-style="technical"] {
  --surface: #142127;
  --ink: #e6f7fa;
  --display: system-ui, sans-serif;
  --radius: 12px;
}
[data-style] { color: var(--ink); background: var(--surface) }
[data-style] h1 { font-family: var(--display) }
[data-style] img { border-radius: var(--radius) }
.rate { font-variant-numeric: tabular-nums }
```

**Apply** · Compare both themes with identical product imagery, price, deposit and call to action. Scope the winning tokens to the existing theme system and check contrast on every interactive state.

## Agent Elements

<!-- entry: agent-elements -->

**Setup** · In a React app configured for shadcn, review the registry changes and confirm the generated import alias. Use a simulated response first.

```sh
npx shadcn@latest add https://agent-elements.21st.dev/r/agent-chat.json
npm run dev
```

**File** · `SupportConversation.tsx`

```tsx
import { AgentChat } from '@/components/agent-elements/agent-chat'
import type { ComponentProps } from 'react'

type ChatProps = ComponentProps<typeof AgentChat>
export function SupportConversation(props: ChatProps) {
  return (
    <section aria-label="Support messages">
      <p role="status">
        {props.status === 'streaming' ? 'Receiving a reply…' : ''}
      </p>
      <AgentChat {...props} />
    </section>
  )
}
```

**Apply** · Connect the installed component’s message, status, send and stop props to the existing conversation controller. Retain drafts on interruption, keep server credentials outside the UI and deduplicate retries by message ID.

## affectUI

<!-- entry: affectui -->

**Setup** · In a shadcn React app, inspect the generated change-summary component. The code below prepares its values and can run independently with Node.js.

```sh
npx shadcn@latest add https://www.affectui.com/r/change-summary-clean.json
node usage.mjs
```

**File** · `usage.mjs`

```js
export function usage(current, previous) {
  if (!Number.isFinite(previous)) return { current, label: current + ' GB' }
  const delta = current - previous
  const change = delta === 0 ? 'unchanged'
    : Math.abs(delta) + (delta > 0 ? ' GB more' : ' GB less')
  return {
    current, previous, delta,
    percent: previous === 0 ? null : 100 * delta / previous,
    label: current + ' GB, ' + change
  }
}
console.log(usage(81, 72), usage(81, 0), usage(81))
```

**Apply** · Map these display values to the installed component’s actual props. Present the change as text and confirm the direction is understandable without colour. Never imply a percentage increase from zero.

## AI Input

<!-- entry: ai-input -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Pass a send function that resolves on success or rejects on failure. Type “fail” in the demo to test the error state.

```sh
npm ls react react-dom
npm run dev
```

**File** · `MessageBox.jsx`

```jsx
import { useState } from 'react'

export default function MessageBox({ send }) {
  const [draft, edit] = useState('')
  const [status, set] = useState('')
  const busy = status === 'Sending…'
  async function submit(event) {
    event.preventDefault()
    if (busy || !draft.trim()) return
    set('Sending…')
    try {
      await send(draft.trim())
      edit('')
      set('Message sent')
    } catch {
      set('Could not send. Please try again.')
    }
  }
  return <form onSubmit={submit}>
    <label>Message
      <textarea rows={3} readOnly={busy} value={draft}
        style={{ width: '100%', fieldSizing: 'content', maxHeight: '12rem' }}
        onChange={e => edit(e.target.value)} />
    </label>
    <button disabled={busy || !draft.trim()}>Send</button>
    <div role="status">{status}</div>
  </form>
}
```

**Usage** · `App.jsx`

```jsx
import { useState } from 'react'
import MessageBox from './MessageBox.jsx'

export default function App() {
  const [last, setLast] = useState('')
  async function send(text) {
    await new Promise(resolve => setTimeout(resolve, 400))
    if (text === 'fail') throw new Error('Simulated failure')
    setLast(text)
  }
  return <>
    <MessageBox send={send} />
    <p>Last message in this local demo · {last || 'None'}</p>
  </>
}
```

**Apply** · Keep Enter available for a newline. Add a measured-height fallback if the target browser lacks field-sizing, and ensure long content scrolls after the height limit. Simulate a rejected send before wiring the API.

## Live Waveform

<!-- entry: live-waveform -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Supply amplitudes from 0 to 1, or use the included sample. The component never requests microphone access.

```sh
npm ls react react-dom
npm run dev
```

**File** · `Waveform.jsx`

```jsx
export default function Waveform({ levels = [0, .2, .7, .4, 1, .2], state = 'Paused' }) {
  return <figure>
    <svg viewBox="0 0 120 40" width="240" aria-hidden="true">
      {levels.slice(-20).map((value, i) => {
        const height = Math.max(1, Math.min(38, value * 38))
        return <rect key={i} x={6 * i} y={20 - height / 2} width="4"
                     height={height} rx="2" fill="currentColor" />
      })}
    </svg>
    <figcaption role="status">{state}</figcaption>
  </figure>
}
```

**Usage** · `App.jsx`

```jsx
import Waveform from './Waveform.jsx'

export default function App() {
  return <Waveform levels={[0.1, 0.4, 1, 0.75, 0.4, 0.05]} state="Paused" />
}
```

**Apply** · Connect to the existing audio meter only after an explicit recording action. Freeze samples on pause, release tracks on stop and announce state changes rather than every sample. Keep a timer visible for silence or reduced motion.

## Activity Heatmap

<!-- entry: activity-heatmap -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. The fixture uses dates already grouped in one reporting time zone.

```sh
npm ls react react-dom
npm run dev
```

**File** · `Activity.jsx`

```jsx
import { useState } from 'react'

export default function Activity({ days = [
  ['2026-04-01', 0], ['2026-04-02', 7], ['2026-04-03', null]
] }) {
  const [label, setLabel] = useState('Choose a day')
  return <section aria-label="Tickets closed">
    {days.map(([day, count]) => {
      const text = day + ' · ' + (count == null ? 'No data' : count + ' closed')
      const bg = count == null ? '#fffefa' : count > 5 ? '#206d54' : '#d7ede2'
      return <button type="button" key={day} aria-label={text}
        onClick={() => setLabel(text)} onFocus={() => setLabel(text)}
        style={{ background: bg, color: count > 5 ? 'white' : '#143625',
          border: '1px solid #678', minWidth: 40, height: 40 }}>
        {count ?? '—'}
      </button>
    })}
    <p role="status">{label}</p>
  </section>
}
```

**Usage** · `App.jsx`

```jsx
import Activity from './Activity.jsx'

export default function App() {
  const days = [
    ['2026-04-01', 0], ['2026-04-02', 3],
    ['2026-04-03', 9], ['2026-04-04', null]
  ]
  return <Activity days={days} />
}
```

**Apply** · Define the reporting time zone before bucketing events. Label thresholds and supply a table for a long history. Keep a missing day distinguishable from a genuine zero, including in dark mode.

## Skills Progress Dashboard

<!-- entry: skills-progress-dashboard -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Use a null value for a skill that has not been measured.

```sh
npm ls react react-dom
npm run dev
```

**File** · `Scorecard.jsx`

```jsx
const scores = { Accuracy: 96, Punctuation: 84, Capitalisation: 89 }
export default function Scorecard({ values = scores, speed = 51 }) {
  return <section aria-label="Typing report">
    <p>Speed · {speed} words per minute</p>
    {Object.entries(values).map(([label, value]) => (
      <div key={label}>
        <strong>{label}</strong>{' '}
        {Number.isFinite(value) && value >= 0 && value <= 100
          ? <><meter aria-label={label} min="0" max="100" value={value} /> {value}%</>
          : <span>Unavailable</span>}
      </div>
    ))}
  </section>
}
```

**Usage** · `App.jsx`

```jsx
import Scorecard from './Scorecard.jsx'

export default function App() {
  return <Scorecard speed={54}
    values={{ Accuracy: 93, Punctuation: 81, Spelling: null }} />
}
```

**Apply** · Use one scale for measured percentages. Keep speed outside the comparison, preserve a zero score and explain how missing or invalid observations are handled.

## Progress Ring

<!-- entry: progress-ring -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Use the slider to move the ring. Omit total to test an unknown length.

```sh
npm ls react react-dom
npm run dev
```

**File** · `ProgressRing.jsx`

```jsx
export default function ProgressRing({ read = 0, total }) {
  const known = Number.isFinite(total) && total > 0
  const count = Number.isFinite(read) ? Math.max(0, read) : 0
  const pct = known ? Math.min(100, 100 * count / total) : undefined
  const format = n => n.toLocaleString('en')
  const text = known ? format(count) + ' of ' + format(total) + ' rows read' : 'Reading rows…'
  return <div role="progressbar" aria-label="Rows read"
              aria-valuenow={pct} aria-valuetext={text}>
    <svg width="90" height="90" viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="8">
        <circle cx="50" cy="50" r="42" opacity=".15" />
        <circle cx="50" cy="50" r="42" pathLength="100"
          strokeDasharray={(pct ?? 24) + ' 100'} transform="rotate(-90 50 50)" />
      </g>
    </svg>
    <span>{text}</span>
  </div>
}
```

**Usage** · `App.jsx`

```jsx
import { useState } from 'react'
import ProgressRing from './ProgressRing.jsx'

export default function App() {
  const [read, setRead] = useState(750)
  return <>
    <ProgressRing read={read} total={1000} />
    <label>Rows read
      <input type="range" min="0" max="1000" value={read}
        onChange={e => setRead(e.target.valueAsNumber)} />
    </label>
  </>
}
```

**Apply** · Read counts from the import job. Omit a numeric value for indeterminate progress and handle an empty file as a separate finished state. Keep actual import success distinct from rows read.

## GlowCard

<!-- entry: glowcard -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Render the component with a real template URL and a short name. The native link retains browser focus and touch behaviour.

```sh
npm ls react react-dom
npm run dev
```

**File** · `TemplateCard.jsx`

```jsx
export default function TemplateCard({ href, name }) {
  function highlight(event) {
    if (event.pointerType !== 'mouse' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const card = event.currentTarget
    const box = card.getBoundingClientRect()
    const point = (event.clientX - box.left) + 'px ' + (event.clientY - box.top) + 'px'
    card.style.backgroundImage =
      'radial-gradient(140px at ' + point + ', #6085ff30, transparent)'
  }
  return <a href={href} onPointerMove={highlight}
    onPointerLeave={event => { event.currentTarget.style.backgroundImage = '' }}
    style={{ display: 'block', padding: '2rem', border: '1px solid', outlineOffset: 4 }}>
    {name}
  </a>
}
```

**Usage** · `App.jsx`

```jsx
import TemplateCard from './TemplateCard.jsx'

export default function App() {
  return <>
    <TemplateCard name="Invoice" href="#invoice" />
    <section id="invoice"><h2>Invoice template</h2></section>
  </>
}
```

**Apply** · Apply the decorative layer to an existing link. Retain a high-contrast focus-visible outline, avoid pointer capture and verify the link with touch, keyboard and motion disabled.
