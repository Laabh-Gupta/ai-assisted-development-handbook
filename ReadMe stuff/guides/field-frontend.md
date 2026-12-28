[Handbook](../README.md) · [New skills](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new)

# Frontend & Motion · Skill exercises

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Contents

| Section | Lessons |
| --- | --- |
| [React and layout](#react-and-layout) | [Responsive container layouts](#responsive-container-layouts) · [Reusable component contracts](#reusable-component-contracts) · [React composition patterns](#react-composition-patterns) · [React request waterfalls](#react-request-waterfalls) · [React state ownership](#react-state-ownership) · [React view transitions](#react-view-transitions) · [Next.js App Router boundaries](#nextjs-app-router-boundaries) |
| [Vue applications](#vue-applications) | [Vue component design](#vue-component-design) · [Vue composables](#vue-composables) · [Pinia stores](#pinia-stores) · [Vue Router navigation](#vue-router-navigation) · [Debug Vue updates](#debug-vue-updates) · [Vue component tests](#vue-component-tests) |
| [Mobile interfaces](#mobile-interfaces) | [Native Expo screens](#native-expo-screens) · [Expo design systems](#expo-design-systems) · [Expo Router links](#expo-router-links) · [Expo gesture animation](#expo-gesture-animation) · [React Native list performance](#react-native-list-performance) · [SwiftUI state and bindings](#swiftui-state-and-bindings) · [SwiftData persistence](#swiftdata-persistence) · [Swift task cancellation](#swift-task-cancellation) |
| [Expo projects](#expo-projects) | [Expo project structure](#expo-project-structure) · [Expo data fetching](#expo-data-fetching) · [Expo DOM components](#expo-dom-components) · [Migrate a web app to Expo](#migrate-a-web-app-to-expo) · [Expo development builds](#expo-development-builds) · [iOS App Clips with Expo](#ios-app-clips-with-expo) · [Expo SDK upgrades](#expo-sdk-upgrades) |
| [Loading and discovery](#loading-and-discovery) | [Core Web Vitals](#core-web-vitals) · [Page performance budgets](#page-performance-budgets) · [Search engine visibility](#search-engine-visibility) · [Browser compatibility review](#browser-compatibility-review) |
| [Svelte components](#svelte-components) | [Checking a Svelte component](#checking-a-svelte-component) · [Derived values in Svelte](#derived-values-in-svelte) |

## React and layout

### Responsive container layouts

**GitHub agent skill** · Let a component rearrange itself according to the space it actually has.

**Source skill** · `responsive-design`

**How it works** · A product card may sit in a narrow sidebar on a large desktop. Measuring its own container lets it stack the photo above the title in that sidebar and spread out in a wide results area.

**Technical detail** · Set container-type to inline-size on the parent and use an @container rule for the child. Provide a simple layout before the query applies.

**Example** · A product moves between a sidebar and a full results panel without changing the overall browser width.

**Verify** · Make the panel narrower than the breakpoint. The card should stack without losing its price, title or button.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/responsive-design/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-frontend.md#responsive-container-layouts) · [↑ Contents](#contents)

### Reusable component contracts

**GitHub agent skill** · Give a shared control a small set of predictable inputs and events.

**Source skill** · `web-component-design`

**How it works** · Think about what the page using a control needs to know. The page might need the selected date and a change event, while the calendar keeps track of which month is open.

**Technical detail** · Separate public values, events and slots from internal state. Document defaults and decide who owns the value before supporting controlled and uncontrolled modes.

**Example** · An adjustable quantity field accepts a starting count and a maximum. A parent page listens for valid changes.

**Verify** · Try adding at the maximum and removing at zero. Neither action should send an impossible quantity to the parent.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/web-component-design/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-frontend.md#reusable-component-contracts) · [↑ Contents](#contents)

### React composition patterns

**GitHub agent skill** · Build flexible React screens without a switch for every possible variation.

**Source skill** · `vercel-composition-patterns`

**How it works** · Start with the parts a team wants to rearrange. A dialog can provide the frame and focus behaviour while its callers supply different headings, contents and actions.

**Technical detail** · Compose components through children or named slots. Place shared state near its consumers and keep page-specific actions outside the reusable shell.

**Example** · An edit dialog contains a form and a Save button. A read-only version uses the same frame with a summary and Close.

**Verify** · Render both versions at once. Opening or editing one should leave the other version and its data unchanged.

[vercel-labs/agent-skills · SKILL.md](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/composition-patterns/SKILL.md) · [MIT licence](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md#license) · [Commands and code](../starters/field-frontend.md#react-composition-patterns) · [↑ Contents](#contents)

### React request waterfalls

**GitHub agent skill** · Start independent data requests together so one slow response does not hold up the rest.

**Source skill** · `vercel-react-best-practices`

**How it works** · If an account summary and a news feed need only the same user ID, the second request can start while the first runs. If the feed needs a value from the summary, keep that dependency explicit.

**Technical detail** · Start independent promises before awaiting their results. Handle a failed optional request separately when the main page should remain usable.

**Example** · An account page loads a profile and recent activity. Measure the time until both are available with the same simulated network delays.

**Verify** · Check a request timeline for overlapping independent calls. Make one response fail and verify that the remaining section still has a clear state.

[vercel-labs/agent-skills · SKILL.md](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices/SKILL.md) · [MIT licence](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md#license) · [Commands and code](../starters/field-frontend.md#react-request-waterfalls) · [↑ Contents](#contents)

### React state ownership

**GitHub agent skill** · Decide where a piece of information belongs so two parts of a screen agree.

**Source skill** · `react-state-management`

**How it works** · Keep a temporary draft next to its input. Put shared selections in a common parent or store, and give information fetched from a server a separate refresh policy.

**Technical detail** · Choose one source of truth per value. Derive filtered lists during rendering and avoid saving independent copies of the same result in multiple stores.

**Example** · A shop filter changes both the product grid and its visible count. A pending search term can stay inside the search box.

**Verify** · Remove a filter and navigate back. The count, selected filters and displayed rows should describe the same set of products.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/frontend-mobile-development/skills/react-state-management/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-frontend.md#react-state-ownership) · [↑ Contents](#contents)

### React view transitions

**GitHub agent skill** · Keep a selected item recognisable as a visitor moves from a list to its detail page.

**Source skill** · `vercel-react-view-transitions`

**How it works** · A photo can keep its identity while the surrounding layout changes. Give it a matching name in the two views, then keep an ordinary navigation path for people who prefer less motion.

**Technical detail** · Use the view transition support available in the installed React release and browser. Keep names unique per visible element and fall back when support is missing.

**Example** · A gallery thumbnail expands into the same photo on an article without delaying the back link.

**Verify** · Navigate both ways with reduced motion and without the transition API. The same content and navigation should work in all cases.

[vercel-labs/agent-skills · SKILL.md](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-view-transitions/SKILL.md) · [MIT licence](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md#license) · [Commands and code](../starters/field-frontend.md#react-view-transitions) · [↑ Contents](#contents)

### Next.js App Router boundaries

**GitHub agent skill** · Keep data loading on the server and send only the interactive parts to the browser.

**Source skill** · `nextjs-app-router-patterns`

**How it works** · A product description can arrive as ready-to-read content. Its quantity picker still needs browser state. Draw the boundary around that control so the whole page does not need client code.

**Technical detail** · Server Components can fetch data and pass serialisable props into Client Components. Use a Suspense boundary for a slow independent section and provide an accessible fallback.

**Example** · A product page shows a title immediately while reviews finish loading. The quantity control stays usable during the wait.

**Verify** · Delay the review request. Confirm the title appears first and only the interactive component depends on client state.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/frontend-mobile-development/skills/nextjs-app-router-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-frontend.md#nextjs-app-router-boundaries) · [↑ Contents](#contents)

## Vue applications

### Vue component design

**GitHub agent skill** · Build a Vue screen from small components with clear jobs.

**Source skill** · `vue-best-practices`

**How it works** · Let the parent supply the data and let a child describe what happened. A list can display invitations and request a change while the page decides whether to save it.

**Technical detail** · Use Vue 3 single-file components, declared props and emits. Compute derived values from reactive sources so totals stay consistent after edits.

**Example** · A guest row asks its parent to confirm or withdraw an invitation. The event summary counts the accepted invitations.

**Verify** · Change two rows in different orders. The parent should receive one event per action and the total should never exceed the guest count.

[vuejs-ai/skills · SKILL.md](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-best-practices/SKILL.md) · [MIT licence](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/LICENSE) · [Commands and code](../starters/field-frontend.md#vue-component-design) · [↑ Contents](#contents)

### Vue composables

**GitHub agent skill** · Share a small piece of behaviour between Vue screens even when one input changes over time.

**Source skill** · `create-adaptable-composable`

**How it works** · Imagine two product lists that both need a price filter. One gets a fixed limit and the other gets a value from a slider. A reusable helper can accept both forms and keep each list up to date.

**Technical detail** · For a reactive source, call toValue inside a computed value or tracked effect. Clean up listeners or pending work when the owner goes away.

**Example** · A product search and a sale page use the same helper with either a fixed price limit or a changing one.

**Verify** · Move the slider twice. The reactive list should follow the changes while the fixed list keeps its original limit.

[vuejs-ai/skills · SKILL.md](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/create-adaptable-composable/SKILL.md) · [MIT licence](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/LICENSE) · [Commands and code](../starters/field-frontend.md#vue-composables) · [↑ Contents](#contents)

### Pinia stores

**GitHub agent skill** · Keep shared Vue data consistent when several components can change it.

**Source skill** · `vue-pinia-best-practices`

**How it works** · Put the basket contents in a single store. A page can update quantities while a header reads the running total without passing updates through every component in between.

**Technical detail** · Use actions for changes and getters for derived values. When extracting reactive state or getters from a store, preserve their reactivity with storeToRefs.

**Example** · A shopper changes notebooks and pens on a product page. The basket indicator and checkout amount both follow the same quantities.

**Verify** · Set the amounts to zero, then add one of each. Verify that the badge shows two and the total equals the sum of both items.

[vuejs-ai/skills · SKILL.md](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-pinia-best-practices/SKILL.md) · [MIT licence](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/LICENSE) · [Commands and code](../starters/field-frontend.md#pinia-stores) · [↑ Contents](#contents)

### Vue Router navigation

**GitHub agent skill** · Connect a URL to the right Vue screen even when only the record ID changes.

**Source skill** · `vue-router-best-practices`

**How it works** · When someone moves from one customer to another, the router may reuse the page. Watch the changing part of the address and refresh the correct record before showing its details.

**Technical detail** · Use a named route with params. Handle stale loads and unsaved edits in a route update or leave guard, and keep access enforcement on the server.

**Example** · A librarian moves from book 12 to book 15 while a note about book 12 is still unsaved.

**Verify** · Switch records quickly, then use Back. No note or late response should appear under the wrong book.

[vuejs-ai/skills · SKILL.md](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-router-best-practices/SKILL.md) · [MIT licence](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/LICENSE) · [Commands and code](../starters/field-frontend.md#vue-router-navigation) · [↑ Contents](#contents)

### Debug Vue updates

**GitHub agent skill** · Work out why a Vue page shows old data or stops updating after navigation.

**Source skill** · `vue-debug-guides`

**How it works** · Follow one value from the user action to the screen. Check when each request started and which result arrived last. A late reply can overwrite newer work even when both requests succeeded.

**Technical detail** · Tag async requests with a sequence number or cancel stale work. Inspect Vue warnings and lifecycle timing before rewriting the state model.

**Example** · A search for red starts first but finishes after a search for red shoes. The shorter query must never replace the later results.

**Verify** · Force the first request to finish last. Only the latest search should remain visible and loading should end correctly.

[vuejs-ai/skills · SKILL.md](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-debug-guides/SKILL.md) · [MIT licence](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/LICENSE) · [Commands and code](../starters/field-frontend.md#debug-vue-updates) · [↑ Contents](#contents)

### Vue component tests

**GitHub agent skill** · Check what someone can see and do after a Vue component updates.

**Source skill** · `vue-testing-best-practices`

**How it works** · Mount one component with known props, perform a real interaction and wait for the screen to settle. Check the message or event the parent actually depends on.

**Technical detail** · Use Vue Test Utils with a compatible runner such as Vitest. Await triggered updates and settle pending promises separately when the component loads data.

**Example** · A seat selector emits the chosen section on confirmation but refuses to submit a sold-out section.

**Verify** · Test an available and a sold-out section. Check the emitted payload in the first test and the visible explanation in the second.

[vuejs-ai/skills · SKILL.md](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/skills/vue-testing-best-practices/SKILL.md) · [MIT licence](https://github.com/vuejs-ai/skills/blob/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78/LICENSE) · [Commands and code](../starters/field-frontend.md#vue-component-tests) · [↑ Contents](#contents)

## Mobile interfaces

### Native Expo screens

**GitHub agent skill** · Make a mobile screen feel at home on the device running it.

**Source skill** · `expo-native-ui`

**How it works** · Start with the controls and navigation patterns people already recognise on their phone. Leave room for the top inset, the home indicator and the keyboard before placing the main action.

**Technical detail** · Use platform-aware controls, safe area insets and semantic colours. Check touch targets on hardware and avoid hard-coded assumptions about the system bars.

**Example** · A check-in screen keeps its main button above the bottom system area even on phones with different insets.

**Verify** · Test a device with a home indicator and a device with navigation buttons. The action must stay visible when the keyboard opens.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-native-ui/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#native-expo-screens) · [↑ Contents](#contents)

### Expo design systems

**GitHub agent skill** · Use the same theme choices across multiple mobile screens.

**Source skill** · `expo-design-system`

**How it works** · Collect the colours and text styles for actions, labels and surfaces. Give each one a clear purpose so a change to the system theme updates every screen consistently.

**Technical detail** · Expose semantic tokens through a shared theme provider and derive component variants from those tokens. Keep device text scaling enabled.

**Example** · The same membership card appears in the wallet and on the home screen. Both should change together when the phone switches to dark mode.

**Verify** · Switch themes while each screen is open. Compare text, icon and disabled colours in both appearances.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-design-system/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#expo-design-systems) · [↑ Contents](#contents)

### Expo Router links

**GitHub agent skill** · Open the right mobile screen straight from a shared link.

**Source skill** · `expo-router`

**How it works** · Name the fixed part of the path after the collection and give each item its own identifier. Check what happens when a visitor opens the link before the app has loaded any other screen.

**Technical detail** · A dynamic route segment maps a path to a route parameter. Validate the identifier and handle missing records before displaying the detail view.

**Example** · A visitor opens a festival pass link and lands on event 42, even after closing the app completely.

**Verify** · Open a valid link from a cold start, then try a missing event. Confirm that both screens provide a route back to the events list.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-router/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#expo-router-links) · [↑ Contents](#contents)

### Expo gesture animation

**GitHub agent skill** · Make a draggable mobile panel settle naturally after release.

**Source skill** · `expo-animation`

**How it works** · Use the distance moved and the direction of the final swipe to decide where a sheet should stop. Always give a tap or keyboard alternative for someone who cannot drag.

**Technical detail** · Keep gesture updates and animated values close to the UI thread. Clamp translation to the visible track and honour reduced motion when settling.

**Example** · An itinerary panel can sit halfway up the screen or open fully. A quick upward gesture should open it even from the halfway position.

**Verify** · Release near each stop, try a fast swipe and turn reduced motion on. The same destinations must remain reachable.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-animation/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#expo-gesture-animation) · [↑ Contents](#contents)

### React Native list performance

**GitHub agent skill** · Keep long mobile feeds responsive by drawing only the rows near the screen.

**Source skill** · `vercel-react-native-skills`

**How it works** · A phone cannot show a thousand cards at once. Estimate how many fit, leave a little extra room for fast scrolling and measure how much memory the extra rows use.

**Technical detail** · A virtualised list reuses a moving render window. Use stable keys, keep expensive work out of item rendering and verify performance on a representative device.

**Example** · A transit feed has 500 departures. Compare drawing the full list with a small window around the visible rows.

**Verify** · Scroll quickly on a lower-powered device. Check for empty gaps and confirm that recycled rows do not inherit the wrong selection.

[vercel-labs/agent-skills · SKILL.md](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-native-skills/SKILL.md) · [MIT licence](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md#license) · [Commands and code](../starters/field-frontend.md#react-native-list-performance) · [↑ Contents](#contents)

### SwiftUI state and bindings

**GitHub agent skill** · Let two Apple interface controls edit the same underlying value.

**Source skill** · `swiftui`

**How it works** · A settings screen can own a preference and pass an editable connection to a child control. That way the child changes the setting directly and the parent summary stays current.

**Technical detail** · Use State for local ownership and Binding for writable access from a child. Keep a separate draft only when the interface has an explicit save or cancel step.

**Example** · A notifications editor updates a summary in the parent. A cancelled draft should leave the stored setting untouched.

**Verify** · Toggle a preference, cancel it and reopen the editor. Repeat with Save and check that the summary changes only once.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/swiftui/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-frontend.md#swiftui-state-and-bindings) · [↑ Contents](#contents)

### SwiftData persistence

**GitHub agent skill** · Keep a list of records on an Apple device between launches.

**Source skill** · `swiftdata`

**How it works** · Separate the objects a person is editing from the records that have actually been saved. A list can update immediately, but a failed write still needs a visible recovery path.

**Technical detail** · Define model identity, use a model container and a context, and test queries with an isolated store. Decide how save errors affect unsaved edits.

**Example** · A field journal starts with three stored notes. A writer adds several drafts before the next successful save.

**Verify** · Save, close the test container and reopen the same store. Only the confirmed records should return after an explicit rollback.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/swiftdata/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-frontend.md#swiftdata-persistence) · [↑ Contents](#contents)

### Swift task cancellation

**GitHub agent skill** · Stop older asynchronous work from taking over a newer screen.

**Source skill** · `swift-concurrency`

**How it works** · If a visitor opens two results in quick succession, the first request may finish last. Cancel the obsolete work and check that the current screen still wants the answer before applying it.

**Technical detail** · Swift task cancellation is cooperative. Check for cancellation around suspension points and keep view-facing state isolated to the main actor.

**Example** · A map begins loading a mountain forecast before the visitor switches to a coastal town. Only the coastal forecast belongs in the current view.

**Verify** · Delay the first response and navigate away. Verify that the earlier task neither changes the screen nor triggers a misleading error.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/swift-concurrency/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-frontend.md#swift-task-cancellation) · [↑ Contents](#contents)

## Expo projects

### Expo project structure

**GitHub agent skill** · Separate mobile routes from reusable components and feature logic.

**Source skill** · `expo-project-structure`

**How it works** · A file inside the routes folder can become part of navigation. Keep helpers and display components in their own folders so adding a button does not accidentally add a new screen.

**Technical detail** · Use a consistent route root such as src/app. Keep files that should never appear as routes outside it and match the import aliases to the chosen source layout.

**Example** · A team adds a product screen, a price label and a formatting helper to the same Expo project.

**Verify** · Inspect the generated routes. The product screen should be reachable and the helper and label should have no routes.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-project-structure/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#expo-project-structure) · [↑ Contents](#contents)

### Expo data fetching

**GitHub agent skill** · Keep a mobile screen useful when the connection disappears.

**Source skill** · `expo-data-fetching`

**How it works** · Show the last useful information while a fresh request runs. Label old data clearly and offer a retry if nothing is available.

**Technical detail** · Use stable query keys that include the active account. Decide when to refresh on app focus and cancel requests whose results are no longer needed.

**Example** · A traveller opens a timetable in a tunnel. The app can show the last saved list and explain when it was updated.

**Verify** · Open once online, reopen offline with and without saved data, then reconnect. Confirm a different account cannot see the first account’s timetable.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-data-fetching/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#expo-data-fetching) · [↑ Contents](#contents)

### Expo DOM components

**GitHub agent skill** · Reuse a browser-only widget inside a native app when rewriting it would take time.

**Source skill** · `expo-dom`

**How it works** · Keep the part that needs the browser in a small, clearly marked component. Pass plain values across its boundary and make sure the app still has a useful screen if the widget fails.

**Technical detail** · A use dom boundary runs web content in a native web view on supported platforms. Keep data small and account for asynchronous communication and differences in scrolling.

**Example** · A field guide embeds an existing HTML chart inside an Expo screen while the title and controls stay native.

**Verify** · Try the chart on web and a physical phone. Disable it and check for a readable data table and working back navigation.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-dom/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#expo-dom-components) · [↑ Contents](#contents)

### Migrate a web app to Expo

**GitHub agent skill** · Move a React feature to mobile a little at a time.

**Source skill** · `expo-web-to-native`

**How it works** · Separate calculations and data rules from the pieces that rely on a browser. Keep the shared parts under test while you replace navigation, inputs and device access screen by screen.

**Technical detail** · Inventory DOM calls, CSS, storage and browser APIs. Select a native replacement or narrow web boundary for each dependency and test navigation on both platforms.

**Example** · A shopping app can share the price calculator, but the basket view needs native controls and a mobile back action.

**Verify** · Run the same basket fixtures through both clients. Compare totals, then check focus and Back on a device.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-web-to-native/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#migrate-a-web-app-to-expo) · [↑ Contents](#contents)

### Expo development builds

**GitHub agent skill** · Decide when a mobile change needs a new development app on the device.

**Source skill** · `expo-dev-client`

**How it works** · Editing a label can use the current development client. Installing a library that needs native code changes what the app contains, so the client on the phone may need to be built again.

**Technical detail** · A development build includes the project’s native dependencies and configuration. Compare native capabilities with the JavaScript bundle before testing a change.

**Example** · A tester already has a build for the catalogue. The next branch adds a native scanner module.

**Verify** · Open the old build and check which modules exist. Install a compatible test build and repeat the scan before reviewing the interface.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-dev-client/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#expo-development-builds) · [↑ Contents](#contents)

### iOS App Clips with Expo

**GitHub agent skill** · Give someone one quick action without asking them to install the full app first.

**Source skill** · `expo-app-clip`

**How it works** · Choose a narrow task that makes sense from a physical cue, such as a code on a rental bike. Open the correct item directly and leave account management to the full app.

**Technical detail** · Configure a separate App Clip target and associated domains. Verify the invocation URL and keep assets, frameworks and capabilities within the target’s supported scope.

**Example** · Scanning a bicycle code opens the named station and a short hire flow. A missing station should lead to a location picker.

**Verify** · Test valid and stale links on a supported device. Check the full app path and the lightweight path independently.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-app-clip/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#ios-app-clips-with-expo) · [↑ Contents](#contents)

### Expo SDK upgrades

**GitHub agent skill** · Update a mobile project while keeping its native libraries in step.

**Source skill** · `expo-upgrade`

**How it works** · Record a working build and its main user journeys first. Change the framework and compatible packages together, then test one platform at a time so an unexpected change has a small search area.

**Technical detail** · Check the target SDK release notes and dependency compatibility. Treat native project changes and JavaScript updates as separate parts of the upgrade.

**Example** · A camera screen works on the old release. The team checks dependencies and retests the permission flow after the upgrade.

**Verify** · Build a clean development client and open the camera on both supported platforms. Recheck previously denied permission as well as a fresh install.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/expo-upgrade/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-frontend.md#expo-sdk-upgrades) · [↑ Contents](#contents)

## Loading and discovery

### Core Web Vitals

**GitHub agent skill** · Identify whether loading, delayed input or unexpected movement is hurting the experience.

**Source skill** · `core-web-vitals`

**How it works** · A page may paint quickly yet pause on the first click. Look at when the main content appears, how quickly interactions respond and whether the layout moves. A single score can hide the difference.

**Technical detail** · Read LCP, INP and CLS separately. Assess the 75th percentile by device class when field data exists and use controlled traces to explain the result.

**Example** · A search page displays its main content quickly but stalls when a visitor opens filters. Investigate the interaction trace first.

**Verify** · Change one slow interaction, repeat the same trace and watch the relevant field metric over a comparable period.

[addyosmani/web-quality-skills · SKILL.md](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/core-web-vitals/SKILL.md) · [MIT licence](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/LICENSE) · [Commands and code](../starters/field-frontend.md#core-web-vitals) · [↑ Contents](#contents)

### Page performance budgets

**GitHub agent skill** · Set a size limit for the files a page needs before a visitor can use it.

**Source skill** · `performance`

**How it works** · List the scripts, pictures and fonts required for the first view. Compare a proposed change with that list and measure whether it slows the page on an ordinary connection.

**Technical detail** · Measure transferred bytes under consistent cache conditions. Keep resource budgets separate from real loading and interaction metrics because a small file can still be expensive to process.

**Example** · A catalogue page has a 450 KB transfer budget. A new carousel adds a script and two images above the fold.

**Verify** · Load the same route with an empty cache before and after the change. Check transferred bytes, visual quality and interaction time.

[addyosmani/web-quality-skills · SKILL.md](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/performance/SKILL.md) · [MIT licence](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/LICENSE) · [Commands and code](../starters/field-frontend.md#page-performance-budgets) · [↑ Contents](#contents)

### Search engine visibility

**GitHub agent skill** · Help a public page appear in search results with the right title and address.

**Source skill** · `seo`

**How it works** · Give each useful page a clear name and a link people can follow. When multiple addresses show the same content, identify a preferred one and check that the page can be read without signing in.

**Technical detail** · Inspect the response, canonical URL, rendered title and robots directives together. A canonical is a hint and eligibility cannot guarantee ranking or inclusion.

**Example** · A studio lists one class under several campaign links. Its preferred address should remain the plain class URL.

**Verify** · Fetch the public address and a campaign version. Confirm the title describes the class and the canonical points to a working page.

[addyosmani/web-quality-skills · SKILL.md](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/seo/SKILL.md) · [MIT licence](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/LICENSE) · [Commands and code](../starters/field-frontend.md#search-engine-visibility) · [↑ Contents](#contents)

### Browser compatibility review

**GitHub agent skill** · Find modern browser features that need a fallback on older devices.

**Source skill** · `best-practices`

**How it works** · Start with a real visitor task. Turn off an optional browser feature and check whether the task still has a usable path. A fallback can be as simple as selecting text to copy by hand.

**Technical detail** · Prefer feature detection to user-agent strings. Test the rejected-promise path separately because a browser may expose an API but deny access to it.

**Example** · A share page copies a link to the clipboard. It also shows a selectable address when automatic copying is denied.

**Verify** · Repeat with clipboard access allowed, denied and unavailable. Never show a success message after a failed copy.

[addyosmani/web-quality-skills · SKILL.md](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/best-practices/SKILL.md) · [MIT licence](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/LICENSE) · [Commands and code](../starters/field-frontend.md#browser-compatibility-review) · [↑ Contents](#contents)

## Svelte components

### Checking a Svelte component

**GitHub agent skill** · Match a warning to the right guide and test the change in a small component.

**Source skill** · `svelte-code-writer`

**How it works** · When a button looks correct but the click count stays fixed, follow the value from the click handler to the text on screen. Find the guide for that part of the component and check your fix in isolation.

**Technical detail** · Match the Svelte version in the project, look up the relevant documentation and inspect the component with the Svelte tools. Run the project’s Svelte checks and exercise the interaction.

**Example** · A counter in a Svelte 5 runes component increments a plain variable. It needs reactive state for the new count to appear on screen after each click.

**Verify** · Click twice with the keyboard and once with the pointer. Check the rendered count, review compiler warnings and verify that a second counter starts independently.

[sveltejs/ai-tools · SKILL.md](https://github.com/sveltejs/ai-tools/blob/0b1b4fca5d3000b15ca0c05ae6528b419f3f108b/tools/skills/svelte-code-writer/SKILL.md) · [MIT licence](https://github.com/sveltejs/ai-tools/blob/0b1b4fca5d3000b15ca0c05ae6528b419f3f108b/LICENSE) · [Svelte checks](https://svelte.dev/docs/cli/sv-check) · [Commands and code](../starters/field-frontend.md#checking-a-svelte-component) · [↑ Contents](#contents)

### Derived values in Svelte

**GitHub agent skill** · Keep totals in step with the numbers a person can edit.

**Source skill** · `svelte-core-bestpractices`

**How it works** · When a customer changes a quantity, the total should change with it. Save the quantity and price, then calculate the total from those two values whenever the page needs it.

**Technical detail** · Use Svelte 5 $state for editable values and $derived for a calculation that depends on them. Keep the calculation pure and use $derived.by when it needs several steps.

**Example** · A book costs eight credits and the basket starts with one copy. Changing the quantity updates the total without a second handler that remembers to copy it.

**Verify** · Change the price and quantity in both orders. Try zero copies. The total should always equal the current price times the current quantity.

[sveltejs/ai-tools · SKILL.md](https://github.com/sveltejs/ai-tools/blob/0b1b4fca5d3000b15ca0c05ae6528b419f3f108b/tools/skills/svelte-core-bestpractices/SKILL.md) · [MIT licence](https://github.com/sveltejs/ai-tools/blob/0b1b4fca5d3000b15ca0c05ae6528b419f3f108b/LICENSE) · [Svelte derived state](https://svelte.dev/docs/svelte/$derived) · [Commands and code](../starters/field-frontend.md#derived-values-in-svelte) · [↑ Contents](#contents)
