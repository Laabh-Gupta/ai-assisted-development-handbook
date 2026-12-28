[Handbook](../README.md) · [All starters](README.md)

# Production Rules · Interface Quality and User Experience

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## UX-01. Show a meaningful loading state

<!-- entry: ux-01 -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route.

```sh
npm ls react react-dom
npm run dev
```

**File** · `ProjectList.jsx`

```jsx
export default function ProjectList({ rows = [], pending, error, retry }) {
  const status = error ? 'Projects could not be loaded.'
    : pending ? (rows.length ? 'Updating projects…' : 'Loading projects…')
    : rows.length ? '' : 'No projects yet.'
  return (
    <section aria-label="Projects">
      <div role="status" style={{ minHeight: '1.5em' }}>{status}</div>
      {error && <button type="button" onClick={retry}>Retry</button>}
      <ul aria-busy={pending}>
        {pending && !rows.length && !error &&
          <li aria-hidden="true" style={{ height: '5rem', background: '#8882' }} />}
        {rows.map(row => <li key={row.id}>{row.name}</li>)}
      </ul>
    </section>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useState } from 'react'
import ProjectList from './ProjectList.jsx'

export default function App() {
  const [error, setError] = useState(true)
  return <ProjectList error={error} retry={() => setError(false)}
    rows={error ? [] : [{ id: '1', name: 'Spring release' }]} />
}
```

**Apply** · Map these props to the existing query state. Keep the status region mounted, clear the last error on retry and keep cached rows during refresh. Verify the initial announcement with a screen reader.

**Recovery** · If announcements repeat or placeholders linger, keep a single text status and the existing results while disabling the skeleton.

## UX-02. Make optimistic updates reversible

<!-- entry: ux-02 -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Pass in a save function that resolves to the stored boolean or rejects.

```sh
npm ls react react-dom
npm run dev
```

**File** · `Bookmark.jsx`

```jsx
import { useRef, useState } from 'react'

export default function Bookmark({ initial = false, save }) {
  const [on, setOn] = useState(initial)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState(false)
  const lock = useRef(false)
  async function toggle() {
    if (lock.current) return
    lock.current = true
    setPending(true)
    setError(false)
    setOn(!on)
    try {
      setOn(await save(!on))
    } catch {
      setOn(on)
      setError(true)
    } finally {
      lock.current = false
      setPending(false)
    }
  }
  return <>
    <button type="button" aria-pressed={on} aria-disabled={pending}
            onClick={toggle}>Bookmark</button>
    <span role="status">{pending ? 'Saving…' : error ? 'Save failed. Try again.' : ''}</span>
  </>
}
```

**Usage** · `App.jsx`

```jsx
import Bookmark from './Bookmark.jsx'

export default function App() {
  async function save(next) {
    await new Promise(resolve => setTimeout(resolve, 600))
    // Throw an error here to check the rollback.
    return next
  }
  return <Bookmark save={save} />
}
```

**Apply** · Serialize writes per item or use versioned responses. Key the component by item ID. If a timeout leaves the write uncertain, reconcile with the server before retry.

**Recovery** · If displayed and persisted states diverge, refetch the record and switch to confirmation-first rendering until ordering is fixed.

## UX-03. Prevent unexpected layout shifts

<!-- entry: ux-03 -->

**Setup** · Serve this file as /delivery.html beside a 1200 × 800 fixture called parcel.jpg. Use browser throttling to observe the two delayed updates.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `delivery.html`

```html
<article style="max-width:24rem">
  <img width="1200" height="800" alt="Brown parcel" src="parcel.jpg"
       style="width:100%;height:auto">
  <p id="eta" role="status" style="min-height:3em;line-height:1.5"></p>
  <button type="button">Buy</button>
</article>
<script>
  const eta = document.querySelector('#eta')
  const buy = document.querySelector('button')
  const before = buy.getBoundingClientRect().top
  setTimeout(() => {
    eta.textContent = 'Estimated delivery on Thursday'
    console.log('Movement in px', buy.getBoundingClientRect().top - before)
  }, 1250)
</script>
```

**Apply** · Reserve space using real aspect ratios and the longest common delivery label. Do not cap the height of translated copy. Capture layout-shift entries in addition to button movement.

**Recovery** · If copy clips, release restrictive heights first. Restore the previous layout with correctly sized image placeholders and rerun the delayed-load check.

## UX-04. Make layouts responsive and readable at zoom

<!-- entry: ux-04 -->

**Setup** · Use a local browser at /invoice.html. Increase zoom and substitute the longest labels in your product.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `invoice.html`

```html
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  .fields {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:1rem}
  label {overflow-wrap:anywhere}
  input {display:block;width:100%;box-sizing:border-box;min-width:0}
  .lines {overflow-x:auto}
  table {min-width:36rem}
</style>
<div class="fields">
  <label>Billing contact<input autocomplete="name"></label>
  <label>Invoice reference<input></label>
</div>
<div class="lines" role="region" aria-label="Line items" tabindex="0">
  <table>
    <tr><th>Item</th><th>Quantity</th><th>Amount</th></tr>
    <tr><td>Paper</td><td>2</td><td>$14.00</td></tr>
  </table>
</div>
<p>Total $14.00</p>
```

**Apply** · Follow DOM order, allow wrapping and keep horizontal overflow local to genuinely two-dimensional information. Confirm inputs and the final action fit at 400% zoom.

**Recovery** · If zoom hides actions, remove the fixed width or sticky overlay and return to the single-column flow. Never disable user scaling.

## UX-05. Explain empty states and recovery

<!-- entry: ux-05 -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Render this after loading finishes with no visible rows.

```sh
npm ls react react-dom
npm run dev
```

**File** · `EmptyProjects.jsx`

```jsx
export default function EmptyProjects({ canView, canCreate, failed, filter,
                                         clear, retry, create }) {
  if (!canView) return <p>Ask a workspace owner for access.</p>
  const [message, label, action] = failed
    ? ['Could not load projects.', 'Retry', retry]
    : filter?.trim()
      ? ['No matching projects.', 'Clear filters', clear]
      : ['No projects yet.', 'Create project', canCreate ? create : null]
  return <section aria-label="Projects">
    <p role="status">{message}</p>
    {action && <button type="button" onClick={action}>{label}</button>}
  </section>
}
```

**Usage** · `App.jsx`

```jsx
import { useState } from 'react'
import EmptyProjects from './EmptyProjects.jsx'

export default function App() {
  const [filter, setFilter] = useState('unmatched')
  return <EmptyProjects canView canCreate filter={filter}
    clear={() => setFilter('')} create={() => alert('New project')} />
}
```

**Apply** · Check access before exposing names, counts or controls. Bind retry to the current query and clear to the filter state only. Keep all server-side checks in place.

**Recovery** · If a recovery action is invalid, hide that action and retain the explanation and previous filters. Review the permission mapping.

## UX-06. Use purposeful page transitions

<!-- entry: ux-06 -->

**Setup** · Serve this file as /details.html. Compare normal motion and reduced motion with the browser’s accessibility emulation.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `details.html`

```html
<style>
  @media (prefers-reduced-motion: no-preference) {
    dialog[open] { animation: enter 150ms ease-out }
    @keyframes enter { from { opacity: 0; transform: translateY(6px) } }
  }
</style>
<button id="open" type="button">View order 42</button>
<dialog aria-labelledby="title">
  <h2 id="title">Order 42</h2>
  <form method="dialog"><button autofocus>Close</button></form>
</dialog>
<script>
  const panel = document.querySelector('dialog')
  const trigger = document.querySelector('#open')
  trigger.onclick = () => panel.showModal()
  panel.onclose = () => trigger.focus()
</script>
```

**Apply** · Keep navigation independent of animation completion. For a URL-backed detail, open and close from the router and test history traversal. Restore focus to a surviving control if a row disappears.

**Recovery** · If focus, history or reduced motion breaks, remove the keyframes. Keep the working dialog and routing behaviour.
