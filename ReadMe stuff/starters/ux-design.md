[Handbook](../README.md) · [All starters](README.md)

# User Experience

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## Impeccable

<!-- entry: impeccable -->

**Setup** · Run the source review in a Node.js frontend. Substitute your actual UI directory for src. A rendered review also needs the local page open.

```sh
npx impeccable detect src/
npx impeccable detect --json src/
```

**File** · `checkout-review.json`

```json
{
  "screen": "Checkout",
  "viewport": [360, 780],
  "trigger": "Submit with a declined test payment",
  "observation": "Keyboard focus remains on a disabled button",
  "expected": "The reason and a retry action are reachable",
  "retest": ["Tab from the error", "Correct the entry", "Retry once"]
}
```

**Apply** · Record findings with the same fields as this example. Reproduce the highest-impact issue, patch one cause and rerun the review plus a keyboard test. Treat automated findings as leads that need confirmation.

## UI UX Pro Max

<!-- entry: ui-ux-pro-max -->

**Setup** · Use a compatible coding agent with Node.js. Install the project skill after reviewing the source and test the form in two languages.

```sh
npx skills add nextlevelbuilder/ui-ux-pro-max-skill
npx skills list
```

**File** · `PostalCode.jsx`

```jsx
export default function PostalCode({ label, value, onChange, hint, error }) {
  return <div style={{ maxWidth: '26rem', overflowWrap: 'anywhere' }}>
    <label htmlFor="postal">{label}</label>
    <input id="postal" name="postal" autoComplete="postal-code"
      value={value} onChange={onChange} aria-invalid={Boolean(error)}
      style={{ display: 'block', width: '100%', boxSizing: 'border-box' }}
      aria-describedby={error ? 'format postal-error' : 'format'} />
    <p id="format">{hint}</p>
    <p id="postal-error" role="alert">{error}</p>
  </div>
}
```

**Usage** · `App.jsx`

```jsx
import { useState } from 'react'
import PostalCode from './PostalCode.jsx'

export default function App() {
  const [value, setValue] = useState('')
  const valid = /^\d{5}$/.test(value)
  return <PostalCode label="US ZIP code" hint="Use five digits, e.g. 02110."
    value={value} onChange={e => setValue(e.target.value)}
    error={value && !valid ? 'Enter a five-digit ZIP code.' : ''} />
}
```

**Apply** · Use locale-specific validation and unique IDs when rendering multiple addresses. Keep address fields intact after errors. Check reading order, field associations and wrap at high zoom.

## no-slop-ui

<!-- entry: no-slop-ui -->

**Setup** · Use a compatible project-level coding assistant with Node.js. Scope the review to one high-traffic queue.

```sh
npx skills add LeoStehlik/no-slop-ui --skill no-slop-ui
```

**File** · `QueueRow.jsx`

```jsx
export default function QueueRow({ item, openUrl, onAssign }) {
  return <tr>
    <th scope="row">{item.subject}</th>
    <td>{item.overdue ? 'Overdue' : 'On time'}</td>
    <td>
      <a href={openUrl} aria-label={'Open ' + item.subject}>Open</a>
      {onAssign && <details>
        <summary>More actions for {item.id}</summary>
        <button type="button" onClick={() => onAssign(item.id)}>Assign</button>
      </details>}
    </td>
  </tr>
}
```

**Usage** · `App.jsx`

```jsx
import QueueRow from './QueueRow.jsx'

export default function App() {
  const ticket = { id: '49', subject: 'Missing order', overdue: true }
  return <>
    <table>
      <thead><tr><th>Ticket</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody><QueueRow item={ticket} openUrl="#ticket"
        onAssign={id => alert('Assign ticket ' + id)} /></tbody>
    </table>
    <h2 id="ticket">Ticket 49 · Missing order</h2>
  </>
}
```

**Apply** · Use measured operator tasks to choose the visible action. Preserve filters in the URL, restrict actions by permission and test the return journey from a detail page.

## Animated Tabs

<!-- entry: animated-tabs -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Use only for panels that can appear immediately. For slow data, activate on Enter or Space instead.

```sh
npm ls react react-dom
npm run dev
```

**File** · `ProjectTabs.jsx`

```jsx
import { useId, useRef, useState } from 'react'

export default function ProjectTabs() {
  const id = useId(), refs = useRef([])
  const [active, select] = useState(0)
  const names = ['Overview', 'Files', 'Activity']
  function key(event, i) {
    const n = names.length
    const target = { ArrowLeft: (i+n-1)%n, ArrowRight: (i+1)%n,
                     Home: 0, End: n-1 }[event.key]
    if (!Number.isInteger(target)) return
    event.preventDefault()
    refs.current[target].focus()
  }
  return <>
    <style>{'@media (prefers-reduced-motion:no-preference){.project-tab{transition:border-color .16s}}'}</style>
    <div role="tablist" aria-label="Project">
      {names.map((name, i) => <button className="project-tab" type="button"
        key={name} ref={el => { refs.current[i] = el }}
        id={id+'t'+i} role="tab" aria-selected={active === i}
        tabIndex={active === i ? 0 : -1} aria-controls={id+'p'+i}
        onFocus={() => select(i)} onClick={() => select(i)}
        onKeyDown={event => key(event, i)}
        style={{ borderBottom: '3px solid ' + (active === i ? 'currentColor' : 'transparent') }}>
        {name}</button>)}
    </div>
    {names.map((name, i) => <section key={name} role="tabpanel" id={id+'p'+i}
      hidden={active !== i} tabIndex={0} aria-labelledby={id+'t'+i}>
      {name} content
    </section>)}
  </>
}
```

**Usage** · `App.jsx`

```jsx
import ProjectTabs from './ProjectTabs.jsx'

export default function App() {
  return <main><h1>Project details</h1><ProjectTabs /></main>
}
```

**Apply** · Replace sample content with project panels. Keep only the active tab in the tab order. Verify arrow wrap, Home, End, panel focus and immediate selection when motion is reduced.

## PillBase

<!-- entry: pillbase -->

**Setup** · Serve /guide.html locally. This example uses native disclosures and heading fragments with a small Escape handler.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `guide.html`

```html
<nav aria-label="Installation topics">
  <details>
    <summary>Installation</summary>
    <a href="#setup">Setup</a>
    <a href="#config">Configuration</a>
    <a href="#help">Troubleshooting</a>
  </details>
</nav>
<h2 id="setup" tabindex="-1">Setup</h2>
<h2 id="config" tabindex="-1">Configuration</h2>
<h2 id="help" tabindex="-1">Troubleshooting</h2>
<script>
  const topics = document.querySelector('details')
  topics.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return
    topics.open = false
    topics.querySelector('summary').focus()
  })
  topics.querySelectorAll('a').forEach(link => {
    link.onclick = () => {
      topics.open = false
      document.querySelector(link.hash).focus()
    }
  })
</script>
```

**Apply** · Use a compact pill treatment on the summary and normal links inside. Keep the destination visible below sticky headers and close on Escape without losing focus.

## Interactive hotspots and section links

<!-- entry: interactive-hotspots-and-section-links -->

**Setup** · Place a 3:2 camera illustration named camera.jpg beside /parts.html. Start the local server and adjust the percentage positions to your image.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `parts.html`

```html
<figure style="position:relative;max-width:36rem">
  <img src="camera.jpg" alt="Camera viewed from above" width="900" height="600"
       style="width:100%;height:auto">
  <a href="#dial" style="position:absolute;top:12%;left:65%;background:white;color:black">1 Dial</a>
  <a href="#door" style="position:absolute;top:72%;left:5%;background:white;color:black">2 Door</a>
</figure>
<nav aria-label="Camera parts">
  <a href="#dial">Shutter dial</a>
  <a href="#door">Battery door</a>
</nav>
<h2 id="dial" tabindex="-1">Shutter dial</h2>
<h2 id="door" tabindex="-1">Battery door</h2>
```

**Apply** · Use one set of part IDs for both navigation paths. Make the touch areas generous, preserve the image ratio and ensure the text links work if the image fails.

## Back to top

<!-- entry: back-to-top -->

**Setup** · Serve /policy.html and reach the final link with Tab. Add real policy content between the navigation and the footer.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `policy.html`

```html
<style>
  #title { scroll-margin-top: 4rem }
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth }
  }
</style>
<h1 id="title" tabindex="-1">Return policy</h1>
<nav aria-label="Contents"><a href="#terms">Terms</a></nav>
<main style="min-height:150vh"><h2 id="terms">Terms</h2></main>
<footer><a href="#title">Back to top ↑</a></footer>
```

**Apply** · Prefer an ordinary anchor on a document. If the router owns the hash, focus the heading and scroll it into view without replacing the current route. Check the next Tab and browser history.

## Pointer, touch and keyboard rotation

<!-- entry: pointer-touch-and-keyboard-rotation -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Pass a renderView function that receives degrees and returns the object preview.

```sh
npm ls react react-dom
npm run dev
```

**File** · `Rotation.jsx`

```jsx
import { useState } from 'react'

export default function Rotation({ renderView }) {
  const [angle, set] = useState(0)
  const turn = delta => set(value => (value + delta + 360) % 360)
  return <section aria-label="Product angle" style={{ touchAction: 'pan-y pinch-zoom' }}>
    {renderView(angle)}
    <button type="button" onClick={() => turn(-15)}>Rotate left</button>
    <button type="button" onClick={() => turn(15)}>Rotate right</button>
    <button type="button" onClick={() => set(0)}>Reset view</button>
    <output aria-live="polite">{angle} degrees</output>
  </section>
}
```

**Usage** · `App.jsx`

```jsx
import Rotation from './Rotation.jsx'

export default function App() {
  return <Rotation renderView={angle =>
    <div aria-hidden="true" style={{
      width: 80, margin: 24, fontSize: 48, textAlign: 'center',
      transform: 'rotate(' + angle + 'deg)'
    }}>↑</div>
  } />
}
```

**Apply** · Keep native buttons for keyboard, mouse and touch. If drag is added, update the same angle, release pointer capture on cancel and leave vertical scrolling and pinch zoom available.

## Static fallback and motion preferences

<!-- entry: static-fallback-and-motion-preferences -->

**Setup** · Place still.jpg and a silent rotation.webm in the same folder as /pump.html. Test with reduced motion enabled before loading.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `pump.html`

```html
<figure>
  <video controls muted playsinline preload="none" poster="still.jpg"
         aria-label="Pump cutaway" width="320">
    <source src="rotation.webm" type="video/webm"
            media="(prefers-reduced-motion: no-preference)">
  </video>
  <img hidden src="still.jpg" alt="Cutaway with the inlet above the rotor" width="320">
  <figcaption>Water enters above the rotor and exits to the right.</figcaption>
</figure>
<a href="#rotor">Inspect the rotor</a>
<h2 id="rotor">Rotor</h2>
<script>
  const video = document.querySelector('video')
  function still() {
    video.pause()
    video.hidden = true
    document.querySelector('img').hidden = false
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  if (reduced.matches || video.error) still()
  reduced.onchange = event => { if (event.matches) still() }
  video.addEventListener('error', still, true)
</script>
```

**Apply** · Keep the same labels, controls and notes when motion is disabled. Handle a failed video fetch and a change of system preference during playback. Use a text explanation if both visual assets fail.
