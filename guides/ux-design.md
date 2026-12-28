[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# UX and Accessibility

**Can people complete the task with a keyboard, a touch screen or reduced motion?**

Follow a task from entry to completion, including a mistake and recovery. Check the path with touch and a keyboard. Record what users can see, where focus moves and which information survives a retry.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [UX rules and reviews](#ux-rules-and-reviews) | [Impeccable](#impeccable) · [UI UX Pro Max](#ui-ux-pro-max) · [no-slop-ui](#no-slop-ui) |
| [Navigation patterns](#navigation-patterns) | [Animated Tabs](#animated-tabs) · [PillBase](#pillbase) · [Interactive hotspots and section links](#interactive-hotspots-and-section-links) · [Back to top](#back-to-top) |
| [Input and motion preferences](#input-and-motion-preferences) | [Pointer, touch and keyboard rotation](#pointer-touch-and-keyboard-rotation) · [Static fallback and motion preferences](#static-fallback-and-motion-preferences) |

![Three search states show a first visit, a filter with no matches and a failed request, each with an appropriate action.](../assets/states.svg)

> **Try this with a coding assistant**
>
> Walk through search with no matches, a server failure and a successful retry. Identify focus order, labels, recovery actions and data that must survive. Give a keyboard test for each state.

For the tabs example, see the [W3C tabs keyboard pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

## UX rules and reviews

### Impeccable

**Design review toolkit** · Impeccable separates a design critique from technical checks. Use `critique` to examine clarity and priority, and `audit` to find issues in accessibility, layout, theming or performance.

**Example** · Review checkout after a failed payment. Ask which message the customer sees first, whether the next action is obvious and where keyboard focus lands.

**Verify** · Turn each finding into a reproducible observation with a screen size, action and expected result. Retest after making one change.

[Impeccable](https://github.com/pbakaus/impeccable) · [Commands](https://impeccable.style/docs) · [↑ Contents](#contents)

### UI UX Pro Max

**UX reference skill** · UI UX Pro Max provides searchable guidance for typography, interaction, layout and data displays. Use its suggestions as starting points for project-specific acceptance tests.

**Example** · In a multilingual address form, specify that long labels wrap, an invalid postcode keeps the street address and the error identifies the field.

**Verify** · Complete the form by keyboard in two locales. Increase text size and verify that labels, examples and errors remain associated with their inputs.

[Source repository](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · [↑ Contents](#contents)

### no-slop-ui

**Dashboard review skill** · no-slop-ui focuses on practical application screens such as dashboards, tables and forms. It helps identify competing actions, confusing status displays and wasteful spacing.

**Example** · An operations queue has five equal-looking actions on each row. Move the most common safe action into the row and group the infrequent ones in a named menu.

**Verify** · Ask a new operator to find an overdue item, open it and return to the same filtered list. Note any unexpected loss of context.

[no-slop-ui](https://github.com/LeoStehlik/no-slop-ui) · [Before and after](https://github.com/LeoStehlik/no-slop-ui#before-and-after) · [↑ Contents](#contents)

## Navigation patterns

### Animated Tabs

**Section navigation component** · Animated Tabs highlights the active panel as people switch between related views of one object. Use ordinary links when each destination needs its own page and history.

**Example** · A project detail shows Overview, Files and Activity. Keep the project name fixed and move the selection indicator to the active panel.

**Verify** · Follow the tabs keyboard pattern, label each panel and switch quickly with reduced motion enabled. The final selection must match the visible content.

[21st.dev demo](https://21st.dev/@kuratlielia/components/tabs) · [↑ Contents](#contents)

### PillBase

**Compact navigation pattern** · PillBase expands a rounded control into a small set of section links. The current section stays identifiable when the menu collapses.

**Example** · On a documentation page, display “Installation” in the collapsed control. Expand it to reach Setup, Configuration and Troubleshooting.

**Verify** · Open by keyboard, follow a link and confirm the heading receives focus. Escape should close the menu and return focus to its trigger.

[↑ Contents](#contents)

### Interactive hotspots and section links

**Spatial navigation pattern** · Hotspots connect a labelled point on an illustration to its explanatory section. Equivalent text links let readers use the content without the image.

**Example** · In a camera manual, make the shutter dial and battery door selectable. Both also appear in the parts list below.

**Verify** · Hide the illustration and reach every destination from the list. Check focus order and the browser’s Back action.

[↑ Contents](#contents)

### Back to top

**Navigation shortcut** · A Back to top control helps readers revisit a long page’s introduction and contents. Move focus as well as the viewport, and avoid taking over other routes’ scroll restoration.

**Example** · After the last section of a policy manual, link to the document title and place focus there so the next Tab reaches the contents.

**Verify** · Navigate using only the keyboard. Verify the next focus target is near the title and returning via browser history still makes sense.

[↑ Contents](#contents)

## Input and motion preferences

### Pointer, touch and keyboard rotation

**Accessible interaction pattern** · Map dragging, pointer input and keyboard controls to the same bounded rotation. Include buttons for readers who cannot use a dragging gesture.

**Example** · A furniture viewer turns in 15-degree steps with arrow controls. A Reset view button restores the front, and a vertical swipe scrolls the page.

**Verify** · Reach the same angles without a mouse, release focus normally and confirm a touch gesture does not trap the page.

[Reference](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) · [↑ Contents](#contents)

### Static fallback and motion preferences

**Accessible rendering pattern** · A static fallback preserves the information in an animation when motion is reduced, graphics features are unavailable or the scene is still loading.

**Example** · A rotating cutaway of a pump becomes a labelled still image. Keep the parts list and inspection notes available in either view.

**Verify** · Enable reduced motion and simulate a failed model download separately. Both paths should expose the same labels and actions.

[Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) · [↑ Contents](#contents)

## Before release

- [UX-02 · Make optimistic updates reversible](../checklists/production-readiness.md#ux-02-make-optimistic-updates-reversible)
- [UX-04 · Make layouts responsive and readable at zoom](../checklists/production-readiness.md#ux-04-make-layouts-responsive-and-readable-at-zoom)
- [UX-05 · Explain empty states and recovery](../checklists/production-readiness.md#ux-05-explain-empty-states-and-recovery)
- [UX-06 · Use purposeful page transitions](../checklists/production-readiness.md#ux-06-use-purposeful-page-transitions)

[Handbook](../README.md) · [UI Design and Components](ui-design.md) · [Testing and Quality](testing.md)
