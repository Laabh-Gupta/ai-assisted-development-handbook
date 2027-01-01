[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# Responsive media

## Contents

[Responsive image width candidates](#responsive-image-width-candidates) · [Art direction with picture sources](#art-direction-with-picture-sources) · [Format fallback chains](#format-fallback-chains) · [Pixel density for a canvas](#pixel-density-for-a-canvas) · [Video poster and playback states](#video-poster-and-playback-states) · [User-controlled animation alternatives](#user-controlled-animation-alternatives) · [Image decoding memory estimates](#image-decoding-memory-estimates) · [Preserving a responsive embed ratio](#preserving-a-responsive-embed-ratio)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Responsive image width candidates

<!-- entry: responsive-image-width-candidates -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node responsive-image-width-candidates.mjs
```

**File** · `responsive-image-width-candidates.mjs`

```js
// Responsive image width candidates
const preview = (w, d) => {
  const target = w * d,
    files = [320, 640, 960, 1440],
    pick = files.find((x) => x >= target) || files.at(-1)
  return {
    title: 'Planning estimate · ' + pick + 'w',
    bars: { 'Target pixels': target, 'File width': pick },
    unit: ' px',
    code:
      'sizes="' +
      w +
      'px"\nsrcset="' +
      files.map((n) => 'cover-' + n + '.jpg ' + n + 'w').join(', ') +
      '"',
    note:
      target > pick
        ? 'The largest version falls short by ' + (target - pick) + ' pixels.'
        : 'This model selects the smallest adequate file. Browser caching and data preferences can affect the real choice.',
  }
}

const result = preview(
  360, // Slot · 180–720px
  2, // Density · 1–3×
)
console.log(result)
```

**Apply** · Adjust the displayed width and pixel density. See the smallest candidate that meets the pixel target. Describe real file widths with w descriptors and give an accurate sizes value. Use network tools to check actual browser decisions after deployment.

[Lesson](../guides/lab-frontend.md#responsive-image-width-candidates) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/responsive-image-width-candidates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/responsive-image-width-candidates/SKILL.md) · [↑ Contents](#contents)

## Art direction with picture sources

<!-- entry: art-direction-with-picture-sources -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `art-direction-with-picture-sources.jsx`

```jsx
export const renderExample = ([w]) => {
  const small = w < 360
  return (
    <div className="w-stack" style={{ width: w }}>
      <svg
        viewBox={small ? '0 0 200 210' : '0 0 410 155'}
        style={{ background: '#fdce8a', borderRadius: 12 }}
        role="img"
        aria-label="Bike day with two wheels"
      >
        <g
          transform={small ? 'translate(15 0)' : 'translate(10 0)'}
          fill="none"
          stroke="#2a3d3d"
          strokeWidth="5"
        >
          <circle cx="43" cy="88" r="33" />
          <circle cx="130" cy="88" r="33" />
          <path d="M43 88L69 42 88 88H43M88 88L115 42H69M130 88L110 28H125" />
        </g>
        <text
          x={small ? 19 : 190}
          y={small ? 174 : 90}
          fontFamily="Georgia"
          fontWeight="bold"
          fontSize="36"
          fill="#6e2518"
        >
          Bike day
        </text>
      </svg>
      <span className="w-card w-mono">{small ? 'compact.svg' : 'wide.svg'} · breakpoint 360px</span>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './art-direction-with-picture-sources.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([440])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Preview"} <input type="range" min={220} max={600} step={20} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Change the canvas width and inspect where the lettering goes on the compact design. Provide media-specific source elements before an img fallback inside picture. Use one alternative text that describes the meaning shared by the variants.

[Lesson](../guides/lab-frontend.md#art-direction-with-picture-sources) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/art-direction-with-picture-sources) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/art-direction-with-picture-sources/SKILL.md) · [↑ Contents](#contents)

## Format fallback chains

<!-- entry: format-fallback-chains -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node format-fallback-chains.mjs
```

**File** · `format-fallback-chains.mjs`

```js
// Format fallback chains
const preview = (a, w) => {
  const chosen = a ? 'AVIF' : w ? 'WebP' : 'JPEG'
  return {
    title: 'Selected source · ' + chosen,
    log: [
      a ? 'AVIF accepted' : 'AVIF skipped',
      ...(!a ? [w ? 'WebP accepted' : 'WebP skipped'] : []),
      ...(!a && !w ? ['Use JPEG fallback'] : []),
    ],
    code: '<picture>\n  <source type="image/avif" srcset="pot.avif">\n  <source type="image/webp" srcset="pot.webp">\n  <img src="pot.jpg" alt="Green clay pot">\n</picture>',
    note: 'Order matters. This exercise assumes working URLs and models declared format support.',
  }
}

const result = preview(
  false, // AVIF supported
  true, // WebP supported
)
console.log(result)
```

**Apply** · Change which formats the simulated browser supports and follow the first acceptable source. List correctly typed picture sources in preference order and provide a broadly supported img fallback. Verify real files and MIME types.

[Lesson](../guides/lab-frontend.md#format-fallback-chains) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/format-fallback-chains) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/format-fallback-chains/SKILL.md) · [↑ Contents](#contents)

## Pixel density for a canvas

<!-- entry: pixel-density-for-a-canvas -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `pixel-density-for-a-canvas.jsx`

```jsx
export const renderExample = ([d, enabled]) => {
  const size = 144,
    scale = enabled ? d : 1
  return (
    <div className="w-paper" style={{ alignItems: 'center' }}>
      <canvas
        aria-label="Compass pointing northeast"
        role="img"
        width={size * scale}
        height={size * scale}
        style={{ width: size, aspectRatio: '1' }}
        ref={(node) => {
          const c = node?.getContext('2d')
          if (!c) return
          c.setTransform(scale, 0, 0, scale, 0, 0)
          c.clearRect(0, 0, 144, 144)
          c.strokeStyle = '#21364d'
          c.beginPath()
          c.arc(72, 72, 61, 0, 2 * Math.PI)
          c.stroke()
          c.fillStyle = '#a93a23'
          c.beginPath()
          c.moveTo(102, 28)
          c.lineTo(62, 66)
          c.lineTo(82, 78)
          c.fill()
          c.fillStyle = '#223850'
          c.beginPath()
          c.moveTo(42, 116)
          c.lineTo(62, 66)
          c.lineTo(82, 78)
          c.fill()
          c.fillText('N', 68, 25)
        }}
      />
      <span>144 CSS px · {size * scale} bitmap px</span>
      <code>Target {144 * d} px</code>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './pixel-density-for-a-canvas.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([2,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Device scale"} <input type="range" min={1} max={3} step={0.5} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Scale bitmap"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Change the simulated density and compare the size of the backing bitmap with the displayed compass. Set the backing dimensions to rounded CSS dimensions times devicePixelRatio. Reset the transform after resizing and draw in CSS coordinates.

[Lesson](../guides/lab-frontend.md#pixel-density-for-a-canvas) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pixel-density-for-a-canvas) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pixel-density-for-a-canvas/SKILL.md) · [↑ Contents](#contents)

## Video poster and playback states

<!-- entry: video-poster-and-playback-states -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `video-poster-and-playback-states.jsx`

```jsx
export const renderExample = ([state], set) => (
  <div className="w-paper">
    <b>Wind and waves · state preview</b>
    <div
      style={{
        aspectRatio: '16/9',
        display: 'grid',
        placeItems: 'center',
        background:
          state === 'Playing'
            ? 'repeating-radial-gradient(ellipse at bottom,#97cbd5 0 10%,#417597 11% 16%)'
            : 'linear-gradient(#f6ce99 0 46%,#397991 46% 100%)',
        borderRadius: 10,
      }}
    >
      {state === 'Poster' ? (
        <button onClick={() => set(0, 'Waiting')}>▶ Play preview</button>
      ) : (
        <span className="w-chip">
          {state === 'Waiting'
            ? 'Waiting for video'
            : state === 'Error'
              ? 'Video unavailable'
              : 'First video frame'}
        </span>
      )}
    </div>
    {state === 'Error' && (
      <details>
        <summary>Read transcript</summary>Watch the flags to see which way the wind is blowing.
      </details>
    )}
    <small>Illustrated state changes · no video request</small>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './video-poster-and-playback-states.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Poster"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Event"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Poster","Waiting","Playing","Error"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose a media event and compare the preview with the available recovery action. Use a poster URL and native controls on the real video. Keep loading, playing and error states tied to media events and retain a fallback link.

[Lesson](../guides/lab-frontend.md#video-poster-and-playback-states) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/video-poster-and-playback-states) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/video-poster-and-playback-states/SKILL.md) · [↑ Contents](#contents)

## User-controlled animation alternatives

<!-- entry: user-controlled-animation-alternatives -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `user-controlled-animation-alternatives.jsx`

```jsx
export const renderExample = ([pref, pause], set) => {
  const still = pref === 'Reduce' || pause
  return (
    <div className="w-paper">
      <style>
        {
          '@keyframes hbWind{to{stroke-dashoffset:-32}}@media(prefers-reduced-motion:reduce){.w-scene .hb-wind{animation:none!important}}'
        }
      </style>
      <b>Wind from the west → east</b>
      <svg viewBox="0 0 260 96" aria-label="Air flows to the right" role="img">
        {[22, 48, 74].map((y, i) => (
          <g key={i} stroke="var(--wc)" strokeWidth="4" fill="none">
            <path
              d={'M15 ' + y + 'H236'}
              className="hb-wind"
              strokeDasharray={still ? 'none' : '22 10'}
              style={{ animation: still ? 'none' : 'hbWind 1.5s linear infinite' }}
            />
            <path d={'M224 ' + (y - 9) + 'l13 9 -13 9'} />
          </g>
        ))}
      </svg>
      <button aria-pressed={pause} disabled={pref === 'Reduce'} onClick={() => set(1, !pause)}>
        {pref === 'Reduce' ? 'Still image' : pause ? 'Resume' : 'Pause'}
      </button>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './user-controlled-animation-alternatives.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Reduce",false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Preference"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Reduce","Allow"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Pause"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Compare the simulated system preference and the manual pause action. Use prefers-reduced-motion in the media source choice or CSS. Provide a separate pause control even when the system allows motion.

[Lesson](../guides/lab-frontend.md#user-controlled-animation-alternatives) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/user-controlled-animation-alternatives) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/user-controlled-animation-alternatives/SKILL.md) · [↑ Contents](#contents)

## Image decoding memory estimates

<!-- entry: image-decoding-memory-estimates -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node image-decoding-memory-estimates.mjs
```

**File** · `image-decoding-memory-estimates.mjs`

```js
// Image decoding memory estimates
const preview = (w, n) => {
  const h = (w * 3) / 4,
    mib = (w * h * 4) / 1048576
  return {
    title: w + ' × ' + h + ' pixels per slide',
    bars: {
      'One full slide': +mib.toFixed(2),
      'All full size': +(mib * n).toFixed(2),
      'All at half dimensions': +((mib * n) / 4).toFixed(2),
    },
    unit: ' MiB',
    note: 'This model assumes one four-byte pixel buffer per image. Compression, browser optimisations and extra copies change real measurements.',
  }
}

const result = preview(
  3200, // Width · 800–4800px
  3, // Slides ready · 1–8
)
console.log(result)
```

**Apply** · Change photo width and the number of slides kept decoded. Compare a smaller version. Multiply decoded pixel dimensions by four for a basic eight-bit RGBA estimate. Include concurrently decoded images and leave room for extra buffers.

[Lesson](../guides/lab-frontend.md#image-decoding-memory-estimates) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/image-decoding-memory-estimates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/image-decoding-memory-estimates/SKILL.md) · [↑ Contents](#contents)

## Preserving a responsive embed ratio

<!-- entry: preserving-a-responsive-embed-ratio -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `preserving-a-responsive-embed-ratio.jsx`

```jsx
export const renderExample = ([shape, width]) => {
  const [w, h] = shape.split(' by ').map(Number)
  return (
    <div className="w-paper" style={{ alignItems: 'center' }}>
      <div
        style={{
          aspectRatio: w + '/' + h,
          width,
          maxWidth: '100%',
          display: 'grid',
          placeItems: 'center',
          background: '#213646',
          color: 'white',
          borderRadius: 8,
        }}
      >
        <span>
          ▶ {w} : {h}
        </span>
      </div>
      <span className="w-note">
        At {width}px wide · {Math.round((width * h) / w)}px high
      </span>
      <code>
        aspect-ratio: {w} / {h}
      </code>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './preserving-a-responsive-embed-ratio.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["16 by 9",260])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Shape"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["16 by 9","4 by 3","9 by 16"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Column"} <input type="range" min={140} max={360} step={20} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Change the column and source shape. Check the resulting frame height. Give a wrapper aspect-ratio, then set the embedded frame to the wrapper’s full width and height. Supply a useful frame title and review third-party access separately.

[Lesson](../guides/lab-frontend.md#preserving-a-responsive-embed-ratio) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-a-responsive-embed-ratio) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-a-responsive-embed-ratio/SKILL.md) · [↑ Contents](#contents)
