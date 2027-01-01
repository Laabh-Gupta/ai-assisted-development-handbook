[All examples](README.md) · [Chapter](../guides/lab-tools.md)

# TypeScript at the boundaries

## Contents

[Narrowing unknown input before use](#narrowing-unknown-input-before-use) · [Discriminated unions for screen states](#discriminated-unions-for-screen-states) · [Keeping zero and empty strings during fallback](#keeping-zero-and-empty-strings-during-fallback) · [Exhaustive switches with never](#exhaustive-switches-with-never) · [Distinguishing omitted and cleared properties](#distinguishing-omitted-and-cleared-properties) · [Guarding indexed access](#guarding-indexed-access) · [Constraining property names with keyof](#constraining-property-names-with-keyof) · [Validating configuration with satisfies](#validating-configuration-with-satisfies)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Narrowing unknown input before use

<!-- entry: narrowing-unknown-input-before-use -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node narrowing-unknown-input-before-use.mjs
```

**File** · `narrowing-unknown-input-before-use.mjs`

```js
// Narrowing unknown input before use
const preview = (kind) => {
  const x = kind === 'Text' ? 'harbour' : kind === 'Number' ? 42 : null,
    ok = typeof x === 'string'
  return {
    title: ok ? x.toUpperCase() : 'Untitled',
    code: "function title(x: unknown) {\n  return typeof x === 'string' ? x.toUpperCase() : 'Untitled'\n}",
    metrics: {
      'Incoming value': JSON.stringify(x),
      'Unchecked method': ok ? 'Would work' : 'Would throw',
    },
    note: 'The branch tests the actual value. A type assertion by itself would add no runtime check.',
  }
}

const result = preview(
  "Text", // Payload · Text / Number / Missing
)
console.log(result)
```

**Apply** · Change the incoming type and compare the safe result with an unchecked call. Treat external values as unknown and narrow them with an appropriate guard. Preserve a useful fallback for unsupported input shapes.

[Lesson](../guides/lab-tools.md#narrowing-unknown-input-before-use) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/narrowing-unknown-input-before-use) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/narrowing-unknown-input-before-use/SKILL.md) · [↑ Contents](#contents)

## Discriminated unions for screen states

<!-- entry: discriminated-unions-for-screen-states -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `discriminated-unions-for-screen-states.jsx`

```jsx
export const renderExample = ([s]) => {
  const data =
    s === 'Loading'
      ? { kind: 'loading' }
      : s === 'Ready'
        ? { kind: 'ready', seat: 'C12' }
        : { kind: 'failed', reason: 'Please retry' }
  return (
    <div className="w-paper">
      <span className="w-label">Booking state</span>
      <div className="w-card">
        {data.kind === 'loading' ? (
          <>
            <progress aria-label="Finding seats" />
            Checking availability
          </>
        ) : data.kind === 'ready' ? (
          <b className="w-head">Seat {data.seat}</b>
        ) : (
          <b className="w-error">{data.reason}</b>
        )}
      </div>
      <code>{JSON.stringify(data)}</code>
      <p className="w-note">The kind field decides which data is safe to use.</p>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './discriminated-unions-for-screen-states.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Loading"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"State"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Loading","Ready","Failed"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch between the three states and inspect which fields the UI can use. Use a union of object types with distinct literal tags. Narrow on the tag before reading the data or error fields.

[Lesson](../guides/lab-tools.md#discriminated-unions-for-screen-states) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/discriminated-unions-for-screen-states) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/discriminated-unions-for-screen-states/SKILL.md) · [↑ Contents](#contents)

## Keeping zero and empty strings during fallback

<!-- entry: keeping-zero-and-empty-strings-during-fallback -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node keeping-zero-and-empty-strings-during-fallback.mjs
```

**File** · `keeping-zero-and-empty-strings-during-fallback.mjs`

```js
// Keeping zero and empty strings during fallback
const preview = (option) => {
  const n = option === 'Zero' ? 0 : option === 'Missing' ? null : 120
  return {
    title: 'Resolved delay · ' + (n ?? 300) + ' ms',
    table: [
      ['Expression', 'Output'],
      ['delay || 300', n || 300],
      ['delay ?? 300', n ?? 300],
    ],
    code: 'const delay = ' + JSON.stringify(n),
    note:
      n === 0
        ? 'Zero is a deliberate request for no delay. A truthy fallback loses it.'
        : 'The two expressions agree for this input. Select zero to see where they differ.',
  }
}

const result = preview(
  "Zero", // Delay · Zero / Missing / 120 ms
)
console.log(result)
```

**Apply** · Compare the two fallback operators for zero, a missing delay and a nonzero delay. Use nullish coalescing when zero, false or an empty string are valid inputs. Validate invalid values separately from defaulting.

[Lesson](../guides/lab-tools.md#keeping-zero-and-empty-strings-during-fallback) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-zero-and-empty-strings-during-fallback) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-zero-and-empty-strings-during-fallback/SKILL.md) · [↑ Contents](#contents)

## Exhaustive switches with never

<!-- entry: exhaustive-switches-with-never -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node exhaustive-switches-with-never.mjs
```

**File** · `exhaustive-switches-with-never.mjs`

```js
// Exhaustive switches with never
const preview = (added, handle) => {
  const missing = added && !handle,
    extra = !added && handle
  return {
    title: missing
      ? 'Unhandled WebP'
      : extra
        ? 'Case outside declared union'
        : 'All declared cases covered',
    code:
      "type Format = 'jpg' | 'png'" +
      (added ? " | 'webp'" : '') +
      '\n// after cases that return\nconst remaining: never = format',
    tokens: [
      'jpg ✓',
      'png ✓',
      ...(added || handle ? [missing ? 'webp missing' : extra ? 'webp extra' : 'webp ✓'] : []),
    ],
    note: 'This panel illustrates type narrowing. Run tsc --noEmit in a TypeScript project for real diagnostics.',
  }
}

const result = preview(
  true, // Add WebP type
  false, // Handle WebP
)
console.log(result)
```

**Apply** · Add the WebP variant, then include its switch case and inspect the remaining type. Use a never check in a fully typed switch after narrowing each case. Run the type checker when changing the union and still validate data at runtime.

[Lesson](../guides/lab-tools.md#exhaustive-switches-with-never) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/exhaustive-switches-with-never) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/exhaustive-switches-with-never/SKILL.md) · [↑ Contents](#contents)

## Distinguishing omitted and cleared properties

<!-- entry: distinguishing-omitted-and-cleared-properties -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distinguishing-omitted-and-cleared-properties.mjs
```

**File** · `distinguishing-omitted-and-cleared-properties.mjs`

```js
// Distinguishing omitted and cleared properties
const preview = (how) => {
  const p = how === 'Omit' ? {} : { nickname: how === 'Clear' ? null : 'River' }
  return {
    title: 'After update · ' + ('nickname' in p ? (p.nickname ?? 'No nickname') : 'Sky'),
    code: 'type Patch = { nickname?: string | null }\n' + JSON.stringify(p),
    log: ['Initial nickname · Sky', 'Intent · ' + how],
    note: 'This example defines null as clear in its own API contract. The receiver must implement the same convention.',
  }
}

const result = preview(
  "Omit", // Update · Omit / Clear / Replace
)
console.log(result)
```

**Apply** · Choose omission, clearing or replacement and inspect the outgoing JSON. Model the patch with an optional property whose value permits null. Use exactOptionalPropertyTypes to distinguish an absent property from an explicit undefined where needed.

[Lesson](../guides/lab-tools.md#distinguishing-omitted-and-cleared-properties) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-omitted-and-cleared-properties) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-omitted-and-cleared-properties/SKILL.md) · [↑ Contents](#contents)

## Guarding indexed access

<!-- entry: guarding-indexed-access -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node guarding-indexed-access.mjs
```

**File** · `guarding-indexed-access.mjs`

```js
// Guarding indexed access
const preview = (s) => {
  const row = { A4: 210, A5: 148 }[s]
  return {
    title: row ? row + ' mm wide' : 'Select a supported size',
    code: "const widths: Record<string, number> = { A4: 210, A5: 148 }\nconst width = widths[size]\nif (typeof width !== 'number') return 'Unknown size'",
    trail: [s, 'Dictionary', row ? 'Known width' : 'Missing key'],
    note: 'With unchecked index access diagnostics enabled, the type reminds you that the supplied key may have no stored value.',
  }
}

const result = preview(
  "A4", // Size · A4 / A5 / Poster
)
console.log(result)
```

**Apply** · Select a known size or an absent one and follow the branch that supplies a width. Enable noUncheckedIndexedAccess where appropriate. Check the retrieved value and provide a missing-item branch before reading its properties.

[Lesson](../guides/lab-tools.md#guarding-indexed-access) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/guarding-indexed-access) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/guarding-indexed-access/SKILL.md) · [↑ Contents](#contents)

## Constraining property names with keyof

<!-- entry: constraining-property-names-with-keyof -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node constraining-property-names-with-keyof.mjs
```

**File** · `constraining-property-names-with-keyof.mjs`

```js
// Constraining property names with keyof
const preview = (k) => {
  const record = { title: 'Ridge', year: 2024 },
    ok = Object.hasOwn(record, k)
  return {
    title: ok ? 'Result type · ' + typeof record[k] : 'Key outside the declared type',
    code: 'function pick<T, K extends keyof T>(item: T, key: K): T[K] {\n  return item[key]\n}',
    table: [['Allowed key', 'Value'], ...Object.entries(record)],
    note: 'The example models a typed call. Browser strings still need a runtime membership check before becoming a trusted key.',
  }
}

const result = preview(
  "title", // Selected key · title / year / rating
)
console.log(result)
```

**Apply** · Choose a field and inspect the resulting value type or rejected name. Define a generic helper with K extending keyof T and return T[K]. Check untrusted string input before passing it to this typed interface.

[Lesson](../guides/lab-tools.md#constraining-property-names-with-keyof) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/constraining-property-names-with-keyof) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/constraining-property-names-with-keyof/SKILL.md) · [↑ Contents](#contents)

## Validating configuration with satisfies

<!-- entry: validating-configuration-with-satisfies -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node validating-configuration-with-satisfies.mjs
```

**File** · `validating-configuration-with-satisfies.mjs`

```js
// Validating configuration with satisfies
const preview = (s) => {
  const key = s === 'Typo' ? 'papre' : 'paper',
    ok = s === 'Complete'
  return {
    title: ok
      ? 'Both theme keys supplied'
      : s === 'Typo'
        ? 'Unexpected key papre'
        : 'Missing key paper',
    code:
      "const palette = {\n  ink: '#1e2530'," +
      (s === 'Missing paper' ? '' : '\n  ' + key + ': [255, 252, 244],') +
      "\n} satisfies Record<'ink' | 'paper', string | [number, number, number]>",
    check: [
      ['Required keys', ok],
      ['No misspelled literal keys', s !== 'Typo'],
    ],
    note: 'This illustrates a compile-time check on an object literal. Data loaded from a file requires runtime validation as well.',
  }
}

const result = preview(
  "Complete", // Palette · Complete / Missing paper / Typo
)
console.log(result)
```

**Apply** · Switch between a complete palette and two configuration mistakes. Use satisfies with a Record of required keys. Inspect missing and misspelled keys and keep literal values with as const when appropriate.

[Lesson](../guides/lab-tools.md#validating-configuration-with-satisfies) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/validating-configuration-with-satisfies) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/validating-configuration-with-satisfies/SKILL.md) · [↑ Contents](#contents)
