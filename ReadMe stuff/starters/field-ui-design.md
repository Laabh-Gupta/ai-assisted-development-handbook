[All starters](README.md) · [Guide](../guides/field-ui-design.md)

# UI Design · New examples

## Contents

[Image Comparison Slider](#image-comparison-slider) · [Typography and visual hierarchy](#typography-and-visual-hierarchy) · [Design tokens](#design-tokens) · [Tailwind theme variables](#tailwind-theme-variables) · [shadcn UI components](#shadcn-ui-components) · [KPI dashboard design](#kpi-dashboard-design) · [Data storytelling](#data-storytelling) · [UI prompt refinement](#ui-prompt-refinement) · [Site planning with SITE.md](#site-planning-with-sitemd) · [Stitch design handoff](#stitch-design-handoff) · [Extract a design system from code](#extract-a-design-system-from-code) · [Stitch to React](#stitch-to-react)

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Image Comparison Slider

<!-- entry: image-comparison-slider -->

**Setup** · Use a React project with JSX support. Save the two samples next to one another in its source folder and render CompareExample on a test page. Use two pictures of the same dimensions that you have permission to show.

```sh
# In an existing npm project with a dev script
npm run dev
```

**File** · `CompareImages.jsx`

```jsx
import { useState } from 'react'

export default function CompareImages({ before, after, description }) {
  const [split, setSplit] = useState(50)
  const layer = { width: '100%', height: '100%', objectFit: 'cover' }
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ position: 'relative', aspectRatio: '5 / 3', overflow: 'hidden' }}>
        <img alt={before.alt} src={before.src} style={layer} />
        <img
          alt={after.alt}
          src={after.src}
          style={{
            ...layer,
            position: 'absolute',
            inset: 0,
            clipPath: 'inset(0 0 0 ' + split + '%)',
          }}
        />
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            insetBlock: 0,
            left: split + '%',
            width: 3,
            background: 'white',
            boxShadow: '0 0 5px black',
          }}
        />
      </div>
      <figcaption>{description}</figcaption>
      <input
        type="range"
        min="0"
        max="100"
        style={{ width: '100%' }}
        value={split}
        aria-label="Before image visible"
        aria-valuetext={split + '% before'}
        onChange={(event) => setSplit(Number(event.target.value))}
      />
      <button type="button" onClick={() => setSplit(100)}>
        Before
      </button>
      <button type="button" onClick={() => setSplit(50)}>
        Split
      </button>
      <button type="button" onClick={() => setSplit(0)}>
        After
      </button>
    </figure>
  )
}
```

**Usage** · `CompareExample.jsx`

```jsx
import CompareImages from './CompareImages.jsx'

export default function CompareExample() {
  return (
    <CompareImages
      before={{ src: './room-before.webp', alt: 'Room with dark walls' }}
      after={{ src: './room-after.webp', alt: 'Same room with light walls' }}
      description="Compare the wall colour in daylight."
    />
  )
}
```

**Apply** · Supply two registered images and describe the important change in text. Keep each image fixed while changing the clipping area. Use the downloadable project for the illustrated version with a draggable divider.

[Lesson](../guides/field-ui-design.md#image-comparison-slider) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/image-comparison-slider) · [↑ Contents](#contents)

## Typography and visual hierarchy

<!-- entry: typography-and-visual-hierarchy -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use visual-design-foundations with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node typography-and-visual-hierarchy.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/visual-design-foundations
```

**File** · `typography-and-visual-hierarchy.mjs`

```js
// Typography and visual hierarchy · local teaching model
// Adjust the type scale and compare the title with the supporting copy.
const preview = (size, ratio) => ({
  Title: Math.round(size * (ratio / 100) ** 3) + 'px',
  Body: size + 'px',
  'Line height': Math.ceil(size * 1.5) + 'px',
})

const result = preview(
  16, // Body size (14–22 px)
  125, // Ratio (110–150 %)
)
console.table(result)
```

**Apply** · Adjust the type scale and compare the title with the supporting copy. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#typography-and-visual-hierarchy) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/typography-and-visual-hierarchy) · [↑ Contents](#contents)

## Design tokens

<!-- entry: design-tokens -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use design-system-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node design-tokens.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/design-system-patterns
```

**File** · `design-tokens.mjs`

```js
// Design tokens · local teaching model
// Switch the palette and density to restyle a reservation card from the same values.
const preview = (palette, roomy) => ({
  Accent: { Indigo: '#4338ca', Forest: '#116049', Clay: '#99391e' }[palette],
  Padding: roomy ? '24px' : '12px',
  Gap: roomy ? '14px' : '8px',
})

const result = preview(
  'Indigo', // Palette (Indigo / Forest / Clay)
  true, // Roomy spacing
)
console.table(result)
```

**Apply** · Switch the palette and density to restyle a reservation card from the same values. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#design-tokens) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/design-tokens) · [↑ Contents](#contents)

## Tailwind theme variables

<!-- entry: tailwind-theme-variables -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use tailwind-design-system with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node tailwind-theme-variables.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/frontend-mobile-development/skills/tailwind-design-system
```

**File** · `tailwind-theme-variables.mjs`

```js
// Tailwind theme variables · local teaching model
// Pick a radius and a colour, then inspect the theme and the class names it enables.
const preview = (radius, brand) => ({
  Theme:
    '@theme { --radius-control: ' +
    radius +
    'px; --color-action: ' +
    { Ink: '#202631', Ocean: '#075985', Plum: '#701a75' }[brand] +
    '; }',
  Classes: 'rounded-control bg-action text-white',
})

const result = preview(
  10, // Corner radius (0–24 px)
  'Ink', // Brand (Ink / Ocean / Plum)
)
console.table(result)
```

**Apply** · Pick a radius and a colour, then inspect the theme and the class names it enables. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#tailwind-theme-variables) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tailwind-theme-variables) · [↑ Contents](#contents)

## shadcn UI components

<!-- entry: shadcn-ui-components -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use shadcn-ui with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node shadcn-ui-components.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/google-labs-code/stitch-skills/tree/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-build/skills/shadcn-ui
```

**File** · `shadcn-ui-components.mjs`

```js
// shadcn UI components · local teaching model
// Change the action and see which component and initial focus suit it.
const preview = (action, cancel) => ({
  Component: action.startsWith('Archive') ? 'AlertDialog' : 'Dialog',
  Heading: action + '?',
  Focus: cancel
    ? 'Cancel'
    : action.startsWith('Archive')
      ? 'Add a safe way out'
      : 'Close preview',
})

const result = preview(
  'Archive project', // Action (Archive project / Preview project)
  true, // Allow cancellation
)
console.table(result)
```

**Apply** · Change the action and see which component and initial focus suit it. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#shadcn-ui-components) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/shadcn-ui-components) · [↑ Contents](#contents)

## KPI dashboard design

<!-- entry: kpi-dashboard-design -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use kpi-dashboard-design with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node kpi-dashboard-design.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/business-analytics/skills/kpi-dashboard-design
```

**File** · `kpi-dashboard-design.mjs`

```js
// KPI dashboard design · local teaching model
// Move the current and previous ticket counts. Try setting the earlier count to zero.
const preview = (now, prior) => ({
  Resolved: now,
  Previous: prior,
  Difference: now - prior,
  Change: prior ? (((now - prior) * 100) / prior).toFixed(1) + '%' : 'No baseline',
})

const result = preview(
  60, // This week (0–120)
  50, // Last week (0–120)
)
console.table(result)
```

**Apply** · Move the current and previous ticket counts. Try setting the earlier count to zero. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#kpi-dashboard-design) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/kpi-dashboard-design) · [↑ Contents](#contents)

## Data storytelling

<!-- entry: data-storytelling -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use data-storytelling with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node data-storytelling.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/business-analytics/skills/data-storytelling
```

**File** · `data-storytelling.mjs`

```js
// Data storytelling · local teaching model
// Move the two completion rates and read the headline the chart now supports.
const preview = (before, after) => ({
  Headline:
    after === before
      ? 'Completion held steady'
      : 'Completion ' +
        (after > before ? 'rose' : 'fell') +
        ' by ' +
        Math.abs(after - before) +
        ' percentage points',
  Comparison: before + '% to ' + after + '%',
  Evidence: 'Monthly rates alone cannot explain why.',
})

const result = preview(
  45, // Last month (0–100 %)
  60, // This month (0–100 %)
)
console.table(result)
```

**Apply** · Move the two completion rates and read the headline the chart now supports. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#data-storytelling) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/data-storytelling) · [↑ Contents](#contents)

## UI prompt refinement

<!-- entry: ui-prompt-refinement -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use enhance-prompt with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node ui-prompt-refinement.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/google-labs-code/stitch-skills/tree/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-utilities/skills/enhance-prompt
```

**File** · `ui-prompt-refinement.mjs`

```js
// UI prompt refinement · local teaching model
// Choose the passenger’s device and the result state to build a ready-to-use brief.
const preview = (device, empty) => ({
  Brief:
    'Design a ' +
    device.toLowerCase() +
    ' rail search with ' +
    (device === 'Phone' ? 'stacked journey cards.' : 'a sortable departure table.'),
  Priority: empty
    ? 'Suggest the next day. Keep both stations.'
    : 'Put the departure and total fare first.',
  Action: empty ? 'Change date' : 'Select journey',
})

const result = preview(
  'Phone', // Device (Phone / Desktop)
  false, // No trains
)
console.table(result)
```

**Apply** · Choose the passenger’s device and the result state to build a ready-to-use brief. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#ui-prompt-refinement) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ui-prompt-refinement) · [↑ Contents](#contents)

## Site planning with SITE.md

<!-- entry: site-planning-with-sitemd -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use site-md with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node site-planning-with-sitemd.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/google-labs-code/stitch-skills/tree/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-utilities/skills/site-md
```

**File** · `site-planning-with-sitemd.mjs`

```js
// Site planning with SITE.md · local teaching model
// Choose a studio offering and see the page sequence and final call to action.
const preview = (offer, profiles) => ({
  Path: [
    'Home',
    offer,
    ...(profiles ? ['Meet the teachers'] : []),
    offer === 'Public classes' ? 'Select a slot' : 'Tell us about your event',
  ].join(' → '),
  Action: offer === 'Public classes' ? 'Book class' : 'Request a quote',
})

const result = preview(
  'Public classes', // Offer (Public classes / Private events)
  false, // Show instructor profiles
)
console.table(result)
```

**Apply** · Choose a studio offering and see the page sequence and final call to action. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#site-planning-with-sitemd) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/site-planning-with-sitemd) · [↑ Contents](#contents)

## Stitch design handoff

<!-- entry: stitch-design-handoff -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use design-md with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node stitch-design-handoff.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/google-labs-code/stitch-skills/tree/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-utilities/skills/design-md
```

**File** · `stitch-design-handoff.mjs`

```js
// Stitch design handoff · local teaching model
// Choose the page character and material to see the handoff notes change.
const preview = (mode, surface) => ({
  Heading: mode === 'Editorial' ? 'Serif, generous leading' : 'Sans serif, compact rows',
  Frame: surface === 'Flat' ? 'One fine dividing line' : 'Soft shadow on cards',
  Measure: mode === 'Editorial' ? '60 characters' : '80 characters',
})

const result = preview(
  'Editorial', // Direction (Editorial / Utility)
  'Flat', // Surfaces (Flat / Raised)
)
console.table(result)
```

**Apply** · Choose the page character and material to see the handoff notes change. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#stitch-design-handoff) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stitch-design-handoff) · [↑ Contents](#contents)

## Extract a design system from code

<!-- entry: extract-a-design-system-from-code -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use stitch::extract-design-md with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node extract-a-design-system-from-code.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/google-labs-code/stitch-skills/tree/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-design/skills/extract-design-md
```

**File** · `extract-a-design-system-from-code.mjs`

```js
// Extract a design system from code · local teaching model
// Change the menu gap and the number of cards to inspect the spacing inventory.
const preview = (gap, cards) => ({
  Values: gap === 12 ? '12px × ' + (cards + 2) : '12px × ' + cards + ', ' + gap + 'px × 2',
  Roles: 'Card spacing and menu density',
  Review: gap === 12 ? 'Same value, check both uses' : 'Keep the menu exception visible',
})

const result = preview(
  8, // Menu gap (4–20 px)
  8, // Cards (1–12)
)
console.table(result)
```

**Apply** · Change the menu gap and the number of cards to inspect the spacing inventory. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#extract-a-design-system-from-code) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/extract-a-design-system-from-code) · [↑ Contents](#contents)

## Stitch to React

<!-- entry: stitch-to-react -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use stitch::react-components with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node stitch-to-react.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/google-labs-code/stitch-skills/tree/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-build/skills/react-components
```

**File** · `stitch-to-react.mjs`

```js
// Stitch to React · local teaching model
// Change the catalogue size and display mode to plan the component tree.
const preview = (n, layout) => ({
  Tree: n
    ? 'Catalog → ' +
      layout +
      ' → ' +
      (layout === 'Grid' ? 'ProductCard' : 'ProductRow') +
      ' × ' +
      n
    : 'Catalog → EmptyState',
  Keys: n
    ? Array.from({ length: n }, (_, i) => 'sku-' + (i + 1)).join(', ')
    : 'No product keys',
})

const result = preview(
  4, // Products (0–10)
  'Grid', // Layout (Grid / List)
)
console.table(result)
```

**Apply** · Change the catalogue size and display mode to plan the component tree. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ui-design.md#stitch-to-react) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stitch-to-react) · [↑ Contents](#contents)
