[Handbook](../README.md) · [All starters](README.md)

# Frontend & Motion

These original examples use sample data. Save the file or place the fragment as described before running its commands. Review dependencies in an isolated development project.

## HTML

<!-- entry: html -->

**Setup** · Save the file as /shipping.html and serve it locally. Use fictional entries only. The form has no live destination.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `shipping.html`

```html
<!doctype html>
<html lang="en">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Shipping</title>
<form>
  <fieldset>
    <legend>Delivery speed</legend>
    <label><input type="radio" name="speed" value="standard" checked>Standard</label>
    <label><input type="radio" name="speed" value="express">Express</label>
  </fieldset>
  <label for="street">Street address</label>
  <input id="street" name="street" autocomplete="street-address" required>
  <label for="postal">Postcode</label>
  <input id="postal" name="postal" autocomplete="postal-code"
         aria-describedby="example" required>
  <small id="example">For example, SW1A 1AA</small>
  <button>Review delivery</button>
</form>
<script>document.querySelector('form').onsubmit = e => e.preventDefault()</script>
</html>
```

**Apply** · Use native groups, labels and autofill tokens. Add locale-specific guidance, link the submit event to the existing review step and preserve field values on errors.

## CSS

<!-- entry: css -->

**Setup** · In a scratch folder with a gallery page, link gallery.css. Add the class filters to a button row and gallery to the product list.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `gallery.css`

```css
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
}
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: clamp(.75rem, 2vw, 1.5rem);
}
.gallery > * { min-width: 0; overflow-wrap: anywhere }
.gallery img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover }
.filters button:focus-visible { outline: 3px solid currentColor; outline-offset: 3px }
```

**Apply** · Use fluid columns for the product list and a wrapping row for the filters. Test an unbroken product name, slow image loading and enough filters for two lines.

## React.js

<!-- entry: reactjs -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. The sample stores money in integer cents.

```sh
npm ls react react-dom
npm run dev
```

**File** · `Basket.jsx`

```jsx
import { useState } from 'react'

export default function Basket() {
  const [items, update] = useState([{ id: 7, name: 'Mug', cents: 750, count: 2 }])
  const total = items.reduce((sum, row) => sum + row.cents * row.count, 0)
  return <>
    {items.map(item => <div key={item.id}>
      {item.name} × {item.count}
      <button type="button" onClick={() =>
        update(rows => rows.filter(row => row.id !== item.id))}>
        Remove {item.name}
      </button>
    </div>)}
    <output>Subtotal ${(total / 100).toFixed(2)}</output>
  </>
}
```

**Usage** · `App.jsx`

```jsx
import Basket from './Basket.jsx'

export default function App() {
  return <main><h1>Your basket</h1><Basket /></main>
}
```

**Apply** · Keep quantities in one source of state and derive totals each render. Add increment and decrement actions, a zero-item state and a locale-aware money formatter. Revalidate prices on the server before checkout.

## Vite

<!-- entry: vite -->

**Setup** · Merge this setting into the existing Vite config. Run after the project dependencies are installed. Inspect the subdirectory URL shown by the preview server.

```sh
npm run build
npm run preview -- --base=/handbook/
```

**File** · `vite.config.js`

```js
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: { assetsInlineLimit: 0 }
})
```

**Apply** · Preserve existing plugins. Check imported assets and lazy chunks under both the root and a subdirectory. For history routes configure the actual mount point and host rewrites, or use hash routing for static hosts.

## Tailwind CSS

<!-- entry: tailwind-css -->

**Setup** · In a Vite app using Tailwind CSS v4, register the @tailwindcss/vite plugin and import tailwindcss in your main stylesheet. Then render these button variants.

```sh
npm install tailwindcss @tailwindcss/vite
npm run dev
```

**File** · `Action.jsx`

```jsx
const tone = {
  primary: 'bg-blue-700 text-white hover:bg-blue-800',
  quiet: 'bg-white text-slate-900 hover:bg-slate-100',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}
export default function Action({ variant = 'primary', children, ...rest }) {
  const colors = Object.hasOwn(tone, variant) ? tone[variant] : tone.primary
  return <button type="button" {...rest}
    className={'rounded-lg px-4 py-2 focus-visible:outline-2 disabled:opacity-60 ' + colors}>
    {children}
  </button>
}
```

**Usage** · `App.jsx`

```jsx
import { useState } from 'react'
import Action from './Action.jsx'

export default function App() {
  const [status, setStatus] = useState('Draft')
  return <>
    <Action onClick={() => setStatus('Saved')}>Save</Action>
    <Action variant="quiet" onClick={() => setStatus('Draft')}>Reset</Action>
    <Action variant="danger" disabled>Delete</Action>
    <p role="status">{status}</p>
  </>
}
```

**Apply** · Map each design token to complete utility names. Verify hover, focus, disabled and destructive states in a production build. Keep any existing Tailwind integration compatible with its installed major version.

## Streamlit

<!-- entry: streamlit -->

**Setup** · Activate an isolated Python environment. Test with a synthetic CSV or the built-in fixture. The server binds to the local machine.

```sh
python -m pip install streamlit pandas
python -m streamlit run report.py --server.address 127.0.0.1
```

**File** · `report.py`

```python
import pandas as pd
import streamlit as st

source = st.file_uploader("Upload example sales", type="csv")
data = pd.read_csv(source) if source else pd.DataFrame({
    "region": ["North", "South", "North"], "units": [4, 7, 8]})
if not {"region", "units"} <= set(data):
    st.error("Include region and units columns.")
    st.stop()
region = st.selectbox("Region", sorted(data.region.dropna().unique()), key="region")
rows = data[data.region == region]
st.dataframe(rows)
if st.checkbox("Show chart"):
    st.bar_chart(rows["units"])
st.download_button("Download view", rows.to_csv(index=False), "view.csv")
```

**Apply** · Validate size, numeric columns, empty rows and safe spreadsheet exports. Verify the same filtered DataFrame drives the preview, chart and download across reruns.

## Emil Kowalski’s skills

<!-- entry: emil-kowalskis-skills -->

**Setup** · Install the relevant motion skills at project scope. Attach this CSS to a panel controlled by the open state of its trigger.

```sh
npx skills add emilkowalski/skills
npx skills list
```

**File** · `filters.css`

```css
.filter-panel {
  opacity: 0;
  transform: translateY(-4px);
  visibility: hidden;
}
.filter-panel[data-open="true"] {
  opacity: 1;
  transform: translateY(0);
  visibility: visible;
}
@media (prefers-reduced-motion: no-preference) {
  .filter-panel {
    transition: opacity 150ms ease-out, transform 150ms ease-out, visibility 150ms;
  }
}
```

**Apply** · Use the interaction brief to review entry, exit and reversal. Make the closed panel inert immediately, update aria-expanded, support Escape and restore focus to the trigger before hiding a focused child.

## NeuralBackground

<!-- entry: neuralbackground -->

**Setup** · Save as /dots.html and serve locally. The canvas is a decorative layer with a bounded drawing area.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `dots.html`

```html
<canvas width="420" height="180" aria-hidden="true" style="max-width:100%;pointer-events:none"></canvas>
<script>
  const canvas = document.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let frame
  function draw(ms) {
    ctx.clearRect(0, 0, 420, 180)
    ctx.fillStyle = '#6483cb'
    for (let x = 10; x < 420; x += 15) {
      for (let y = 15; y < 175; y += 15) {
        ctx.fillRect(x, y + 5 * Math.sin(ms / 900 + x / 40 + y), 2, 2)
      }
    }
    if (!reduce.matches && ms < 4000) frame = requestAnimationFrame(t => draw(t - start))
  }
  const start = performance.now()
  if (ctx) {
    reduce.onchange = () => { cancelAnimationFrame(frame); draw(4000) }
    draw(0)
  }
</script>
```

**Apply** · Keep a static first frame and render text above an opaque surface. Pause offscreen work, clean up listeners on unmount and measure frame time on a low-powered device.

## MagneticCursor

<!-- entry: magneticcursor -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Supply an onNext callback. Only the decorative arrow moves.

```sh
npm ls react react-dom
npm run dev
```

**File** · `NextPhoto.jsx`

```jsx
export default function NextPhoto({ onNext }) {
  function move(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const offset = (event.clientX - rect.left) / rect.width - .5
    el.style.setProperty('--offset', offset * 8 + 'px')
  }
  return <button type="button" onClick={onNext} onPointerMove={move}
    onPointerLeave={e => e.currentTarget.style.removeProperty('--offset')}>
    Next <span aria-hidden="true" style={{ display: 'inline-block',
      transform: 'translateX(var(--offset, 0px))' }}>→</span>
  </button>
}
```

**Usage** · `App.jsx`

```jsx
import { useState } from 'react'
import NextPhoto from './NextPhoto.jsx'

export default function App() {
  const [index, setIndex] = useState(0)
  return <>
    <p aria-live="polite">Photo {index + 1} of 4</p>
    <NextPhoto onNext={() => setIndex(i => (i + 1) % 4)} />
  </>
}
```

**Apply** · Leave the native cursor, hit area and keyboard outline fixed. Limit the effect to precise pointers. Verify that touch scrolling and clicks at both edges still work.

## RainingLetters

<!-- entry: rainingletters -->

**Setup** · Serve /festival.html. Edit the visible title and keep the animated layer out of the accessibility tree.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `festival.html`

```html
<h1>Bit Festival <span aria-hidden="true">0101</span></h1>
<style>
  h1 { position: relative; isolation: isolate }
  h1 span { display: none }
  @media (prefers-reduced-motion: no-preference) {
    h1 span {
      display: inline-block; position: absolute; inset: 0;
      z-index: -1; pointer-events: none; color: currentColor;
      animation: fall 750ms ease-out both;
    }
    @keyframes fall {
      from { transform: translateY(-1em); opacity: .15 }
      to { transform: translateY(.5em); opacity: 0 }
    }
  }
</style>
```

**Apply** · Render the title as readable HTML from first paint. Animate decorative characters once, reserve heading height and leave the page legible if CSS animation is disabled.

## Lime scanning animation

<!-- entry: lime-scanning-animation -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Place an approved photograph at /sculpture.jpg or pass a local asset URL.

```sh
npm ls react react-dom
npm run dev
```

**File** · `Scan.jsx`

```jsx
import { useRef } from 'react'
export default function Scan({ src = '/sculpture.jpg' }) {
  const line = useRef(null)
  function sweep() {
    line.current.getAnimations().forEach(effect => effect.cancel())
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    line.current.animate([{ top: '0%' }, { top: '100%' }], { duration: 800 })
  }
  return <figure>
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <img src={src} alt="Sculpture with raised ridges" style={{ width: '100%' }} />
      <span ref={line} aria-hidden="true" style={{ position: 'absolute',
        top: '-4px', left: 0, width: '100%', height: 3, background: '#b0f248' }} />
    </div>
    <button type="button" onClick={sweep}>Highlight ridges</button>
    <figcaption>Three raised ridges run down the left side.</figcaption>
  </figure>
}
```

**Usage** · `App.jsx`

```jsx
import Scan from './Scan.jsx'

export default function App() {
  return <Scan src="/sculpture.jpg" />
}
```

**Apply** · Use a user-initiated sweep on a bounded surface. For reduced motion provide a static highlight or equivalent annotation. Keep the explanation visible when the asset fails.

## 3D head modeling

<!-- entry: 3d-head-modeling -->

**Setup** · Use Blender with its command-line launcher available. Work on a copy of your own scene named study.blend. The read-only script measures meshes, including applied modifier results.

```sh
blender -b study.blend --python-exit-code 1 --python inspect_mesh.py
```

**File** · `inspect_mesh.py`

```python
import bpy
graph = bpy.context.evaluated_depsgraph_get()
for obj in bpy.context.scene.objects:
    if obj.type != "MESH":
        continue
    evaluated = obj.evaluated_get(graph)
    mesh = evaluated.to_mesh()
    try:
        mesh.calc_loop_triangles()
        print(obj.name, len(mesh.vertices), "vertices",
              len(mesh.loop_triangles), "triangles")
    finally:
        evaluated.to_mesh_clear()
```

**Apply** · Use only consented references in a private Blender project. Align landmarks in front and side views, check the profile from a held-out angle and compare triangle counts and silhouette before and after simplification. Export the approved mesh only.

## Spline

<!-- entry: spline -->

**Setup** · Use an existing React app and a local scene exported from Spline. Supply a poster image and a scene URL you are permitted to serve.

```sh
npm install @splinetool/react-spline @splinetool/runtime
npm run dev
```

**File** · `Lamp.jsx`

```jsx
import { lazy, Suspense, useState } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

export default function Lamp({ scene, poster }) {
  const [interactive, toggle] = useState(false)
  const still = <img width="320" src={poster} alt="Adjustable desk lamp" />
  return <figure>
    <button type="button" aria-pressed={interactive} onClick={() => toggle(!interactive)}>
      Interactive view
    </button>
    <div style={{ height: 320 }}>
      {interactive
        ? <Suspense fallback={still}><Spline scene={scene} /></Suspense>
        : still}
    </div>
    <figcaption>The lamp head tilts independently of the base.</figcaption>
  </figure>
}
```

**Usage** · `App.jsx`

```jsx
import Lamp from './Lamp.jsx'

export default function App() {
  // Serve both files from the app's public directory.
  return <Lamp scene="/lamp.splinecode" poster="/lamp.jpg" />
}
```

**Apply** · Add a local error boundary that falls back to the poster when loading fails. Compare first paint and interaction cost on a phone. Keep price and checkout outside the 3D region.

## Three.js and React Three Fiber

<!-- entry: threejs-and-react-three-fiber -->

**Setup** · Use a compatible React project. Match the React Three Fiber major to your React major. The sample uses a tube as a stand-in for a frame part.

```sh
npm install three @react-three/fiber
npm run dev
```

**File** · `FramePreview.jsx`

```jsx
import { Canvas } from '@react-three/fiber'
import { useState } from 'react'

export default function FramePreview() {
  const [paint, setPaint] = useState('teal')
  return <>
    <label>Frame colour
      <select value={paint} onChange={e => setPaint(e.target.value)}>
        <option>teal</option><option>coral</option>
      </select>
    </label>
    <div style={{ height: 240 }}>
      <Canvas frameloop="demand" camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[2, 3, 4]} intensity={2} />
        <mesh rotation={[0, 0, -0.8]}>
          <cylinderGeometry args={[0.16, 0.16, 3, 32]} />
          <meshStandardMaterial color={paint} />
        </mesh>
      </Canvas>
    </div>
  </>
}
```

**Usage** · `App.jsx`

```jsx
import FramePreview from './FramePreview.jsx'

export default function App() {
  return <main><h1>Frame finish</h1><FramePreview /></main>
}
```

**Apply** · Replace the primitive with a named mesh from your own asset. Change only material state. Preserve the camera, bound render work, dispose unmanaged resources and provide an image fallback.

## Alternative hero concepts

<!-- entry: alternative-hero-concepts -->

**Setup** · Use Python to serve /concepts.html alongside three original images. Switch between them using the selector.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `concepts.html`

```html
<main>
  <h1>Keep your team’s services online</h1>
  <a href="#plans">Compare hosting plans</a>
  <figure>
    <img width="480" height="270" style="max-width:100%;height:auto"
         alt="" src="network.webp">
  </figure>
  <label>Composition
    <select>
      <option value="network.webp">Network</option>
      <option value="rack.webp">Rack</option>
      <option value="dashboard.webp">Dashboard</option>
    </select>
  </label>
  <h2 id="plans">Hosting plans</h2>
</main>
<script>
  document.querySelector('select').onchange = event => {
    document.querySelector('img').src = event.target.value
  }
</script>
```

**Apply** · Use identical headline, call to action and image bounds in every version. Randomize which concept each participant sees first. Record their product description and the time to first useful action.

## Multi-photo face reconstruction

<!-- entry: multi-photo-face-reconstruction -->

**Setup** · Use Python 3 on a private synthetic sculpture dataset. The script checks a view manifest only and never uploads photographs.

```sh
python check_views.py
```

**File** · `check_views.py`

```python
views = [
    ("bust-left", -45, "fit"),
    ("bust-front", 0, "fit"),
    ("bust-right", 45, "fit"),
    ("bust-quarter", 25, "review"),
]
fit = {name for name, _, split in views if split == "fit"}
review = {name for name, _, split in views if split == "review"}
assert review and fit.isdisjoint(review)
angles = [angle for _, angle, split in views if split == "fit"]
assert min(angles) < 0 < max(angles)
print("Fitting views", len(fit), "independent views", len(review))
```

**Apply** · Plan overlapping views for an approved object. Reserve at least one independent angle. Compare a render with that view and mark unobserved regions as uncertain. Keep reference photos, metadata and working files out of public output.

## Display modes

<!-- entry: display-modes -->

**Setup** · Use a React app with Three.js and React Three Fiber. Mount this component inside the existing Canvas with a shared geometry and a lit scene.

```sh
npm ls three @react-three/fiber
npm run dev
```

**File** · `InspectMesh.jsx`

```jsx
export default function InspectMesh({ geometry, mode = 'solid' }) {
  return <group>
    {mode === 'points'
      ? <points geometry={geometry}>
          <pointsMaterial size={0.025} color="#508cbe" />
        </points>
      : <mesh geometry={geometry}>
          <meshStandardMaterial color="#508cbe" wireframe={mode === 'wireframe'} />
        </mesh>}
  </group>
}
```

**Usage** · `App.jsx`

```jsx
import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { SphereGeometry } from 'three'
import InspectMesh from './InspectMesh.jsx'

export default function App() {
  const [mode, setMode] = useState('solid')
  const [geometry] = useState(() => new SphereGeometry(1, 24, 16))
  useEffect(() => () => geometry.dispose(), [geometry])
  return <>
    <label>Display <select value={mode} onChange={e => setMode(e.target.value)}>
      <option>solid</option><option>wireframe</option><option>points</option>
    </select></label>
    <div style={{ height: 260 }}>
      <Canvas frameloop="demand" camera={{ position: [0, 0, 3] }}>
        <ambientLight intensity={2} />
        <InspectMesh mode={mode} geometry={geometry} />
      </Canvas>
    </div>
  </>
}
```

**Apply** · Place mode controls outside the canvas. Keep transform, camera and geometry ownership stable, dispose shared resources at the owner boundary and release materials when switching modes. Announce the selected mode.

## Illustrated avatar

<!-- entry: illustrated-avatar -->

**Setup** · Save this original SVG beside a local test page. Open /owl.svg and compare it at 24 and 128 pixels.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `owl.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-labelledby="owl">
  <title id="owl">Owl guide</title>
  <circle cx="32" cy="32" r="31" fill="#f8dfab"/>
  <path fill="#21314d" d="M12 12 25 18H39L52 12V34a20 20 0 0 1-40 0Z"/>
  <g fill="#fff9e9">
    <circle cx="24" cy="30" r="8"/><circle cx="40" cy="30" r="8"/>
  </g>
  <g fill="#21314d">
    <circle cx="25" cy="30" r="3"/><circle cx="39" cy="30" r="3"/>
  </g>
  <path fill="#eb9935" d="M28 39h8l-4 6Z"/>
</svg>
```

**Apply** · Use the silhouette and two eyes as the minimum readable features. Check a monochrome variant. When the guide is a control, name its action and treat an adjacent decorative image as decorative.

## Floating avatar

<!-- entry: floating-avatar -->

**Setup** · Link guide.css on a local page containing a guide image and a note input inside the same lesson region. Start the local server and focus the input.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**File** · `guide.css`

```css
.lesson .guide {
  width: clamp(2rem, 6vw, 4rem);
  pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  .lesson:not(:focus-within) .guide {
    animation: hover-guide 2s ease-in-out 2;
  }
  @keyframes hover-guide {
    0%, 100% { transform: translateY(0) }
    50% { transform: translateY(-4px) }
  }
}
```

**Apply** · Keep the guide in normal flow and stop the motion on focus. Disable replay once the user has started editing. Check keyboard clearance, zoom and reduced motion.

## Scroll to dock

<!-- entry: scroll-to-dock -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Render a single Help link inside a long lesson on a page without an overflowing ancestor.

```sh
npm ls react react-dom
npm run dev
```

**File** · `Dock.jsx`

```jsx
import { useEffect, useRef, useState } from 'react'

export default function Dock({ children }) {
  const marker = useRef(null)
  const [compact, set] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      set(!entry.isIntersecting && entry.boundingClientRect.top < 0))
    observer.observe(marker.current)
    return () => observer.disconnect()
  }, [])
  return <section>
    <div ref={marker} style={{ height: 1 }} />
    <div style={{ position: 'sticky', top: 0, height: 64, background: 'Canvas' }}>
      <a href="#help" style={{ fontSize: compact ? '1rem' : '1.5rem' }}>Help</a>
    </div>
    {children}
    <h2 id="help">Help</h2>
  </section>
}
```

**Usage** · `App.jsx`

```jsx
import Dock from './Dock.jsx'

export default function App() {
  return <Dock>
    <article style={{ minHeight: '180vh' }}>
      <h1>Lesson one</h1>
      <p>Scroll down to watch the Help link change size.</p>
    </article>
  </Dock>
}
```

**Apply** · Reserve the toolbar height in both states and observe a separate marker. Keep one link and one focus target. Add an anchor offset, test scroll reversal and disconnect the observer on unmount.

## Magnetic avatar toggle

<!-- entry: magnetic-avatar-toggle -->

**Setup** · Use an existing React project with a dev script. Save this component and render it on a local test route. Supply an avatar image URL. The toggle uses a native button and a labelled region.

```sh
npm ls react react-dom
npm run dev
```

**File** · `AccountPanel.jsx`

```jsx
import { useId, useRef, useState } from 'react'
export default function AccountPanel({ src, children }) {
  const id = useId(), trigger = useRef(null)
  const [open, set] = useState(false)
  return <div onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      set(false)
      trigger.current.focus()
    }
  }}>
    <style>{'@media (hover:hover) and (prefers-reduced-motion:no-preference){.portrait:hover img{transform:rotate(4deg)}}'}</style>
    <button type="button" className="portrait" ref={trigger} aria-expanded={open}
      aria-controls={id} onClick={() => set(!open)}>
      <img src={src} alt="" width="36" height="36" /> Preferences
    </button>
    <section id={id} hidden={!open} aria-label="Preferences">{children}</section>
  </div>
}
```

**Usage** · `App.jsx`

```jsx
import AccountPanel from './AccountPanel.jsx'

export default function App() {
  // Put a sample avatar in public/avatar.jpg.
  return <AccountPanel src="/avatar.jpg">
    <p>Local demo account</p>
    <button type="button" onClick={() => alert('Settings')}>Settings</button>
  </AccountPanel>
}
```

**Apply** · Move only the portrait inside its fixed button. Preserve the focus outline, check keyboard and touch activation and prevent hidden controls from receiving focus.
