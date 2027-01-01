[All examples](README.md) · [Chapter](../guides/lab-ui-design.md)

# Product and pricing displays

## Contents

[Unit price comparisons](#unit-price-comparisons) · [Variant availability grids](#variant-availability-grids) · [Honest sale price presentation](#honest-sale-price-presentation) · [Billing period comparisons](#billing-period-comparisons) · [Tiered quantity pricing](#tiered-quantity-pricing) · [Purchase breakdowns](#purchase-breakdowns) · [Bundle contents previews](#bundle-contents-previews) · [Delivery estimate windows](#delivery-estimate-windows)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Unit price comparisons

<!-- entry: unit-price-comparisons -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node unit-price-comparisons.mjs
```

**File** · `unit-price-comparisons.mjs`

```js
// Unit price comparisons
const preview = (price, weight) => {
  const large = (100 * price) / weight
  return {
    title:
      large === 2.4
        ? 'Same unit price'
        : large < 2.4
          ? 'Large bag costs less per 100 g'
          : 'Small bag costs less per 100 g',
    table: [
      ['Bag', 'Price', 'Per 100 g'],
      ['250 g', '6', '2.40'],
      [weight + ' g', price, large.toFixed(2)],
    ],
    note: 'Divide each price in credits by the weight in grams and multiply by 100.',
  }
}

const result = preview(
  10, // Large bag price · 6–20
  500, // Large bag weight · 400–700g
)
console.log(result)
```

**Apply** · Change the larger bag price and see which bag costs less per 100 grams. Convert to a shared weight unit before dividing. Compare unrounded values and round only what you display.

[Lesson](../guides/lab-ui-design.md#unit-price-comparisons) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unit-price-comparisons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unit-price-comparisons/SKILL.md) · [↑ Contents](#contents)

## Variant availability grids

<!-- entry: variant-availability-grids -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `variant-availability-grids.jsx`

```jsx
export const renderExample = ([colour, size], set) => {
  const ok = (s) => s !== 'None' && (colour === 'Navy' || s !== 'M')
  return (
    <div className="w-paper">
      <b>Harbour raincoat · {colour}</b>
      <div className="w-row">
        {['Navy', 'Yellow'].map((c) => (
          <button
            key={c}
            aria-pressed={c === colour}
            onClick={() => {
              set(0, c)
              if (c === 'Yellow' && size === 'M') set(1, 'None')
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="w-row">
        {['S', 'M', 'L'].map((s) => (
          <button
            key={s}
            disabled={!ok(s)}
            aria-pressed={ok(s) && size === s}
            onClick={() => set(1, s)}
          >
            {s}
            {!ok(s) ? ' sold out' : ''}
          </button>
        ))}
      </div>
      <output>{ok(size) ? colour + ' / ' + size : 'Choose an available size'}</output>
    </div>
  )
}
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './variant-availability-grids.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Navy","M"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Colour"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Navy","Yellow"].map(v => <option key={v}>{v}</option>)}</select></label>
      <label>{"Size"} <select value={values[1]} onChange={e => set(1, e.target.value)}>{["M","S","L","None"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Choose navy in medium, then change to yellow. Inspect the unavailable size. Derive availability from variant pairs. Clear any incompatible choice when a related option changes and explain what happened.

[Lesson](../guides/lab-ui-design.md#variant-availability-grids) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/variant-availability-grids) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/variant-availability-grids/SKILL.md) · [↑ Contents](#contents)

## Honest sale price presentation

<!-- entry: honest-sale-price-presentation -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `honest-sale-price-presentation.jsx`

```jsx
export const renderExample = ([old, valid]) => (
  <div className="w-paper">
    <div className="w-label">Portable lantern</div>
    <div className="w-row" style={{ alignItems: 'baseline' }}>
      <b className="w-number">36</b>
      <span>credits</span>
      {valid && old > 36 && <del>Was {old}</del>}
    </div>
    {valid && old > 36 && <span className="w-ok">Save {old - 36} credits</span>}
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './honest-sale-price-presentation.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([48,true])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Reference price"} <input type="range" min={20} max={60} step={2} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Reference known"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Move the previous price below the current one. Check when the saving disappears. Use the supplied comparable price for the same item and currency. Suppress the old price if it is absent, equal or lower.

[Lesson](../guides/lab-ui-design.md#honest-sale-price-presentation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/honest-sale-price-presentation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/honest-sale-price-presentation/SKILL.md) · [↑ Contents](#contents)

## Billing period comparisons

<!-- entry: billing-period-comparisons -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `billing-period-comparisons.jsx`

```jsx
export const renderExample = ([mode], set) => (
  <div className="w-paper">
    <b>Brush studio</b>
    <div className="w-row">
      {['Monthly', 'Annual'].map((k) => (
        <button key={k} aria-pressed={k === mode} onClick={() => set(0, k)}>
          {k}
        </button>
      ))}
    </div>
    <div>
      <b className="w-number">{mode === 'Annual' ? 9 : 12}</b> credits per month
    </div>
    <div className="w-inset">
      {mode === 'Annual' ? '108 credits billed once a year' : '12 credits billed each month'}
    </div>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './billing-period-comparisons.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Annual"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Period"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Annual","Monthly"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch periods. Compare the large number with what the customer would pay at once. Calculate the equivalent from the full period amount and number of months. Preserve the real amount due even if the displayed average is rounded.

[Lesson](../guides/lab-ui-design.md#billing-period-comparisons) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/billing-period-comparisons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/billing-period-comparisons/SKILL.md) · [↑ Contents](#contents)

## Tiered quantity pricing

<!-- entry: tiered-quantity-pricing -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node tiered-quantity-pricing.mjs
```

**File** · `tiered-quantity-pricing.mjs`

```js
// Tiered quantity pricing
const preview = (n, model) => {
  const first = model === 'Volume' && n >= 10 ? 0 : Math.min(n, 9)
  return {
    title: first * 3 + (n - first) * 2 + ' credits',
    slices: { 'At 3 credits': first, 'At 2 credits': n - first },
    note:
      model === 'Volume'
        ? 'The new rate covers all badges once the order reaches ten.'
        : 'Badges one through nine retain their original rate. The tenth and later cost two.',
  }
}

const result = preview(
  10, // Badges · 1–20
  "Volume", // Pricing · Volume / Graduated
)
console.log(result)
```

**Apply** · Try nine, ten and eleven badges with each pricing rule. Compare the first units in the order. Identify whether a schedule is volume-based or graduated before computing it. Print the rate and the rule used in the total.

[Lesson](../guides/lab-ui-design.md#tiered-quantity-pricing) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tiered-quantity-pricing) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tiered-quantity-pricing/SKILL.md) · [↑ Contents](#contents)

## Purchase breakdowns

<!-- entry: purchase-breakdowns -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `purchase-breakdowns.jsx`

```jsx
export const renderExample = ([frame, coupon, ship]) => (
  <div className="w-paper" style={{ fontFamily: 'monospace' }}>
    <b>Print room / receipt</b>
    {[
      ['Print', '24'],
      ['Frame', frame ? '+ 8' : '—'],
      ['Voucher', coupon ? '− 5' : '—'],
      ['Delivery', ship === 'Unknown' ? 'Pending' : ship === 'Post' ? '+ 4' : 'Free'],
    ].map(([l, p]) => (
      <div key={l} className="w-line">
        {l}
        <span>{p}</span>
      </div>
    ))}
    <div className="w-rule" />
    <strong className="w-line">
      {ship === 'Unknown' ? 'Subtotal' : 'Total'}
      <span>{24 + (frame ? 8 : 0) - (coupon ? 5 : 0) + (ship === 'Post' ? 4 : 0)} credits</span>
    </strong>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './purchase-breakdowns.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([true,false,"Pickup"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Frame"} <input type="checkbox" checked={values[0]} onChange={e => set(0, e.target.checked)} /></label>
      <label>{"Voucher"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
      <label>{"Delivery"} <select value={values[2]} onChange={e => set(2, e.target.value)}>{["Pickup","Post","Unknown"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Turn the voucher on and leave delivery undecided. Then choose a delivery method. Add values in the smallest currency unit. Distinguish estimated subtotals from final totals and avoid silently treating unknown costs as zero.

[Lesson](../guides/lab-ui-design.md#purchase-breakdowns) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/purchase-breakdowns) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/purchase-breakdowns/SKILL.md) · [↑ Contents](#contents)

## Bundle contents previews

<!-- entry: bundle-contents-previews -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `bundle-contents-previews.jsx`

```jsx
export const renderExample = ([n, extra], set) => (
  <div className="w-paper">
    <b>Travel sketch kit</b>
    <div className="w-grid">
      {[
        ['Pencils', 2 * n, '#ffdb9f'],
        ['Pads', n, '#cae1dd'],
        ...(extra ? [['Pouch', 1, '#e6d4e1']] : []),
      ].map(([k, num, c]) => (
        <div className="w-card" style={{ background: c }} key={k}>
          <b>{num} ×</b>
          {k}
        </div>
      ))}
    </div>
    <button aria-pressed={extra} onClick={() => set(1, !extra)}>
      {extra ? 'Remove' : 'Add'} one extra pouch
    </button>
  </div>
)
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './bundle-contents-previews.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([1,false])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Kit count"} <input type="range" min={1} max={3} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
      <label>{"Extra pouch"} <input type="checkbox" checked={values[1]} onChange={e => set(1, e.target.checked)} /></label>
    </main>
  )
}
```

**Apply** · Add the pouch and switch between a single and double kit. Read the packing list. Build the contents list from the chosen bundle and selected extras. Keep quantities beside the item names.

[Lesson](../guides/lab-ui-design.md#bundle-contents-previews) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bundle-contents-previews) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bundle-contents-previews/SKILL.md) · [↑ Contents](#contents)

## Delivery estimate windows

<!-- entry: delivery-estimate-windows -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node delivery-estimate-windows.mjs
```

**File** · `delivery-estimate-windows.mjs`

```js
// Delivery estimate windows
const preview = (days, speed) => {
  const [lo, hi] = speed === 'Express' ? [1, 2] : [3, 6]
  return {
    title: 8 + days + lo + '–' + (8 + days + hi) + ' May',
    trail: ['8 May · Order', 8 + days + ' May · Pack', lo + '–' + hi + ' days in transit'],
    note: 'This estimate counts calendar days. The packing time shifts the entire window.',
  }
}

const result = preview(
  2, // Packing days · 0–6
  "Standard", // Service · Standard / Express
)
console.log(result)
```

**Apply** · Change packing time and courier speed. Count calendar days from 8 May in this simplified estimate. State whether the range counts calendar days or business days. In a real checkout use the applicable shipping calendar and order cutoff.

[Lesson](../guides/lab-ui-design.md#delivery-estimate-windows) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/delivery-estimate-windows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/delivery-estimate-windows/SKILL.md) · [↑ Contents](#contents)
