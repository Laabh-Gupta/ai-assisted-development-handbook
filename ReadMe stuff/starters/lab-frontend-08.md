[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# Formatting for different locales

## Contents

[Locale-aware number grouping](#locale-aware-number-grouping) · [Displaying currency without conversion](#displaying-currency-without-conversion) · [Plural forms beyond one and many](#plural-forms-beyond-one-and-many) · [Sorting human names by locale](#sorting-human-names-by-locale) · [Localised relative times](#localised-relative-times) · [Natural lists in translated text](#natural-lists-in-translated-text) · [Building styled dates from parts](#building-styled-dates-from-parts) · [Finding word boundaries without spaces](#finding-word-boundaries-without-spaces)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Locale-aware number grouping

<!-- entry: locale-aware-number-grouping -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `locale-aware-number-grouping.jsx`

```jsx
export const renderExample = ([locale, n]) => {
  const total = n * 1000000 + 345678
  return (
    <div className="w-paper">
      <span className="w-label">City population · {locale}</span>
      <div className="w-number" lang={locale}>
        {new Intl.NumberFormat(locale).format(total)}
      </div>
      <span className="w-mono">Raw value · {total}</span>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './locale-aware-number-grouping.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["en-IN",12])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Locale"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["en-IN","en-US","de-DE","fr-FR"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Millions"} <input type="range" min={1} max={20} step={1} value={values[1]} onChange={e => set(1, Number(e.target.value))} />{values[1]}</label>
    </main>
  )
}
```

**Apply** · Switch locales and compare grouping positions while keeping the raw value fixed. Use Intl.NumberFormat for display and keep the original numeric value for calculation. Avoid parsing the formatted text as a plain number.

[Lesson](../guides/lab-frontend.md#locale-aware-number-grouping) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/locale-aware-number-grouping) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/locale-aware-number-grouping/SKILL.md) · [↑ Contents](#contents)

## Displaying currency without conversion

<!-- entry: displaying-currency-without-conversion -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node displaying-currency-without-conversion.mjs
```

**File** · `displaying-currency-without-conversion.mjs`

```js
// Displaying currency without conversion
const preview = (currency, locale) => {
  const nf = new Intl.NumberFormat(locale, { style: 'currency', currency })
  return {
    title: nf.format(1250.75),
    metrics: {
      Currency: currency,
      Locale: locale,
      'Default maximum decimals': nf.resolvedOptions().maximumFractionDigits,
    },
    code:
      'new Intl.NumberFormat("' +
      locale +
      '", { style: "currency", currency: "' +
      currency +
      '" })',
    note: 'Each preview starts with 1250.75 units. This example changes the formatting only. It performs no exchange-rate calculation.',
  }
}

const result = preview(
  "JPY", // Currency · JPY / EUR / USD / KWD
  "en-US", // Locale · en-US / ja-JP / fr-FR
)
console.log(result)
```

**Apply** · Switch the locale before changing the currency. Compare the unit and the number of fractional digits. Pass a currency code explicitly to Intl.NumberFormat and keep accounting arithmetic separate from display rounding. Preserve the original unit and amount.

[Lesson](../guides/lab-frontend.md#displaying-currency-without-conversion) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/displaying-currency-without-conversion) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/displaying-currency-without-conversion/SKILL.md) · [↑ Contents](#contents)

## Plural forms beyond one and many

<!-- entry: plural-forms-beyond-one-and-many -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node plural-forms-beyond-one-and-many.mjs
```

**File** · `plural-forms-beyond-one-and-many.mjs`

```js
// Plural forms beyond one and many
const preview = (language, n) => {
  const pl = language === 'Polish',
    rule = new Intl.PluralRules(pl ? 'pl' : 'en').select(n),
    labels = pl
      ? { one: 'zdjęcie', few: 'zdjęcia', many: 'zdjęć', other: 'zdjęcia' }
      : { one: 'photo', other: 'photos' }
  return {
    title: n + ' ' + labels[rule],
    tokens: Object.entries(labels).map(([key, v]) => key + ' · ' + v),
    note:
      'Selected plural category · ' +
      rule +
      '. The formatter supplies the category. The application supplies the words.',
  }
}

const result = preview(
  "Polish", // Language · Polish / English
  2, // Photos · 0–30
)
console.log(result)
```

**Apply** · Compare English and Polish at one, two, five and twenty-two images. Use Intl.PluralRules to select the language category and map it to reviewed translations. Include a fallback for the other category.

[Lesson](../guides/lab-frontend.md#plural-forms-beyond-one-and-many) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/plural-forms-beyond-one-and-many) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/plural-forms-beyond-one-and-many/SKILL.md) · [↑ Contents](#contents)

## Sorting human names by locale

<!-- entry: sorting-human-names-by-locale -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `sorting-human-names-by-locale.jsx`

```jsx
export const renderExample = ([locale]) => {
  const names = ['Östen', 'Anna', 'Åsa', 'Zoe', 'Otto', 'Änne'],
    ordered = [...names].sort(new Intl.Collator(locale).compare)
  return (
    <div className="w-paper">
      <b>Recital directory · {locale}</b>
      {ordered.map((name, i) => (
        <div key={name} className={name === 'Östen' ? 'w-inset' : 'w-line'}>
          <span>
            {i + 1} · {name}
          </span>
        </div>
      ))}
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './sorting-human-names-by-locale.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["sv-SE"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Locale"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["sv-SE","de-DE","en-GB"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch between Swedish and German and track where Östen appears. Create one Intl.Collator for the selected locale and pass its compare method to a sort on a copied list. Preserve original spellings in the output.

[Lesson](../guides/lab-frontend.md#sorting-human-names-by-locale) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sorting-human-names-by-locale) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sorting-human-names-by-locale/SKILL.md) · [↑ Contents](#contents)

## Localised relative times

<!-- entry: localised-relative-times -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `localised-relative-times.jsx`

```jsx
export const renderExample = ([diff, locale, auto]) => (
  <div className="w-paper">
    <b>Exhibition opening</b>
    <div className="w-head" lang={locale}>
      {new Intl.RelativeTimeFormat(locale, { numeric: auto ? 'auto' : 'always' }).format(
        diff,
        'day',
      )}
    </div>
    <div className="w-row" style={{ gap: 3 }}>
      {Array.from({ length: 11 }, (_, i) => (
        <span
          key={i}
          title={String(i - 5)}
          style={{
            height: i === 5 ? 28 : 17,
            flex: 1,
            borderRadius: 4,
            background: i - 5 === diff ? 'var(--wc)' : 'var(--wt)',
          }}
        />
      ))}
    </div>
    <small>
      Offset · {diff} days · {locale}
    </small>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './localised-relative-times.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([-1,"en-GB",true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Days from today"} <input type="range" min={-5} max={5} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Locale"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["en-GB","es-ES","hi-IN"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Automatic words"} <input type="checkbox" checked={values[2]} onChange={e => set(2, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Move the date from the past to the future and compare automatic phrases with numeric ones. Use Intl.RelativeTimeFormat with a signed value and explicit unit. Choose the unit and compute the calendar difference in the intended zone before formatting.

[Lesson](../guides/lab-frontend.md#localised-relative-times) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/localised-relative-times) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/localised-relative-times/SKILL.md) · [↑ Contents](#contents)

## Natural lists in translated text

<!-- entry: natural-lists-in-translated-text -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node natural-lists-in-translated-text.mjs
```

**File** · `natural-lists-in-translated-text.mjs`

```js
// Natural lists in translated text
const preview = (locale, count, one) => {
  const stops = ['Oslo', 'Bergen', 'Flåm', 'Voss'].slice(0, count),
    fmt = new Intl.ListFormat(locale, { type: one ? 'disjunction' : 'conjunction', style: 'long' })
  return {
    title: one ? 'Choose a destination' : 'All route stops',
    quote: fmt.format(stops),
    tokens: fmt
      .formatToParts(stops)
      .map((p) => (p.type === 'literal' ? '“' + p.value + '”' : p.value)),
    note:
      'The quoted fragments show where the formatter inserts punctuation or connecting words for ' +
      locale +
      '.',
  }
}

const result = preview(
  "en-US", // Locale · en-US / es-ES / fr-FR
  3, // Stops · 1–4
  false, // Pick one
)
console.log(result)
```

**Apply** · Change the locale, list length and whether people visit all stops or choose one. Use Intl.ListFormat with conjunction for combined items and disjunction for alternatives. Use formatToParts if an individual item needs styling.

[Lesson](../guides/lab-frontend.md#natural-lists-in-translated-text) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/natural-lists-in-translated-text) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/natural-lists-in-translated-text/SKILL.md) · [↑ Contents](#contents)

## Building styled dates from parts

<!-- entry: building-styled-dates-from-parts -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `building-styled-dates-from-parts.jsx`

```jsx
export const renderExample = ([locale, part]) => {
  const pieces = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(Date.UTC(2028, 9, 9))
  return (
    <div className="w-paper">
      <span className="w-label">Studio tour · {locale}</span>
      <time className="w-head" dateTime="2028-10-09" lang={locale}>
        {pieces.map(({ type, value }, i) =>
          type === part ? <mark key={i}>{value}</mark> : <span key={i}>{value}</span>,
        )}
      </time>
      <code className="w-mono">{pieces.map((x) => x.type).join(' / ')}</code>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './building-styled-dates-from-parts.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["en-US","day"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Locale"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["en-US","en-GB","ja-JP"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Emphasis"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["day","month"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Change the language and highlight either day or month. Follow the highlight as the order changes. Use Intl.DateTimeFormat.formatToParts with an explicit zone. Preserve literal parts and wrap only the chosen type with a styling element.

[Lesson](../guides/lab-frontend.md#building-styled-dates-from-parts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/building-styled-dates-from-parts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/building-styled-dates-from-parts/SKILL.md) · [↑ Contents](#contents)

## Finding word boundaries without spaces

<!-- entry: finding-word-boundaries-without-spaces -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node finding-word-boundaries-without-spaces.mjs
```

**File** · `finding-word-boundaries-without-spaces.mjs`

```js
// Finding word boundaries without spaces
const preview = (language, method) => {
  const ja = language === 'Japanese',
    line = ja ? '今日は美術館に行きます。' : 'We visit the gallery today.',
    parts =
      method === 'Spaces'
        ? line.split(' ')
        : Array.from(new Intl.Segmenter(ja ? 'ja' : 'en', { granularity: 'word' }).segment(line))
            .filter((p) => p.isWordLike)
            .map((p) => p.segment)
  return {
    title: parts.length + ' segments',
    quote: line,
    tokens: parts,
    note: 'The space split keeps punctuation attached. Language-aware boundaries can vary with the runtime’s language data.',
  }
}

const result = preview(
  "Japanese", // Caption · Japanese / English
  "Word aware", // Method · Word aware / Spaces
)
console.log(result)
```

**Apply** · Switch language and compare a space split with a word-aware split. Use Intl.Segmenter in word mode and filter word-like segments. Check runtime support and choose a reviewed fallback for older clients.

[Lesson](../guides/lab-frontend.md#finding-word-boundaries-without-spaces) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-word-boundaries-without-spaces) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-word-boundaries-without-spaces/SKILL.md) · [↑ Contents](#contents)
