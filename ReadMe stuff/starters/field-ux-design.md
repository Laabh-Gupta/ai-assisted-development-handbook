[All starters](README.md) · [Guide](../guides/field-ux-design.md)

# User Experience · New examples

## Contents

[Accessible form controls](#accessible-form-controls) · [Screen reader testing](#screen-reader-testing) · [WCAG audit planning](#wcag-audit-planning) · [iOS accessibility and localisation](#ios-accessibility-and-localisation) · [Web interface review](#web-interface-review) · [Microinteraction design](#microinteraction-design) · [Plain language editing](#plain-language-editing) · [Prototype a risky interaction](#prototype-a-risky-interaction)

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Accessible form controls

<!-- entry: accessible-form-controls -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use accessibility with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node accessible-form-controls.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/accessibility
```

**File** · `accessible-form-controls.mjs`

```js
// Accessible form controls · local teaching model
// Remove the field label or hide the error link and compare what the field exposes.
const preview = (label, link) => ({
  Name: label ? 'Delivery postcode' : 'Missing accessible name',
  Description: link ? 'Enter the postcode for this address.' : 'Error is visually separate',
  Review:
    label && link ? 'Ready for a screen reader check' : 'Repair the field relationships',
})

const result = preview(
  true, // Visible label
  false, // Link error to field
)
console.table(result)
```

**Apply** · Remove the field label or hide the error link and compare what the field exposes. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ux-design.md#accessible-form-controls) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/accessible-form-controls) · [↑ Contents](#contents)

## Screen reader testing

<!-- entry: screen-reader-testing -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use screen-reader-testing with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node screen-reader-testing.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/accessibility-compliance/skills/screen-reader-testing
```

**File** · `screen-reader-testing.mjs`

```js
// Screen reader testing · local teaching model
// Choose a product and add context to the button. Compare the expected announcements.
const preview = (product, named, announce) => ({
  Button: named ? 'Remove ' + product : 'Remove',
  Feedback: announce ? product + ' removed' : 'No status announcement',
  Next: 'Check the next item or the empty basket',
})

const result = preview(
  'Desk lamp', // Product (Desk lamp / Wall clock)
  false, // Include product name
  true, // Announce change
)
console.table(result)
```

**Apply** · Choose a product and add context to the button. Compare the expected announcements. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ux-design.md#screen-reader-testing) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/screen-reader-testing) · [↑ Contents](#contents)

## WCAG audit planning

<!-- entry: wcag-audit-planning -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use wcag-audit-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node wcag-audit-planning.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/accessibility-compliance/skills/wcag-audit-patterns
```

**File** · `wcag-audit-planning.mjs`

```js
// WCAG audit planning · local teaching model
// Compare a clean scan with a keyboard check and a zoom check.
const preview = (count, keys, zoom) => ({
  Review:
    count || keys === 'Blocked' || zoom === 'Clipped'
      ? 'Record and reproduce findings'
      : keys === 'Passed' && zoom === 'Passed'
        ? 'Sample checked'
        : 'Manual work remains',
  Findings: count + Number(keys === 'Blocked') + Number(zoom === 'Clipped'),
  Pending: [keys, zoom].filter((v) => v === 'Untested').length,
})

const result = preview(
  0, // Scan issues (0–8)
  'Untested', // Keyboard (Untested / Blocked / Passed)
  'Untested', // Zoom (Untested / Clipped / Passed)
)
console.table(result)
```

**Apply** · Compare a clean scan with a keyboard check and a zoom check. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ux-design.md#wcag-audit-planning) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/wcag-audit-planning) · [↑ Contents](#contents)

## iOS accessibility and localisation

<!-- entry: ios-accessibility-and-localisation -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use ios-accessibility-localization with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node ios-accessibility-and-localisation.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/ios-accessibility-localization
```

**File** · `ios-accessibility-and-localisation.mjs`

```js
// iOS accessibility and localisation · local teaching model
// Switch languages and enlarge the type. This estimate flags a row worth checking on a device.
const preview = (language, scale) => {
  const label = { English: 'Book now', German: 'Jetzt reservieren', Arabic: 'احجز الآن' }[
    language
  ]
  return {
    Action: label,
    Direction: language === 'Arabic' ? 'Right to left' : 'Left to right',
    Layout:
      (label.length * 8 * scale) / 100 > 160 ? 'Try a stacked row' : 'Try a single row',
  }
}

const result = preview(
  'German', // Language (English / German / Arabic)
  150, // Text scale (100–220 %)
)
console.table(result)
```

**Apply** · Switch languages and enlarge the type. This estimate flags a row worth checking on a device. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ux-design.md#ios-accessibility-and-localisation) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ios-accessibility-and-localisation) · [↑ Contents](#contents)

## Web interface review

<!-- entry: web-interface-review -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use web-design-guidelines with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node web-interface-review.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines
```

**File** · `web-interface-review.mjs`

```js
// Web interface review · local teaching model
// Simulate a report request and inspect the button in each state.
const preview = (phase, focus, busy) => ({
  Button:
    phase === 'Finished'
      ? 'Open report'
      : phase === 'Working' && busy
        ? 'Preparing report…'
        : 'Create report',
  Focus: focus ? 'Visible ring' : 'Missing indicator',
  Action: phase === 'Working' ? 'Ignore repeat submission' : 'Available',
})

const result = preview(
  'Working', // Request (Ready / Working / Finished)
  true, // Show keyboard focus
  false, // Show progress
)
console.table(result)
```

**Apply** · Simulate a report request and inspect the button in each state. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ux-design.md#web-interface-review) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/web-interface-review) · [↑ Contents](#contents)

## Microinteraction design

<!-- entry: microinteraction-design -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use interaction-design with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node microinteraction-design.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/interaction-design
```

**File** · `microinteraction-design.mjs`

```js
// Microinteraction design · local teaching model
// Choose the save outcome and toggle reduced motion to compare the icon response.
const preview = (state, reduced) => ({
  Label: state === 'Failed' ? 'Retry save' : state,
  Icon: state === 'Failed' ? 'Alert' : state === 'Saved' ? 'Filled bookmark' : 'Clock',
  Motion: reduced ? 'None' : state === 'Saved' ? 'Short scale in' : 'Gentle fade',
})

const result = preview(
  'Saving', // Save state (Saving / Saved / Failed)
  false, // Reduce motion
)
console.table(result)
```

**Apply** · Choose the save outcome and toggle reduced motion to compare the icon response. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ux-design.md#microinteraction-design) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/microinteraction-design) · [↑ Contents](#contents)

## Plain language editing

<!-- entry: plain-language-editing -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use writing-guidelines with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node plain-language-editing.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/writing-guidelines
```

**File** · `plain-language-editing.mjs`

```js
// Plain language editing · local teaching model
// Select a missing column and compare the original error with a more useful version.
const preview = (column, next) => ({
  Original: 'The import could not be processed.',
  Revision:
    'The ' +
    column +
    ' column is missing.' +
    (next ? ' Add it to the first row and upload the file again.' : ''),
  Action: next ? 'Included' : 'Missing',
})

const result = preview(
  'Date', // Column (Date / Amount / Region)
  true, // Show next step
)
console.table(result)
```

**Apply** · Select a missing column and compare the original error with a more useful version. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ux-design.md#plain-language-editing) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/plain-language-editing) · [↑ Contents](#contents)

## Prototype a risky interaction

<!-- entry: prototype-a-risky-interaction -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use prototype with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node prototype-a-risky-interaction.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/prototype
```

**File** · `prototype-a-risky-interaction.mjs`

```js
// Prototype a risky interaction · local teaching model
// Change the number of successful attempts out of ten for each layout.
const preview = (drawer, page) => ({
  Observed:
    drawer === page
      ? 'Tie'
      : drawer > page
        ? 'More completed in the drawer'
        : 'More completed on the page',
  Gap: Math.abs(drawer - page) + ' out of 10',
  Next: 'Review where people stopped before deciding.',
})

const result = preview(
  7, // Drawer completions (0–10)
  9, // Page completions (0–10)
)
console.table(result)
```

**Apply** · Change the number of successful attempts out of ten for each layout. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ux-design.md#prototype-a-risky-interaction) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prototype-a-risky-interaction) · [↑ Contents](#contents)
