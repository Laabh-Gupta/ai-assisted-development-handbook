[All starters](README.md) · [Guide](../guides/field-frontend.md)

# Frontend & Motion · New examples

## Contents

[Responsive container layouts](#responsive-container-layouts) · [Reusable component contracts](#reusable-component-contracts) · [React composition patterns](#react-composition-patterns) · [React request waterfalls](#react-request-waterfalls) · [React state ownership](#react-state-ownership) · [React view transitions](#react-view-transitions) · [Next.js App Router boundaries](#nextjs-app-router-boundaries) · [Vue component design](#vue-component-design) · [Vue composables](#vue-composables) · [Pinia stores](#pinia-stores) · [Vue Router navigation](#vue-router-navigation) · [Debug Vue updates](#debug-vue-updates) · [Vue component tests](#vue-component-tests) · [Native Expo screens](#native-expo-screens) · [Expo design systems](#expo-design-systems) · [Expo Router links](#expo-router-links) · [Expo gesture animation](#expo-gesture-animation) · [React Native list performance](#react-native-list-performance) · [SwiftUI state and bindings](#swiftui-state-and-bindings) · [SwiftData persistence](#swiftdata-persistence) · [Swift task cancellation](#swift-task-cancellation) · [Expo project structure](#expo-project-structure) · [Expo data fetching](#expo-data-fetching) · [Expo DOM components](#expo-dom-components) · [Migrate a web app to Expo](#migrate-a-web-app-to-expo) · [Expo development builds](#expo-development-builds) · [iOS App Clips with Expo](#ios-app-clips-with-expo) · [Expo SDK upgrades](#expo-sdk-upgrades) · [Core Web Vitals](#core-web-vitals) · [Page performance budgets](#page-performance-budgets) · [Search engine visibility](#search-engine-visibility) · [Browser compatibility review](#browser-compatibility-review) · [Checking a Svelte component](#checking-a-svelte-component) · [Derived values in Svelte](#derived-values-in-svelte)

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Responsive container layouts

<!-- entry: responsive-container-layouts -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use responsive-design with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node responsive-container-layouts.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/responsive-design
```

**File** · `responsive-container-layouts.mjs`

```js
// Responsive container layouts · local teaching model
// Resize the sample card and move its breakpoint. Watch where the layout changes.
const preview = (width, stop) => ({
  Layout: width >= stop ? 'Side by side' : 'Stacked',
  Width: width + 'px',
  Rule: '@container (min-width: ' + stop + 'px)',
})

const result = preview(
  410, // Panel width (200–680 px)
  380, // Breakpoint (280–540 px)
)
console.table(result)
```

**Apply** · Resize the sample card and move its breakpoint. Watch where the layout changes. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#responsive-container-layouts) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/responsive-container-layouts) · [↑ Contents](#contents)

## Reusable component contracts

<!-- entry: reusable-component-contracts -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use web-component-design with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node reusable-component-contracts.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/web-component-design
```

**File** · `reusable-component-contracts.mjs`

```js
// Reusable component contracts · local teaching model
// Set the starting count and choose an action to see what the parent receives.
const preview = (n, action, disabled) => {
  const next = disabled ? n : Math.max(0, Math.min(5, n + (action === 'Add' ? 1 : -1)))
  return {
    Value: next,
    Event: n === next ? 'No change' : 'quantityChanged(' + next + ')',
    Limit: '0 to 5',
  }
}

const result = preview(
  2, // Quantity (0–5)
  'Add', // Action (Add / Remove)
  false, // Disabled
)
console.table(result)
```

**Apply** · Set the starting count and choose an action to see what the parent receives. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#reusable-component-contracts) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reusable-component-contracts) · [↑ Contents](#contents)

## React composition patterns

<!-- entry: react-composition-patterns -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vercel-composition-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node react-composition-patterns.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/composition-patterns
```

**File** · `react-composition-patterns.mjs`

```js
// React composition patterns · local teaching model
// Configure a dialog from independent sections and inspect the resulting component tree.
const preview = (mode, help) => ({
  Children: [
    'Title',
    mode === 'Edit' ? 'Form' : 'Summary',
    ...(help ? ['HelpLink'] : []),
    'Footer',
  ].join(' → '),
  Action: mode === 'Edit' ? 'Save changes' : 'Close',
  Owner: 'Dialog owns open state',
})

const result = preview(
  'Edit', // Mode (Edit / Preview)
  true, // Include help
)
console.table(result)
```

**Apply** · Configure a dialog from independent sections and inspect the resulting component tree. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#react-composition-patterns) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/react-composition-patterns) · [↑ Contents](#contents)

## React request waterfalls

<!-- entry: react-request-waterfalls -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vercel-react-best-practices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node react-request-waterfalls.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices
```

**File** · `react-request-waterfalls.mjs`

```js
// React request waterfalls · local teaching model
// Change both request durations and toggle the dependency. The times assume no other overhead.
const preview = (profile, feed, dependent) => ({
  Elapsed: (dependent ? profile + feed : Math.max(profile, feed)) + ' ms',
  Sequential: profile + feed + ' ms',
  Overlap: (dependent ? 0 : Math.min(profile, feed)) + ' ms',
})

const result = preview(
  350, // Profile (50–1000 ms)
  500, // Activity (50–1000 ms)
  false, // Needs profile result
)
console.table(result)
```

**Apply** · Change both request durations and toggle the dependency. The times assume no other overhead. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#react-request-waterfalls) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/react-request-waterfalls) · [↑ Contents](#contents)

## React state ownership

<!-- entry: react-state-ownership -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use react-state-management with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node react-state-ownership.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/frontend-mobile-development/skills/react-state-management
```

**File** · `react-state-ownership.mjs`

```js
// React state ownership · local teaching model
// Choose the source of an item and who reads it to see where it can live.
const preview = (value, shared) => ({
  Home:
    value === 'Server data'
      ? 'Query cache'
      : value === 'Shareable filter'
        ? 'URL parameters'
        : shared
          ? 'Closest shared parent'
          : 'Input component',
  Readers: shared ? 'Sibling views' : 'One view',
  Update: value === 'Server data' ? 'Refresh or invalidate' : 'Change the source once',
})

const result = preview(
  'Draft', // Value (Draft / Server data / Shareable filter)
  true, // Used by siblings
)
console.table(result)
```

**Apply** · Choose the source of an item and who reads it to see where it can live. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#react-state-ownership) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/react-state-ownership) · [↑ Contents](#contents)

## React view transitions

<!-- entry: react-view-transitions -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vercel-react-view-transitions with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node react-view-transitions.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-view-transitions
```

**File** · `react-view-transitions.mjs`

```js
// React view transitions · local teaching model
// Match a gallery item to the destination and try the reduced-motion fallback.
const preview = (from, to, reduce) => ({
  Transition: reduce ? 'Instant' : from === to ? 'Shared image' : 'Crossfade',
  Source: 'photo-' + from.toLowerCase(),
  Target: 'photo-' + to.toLowerCase(),
})

const result = preview(
  'Harbour', // Selected (Harbour / Forest)
  'Harbour', // Destination (Harbour / Forest)
  false, // Reduce motion
)
console.table(result)
```

**Apply** · Match a gallery item to the destination and try the reduced-motion fallback. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#react-view-transitions) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/react-view-transitions) · [↑ Contents](#contents)

## Next.js App Router boundaries

<!-- entry: nextjs-app-router-boundaries -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use nextjs-app-router-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node nextjs-app-router-boundaries.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/frontend-mobile-development/skills/nextjs-app-router-patterns
```

**File** · `nextjs-app-router-boundaries.mjs`

```js
// Next.js App Router boundaries · local teaching model
// Choose whether reviews are delayed and whether they share the page’s loading boundary.
const preview = (reviews, split) => ({
  First: reviews === 'Ready' || split ? 'Product details' : 'Page fallback',
  Reviews:
    reviews === 'Ready' ? 'Shown' : reviews === 'Slow' ? 'Loading…' : 'Retry reviews',
  Client: 'Quantity picker',
})

const result = preview(
  'Slow', // Reviews (Ready / Slow / Unavailable)
  true, // Separate boundary
)
console.table(result)
```

**Apply** · Choose whether reviews are delayed and whether they share the page’s loading boundary. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#nextjs-app-router-boundaries) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nextjs-app-router-boundaries) · [↑ Contents](#contents)

## Vue component design

<!-- entry: vue-component-design -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vue-best-practices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node vue-component-design.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vuejs-ai/skills/tree/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-best-practices
```

**File** · `vue-component-design.mjs`

```js
// Vue component design · local teaching model
// Pick an invitation and toggle its reply. Inspect the child event and the computed count.
const preview = (guest, answer) => {
  const replies = { Sal: true, Noor: false, Mae: true, [guest]: answer }
  return {
    Event: 'reply(' + guest + ', ' + answer + ')',
    Total: Object.values(replies).filter(Boolean).length + ' of 3',
  }
}

const result = preview(
  'Sal', // Guest (Sal / Noor / Mae)
  true, // Attending
)
console.table(result)
```

**Apply** · Pick an invitation and toggle its reply. Inspect the child event and the computed count. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#vue-component-design) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/vue-component-design) · [↑ Contents](#contents)

## Vue composables

<!-- entry: vue-composables -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use create-adaptable-composable with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node vue-composables.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vuejs-ai/skills/tree/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/create-adaptable-composable
```

**File** · `vue-composables.mjs`

```js
// Vue composables · local teaching model
// Move the price limit and switch between a fixed value and a live input.
const preview = (price, source) => {
  const cap = source === 'Reactive' ? price : 40
  return {
    Limit: cap,
    Matches: [10, 25, 45, 70, 85].filter((v) => v <= cap).join(', '),
    Slider: price,
  }
}

const result = preview(
  50, // Price limit (10–90)
  'Reactive', // Source (Reactive / Fixed at 40)
)
console.table(result)
```

**Apply** · Move the price limit and switch between a fixed value and a live input. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#vue-composables) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/vue-composables) · [↑ Contents](#contents)

## Pinia stores

<!-- entry: pinia-stores -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vue-pinia-best-practices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node pinia-stores.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vuejs-ai/skills/tree/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-pinia-best-practices
```

**File** · `pinia-stores.mjs`

```js
// Pinia stores · local teaching model
// Adjust both quantities to see what two store readers display.
const preview = (books, pens) => ({
  Badge: books + pens,
  Subtotal: (books * 450 + pens * 125) / 100 + ' credits',
  Checkout: books + pens ? 'Enabled' : 'Basket empty',
})

const result = preview(
  2, // Notebooks (0–6)
  3, // Pens (0–6)
)
console.table(result)
```

**Apply** · Adjust both quantities to see what two store readers display. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#pinia-stores) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pinia-stores) · [↑ Contents](#contents)

## Vue Router navigation

<!-- entry: vue-router-navigation -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vue-router-best-practices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node vue-router-navigation.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vuejs-ai/skills/tree/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-router-best-practices
```

**File** · `vue-router-navigation.mjs`

```js
// Vue Router navigation · local teaching model
// Pick a destination and decide whether the current book has an unsaved edit.
const preview = (book, dirty) => ({
  Requested: '/books/' + book,
  Action:
    Number(book) === 12
      ? 'Stay here'
      : dirty
        ? 'Confirm navigation'
        : 'Load the selected book',
  Visible: dirty ? 'Book 12' : 'Book ' + book,
})

const result = preview(
  '15', // Book (12 / 15 / 21 / 24)
  false, // Unsaved edit
)
console.table(result)
```

**Apply** · Pick a destination and decide whether the current book has an unsaved edit. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#vue-router-navigation) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/vue-router-navigation) · [↑ Contents](#contents)

## Debug Vue updates

<!-- entry: debug-vue-updates -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vue-debug-guides with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node debug-vue-updates.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vuejs-ai/skills/tree/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-debug-guides
```

**File** · `debug-vue-updates.mjs`

```js
// Debug Vue updates · local teaching model
// Slow the first response and enable a check for stale replies.
const preview = (first, guard) => ({
  Shown: first > 200 && !guard ? 'red' : 'red shoes',
  Last: first > 200 ? 'Older query' : 'Newer query',
  Check: first > 200 && !guard ? 'Late response replaced the page' : 'Latest results kept',
})

const result = preview(
  320, // First response (20–500 ms)
  false, // Ignore stale replies
)
console.table(result)
```

**Apply** · Slow the first response and enable a check for stale replies. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#debug-vue-updates) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/debug-vue-updates) · [↑ Contents](#contents)

## Vue component tests

<!-- entry: vue-component-tests -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vue-testing-best-practices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node vue-component-tests.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vuejs-ai/skills/tree/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-testing-best-practices
```

**File** · `vue-component-tests.mjs`

```js
// Vue component tests · local teaching model
// Choose the seat state and compare reading the component before and after its update.
const preview = (seats, settled) => ({
  Screen: !settled ? 'Choose seats' : seats === 'Available' ? 'Saved' : 'Section full',
  Expected: seats === 'Available' ? 'Saved' : 'Section full',
  Test: settled ? 'Read final state' : 'Wait for the update',
})

const result = preview(
  'Available', // Seats (Available / Sold out)
  true, // Await update
)
console.table(result)
```

**Apply** · Choose the seat state and compare reading the component before and after its update. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#vue-component-tests) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/vue-component-tests) · [↑ Contents](#contents)

## Native Expo screens

<!-- entry: native-expo-screens -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-native-ui with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node native-expo-screens.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-native-ui
```

**File** · `native-expo-screens.mjs`

```js
// Native Expo screens · local teaching model
// Vary the bottom inset and the content margin to calculate the space beneath an action.
const preview = (inset, gap) => ({
  'Bottom space': inset + gap + ' pt',
  'System inset': inset + ' pt',
  'Content margin': gap + ' pt',
})

const result = preview(
  34, // Bottom inset (0–50 pt)
  16, // Content margin (8–32 pt)
)
console.table(result)
```

**Apply** · Vary the bottom inset and the content margin to calculate the space beneath an action. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#native-expo-screens) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/native-expo-screens) · [↑ Contents](#contents)

## Expo design systems

<!-- entry: expo-design-systems -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-design-system with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node expo-design-systems.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-design-system
```

**File** · `expo-design-systems.mjs`

```js
// Expo design systems · local teaching model
// Switch appearance and choose a status to inspect the resolved token values.
const preview = (mode, status) => {
  const dark = mode === 'Dark'
  return {
    Surface: dark ? '#17212d' : '#ffffff',
    Text: dark ? '#f7fafc' : '#102030',
    Badge:
      status === 'Active' ? (dark ? '#8ce8be' : '#146041') : dark ? '#ffbf94' : '#933c12',
    Label: status,
  }
}

const result = preview(
  'Light', // Appearance (Light / Dark)
  'Active', // Membership (Active / Expired)
)
console.table(result)
```

**Apply** · Switch appearance and choose a status to inspect the resolved token values. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#expo-design-systems) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expo-design-systems) · [↑ Contents](#contents)

## Expo Router links

<!-- entry: expo-router-links -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-router with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node expo-router-links.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-router
```

**File** · `expo-router-links.mjs`

```js
// Expo Router links · local teaching model
// Choose an event and simulate a missing record to plan the destination.
const preview = (event, exists) => {
  const id = { Talk: 42, Concert: 63, Workshop: 85 }[event]
  return {
    Path: '/events/' + id,
    Route: 'events/[id].tsx',
    Screen: exists ? event + ' details' : 'Event unavailable',
    Exit: 'All events',
  }
}

const result = preview(
  'Talk', // Event (Talk / Concert / Workshop)
  true, // Record available
)
console.table(result)
```

**Apply** · Choose an event and simulate a missing record to plan the destination. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#expo-router-links) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expo-router-links) · [↑ Contents](#contents)

## Expo gesture animation

<!-- entry: expo-gesture-animation -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-animation with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node expo-gesture-animation.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-animation
```

**File** · `expo-gesture-animation.mjs`

```js
// Expo gesture animation · local teaching model
// Set the open fraction and release direction. Compare the chosen resting point.
const preview = (open, flick, reduce) => {
  const target = flick === 'Up' ? 100 : flick === 'Down' ? 0 : Math.round(open / 50) * 50
  return {
    Destination: target + '%',
    Travel: Math.abs(target - open) + '%',
    Transition: reduce ? 'Instant' : 'Spring to target',
  }
}

const result = preview(
  45, // Open amount (0–100 %)
  'None', // Flick (None / Up / Down)
  false, // Reduce motion
)
console.table(result)
```

**Apply** · Set the open fraction and release direction. Compare the chosen resting point. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#expo-gesture-animation) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expo-gesture-animation) · [↑ Contents](#contents)

## React Native list performance

<!-- entry: react-native-list-performance -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vercel-react-native-skills with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node react-native-list-performance.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-native-skills
```

**File** · `react-native-list-performance.mjs`

```js
// React Native list performance · local teaching model
// Change row height and overscan. This model estimates a middle window in a 720-unit feed.
const preview = (height, extra) => {
  const visible = Math.ceil(720 / height)
  return {
    'Visible rows': visible,
    'Rendered rows': visible + extra * 2,
    'Skipped rows': 500 - visible - extra * 2,
  }
}

const result = preview(
  80, // Row height (40–160)
  4, // Extra rows per side (0–24)
)
console.table(result)
```

**Apply** · Change row height and overscan. This model estimates a middle window in a 720-unit feed. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#react-native-list-performance) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/react-native-list-performance) · [↑ Contents](#contents)

## SwiftUI state and bindings

<!-- entry: swiftui-state-and-bindings -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use swiftui with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node swiftui-state-and-bindings.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/swiftui
```

**File** · `swiftui-state-and-bindings.mjs`

```js
// SwiftUI state and bindings · local teaching model
// Compare a live binding with an unsaved local draft of a switch.
const preview = (mode, on, save) => ({
  Editor: on ? 'On' : 'Off',
  Parent: (mode === 'Binding' || save) && on ? 'On' : 'Off',
  Commit: mode === 'Binding' ? 'Immediate' : save ? 'Saved' : 'Pending',
})

const result = preview(
  'Draft', // Editing (Binding / Draft)
  true, // Alerts on
  false, // Save draft
)
console.table(result)
```

**Apply** · Compare a live binding with an unsaved local draft of a switch. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#swiftui-state-and-bindings) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/swiftui-state-and-bindings) · [↑ Contents](#contents)

## SwiftData persistence

<!-- entry: swiftdata-persistence -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use swiftdata with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node swiftdata-persistence.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/swiftdata
```

**File** · `swiftdata-persistence.mjs`

```js
// SwiftData persistence · local teaching model
// Add drafts and simulate a save or rollback with automatic saving disabled.
const preview = (count, operation) => ({
  'Before operation': 3 + count,
  'On disk': operation === 'Save' ? 3 + count : 3,
  Pending: operation === 'Save failed' ? count : 0,
})

const result = preview(
  2, // New drafts (0–8)
  'Save', // Operation (Save / Rollback / Save failed)
)
console.table(result)
```

**Apply** · Add drafts and simulate a save or rollback with automatic saving disabled. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#swiftdata-persistence) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/swiftdata-persistence) · [↑ Contents](#contents)

## Swift task cancellation

<!-- entry: swift-task-cancellation -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use swift-concurrency with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node swift-task-cancellation.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/swift-concurrency
```

**File** · `swift-task-cancellation.mjs`

```js
// Swift task cancellation · local teaching model
// Change the late response and the cancellation check to see which weather report wins.
const preview = (last, guard) => ({
  Visible: guard ? 'Coast' : last,
  Discarded: guard ? 'Mountain' : 'None',
  Current: 'Coast',
  Result: last === 'Mountain' && !guard ? 'Stale content' : 'Correct forecast',
})

const result = preview(
  'Mountain', // Last reply (Mountain / Coast)
  true, // Check cancellation
)
console.table(result)
```

**Apply** · Change the late response and the cancellation check to see which weather report wins. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#swift-task-cancellation) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/swift-task-cancellation) · [↑ Contents](#contents)

## Expo project structure

<!-- entry: expo-project-structure -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-project-structure with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node expo-project-structure.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-project-structure
```

**File** · `expo-project-structure.mjs`

```js
// Expo project structure · local teaching model
// Classify a file and change the project root to see its suggested location.
const preview = (role, src) => ({
  Path:
    (src ? 'src/' : '') +
    {
      Screen: 'app/products/[id].tsx',
      Component: 'components/Price.tsx',
      Helper: 'lib/formatPrice.ts',
    }[role],
  Routable: role === 'Screen' ? 'Yes' : 'No',
})

const result = preview(
  'Screen', // File (Screen / Component / Helper)
  true, // Use src folder
)
console.table(result)
```

**Apply** · Classify a file and change the project root to see its suggested location. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#expo-project-structure) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expo-project-structure) · [↑ Contents](#contents)

## Expo data fetching

<!-- entry: expo-data-fetching -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-data-fetching with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node expo-data-fetching.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-data-fetching
```

**File** · `expo-data-fetching.mjs`

```js
// Expo data fetching · local teaching model
// Cut the connection and try each local cache state.
const preview = (network, cache) => {
  const online = network === 'Online',
    saved = cache === 'Same account'
  return {
    Display: online
      ? 'Fresh timetable'
      : saved
        ? 'Saved timetable'
        : 'No timetable available',
    Action: online ? 'Refresh on return' : saved ? 'Show last updated time' : 'Offer retry',
    Cache: cache,
  }
}

const result = preview(
  'Offline', // Connection (Offline / Online)
  'Same account', // Saved list (Same account / Different account / None)
)
console.table(result)
```

**Apply** · Cut the connection and try each local cache state. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#expo-data-fetching) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expo-data-fetching) · [↑ Contents](#contents)

## Expo DOM components

<!-- entry: expo-dom-components -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-dom with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node expo-dom-components.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-dom
```

**File** · `expo-dom-components.mjs`

```js
// Expo DOM components · local teaching model
// Switch platforms and simulate the widget failing to load.
const preview = (target, loaded) => ({
  Host: target === 'Web' ? 'Browser' : target + ' web view',
  Display: loaded ? 'Interactive chart' : 'Accessible table',
  Shared: 'Monthly totals as plain data',
})

const result = preview(
  'iOS', // Target (iOS / Android / Web)
  true, // Widget loaded
)
console.table(result)
```

**Apply** · Switch platforms and simulate the widget failing to load. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#expo-dom-components) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expo-dom-components) · [↑ Contents](#contents)

## Migrate a web app to Expo

<!-- entry: migrate-a-web-app-to-expo -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-web-to-native with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node migrate-a-web-app-to-expo.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-web-to-native
```

**File** · `migrate-a-web-app-to-expo.mjs`

```js
// Migrate a web app to Expo · local teaching model
// Classify one dependency and see what changes on the target platform.
const preview = (part, target) => ({
  Plan:
    target === 'Web' || part === 'Price rules'
      ? 'Reuse shared code'
      : part === 'DOM chart'
        ? 'Isolate a web widget'
        : 'Choose device storage',
  Check:
    part === 'Price rules'
      ? 'Same basket total'
      : part === 'DOM chart'
        ? 'Readable chart and table'
        : 'Reopen saved basket',
  Target: target,
})

const result = preview(
  'Price rules', // Dependency (Price rules / DOM chart / Browser storage)
  'iOS', // Target (iOS / Android / Web)
)
console.table(result)
```

**Apply** · Classify one dependency and see what changes on the target platform. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#migrate-a-web-app-to-expo) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/migrate-a-web-app-to-expo) · [↑ Contents](#contents)

## Expo development builds

<!-- entry: expo-development-builds -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-dev-client with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node expo-development-builds.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-dev-client
```

**File** · `expo-development-builds.mjs`

```js
// Expo development builds · local teaching model
// Pick a change and check whether the tester already has a matching native client.
const preview = (change, current) => ({
  Next:
    change === 'Text update' || current
      ? 'Reload JavaScript'
      : 'Build and install a matching client',
  Scope: change === 'Text update' ? 'Bundle only' : 'Native project',
  Device: current ? 'Matching' : 'Earlier build',
})

const result = preview(
  'New native module', // Change (New native module / Text update / Native config)
  false, // Matching client
)
console.table(result)
```

**Apply** · Pick a change and check whether the tester already has a matching native client. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#expo-development-builds) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expo-development-builds) · [↑ Contents](#contents)

## iOS App Clips with Expo

<!-- entry: ios-app-clips-with-expo -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-app-clip with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node ios-app-clips-with-expo.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-app-clip
```

**File** · `ios-app-clips-with-expo.mjs`

```js
// iOS App Clips with Expo · local teaching model
// Choose an installed state and try a link with no station information.
const preview = (full, link) => ({
  Destination: full ? 'Full app' : 'App Clip',
  Screen: link === 'Station 7' ? 'Hire at station 7' : 'Choose a station',
  Link: link === 'Station 7' ? '/hire/7' : '/hire',
})

const result = preview(
  false, // Full app installed
  'Station 7', // Link (Station 7 / No station)
)
console.table(result)
```

**Apply** · Choose an installed state and try a link with no station information. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#ios-app-clips-with-expo) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ios-app-clips-with-expo) · [↑ Contents](#contents)

## Expo SDK upgrades

<!-- entry: expo-sdk-upgrades -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use expo-upgrade with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node expo-sdk-upgrades.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-upgrade
```

**File** · `expo-sdk-upgrades.mjs`

```js
// Expo SDK upgrades · local teaching model
// Introduce mismatched packages or an older client to see the next upgrade check.
const preview = (issues, rebuilt, passed) => ({
  Next: issues
    ? 'Align dependency versions'
    : !rebuilt
      ? 'Rebuild development client'
      : !passed
        ? 'Retest camera on device'
        : 'Record the working upgrade',
  Remaining: issues + Number(!rebuilt) + Number(!passed),
  Packages: issues,
})

const result = preview(
  2, // Package mismatches (0–6)
  false, // Client rebuilt
  false, // Device test
)
console.table(result)
```

**Apply** · Introduce mismatched packages or an older client to see the next upgrade check. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#expo-sdk-upgrades) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expo-sdk-upgrades) · [↑ Contents](#contents)

## Core Web Vitals

<!-- entry: core-web-vitals -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use core-web-vitals with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node core-web-vitals.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/core-web-vitals
```

**File** · `core-web-vitals.mjs`

```js
// Core Web Vitals · local teaching model
// Change the sample percentile values and identify which measurements miss the good range.
const preview = (lcp, inp, cls) => {
  const slow = [
    lcp > 2500 ? 'Loading' : '',
    inp > 200 ? 'Interaction' : '',
    cls > 10 ? 'Layout' : '',
  ].filter(Boolean)
  return {
    Inspect: slow.join(', ') || 'All in the good range',
    Sample: lcp + ' ms · ' + inp + ' ms · ' + (cls / 100).toFixed(2),
  }
}

const result = preview(
  2200, // LCP (500–5000 ms)
  340, // INP (50–600 ms)
  6, // CLS in hundredths (0–40)
)
console.table(result)
```

**Apply** · Change the sample percentile values and identify which measurements miss the good range. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#core-web-vitals) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/core-web-vitals) · [↑ Contents](#contents)

## Page performance budgets

<!-- entry: page-performance-budgets -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use performance with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node page-performance-budgets.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/performance
```

**File** · `page-performance-budgets.mjs`

```js
// Page performance budgets · local teaching model
// Adjust script and image sizes. The estimate includes a fixed 60 KB for styles and fonts.
const preview = (js, images) => {
  const size = js + images + 60
  return {
    Transferred: size + ' KB',
    Budget: size > 450 ? size - 450 + ' KB over' : 450 - size + ' KB left',
    Largest: Math.max(js, images, 60) + ' KB',
  }
}

const result = preview(
  160, // Scripts (0–500 KB)
  280, // Images (0–600 KB)
)
console.table(result)
```

**Apply** · Adjust script and image sizes. The estimate includes a fixed 60 KB for styles and fonts. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#page-performance-budgets) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/page-performance-budgets) · [↑ Contents](#contents)

## Search engine visibility

<!-- entry: search-engine-visibility -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use seo with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node search-engine-visibility.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/seo
```

**File** · `search-engine-visibility.mjs`

```js
// Search engine visibility · local teaching model
// Try a blocked page or an indexing restriction, then check the preferred address.
const preview = (response, allow, tag) => ({
  Check:
    response !== 'Public'
      ? 'Check public access'
      : !allow
        ? 'Review noindex'
        : 'Eligible for discovery',
  Visited: '/classes/clay' + (tag ? '?utm_source=poster' : ''),
  Canonical: '/classes/clay',
})

const result = preview(
  'Public', // Response (Public / Sign in required / Missing)
  true, // Allow indexing
  true, // Tracking link
)
console.table(result)
```

**Apply** · Try a blocked page or an indexing restriction, then check the preferred address. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#search-engine-visibility) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/search-engine-visibility) · [↑ Contents](#contents)

## Browser compatibility review

<!-- entry: browser-compatibility-review -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use best-practices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node browser-compatibility-review.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/best-practices
```

**File** · `browser-compatibility-review.mjs`

```js
// Browser compatibility review · local teaching model
// Change browser support and permission. Inspect the feedback after a copy attempt.
const preview = (available, permission) => ({
  Feedback:
    available && permission === 'Granted' ? 'Link copied' : 'Select and copy the address',
  Method: !available
    ? 'Manual'
    : permission === 'Denied'
      ? 'Manual after rejection'
      : 'Clipboard write',
})

const result = preview(
  true, // Clipboard API
  'Granted', // Permission (Granted / Denied)
)
console.table(result)
```

**Apply** · Change browser support and permission. Inspect the feedback after a copy attempt. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#browser-compatibility-review) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/browser-compatibility-review) · [↑ Contents](#contents)

## Checking a Svelte component

<!-- entry: checking-a-svelte-component -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use svelte-code-writer with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node checking-a-svelte-component.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/sveltejs/ai-tools/tree/0b1b4fca5d3000b15ca0c05ae6528b419f3f108b/tools/skills/svelte-code-writer
```

**File** · `checking-a-svelte-component.mjs`

```js
// Checking a Svelte component · local teaching model
// Try a counter in a Svelte 5 runes component. A missing handler and a plain variable can both leave the screen unchanged.
const preview = (clicks, handler, kind) => {
  const count = handler ? clicks : 0
  const reactive = kind === 'Reactive state'
  return {
    'Value in handler': count,
    'Screen shows': reactive ? count : 0,
    'Guide to open': !handler
      ? 'Event attributes'
      : !reactive
        ? '$state'
        : 'Check the interaction',
  }
}

const result = preview(
  3, // Clicks (1–8)
  true, // Click handler
  'Plain variable', // Counter (Plain variable / Reactive state)
)
console.table(result)
```

**Apply** · Try a counter in a Svelte 5 runes component. A missing handler and a plain variable can both leave the screen unchanged. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#checking-a-svelte-component) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-a-svelte-component) · [↑ Contents](#contents)

## Derived values in Svelte

<!-- entry: derived-values-in-svelte -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use svelte-core-bestpractices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node derived-values-in-svelte.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/sveltejs/ai-tools/tree/0b1b4fca5d3000b15ca0c05ae6528b419f3f108b/tools/skills/svelte-core-bestpractices
```

**File** · `derived-values-in-svelte.mjs`

```js
// Derived values in Svelte · local teaching model
// Change the quantity and price of a book. Compare the original eight-credit snapshot with a total calculated from current values.
const preview = (qty, price, view) => {
  const total = qty * price
  const shown = view === 'Derived total' ? total : 8
  return {
    Calculation: qty + ' × ' + price,
    Expected: total + ' credits',
    Displayed: shown + ' credits',
    Check: total === shown ? 'Matches basket' : 'Stale total',
  }
}

const result = preview(
  3, // Copies (0–10)
  8, // Unit price (1–20)
  'Derived total', // Display (Derived total / Initial snapshot)
)
console.table(result)
```

**Apply** · Change the quantity and price of a book. Compare the original eight-credit snapshot with a total calculated from current values. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-frontend.md#derived-values-in-svelte) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/derived-values-in-svelte) · [↑ Contents](#contents)
