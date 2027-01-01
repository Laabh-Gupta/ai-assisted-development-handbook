[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# File processing and streams

## Contents

[Bounded memory for streamed exports](#bounded-memory-for-streamed-exports) · [Respecting writable stream backpressure](#respecting-writable-stream-backpressure) · [Keeping partial lines between chunks](#keeping-partial-lines-between-chunks) · [Incremental Unicode decoding](#incremental-unicode-decoding) · [Escaping delimited export fields](#escaping-delimited-export-fields) · [Publishing complete files atomically](#publishing-complete-files-atomically) · [Stopping work after a client disconnects](#stopping-work-after-a-client-disconnects) · [Streaming records as newline-delimited JSON](#streaming-records-as-newline-delimited-json)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Bounded memory for streamed exports

<!-- entry: bounded-memory-for-streamed-exports -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node bounded-memory-for-streamed-exports.mjs
```

**File** · `bounded-memory-for-streamed-exports.mjs`

```js
// Bounded memory for streamed exports
const preview = (n, batch) => ({
  title: Math.ceil(n / batch) + ' batches to write',
  bars: { 'All rows': n, 'Two buffers': 2 * Math.min(n, batch) },
  unit: ' KiB',
  note: 'Each encoded row is one KiB in this simplified model. It includes two batch buffers and excludes driver and runtime overhead.',
})

const result = preview(
  8000, // Rows · 1000–20000
  400, // Batch · 100–1000
)
console.log(result)
```

**Apply** · Increase the file size and compare the illustrative working set of buffering and streaming. Read a bounded page, encode it incrementally and wait for downstream capacity before fetching more. Measure actual heap and native buffers with realistic rows.

[Lesson](../guides/lab-backend.md#bounded-memory-for-streamed-exports) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bounded-memory-for-streamed-exports) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bounded-memory-for-streamed-exports/SKILL.md) · [↑ Contents](#contents)

## Respecting writable stream backpressure

<!-- entry: respecting-writable-stream-backpressure -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node respecting-writable-stream-backpressure.mjs
```

**File** · `respecting-writable-stream-backpressure.mjs`

```js
// Respecting writable stream backpressure
const preview = (rate, wait) => {
  let q = 0,
    paused = false
  const sizes = []
  for (let i = 0; i < 8; i++) {
    if (!paused) q += 10
    if (wait && q >= 15) paused = true
    q = Math.max(0, q - rate)
    if (q === 0) paused = false
    sizes.push(q)
  }
  return {
    title: q + ' blocks waiting after eight ticks',
    series: sizes,
    code: 'if (!destination.write(chunk)) {\n  // pause until drain or failure\n}',
    note:
      'The sample high-water mark is 15 blocks. A write can cross that threshold. Each tick drains up to ' +
      rate +
      ' blocks.',
  }
}

const result = preview(
  4, // Drain per tick · 2–10
  true, // Respect signal
)
console.log(result)
```

**Apply** · Reduce the drain rate and compare a producer that waits with one that ignores the signal. Use the standard pipeline utility or stop writing when write returns false. Wait for drain and handle errors, cancellation and closure as well as success.

[Lesson](../guides/lab-backend.md#respecting-writable-stream-backpressure) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/respecting-writable-stream-backpressure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/respecting-writable-stream-backpressure/SKILL.md) · [↑ Contents](#contents)

## Keeping partial lines between chunks

<!-- entry: keeping-partial-lines-between-chunks -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node keeping-partial-lines-between-chunks.mjs
```

**File** · `keeping-partial-lines-between-chunks.mjs`

```js
// Keeping partial lines between chunks
const preview = (at, keep) => {
  const source = 'pine\ncedar\noak',
    parts = [source.slice(0, at), source.slice(at)],
    records = (keep ? [parts.join('')] : parts).flatMap((x) => x.split('\n')).filter(Boolean)
  return {
    title: records.length + ' nonempty records',
    code: parts.map((x) => JSON.stringify(x)).join(' + '),
    tokens: records,
    note: keep
      ? 'These two small fragments are recombined here. A streaming reader keeps only the last unfinished row.'
      : 'Splitting pieces independently can create a false record boundary.',
  }
}

const result = preview(
  7, // Split at · 1–13
  true, // Carry suffix
)
console.log(result)
```

**Apply** · Move the split through a name and toggle preservation of the unfinished suffix. Keep the unfinished suffix, prepend it to the next decoded chunk and flush the final nonempty line when the stream ends. Bound the maximum record size.

[Lesson](../guides/lab-backend.md#keeping-partial-lines-between-chunks) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-partial-lines-between-chunks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-partial-lines-between-chunks/SKILL.md) · [↑ Contents](#contents)

## Incremental Unicode decoding

<!-- entry: incremental-unicode-decoding -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `incremental-unicode-decoding.jsx`

```jsx
export const renderExample = ([n]) => {
  const bytes = new TextEncoder().encode('Café'),
    a = bytes.slice(0, n),
    b = bytes.slice(n),
    decoder = new TextDecoder(),
    part = decoder.decode(a, { stream: true })
  return (
    <div className="w-paper">
      <b>UTF-8 · split after byte {n}</b>
      <div className="w-row">
        {[...bytes].map((byte, i) => (
          <span className={i < n ? 'w-chip' : 'w-avatar'} key={i}>
            {byte}
          </span>
        ))}
      </div>
      <div className="w-card">
        Each chunk alone<b>{new TextDecoder().decode(a) + new TextDecoder().decode(b)}</b>
      </div>
      <div className="w-inset">Streaming · {part + decoder.decode(b)}</div>
      <small>The é needs two bytes. A streaming decoder waits for both.</small>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './incremental-unicode-decoding.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([3])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Split byte"} <input type="range" min={1} max={4} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Cut the byte stream at different positions and compare independent decoding with a shared decoder. Use a streaming TextDecoder with stream enabled across intermediate chunks and flush it at the end. Handle malformed sequences according to the input contract.

[Lesson](../guides/lab-backend.md#incremental-unicode-decoding) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/incremental-unicode-decoding) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/incremental-unicode-decoding/SKILL.md) · [↑ Contents](#contents)

## Escaping delimited export fields

<!-- entry: escaping-delimited-export-fields -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node escaping-delimited-export-fields.mjs
```

**File** · `escaping-delimited-export-fields.mjs`

```js
// Escaping delimited export fields
const preview = (style) => {
  const value = {
      Comma: 'Rain, wind',
      Quote: 'A "blue" sky',
      Both: 'Rain, "wind"',
      Plain: 'Sunrise',
    }[style],
    quoted = '"' + value.replaceAll('"', '""') + '"'
  return {
    title: 'Two CSV columns · ' + style,
    before: 'A17,' + value,
    after: 'A17,' + quoted,
    note: 'The outer quotes contain the whole title. A quotation mark inside that field becomes a doubled quote.',
  }
}

const result = preview(
  "Comma", // Title · Comma / Quote / Both / Plain
)
console.log(result)
```

**Apply** · Switch the punctuation in the title and compare the naive line with the encoded version. Use a maintained CSV writer for real data. Quote affected fields, double embedded quotes and align delimiter, encoding and newline rules with the reader.

[Lesson](../guides/lab-backend.md#escaping-delimited-export-fields) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/escaping-delimited-export-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/escaping-delimited-export-fields/SKILL.md) · [↑ Contents](#contents)

## Publishing complete files atomically

<!-- entry: publishing-complete-files-atomically -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node publishing-complete-files-atomically.mjs
```

**File** · `publishing-complete-files-atomically.mjs`

```js
// Publishing complete files atomically
const preview = (n, stage, valid) => {
  const publish = n === 5 && valid
  return {
    title:
      stage && !publish
        ? 'Old complete index visible'
        : n < 5
          ? 'Partial index visible'
          : valid
            ? 'New index visible'
            : 'Unverified index exposed',
    table: [
      ['Location', 'Contents'],
      ['Public', stage && !publish ? 'Previous 5 sections' : n + ' new sections'],
      ['Temporary', stage && !publish ? n + ' sections' : 'None'],
    ],
    note: 'The sample assumes atomic replacement on the selected storage system. Check object-store and filesystem semantics separately.',
  }
}

const result = preview(
  3, // Sections written · 0–5
  true, // Stage first
  true, // Validation passed
)
console.log(result)
```

**Apply** · Stop the generator early, then enable staged replacement and compare what a passenger sees. For a filesystem with suitable guarantees, write and validate a temporary file on the same volume, then rename it atomically. Clean up interrupted attempts and plan durability separately.

[Lesson](../guides/lab-backend.md#publishing-complete-files-atomically) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/publishing-complete-files-atomically) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/publishing-complete-files-atomically/SKILL.md) · [↑ Contents](#contents)

## Stopping work after a client disconnects

<!-- entry: stopping-work-after-a-client-disconnects -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node stopping-work-after-a-client-disconnects.mjs
```

**File** · `stopping-work-after-a-client-disconnects.mjs`

```js
// Stopping work after a client disconnects
const preview = (n, abort) => {
  const made = abort ? n : 12
  return {
    title: made + ' thumbnails generated',
    slices: { Delivered: n, 'Unused work': made - n, 'Avoided work': 12 - made },
    trail: [
      'Open source',
      n < 12 ? 'Reader closed' : 'Finished',
      abort && n < 12 ? 'Abort pipeline' : 'Finish generator',
      'Release source',
    ],
    note: 'This is disposable preview work. A separately accepted background export can have a different cancellation contract.',
  }
}

const result = preview(
  4, // Disconnect after · 1–12
  true, // Propagate abort
)
console.log(result)
```

**Apply** · Change where the connection closes and compare whether cancellation reaches the generator. Propagate the request’s cancellation signal to pipeline stages and release handles in cleanup. Keep durable jobs independent when they must finish despite disconnection.

[Lesson](../guides/lab-backend.md#stopping-work-after-a-client-disconnects) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stopping-work-after-a-client-disconnects) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stopping-work-after-a-client-disconnects/SKILL.md) · [↑ Contents](#contents)

## Streaming records as newline-delimited JSON

<!-- entry: streaming-records-as-newline-delimited-json -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node streaming-records-as-newline-delimited-json.mjs
```

**File** · `streaming-records-as-newline-delimited-json.mjs`

```js
// Streaming records as newline-delimited JSON
const preview = (n, partial) => {
  const lines = Array.from({ length: n }, (_, i) =>
    JSON.stringify({ id: i + 1, note: i ? 'clear' : 'north\nridge' }),
  )
  return {
    title: n + ' complete JSON values',
    code:
      lines.join('\n') + (lines.length ? '\n' : '') + (partial ? '{"id":' : n ? '' : '(no bytes)'),
    metrics: { Buffered: partial ? 'Incomplete line' : 'Nothing' },
    note: 'This feed treats the newline as a record terminator. JSON encoding keeps the newline in the first note inside the string.',
  }
}

const result = preview(
  2, // Complete lines · 0–3
  true, // Partial tail
)
console.log(result)
```

**Apply** · Change the number of complete lines and add a partial record. Inspect what is ready to parse. Serialise each value with a JSON encoder followed by a newline. Specify a maximum record size, encoding and a policy for malformed or incomplete records.

[Lesson](../guides/lab-backend.md#streaming-records-as-newline-delimited-json) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/streaming-records-as-newline-delimited-json) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/streaming-records-as-newline-delimited-json/SKILL.md) · [↑ Contents](#contents)
