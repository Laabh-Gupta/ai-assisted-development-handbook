[Contents](../README.md) · [All examples](../starters/README.md)

# User Experience · Hands-on skills

Choose a short task, try a variation and check the result. These original handbook lessons work with local examples. Use the optional SKILL.md files with a compatible coding assistant after reviewing the instructions.

## Contents

| Topic | Skills |
| --- | --- |
| [Keyboard navigation](#keyboard-navigation) | [Skip repeated navigation](#skip-repeated-navigation) · [Roving focus in a toolbar](#roving-focus-in-a-toolbar) · [Escape to close a popup](#escape-to-close-a-popup) · [Returning focus after a dialog](#returning-focus-after-a-dialog) · [Scoped keyboard shortcuts](#scoped-keyboard-shortcuts) · [Keyboard movement in a grid](#keyboard-movement-in-a-grid) · [Enter and multiline messages](#enter-and-multiline-messages) · [Focus after removing an item](#focus-after-removing-an-item) |
| [Helping people fill forms](#helping-people-fill-forms) | [Form errors with jump links](#form-errors-with-jump-links) · [Conditional follow-up questions](#conditional-follow-up-questions) · [Counters for a text limit](#counters-for-a-text-limit) · [Review answers before submission](#review-answers-before-submission) · [Flexible reference number entry](#flexible-reference-number-entry) · [Personal names without forced splitting](#personal-names-without-forced-splitting) · [Form progress that accounts for branching](#form-progress-that-accounts-for-branching) · [Repeatable form sections](#repeatable-form-sections) |
| [First use and permissions](#first-use-and-permissions) | [First task from an empty screen](#first-task-from-an-empty-screen) · [A removable sample workspace](#a-removable-sample-workspace) · [Ask for permission in context](#ask-for-permission-in-context) · [Optional onboarding checklists](#optional-onboarding-checklists) · [Resume a partially completed setup](#resume-a-partially-completed-setup) · [Feature hints that retire themselves](#feature-hints-that-retire-themselves) · [Guest access before registration](#guest-access-before-registration) · [Choosing notification frequency](#choosing-notification-frequency) |
| [Safe changes and recovery](#safe-changes-and-recovery) | [Undo an accidental archive](#undo-an-accidental-archive) · [Explicit confirmation for a destructive action](#explicit-confirmation-for-a-destructive-action) · [Warning about an unsaved draft](#warning-about-an-unsaved-draft) · [Retry just the failed items](#retry-just-the-failed-items) · [Correcting a failed optimistic update](#correcting-a-failed-optimistic-update) · [Restore a previous version](#restore-a-previous-version) · [Grace period before a session ends](#grace-period-before-a-session-ends) · [Resolving conflicting edits](#resolving-conflicting-edits) |
| [Search and discovery](#search-and-discovery) | [Suggest a spelling correction](#suggest-a-spelling-correction) · [Synonyms for everyday search terms](#synonyms-for-everyday-search-terms) · [Facet counts before filtering](#facet-counts-before-filtering) · [Highlighting the matched passage](#highlighting-the-matched-passage) · [Recovering from an empty search](#recovering-from-an-empty-search) · [Keeping a search on the way back](#keeping-a-search-on-the-way-back) · [Search within a chosen area](#search-within-a-chosen-area) · [Recent searches with private controls](#recent-searches-with-private-controls) |
| [Inclusive interaction](#inclusive-interaction) | [Alternative text that fits the context](#alternative-text-that-fits-the-context) · [Text transcripts for recorded speech](#text-transcripts-for-recorded-speech) · [Text zoom and reflow](#text-zoom-and-reflow) · [Visible labels for voice input](#visible-labels-for-voice-input) · [Live announcements without interruption](#live-announcements-without-interruption) · [Reading order in rearranged layouts](#reading-order-in-rearranged-layouts) · [Pause automatically changing content](#pause-automatically-changing-content) · [Distinguishable link destinations](#distinguishable-link-destinations) |
| [Touch and small screens](#touch-and-small-screens) | [An alternative to dragging](#an-alternative-to-dragging) · [One-finger zoom controls](#one-finger-zoom-controls) · [Pointer cancellation before activation](#pointer-cancellation-before-activation) · [Touch targets beyond the icon](#touch-targets-beyond-the-icon) · [Actions without a long press](#actions-without-a-long-press) · [Safe space below a fixed action](#safe-space-below-a-fixed-action) · [Mobile keyboard clearance](#mobile-keyboard-clearance) · [Swipe alternatives for paging](#swipe-alternatives-for-paging) |
| [Writing for the screen](#writing-for-the-screen) | [Button labels that name the outcome](#button-labels-that-name-the-outcome) · [Error messages that point to a fix](#error-messages-that-point-to-a-fix) · [Purpose statements for personal fields](#purpose-statements-for-personal-fields) · [Front-loading distinguishing words](#front-loading-distinguishing-words) · [Status copy for delayed work](#status-copy-for-delayed-work) · [Clear choices without double negatives](#clear-choices-without-double-negatives) · [Explaining unfamiliar abbreviations](#explaining-unfamiliar-abbreviations) · [Specific date and time promises](#specific-date-and-time-promises) |
| [Dates and scheduling](#dates-and-scheduling) | [Detect ambiguous numeric dates](#detect-ambiguous-numeric-dates) · [Nights versus calendar days](#nights-versus-calendar-days) · [Unavailable days with explanations](#unavailable-days-with-explanations) · [Month-end recurrence previews](#month-end-recurrence-previews) · [Default calendar week start](#default-calendar-week-start) · [Scheduling with preparation time](#scheduling-with-preparation-time) · [Editing one occurrence or a series](#editing-one-occurrence-or-a-series) · [Expired booking holds](#expired-booking-holds) |
| [Working together](#working-together) | [Presence that grows stale](#presence-that-grows-stale) · [Showing who can see a shared link](#showing-who-can-see-a-shared-link) · [Tracking resolved conversations](#tracking-resolved-conversations) · [Notifications that group related activity](#notifications-that-group-related-activity) · [A clear editing handoff](#a-clear-editing-handoff) · [Mentions with matching names](#mentions-with-matching-names) · [Unread markers in a busy feed](#unread-markers-in-a-busy-feed) · [Meaningful change histories](#meaningful-change-histories) |
| [Usability research](#usability-research) | [Writing a neutral usability task](#writing-a-neutral-usability-task) · [First-click testing](#first-click-testing) · [Tree testing a navigation structure](#tree-testing-a-navigation-structure) · [Card sorting agreements](#card-sorting-agreements) · [Task success with and without help](#task-success-with-and-without-help) · [Typical time on task](#typical-time-on-task) · [Prioritising observed usability issues](#prioritising-observed-usability-issues) · [Separating observation from interpretation](#separating-observation-from-interpretation) |

## Keyboard navigation

### Skip repeated navigation

**Handbook skill** · Let keyboard users jump past repeated links to the main task.

**How it works** · A person moving through every link each time a page loads can lose their place. A skip control puts the next useful heading within one key press.

**Technical detail** · Place a real skip link first in a page. In a nested preview move focus to a local heading with tabIndex minus one so the page route stays intact.

**Example** · A radio archive has several categories before the first recording.

**Verify** · The first Tab after the jump reaches the recording. Shift and Tab can still reach categories.

**Find it** · I keep tabbing through the header to reach the content.

**Workshop** · lab-ux-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/skip-repeated-navigation) · [Commands and code](../starters/lab-ux-design-01.md#skip-repeated-navigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/skip-repeated-navigation/SKILL.md) · [W3C · Skipping repeated blocks](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html) · [↑ Contents](#contents)

### Roving focus in a toolbar

**Handbook skill** · Move between related buttons without adding a long string of Tab stops.

**How it works** · Tab enters a group once. Arrow keys move to another tool, while Tab takes you out of the group and on to the next part of the editor.

**Technical detail** · Keep one tabIndex at zero. Update it on focus and handle Home, End and the horizontal arrow keys within the toolbar.

**Example** · A poster editor puts four type tools over its headline.

**Verify** · Only one button is in the Tab order even after moving focus with the mouse.

**Find it** · How can I use arrow keys to navigate a toolbar?

**Workshop** · lab-ux-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/roving-focus-in-a-toolbar) · [Commands and code](../starters/lab-ux-design-01.md#roving-focus-in-a-toolbar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/roving-focus-in-a-toolbar/SKILL.md) · [W3C · Toolbar interactions](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) · [↑ Contents](#contents)

### Escape to close a popup

**Handbook skill** · Dismiss a small open panel without losing your place.

**How it works** · A floating panel can cover nearby work. Escape should close the active panel and leave the reader at the button that opened it.

**Technical detail** · Handle Escape inside the open widget only. Stop propagation when handled and focus the trigger before hiding the content.

**Example** · A print shop offers a short paper size guide beside the order.

**Verify** · Escape inside the open guide closes only that guide. Escape again is free for the parent window.

**Find it** · Escape should close just the help panel.

**Workshop** · lab-ux-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/escape-to-close-a-popup) · [Commands and code](../starters/lab-ux-design-01.md#escape-to-close-a-popup) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/escape-to-close-a-popup/SKILL.md) · [W3C · Focus and Escape in modal dialogs](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) · [↑ Contents](#contents)

### Returning focus after a dialog

**Handbook skill** · Give people a reliable starting point when a window closes.

**How it works** · After a dialog closes the keyboard should continue near the action that opened it. Different entry points may lead to the same dialog.

**Technical detail** · Open a native dialog from the active button and remember the trigger for close. Pick a nearby fallback if that trigger is removed.

**Example** · A print queue previews either of two proof sheets in one window.

**Verify** · Closing with both the button and Escape should return to the chosen proof sheet.

**Find it** · Tab starts over at the top after closing a modal.

**Workshop** · lab-ux-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/returning-focus-after-a-dialog) · [Commands and code](../starters/lab-ux-design-01.md#returning-focus-after-a-dialog) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/returning-focus-after-a-dialog/SKILL.md) · [W3C · Focus and Escape in modal dialogs](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) · [↑ Contents](#contents)

### Scoped keyboard shortcuts

**Handbook skill** · Keep typing in a field from accidentally triggering a command.

**How it works** · A shortcut can be convenient while reviewing items. The same letter may be part of a comment, so limit the command to a focused area and give people an off switch.

**Technical detail** · Check the event target, composition, modifiers and repeated keys. Always provide a visible button for the action.

**Example** · A casting assistant flags a take with the letter F and also writes a note.

**Verify** · The clip changes only when the clip itself has focus and shortcuts are enabled.

**Find it** · Typing in the notes box keeps firing hotkeys.

**Workshop** · lab-ux-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoped-keyboard-shortcuts) · [Commands and code](../starters/lab-ux-design-01.md#scoped-keyboard-shortcuts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoped-keyboard-shortcuts/SKILL.md) · [W3C · Keyboard shortcut controls](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html) · [↑ Contents](#contents)

### Keyboard movement in a grid

**Handbook skill** · Help people move through a two dimensional set of choices.

**How it works** · Left and right should feel like moving along a row. Up and down should stay in the same column, even at an edge.

**Technical detail** · Keep a single focusable cell, calculate row and column separately and bound each coordinate. Separate focus from selection with a visible cue.

**Example** · A gardener selects one of nine beds for a new seedling.

**Verify** · From the right edge, Right stays put. Down moves exactly one row if possible.

**Find it** · I want arrow keys to follow rows and columns.

**Workshop** · lab-ux-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keyboard-movement-in-a-grid) · [Commands and code](../starters/lab-ux-design-01.md#keyboard-movement-in-a-grid) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keyboard-movement-in-a-grid/SKILL.md) · [W3C · Keyboard navigation in grids](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) · [↑ Contents](#contents)

### Enter and multiline messages

**Handbook skill** · Make the difference between sending and adding a line predictable.

**How it works** · People often press Enter while writing paragraphs. Show what happens before they send anything, and keep a visible send button available.

**Technical detail** · Use normal form submission for a single line and keep Enter for newlines in a textarea. Ignore composition keystrokes.

**Example** · A language exchange has a quick reply and a longer postcard mode.

**Verify** · A quick reply submits once. A postcard keeps its newline until the send button is used.

**Find it** · How can I stop Enter submitting my long message?

**Workshop** · lab-ux-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/enter-and-multiline-messages) · [Commands and code](../starters/lab-ux-design-01.md#enter-and-multiline-messages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/enter-and-multiline-messages/SKILL.md) · [W3C · Keyboard guidance](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) · [↑ Contents](#contents)

### Focus after removing an item

**Handbook skill** · Keep a list usable after its focused row disappears.

**How it works** · Removing a focused control can drop the keyboard back to the page. Give focus to the next surviving row or a recovery action if the list is empty.

**Technical detail** · Before removing a row, identify its next sibling or previous sibling. Focus a persistent restore button when the last row goes away.

**Example** · A listener removes podcasts from a short queue.

**Verify** · Every removal leaves focus on an available row or the restore action.

**Find it** · After deleting a list item my keyboard focus disappears.

**Workshop** · lab-ux-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focus-after-removing-an-item) · [Commands and code](../starters/lab-ux-design-01.md#focus-after-removing-an-item) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/focus-after-removing-an-item/SKILL.md) · [W3C · Logical keyboard order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) · [↑ Contents](#contents)

## Helping people fill forms

### Form errors with jump links

**Handbook skill** · Let people reach and fix every problem in a long form.

**How it works** · A list near the top tells someone how many fields need attention. Each entry should explain the fix and take them directly to the right field.

**Technical detail** · Build the summary and inline errors from the same validation results. Focus the summary on failed submit, then use each control reference for the jump.

**Example** · A volunteer form needs a team name and a contact person.

**Verify** · Both links should focus the named input. Whitespace alone must keep the error visible.

**Find it** · Can all missing form fields be shown together at the top?

**Workshop** · lab-ux-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/form-errors-with-jump-links) · [Commands and code](../starters/lab-ux-design-02.md#form-errors-with-jump-links) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/form-errors-with-jump-links/SKILL.md) · [GOV.UK · Error summary links](https://design-system.service.gov.uk/components/error-summary/) · [↑ Contents](#contents)

### Conditional follow-up questions

**Handbook skill** · Ask only for information that applies to the chosen option.

**How it works** · Hiding irrelevant fields makes a short form easier to follow. Returning to an earlier answer should restore useful information without sending hidden answers.

**Technical detail** · Keep draft values locally but omit unrelated fields from the outgoing object. Put the extra field directly below the choice.

**Example** · A kiln studio asks for a shelf number only when a pot is left for collection.

**Verify** · Delivery must exclude the shelf even if a number was previously entered.

**Find it** · Hide questions that do not apply to my selection.

**Workshop** · lab-ux-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-follow-up-questions) · [Commands and code](../starters/lab-ux-design-02.md#conditional-follow-up-questions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-follow-up-questions/SKILL.md) · [GOV.UK · Conditional questions](https://design-system.service.gov.uk/components/radios/) · [↑ Contents](#contents)

### Counters for a text limit

**Handbook skill** · Make a writing limit useful before someone submits a form.

**How it works** · People should be able to paste a draft and trim it deliberately. Keeping the full text visible helps them decide which words to cut.

**Technical detail** · Count user-perceived characters with Intl.Segmenter and use the same rule in validation. Announce near-limit changes sparingly.

**Example** · A gallery accepts short labels for miniature paintings.

**Verify** · A single combined emoji should count once and long text should stay editable.

**Find it** · Character remaining count is wrong for emoji.

**Workshop** · lab-ux-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/counters-for-a-text-limit) · [Commands and code](../starters/lab-ux-design-02.md#counters-for-a-text-limit) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/counters-for-a-text-limit/SKILL.md) · [GOV.UK · Character count](https://design-system.service.gov.uk/components/character-count/) · [↑ Contents](#contents)

### Review answers before submission

**Handbook skill** · Offer a final check with short routes back to each answer.

**How it works** · People spot mistakes more easily in a readable summary. A change link should open just that answer and return to the same check page.

**Technical detail** · Store one draft for the task. Render the confirmation from those values, then place focus on the edited row when the change is saved.

**Example** · An artist reviews the credit line and frame finish for an exhibition.

**Verify** · Editing one answer leaves the other intact and returns the keyboard to the correct row.

**Find it** · Let users double check answers and edit a single step.

**Workshop** · lab-ux-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/review-answers-before-submission) · [Commands and code](../starters/lab-ux-design-02.md#review-answers-before-submission) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/review-answers-before-submission/SKILL.md) · [GOV.UK · Reviewing answers](https://design-system.service.gov.uk/patterns/check-answers/) · [↑ Contents](#contents)

### Flexible reference number entry

**Handbook skill** · Accept familiar spacing without rejecting a valid reference.

**How it works** · A code on a paper slip often includes spaces or dashes for easier reading. Accept harmless separators and show how the system will interpret the result.

**Technical detail** · Keep the original input as a string. Strip only allowed separators, preserve leading zeroes and validate the entire remaining pattern.

**Example** · A coat check desk issues a six digit ticket printed in pairs.

**Verify** · All digit groups should keep leading zeros. A letter must be reported instead of silently discarded.

**Find it** · My code only works if I delete all the spaces.

**Workshop** · lab-ux-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/flexible-reference-number-entry) · [Commands and code](../starters/lab-ux-design-02.md#flexible-reference-number-entry) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/flexible-reference-number-entry/SKILL.md) · [W3C · Forms tutorial](https://www.w3.org/WAI/tutorials/forms/) · [↑ Contents](#contents)

### Personal names without forced splitting

**Handbook skill** · Let a person supply the name they actually use.

**How it works** · An assumed first and last name can break a one-word name or move parts into the wrong order. A separate display preference gives control over greetings.

**Technical detail** · Use one full name field when splitting serves no business need. Preserve spelling, spaces and punctuation in the stored name.

**Example** · A literary festival prints a badge and a smaller table card.

**Verify** · One-word names should work. Clearing the display preference returns to the full name.

**Find it** · How can I handle people who do not have a last name?

**Workshop** · lab-ux-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/personal-names-without-forced-splitting) · [Commands and code](../starters/lab-ux-design-02.md#personal-names-without-forced-splitting) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/personal-names-without-forced-splitting/SKILL.md) · [GOV.UK · Asking for names](https://design-system.service.gov.uk/patterns/names/) · [↑ Contents](#contents)

### Form progress that accounts for branching

**Handbook skill** · Give an honest progress estimate on a path that can change.

**How it works** · A fixed step count can jump backwards when extra questions appear. Once a choice is known, count just the sections the person will actually see.

**Technical detail** · Derive the current index and total from a filtered route list. Use the section name alone while the route is uncertain.

**Example** · A craft fair adds a power request section for one kind of stall.

**Verify** · The review section must be last, and the total must include the power form only when requested.

**Find it** · Step total changes when users answer optional questions.

**Workshop** · lab-ux-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/form-progress-that-accounts-for-branching) · [Commands and code](../starters/lab-ux-design-02.md#form-progress-that-accounts-for-branching) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/form-progress-that-accounts-for-branching/SKILL.md) · [USWDS · Progress through a form](https://designsystem.digital.gov/components/step-indicator/) · [↑ Contents](#contents)

### Repeatable form sections

**Handbook skill** · Make it easy to enter several related records without mixing them up.

**How it works** · A person entering multiple names needs to see where one record ends and another begins. Removing one must leave the remaining names attached to the right roles.

**Technical detail** · Key each section by a stable identifier and use a fieldset with a named legend. Avoid using the current row number as the identity.

**Example** · An orchestra registers a player and an optional stand partner.

**Verify** · Hiding the second player keeps the first player untouched and removes the hidden player from the total.

**Find it** · Add another person without clearing already filled fields.

**Workshop** · lab-ux-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/repeatable-form-sections) · [Commands and code](../starters/lab-ux-design-02.md#repeatable-form-sections) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/repeatable-form-sections/SKILL.md) · [W3C · Forms tutorial](https://www.w3.org/WAI/tutorials/forms/) · [↑ Contents](#contents)

## First use and permissions

### First task from an empty screen

**Handbook skill** · Give a new user one meaningful way to get started.

**How it works** · An empty list can look like a broken page. A sentence about what belongs there and a direct action make it an invitation to begin.

**Technical detail** · Show the invitation only after a successful empty response. Replace it with the real record once the first action succeeds.

**Example** · A bird watcher opens a brand new field notebook.

**Verify** · The first action should create exactly one entry and remove introductory instructions.

**Find it** · My blank app has no clue what to do first.

**Workshop** · lab-ux-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/first-task-from-an-empty-screen) · [Commands and code](../starters/lab-ux-design-03.md#first-task-from-an-empty-screen) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/first-task-from-an-empty-screen/SKILL.md) · [GOV.UK · Patterns](https://design-system.service.gov.uk/patterns/) · [↑ Contents](#contents)

### A removable sample workspace

**Handbook skill** · Let a newcomer explore useful data without contaminating real work.

**How it works** · A few examples can make an unfamiliar tool easier to understand. Give them a clear sample label and a way to remove them in one step.

**Technical detail** · Separate sample data from user records by origin. Filter on origin when hiding or clearing it and preserve any user additions.

**Example** · A quilt planner opens with two practice blocks and one personal square.

**Verify** · The personal square and any added block must stay in place during sample removal.

**Find it** · How do we show demo data and let users clear it safely?

**Workshop** · lab-ux-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-removable-sample-workspace) · [Commands and code](../starters/lab-ux-design-03.md#a-removable-sample-workspace) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-removable-sample-workspace/SKILL.md) · [GOV.UK · Patterns](https://design-system.service.gov.uk/patterns/) · [↑ Contents](#contents)

### Ask for permission in context

**Handbook skill** · Explain a device request when someone chooses the feature that needs it.

**How it works** · A surprise permission dialog gives little reason to agree. Let someone start the task, see why access would help and choose another path.

**Technical detail** · Request access only after a deliberate interaction. Provide an alternative for denied or unavailable devices and avoid repeating requests on page load.

**Example** · A seed library can read a packet label or accept its printed number.

**Verify** · The first screen must work without camera access. Declining still leaves a working manual route.

**Find it** · Stop asking for camera permission before users need it.

**Workshop** · lab-ux-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ask-for-permission-in-context) · [Commands and code](../starters/lab-ux-design-03.md#ask-for-permission-in-context) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ask-for-permission-in-context/SKILL.md) · [MDN · Browser permissions](https://developer.mozilla.org/en-US/docs/Web/API/Permissions_API) · [↑ Contents](#contents)

### Optional onboarding checklists

**Handbook skill** · Show the shortest route to a useful result while leaving extras optional.

**How it works** · A checklist can feel endless if every suggestion counts as required. Separate essential work from optional setup and show progress for each independently.

**Technical detail** · Mark completion from real actions. Derive readiness from required tasks only and allow extra steps to be skipped.

**Example** · A neighbourhood book swap needs a location and a date. A poster is optional.

**Verify** · The swap should be ready as soon as location and date are set, regardless of poster status.

**Find it** · Can users finish setup without completing optional tasks?

**Workshop** · lab-ux-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/optional-onboarding-checklists) · [Commands and code](../starters/lab-ux-design-03.md#optional-onboarding-checklists) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/optional-onboarding-checklists/SKILL.md) · [GOV.UK · Task lists](https://design-system.service.gov.uk/components/task-list/) · [↑ Contents](#contents)

### Resume a partially completed setup

**Handbook skill** · Return a person to their first unfinished task after a break.

**How it works** · A completed step should stay complete after an interruption. Showing the last saved state helps people trust the suggested restart point.

**Technical detail** · Use stable section IDs and consider a step complete only after saving it. Recheck prerequisites before resuming a later step.

**Example** · An independent shop sets up a weekend stall over several visits.

**Verify** · With every section complete the next action becomes a review. A missing first section takes priority.

**Find it** · Take me back to the last unfinished setup step.

**Workshop** · lab-ux-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resume-a-partially-completed-setup) · [Commands and code](../starters/lab-ux-design-03.md#resume-a-partially-completed-setup) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resume-a-partially-completed-setup/SKILL.md) · [GOV.UK · Task lists](https://design-system.service.gov.uk/components/task-list/) · [↑ Contents](#contents)

### Feature hints that retire themselves

**Handbook skill** · Stop explaining a feature once a person has used it.

**How it works** · A hint helps while the action is unfamiliar, then starts competing with the task. A permanent help button can still bring the explanation back.

**Technical detail** · Track completion separately from dismissal. Scope the hint to this action and keep a way to reopen it.

**Example** · An editor suggests pinning a frequently opened score.

**Verify** · The first-use tip should stay dismissed when the score is unpinned. Manual help should remain available.

**Find it** · Stop showing the same tutorial after I have done it.

**Workshop** · lab-ux-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/feature-hints-that-retire-themselves) · [Commands and code](../starters/lab-ux-design-03.md#feature-hints-that-retire-themselves) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/feature-hints-that-retire-themselves/SKILL.md) · [GOV.UK · Patterns](https://design-system.service.gov.uk/patterns/) · [↑ Contents](#contents)

### Guest access before registration

**Handbook skill** · Let visitors see value before asking them to create an account.

**How it works** · A person may want to try a tool before deciding whether to save anything. Explain exactly which action needs an account and preserve existing work along the way.

**Technical detail** · Keep temporary work in a local draft. Carry its identifier through sign-in and confirm a successful save before removing it.

**Example** · A postcard maker offers a guest design before saving to a shared shelf.

**Verify** · The greeting stays visible throughout. A guest should understand what will happen to the draft.

**Find it** · Let me try the editor before asking me to sign up.

**Workshop** · lab-ux-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/guest-access-before-registration) · [Commands and code](../starters/lab-ux-design-03.md#guest-access-before-registration) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/guest-access-before-registration/SKILL.md) · [GOV.UK · Patterns](https://design-system.service.gov.uk/patterns/) · [↑ Contents](#contents)

### Choosing notification frequency

**Handbook skill** · Give readers control over how often updates interrupt them.

**How it works** · A useful alert can become noise when it arrives too often. Compare the likely message volume and show what will be bundled together.

**Technical detail** · Make notification choices explicit and reversible. Preview the delivery pattern using realistic timestamps before saving a preference.

**Example** · A community garden posts updates on Monday, Tuesday and Friday.

**Verify** · A day with several posts produces one daily message. A week without posts produces none.

**Find it** · I want a digest instead of a notification for everything.

**Workshop** · lab-ux-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-notification-frequency) · [Commands and code](../starters/lab-ux-design-03.md#choosing-notification-frequency) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-notification-frequency/SKILL.md) · [GOV.UK · Patterns](https://design-system.service.gov.uk/patterns/) · [↑ Contents](#contents)

## Safe changes and recovery

### Undo an accidental archive

**Handbook skill** · Reverse a low-risk action while keeping the rest of the list in order.

**How it works** · When an item can be recovered immediately, a short undo action lets people correct a slip without stopping every time to confirm.

**Technical detail** · Keep the original record ID and position. Restore by identity and avoid inserting the record twice if Undo is pressed again.

**Example** · A travel writer archives the middle itinerary from a short reading list.

**Verify** · The guide should return between the other routes exactly once.

**Find it** · I accidentally archived an item and want it back in the same spot.

**Workshop** · lab-ux-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/undo-an-accidental-archive) · [Commands and code](../starters/lab-ux-design-04.md#undo-an-accidental-archive) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/undo-an-accidental-archive/SKILL.md) · [W3C · Error prevention](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all.html) · [↑ Contents](#contents)

### Explicit confirmation for a destructive action

**Handbook skill** · Spell out what will disappear before an important change.

**How it works** · A generic confirmation can hide the cost of a decision. Naming the affected object and showing what survives lets someone pause in time.

**Technical detail** · Calculate the affected records at review time. Offer a safe way back and keep the final action specific to the operation.

**Example** · A planner wants to remove an old seating chart while keeping the guest list.

**Verify** · Cancel should keep every seat. Completing the example must preserve the guest list.

**Find it** · My confirmation popup only says are you sure.

**Workshop** · lab-ux-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/explicit-confirmation-for-a-destructive-action) · [Commands and code](../starters/lab-ux-design-04.md#explicit-confirmation-for-a-destructive-action) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/explicit-confirmation-for-a-destructive-action/SKILL.md) · [W3C · Error prevention](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all.html) · [↑ Contents](#contents)

### Warning about an unsaved draft

**Handbook skill** · Offer useful options when leaving a page with unfinished changes.

**How it works** · A warning on every navigation becomes noise. Show it only when a meaningful change would be lost and let the writer stay or leave deliberately.

**Technical detail** · Compare the draft with its saved snapshot. Intercept an internal navigation request while dirty and resume the original destination on discard.

**Example** · A newsletter editor heads to the calendar with a revised subject line.

**Verify** · A saved draft leaves without a warning. Staying must retain the exact edit.

**Find it** · Ask me before leaving a form with unsaved changes.

**Workshop** · lab-ux-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/warning-about-an-unsaved-draft) · [Commands and code](../starters/lab-ux-design-04.md#warning-about-an-unsaved-draft) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/warning-about-an-unsaved-draft/SKILL.md) · [MDN · Leaving with unsaved changes](https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event) · [↑ Contents](#contents)

### Retry just the failed items

**Handbook skill** · Keep finished work in place when part of a batch fails.

**How it works** · When a batch contains good and bad items, starting over can duplicate the good ones. A targeted retry shows exactly what is still missing.

**Technical detail** · Track an outcome for each stable item ID. Reuse the same operation identity on retry and merge results into the existing rows.

**Example** · Three zine spreads are exported and only the cover fails on the first attempt.

**Verify** · The successful pages should stay at one attempt and the cover should be present once.

**Find it** · Only retry the files that failed uploading.

**Workshop** · lab-ux-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/retry-just-the-failed-items) · [Commands and code](../starters/lab-ux-design-04.md#retry-just-the-failed-items) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/retry-just-the-failed-items/SKILL.md) · [W3C · Error prevention](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all.html) · [↑ Contents](#contents)

### Correcting a failed optimistic update

**Handbook skill** · Explain and reverse a change the server could not accept.

**How it works** · An immediate visual response feels quick. If the change fails, a silent reversal leaves people unsure which version to trust.

**Technical detail** · Keep the last confirmed value while a request is pending. On failure restore it, name what failed and offer a deliberate retry.

**Example** · A visitor adds an exhibit to a personal tour while reception is poor.

**Verify** · Rejection restores the previous count and announces the unsaved exhibit. Acceptance adds exactly one.

**Find it** · A favourite looks saved and then disappears when the server fails.

**Workshop** · lab-ux-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/correcting-a-failed-optimistic-update) · [Commands and code](../starters/lab-ux-design-04.md#correcting-a-failed-optimistic-update) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/correcting-a-failed-optimistic-update/SKILL.md) · [React · Optimistic updates](https://react.dev/reference/react/useOptimistic) · [↑ Contents](#contents)

### Restore a previous version

**Handbook skill** · Make it clear which parts of a document will change during recovery.

**How it works** · Restoring an old version should feel reversible. A side-by-side preview lets people confirm the old wording while retaining the newer version in history.

**Technical detail** · Treat a restore as a new revision linked to its source. Preview the exact changes and keep later revisions available for recovery.

**Example** · A theatre restores yesterday’s curtain time to a programme.

**Verify** · Restoring an earlier line should leave the current version accessible in history.

**Find it** · Can users revert a document and still recover the latest edits?

**Workshop** · lab-ux-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/restore-a-previous-version) · [Commands and code](../starters/lab-ux-design-04.md#restore-a-previous-version) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/restore-a-previous-version/SKILL.md) · [W3C · Error prevention](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all.html) · [↑ Contents](#contents)

### Grace period before a session ends

**Handbook skill** · Give a person time to save or continue before their session closes.

**How it works** · A countdown is useful only if it comes with a way to respond. Explain what happens at zero and protect the work a person has already saved.

**Technical detail** · Use the server deadline for the countdown. Offer an extension where the session policy permits it and confirm renewal before dismissing the warning.

**Example** · A volunteer entering a garden inventory is interrupted near the end of a session.

**Verify** · The warning appears near expiry. At zero an expired session requires a fresh sign-in.

**Find it** · My session times out before I can finish the form.

**Workshop** · lab-ux-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grace-period-before-a-session-ends) · [Commands and code](../starters/lab-ux-design-04.md#grace-period-before-a-session-ends) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grace-period-before-a-session-ends/SKILL.md) · [W3C · Adjustable time limits](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) · [↑ Contents](#contents)

### Resolving conflicting edits

**Handbook skill** · Let two people reconcile changes without silently losing either version.

**How it works** · A newer save from someone else can make an open draft stale. Showing the base, their revision and your proposed result makes the conflict concrete.

**Technical detail** · Compare a version identifier at save time. Preserve both drafts on conflict and let the editor choose a combined result before saving again.

**Example** · Two guides edit the same walking tour directions after a path closes.

**Verify** · The final preview must clearly show which instruction would be saved and leave the source drafts visible.

**Find it** · Two people changed the same text and one edit got lost.

**Workshop** · lab-ux-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resolving-conflicting-edits) · [Commands and code](../starters/lab-ux-design-04.md#resolving-conflicting-edits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resolving-conflicting-edits/SKILL.md) · [MDN · Conflicting updates](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match) · [↑ Contents](#contents)

## Search and discovery

### Suggest a spelling correction

**Handbook skill** · Offer a likely word while preserving what someone actually typed.

**How it works** · A search can fail because someone missed one letter. Suggest the likely correction and let the person decide whether to use it.

**Technical detail** · Rank close words from a known vocabulary. Keep the original visible and avoid rewriting exact matches or forcing an uncertain guess.

**Example** · A climber searches an equipment list with a common typo.

**Verify** · An exact match should have no correction prompt. Distant queries should receive no invented correction.

**Find it** · How do I add a did you mean suggestion?

**Workshop** · lab-ux-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/suggest-a-spelling-correction) · [Commands and code](../starters/lab-ux-design-05.md#suggest-a-spelling-correction) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/suggest-a-spelling-correction/SKILL.md) · [USWDS · Search](https://designsystem.digital.gov/components/search/) · [↑ Contents](#contents)

### Synonyms for everyday search terms

**Handbook skill** · Connect everyday words with the labels a catalogue uses.

**How it works** · People often ask for an item using a regional name. A small reviewed vocabulary can point those searches to the same result and explain why it matched.

**Technical detail** · Normalise case and compare complete aliases per item. Avoid broad substitutions that accidentally match pieces of unrelated words.

**Example** · A market lists aubergines under one regional spelling.

**Verify** · Both words in an alias pair should return the same item, and plant alone should not match eggplant.

**Find it** · Find the same product when customers call it something else.

**Workshop** · lab-ux-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/synonyms-for-everyday-search-terms) · [Commands and code](../starters/lab-ux-design-05.md#synonyms-for-everyday-search-terms) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/synonyms-for-everyday-search-terms/SKILL.md) · [USWDS · Search](https://designsystem.digital.gov/components/search/) · [↑ Contents](#contents)

### Facet counts before filtering

**Handbook skill** · Show what a filter will leave before someone applies it.

**How it works** · A useful count tells someone whether a narrower choice is worth trying. Counts for alternatives must still make sense when another filter is active.

**Technical detail** · Count each alternative using all active conditions except its own group. Keep unavailable choices labelled and show a route back.

**Example** · A lending library filters instruments by family and whether a case is included.

**Verify** · Every count must equal the number of rows visible after that family is chosen.

**Find it** · Show result counts next to each filter option.

**Workshop** · lab-ux-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/facet-counts-before-filtering) · [Commands and code](../starters/lab-ux-design-05.md#facet-counts-before-filtering) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/facet-counts-before-filtering/SKILL.md) · [USWDS · Search](https://designsystem.digital.gov/components/search/) · [↑ Contents](#contents)

### Highlighting the matched passage

**Handbook skill** · Show why a long document appeared in the results.

**How it works** · The matching word can be buried far down a page. A short excerpt with a highlighted match lets a reader judge its relevance before opening it.

**Technical detail** · Locate a case-insensitive match and render text fragments around a mark element. Avoid inserting search text as raw HTML.

**Example** · A local historian searches a long oral history transcript.

**Verify** · The result should include the original capitalisation and never interpret typed HTML as markup.

**Find it** · I need snippets that explain why this document matched.

**Workshop** · lab-ux-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/highlighting-the-matched-passage) · [Commands and code](../starters/lab-ux-design-05.md#highlighting-the-matched-passage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/highlighting-the-matched-passage/SKILL.md) · [MDN · Highlighting a match](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/mark) · [↑ Contents](#contents)

### Recovering from an empty search

**Handbook skill** · Help someone reach real results when their filters are too narrow.

**How it works** · Saying that nothing matched leaves the next step unclear. Show which restriction can be relaxed and how many results that would recover.

**Technical detail** · Recalculate results with one condition removed at a time. Offer only changes that recover items and keep the other choices intact.

**Example** · A camper wants a lakeside tent pitch with electricity and shade.

**Verify** · The suggested count should match the recovered list, with the remaining filter still active.

**Find it** · What can we suggest when there are zero results?

**Workshop** · lab-ux-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recovering-from-an-empty-search) · [Commands and code](../starters/lab-ux-design-05.md#recovering-from-an-empty-search) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recovering-from-an-empty-search/SKILL.md) · [USWDS · Search](https://designsystem.digital.gov/components/search/) · [↑ Contents](#contents)

### Keeping a search on the way back

**Handbook skill** · Preserve someone’s place when they inspect a result and return.

**How it works** · Starting a search from scratch after every detail page makes comparison tedious. Retain the query, sort choice and last viewed item as part of the return path.

**Technical detail** · Give the search state a stable URL. Restore its list and focus the last opened result when navigating back.

**Example** · A collector checks a stamp while browsing a filtered catalogue.

**Verify** · The region and the marked result should survive the round trip without an extra history entry.

**Find it** · Returning to search results wipes my filters.

**Workshop** · lab-ux-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-a-search-on-the-way-back) · [Commands and code](../starters/lab-ux-design-05.md#keeping-a-search-on-the-way-back) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-a-search-on-the-way-back/SKILL.md) · [MDN · Browser history](https://developer.mozilla.org/en-US/docs/Web/API/History_API) · [↑ Contents](#contents)

### Search within a chosen area

**Handbook skill** · Make it clear which collection a search will inspect.

**How it works** · Someone looking for a file may be searching only the current folder. A visible scope and an easy way to expand it can explain apparently missing results.

**Technical detail** · Include the scope in the search request, count and heading. Preserve the query while moving to a broader scope.

**Example** · A stage designer searches across costumes, scenery and the entire theatre archive.

**Verify** · The broader search should include the previous results and show their source folders.

**Find it** · I cannot tell whether search covers this folder or the whole site.

**Workshop** · lab-ux-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/search-within-a-chosen-area) · [Commands and code](../starters/lab-ux-design-05.md#search-within-a-chosen-area) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/search-within-a-chosen-area/SKILL.md) · [USWDS · Search](https://designsystem.digital.gov/components/search/) · [↑ Contents](#contents)

### Recent searches with private controls

**Handbook skill** · Help people revisit a query and clear it from a shared screen.

**How it works** · History saves typing, but old searches can reveal someone’s work. Make removal obvious and let people stop recording new terms.

**Technical detail** · Separate clearing history from disabling future storage. Dedupe terms, limit the list length and avoid retaining sensitive queries.

**Example** · A public seed catalogue offers a short list of previous searches.

**Verify** · Clearing removes earlier terms. With remembering off, a new query leaves no new entry.

**Find it** · How do I clear recent searches on a shared computer?

**Workshop** · lab-ux-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recent-searches-with-private-controls) · [Commands and code](../starters/lab-ux-design-05.md#recent-searches-with-private-controls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recent-searches-with-private-controls/SKILL.md) · [USWDS · Search](https://designsystem.digital.gov/components/search/) · [↑ Contents](#contents)

## Inclusive interaction

### Alternative text that fits the context

**Handbook skill** · Describe what an image contributes to this particular page.

**How it works** · A decorative drawing can be skipped. The same drawing in a catalogue might identify an item, while in a button its job is to name the action.

**Technical detail** · Use empty alt text for decoration, describe the relevant detail for information and give an image-only control an action name. Avoid duplicating nearby text.

**Example** · A paper plane drawing appears in three parts of a letter writing app.

**Verify** · The decorative version should disappear from the accessibility tree. The action must have a useful name.

**Find it** · When should my picture have empty alt text?

**Workshop** · lab-ux-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/alternative-text-that-fits-the-context) · [Commands and code](../starters/lab-ux-design-06.md#alternative-text-that-fits-the-context) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/alternative-text-that-fits-the-context/SKILL.md) · [W3C · Alternative text decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) · [↑ Contents](#contents)

### Text transcripts for recorded speech

**Handbook skill** · Make the useful parts of an audio clip available in text.

**How it works** · A transcript helps someone who cannot hear, wants to skim or is in a quiet room. Speaker labels and meaningful sounds help preserve the story.

**Technical detail** · Put the transcript close to the recording. Use timestamps where seeking matters, distinguish speakers and describe relevant sounds.

**Example** · A short sound walk includes a guide, a bell and an answer.

**Verify** · The highlighted line should match the chosen time and include the bell as a meaningful cue.

**Find it** · How can a deaf reader follow my podcast?

**Workshop** · lab-ux-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/text-transcripts-for-recorded-speech) · [Commands and code](../starters/lab-ux-design-06.md#text-transcripts-for-recorded-speech) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/text-transcripts-for-recorded-speech/SKILL.md) · [W3C · Transcripts](https://www.w3.org/WAI/media/av/transcripts/) · [↑ Contents](#contents)

### Text zoom and reflow

**Handbook skill** · Keep a task usable when someone enlarges the text.

**How it works** · At a larger type size a price and a long label may no longer fit beside each other. Content can wrap or stack without cutting off essential words.

**Technical detail** · Use flexible rows, relative type sizes and content-driven height. Test browser zoom and narrow viewports as well as text-only scaling.

**Example** · A repair counter displays the service, expected time and collection number.

**Verify** · No part of the collection number or description should be hidden at double size.

**Find it** · Letters overlap or disappear when I make my text bigger.

**Workshop** · lab-ux-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/text-zoom-and-reflow) · [Commands and code](../starters/lab-ux-design-06.md#text-zoom-and-reflow) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/text-zoom-and-reflow/SKILL.md) · [W3C · Text reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [↑ Contents](#contents)

### Visible labels for voice input

**Handbook skill** · Keep a control’s spoken name aligned with the words on screen.

**How it works** · A person using voice control may say the label they can see. An unrelated accessible name makes that command hard to predict.

**Technical detail** · Start the accessible name with the visible words. Append context when several buttons share the same visible action.

**Example** · A book list has two Reserve buttons that need different spoken targets.

**Verify** · Both accessible names begin with Reserve and include a different book title.

**Find it** · Voice control cannot click the button by its visible text.

**Workshop** · lab-ux-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/visible-labels-for-voice-input) · [Commands and code](../starters/lab-ux-design-06.md#visible-labels-for-voice-input) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/visible-labels-for-voice-input/SKILL.md) · [W3C · Visible labels and accessible names](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) · [↑ Contents](#contents)

### Live announcements without interruption

**Handbook skill** · Tell assistive technology about an update without moving focus.

**How it works** · A result count may change outside the current reading position. A quiet announcement can report the final result while leaving the person free to keep typing.

**Technical detail** · Mount a persistent status region before changing its content. Coalesce rapid updates and announce a short, meaningful result after the action.

**Example** · A library patron includes or excludes reference copies in a shelf search.

**Verify** · Focus should stay on the checkbox. A screen reader should announce just the updated count.

**Find it** · Search updated but my screen reader did not announce anything.

**Workshop** · lab-ux-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/live-announcements-without-interruption) · [Commands and code](../starters/lab-ux-design-06.md#live-announcements-without-interruption) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/live-announcements-without-interruption/SKILL.md) · [W3C · Announcing status changes](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

### Reading order in rearranged layouts

**Handbook skill** · Keep the spoken sequence sensible when a layout changes shape.

**How it works** · Moving cards visually can leave keyboard and screen reader users following an unexpected path. A logical source order keeps instructions together on every screen.

**Technical detail** · Write content in task order. Change the number of columns with CSS and keep focusable items in the same sequence without positive tabIndex values.

**Example** · A makerspace lists three preparation steps for a printing workshop.

**Verify** · The path remains paper, ink and proof in both layouts.

**Find it** · My keyboard jumps around a grid when the screen gets smaller.

**Workshop** · lab-ux-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-order-in-rearranged-layouts) · [Commands and code](../starters/lab-ux-design-06.md#reading-order-in-rearranged-layouts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-order-in-rearranged-layouts/SKILL.md) · [W3C · Meaningful reading order](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html) · [↑ Contents](#contents)

### Pause automatically changing content

**Handbook skill** · Give readers time to finish a message that changes by itself.

**How it works** · A rotating message can move on while someone is still reading. A visible pause control and manual navigation leave the pace to the reader.

**Technical detail** · Provide a persistent stop control, stop on interaction and honour reduced motion. Use a controlled clock in tests to avoid flaky timing.

**Example** · A museum lobby rotates three programme notices on a simulated timer.

**Verify** · While paused, clock ticks must leave the chosen notice unchanged. Next still moves forward.

**Find it** · Stop a carousel from changing slides while I am reading.

**Workshop** · lab-ux-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pause-automatically-changing-content) · [Commands and code](../starters/lab-ux-design-06.md#pause-automatically-changing-content) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pause-automatically-changing-content/SKILL.md) · [W3C · Pausing moving content](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [↑ Contents](#contents)

### Distinguishable link destinations

**Handbook skill** · Write links that make sense when read in isolation.

**How it works** · A screen reader can present links as a separate list. Repeated labels such as More provide little information about where a link will lead.

**Technical detail** · Write the destination or action in the link itself. When two documents sound similar, include a useful difference such as file type or edition.

**Example** · A ceramics school offers a timetable, a tool list and a booking form.

**Verify** · Each link should name a distinct destination even without the surrounding sentences.

**Find it** · Every link just says read more in my screen reader.

**Workshop** · lab-ux-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishable-link-destinations) · [Commands and code](../starters/lab-ux-design-06.md#distinguishable-link-destinations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishable-link-destinations/SKILL.md) · [W3C · Link purpose in context](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) · [↑ Contents](#contents)

## Touch and small screens

### An alternative to dragging

**Handbook skill** · Let someone reorder an item without holding and moving a pointer.

**How it works** · A drag can be difficult on a narrow screen or with limited dexterity. Simple move controls make the same result possible one step at a time.

**Technical detail** · Represent order in data. Offer labelled move actions and prevent them from going beyond the first and last positions.

**Example** · A conductor changes the position of the encore in a four-piece rehearsal.

**Verify** · The other pieces should retain their relative order and the boundary buttons must stop at the edges.

**Find it** · Can users reorder a list without dragging?

**Workshop** · lab-ux-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/an-alternative-to-dragging) · [Commands and code](../starters/lab-ux-design-07.md#an-alternative-to-dragging) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/an-alternative-to-dragging/SKILL.md) · [W3C · Alternatives to dragging](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) · [↑ Contents](#contents)

### One-finger zoom controls

**Handbook skill** · Make fine detail available without a pinch gesture.

**How it works** · Two fingers can obscure a drawing or be hard to coordinate. A pair of visible buttons allows precise changes with one finger, a mouse or a keyboard.

**Technical detail** · Keep the zoom centre stable, cap the scale and offer a reset. Apply the same transform to both button and gesture input.

**Example** · A visitor magnifies the central detail of a mosaic tile.

**Verify** · The centre diamond should stay fixed and the upper zoom limit should disable further enlargement.

**Find it** · How do I zoom a map without pinching?

**Workshop** · lab-ux-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/one-finger-zoom-controls) · [Commands and code](../starters/lab-ux-design-07.md#one-finger-zoom-controls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/one-finger-zoom-controls/SKILL.md) · [W3C · Pointer gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html) · [↑ Contents](#contents)

### Pointer cancellation before activation

**Handbook skill** · Let a person slide away from a button to cancel a mistaken press.

**How it works** · Starting an action as soon as a finger touches the screen removes the chance to change one’s mind. Wait for a completed activation and reset feedback when the press is lost.

**Technical detail** · Use a native button click for the action. Track pointerdown only for feedback, clearing it on leave, cancel and release.

**Example** · A stage operator tests a cue button before a rehearsal.

**Verify** · The simulated cue count should change only on a completed activation, including keyboard activation.

**Find it** · A tap triggers even when I move my finger away before releasing.

**Workshop** · lab-ux-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pointer-cancellation-before-activation) · [Commands and code](../starters/lab-ux-design-07.md#pointer-cancellation-before-activation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pointer-cancellation-before-activation/SKILL.md) · [W3C · Pointer cancellation](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html) · [↑ Contents](#contents)

### Touch targets beyond the icon

**Handbook skill** · Give a small symbol enough surrounding space to tap reliably.

**How it works** · The visual mark can stay small even when the area that accepts a tap is generous. Spacing keeps that larger area from interfering with the next control.

**Technical detail** · Pad the actual button and inspect its rendered bounds. Use a visible target overlay in the prototype to check for collisions.

**Example** · A field recorder shows three small transport controls in a narrow strip.

**Verify** · The whole outlined button should activate its own action, including blank space around the icon.

**Find it** · My icon buttons are hard to tap on a phone.

**Workshop** · lab-ux-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/touch-targets-beyond-the-icon) · [Commands and code](../starters/lab-ux-design-07.md#touch-targets-beyond-the-icon) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/touch-targets-beyond-the-icon/SKILL.md) · [W3C · Minimum target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [↑ Contents](#contents)

### Actions without a long press

**Handbook skill** · Reveal secondary actions to people who never discover a hidden gesture.

**How it works** · A long press is hard to guess and can conflict with other device behaviour. A labelled menu offers a clear path to the same choices.

**Technical detail** · Keep secondary actions in a visible disclosure. Preserve focus on close and give each trigger the name of the object it affects.

**Example** · A collector saves or shares a plant observation from a phone.

**Verify** · No action depends on the length of a press. A chosen action closes the options.

**Find it** · How can users discover the long press menu?

**Workshop** · lab-ux-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/actions-without-a-long-press) · [Commands and code](../starters/lab-ux-design-07.md#actions-without-a-long-press) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/actions-without-a-long-press/SKILL.md) · [W3C · Pointer gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html) · [↑ Contents](#contents)

### Safe space below a fixed action

**Handbook skill** · Keep a bottom button clear of a phone’s home indicator.

**How it works** · An edge-to-edge layout can put a button too close to the system gesture area. Extra padding lets the background run to the edge while the action stays above it.

**Technical detail** · Add env(safe-area-inset-bottom) to the footer padding where applicable. Reserve matching scroll space for content behind a fixed footer.

**Example** · A museum pass has a bottom action on phones with different gesture bars.

**Verify** · With protection turned on, the entire button stays above the shaded system region.

**Find it** · The iPhone home bar covers my sticky checkout button.

**Workshop** · lab-ux-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/safe-space-below-a-fixed-action) · [Commands and code](../starters/lab-ux-design-07.md#safe-space-below-a-fixed-action) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/safe-space-below-a-fixed-action/SKILL.md) · [MDN · Safe area insets](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env) · [↑ Contents](#contents)

### Mobile keyboard clearance

**Handbook skill** · Keep the active field and its next action visible while typing.

**How it works** · An on-screen keyboard reduces the part of a page a person can see. A floating button can cover the exact field they are trying to edit.

**Technical detail** · Allow the form area to scroll, reserve space for persistent actions and use the visual viewport to measure actual overlap when necessary.

**Example** · A courier updates a delivery instruction from a short phone screen.

**Verify** · The instruction and save action should stay above the keyboard even in the shortest preview.

**Find it** · The mobile keyboard covers the input and submit button.

**Workshop** · lab-ux-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mobile-keyboard-clearance) · [Commands and code](../starters/lab-ux-design-07.md#mobile-keyboard-clearance) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mobile-keyboard-clearance/SKILL.md) · [MDN · Visible viewport](https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport) · [↑ Contents](#contents)

### Swipe alternatives for paging

**Handbook skill** · Make each page reachable without knowing a swipe gesture.

**How it works** · A row of dots can show position without explaining how to move. Back and next buttons disclose the interaction and let the reader proceed at their own pace.

**Technical detail** · Share one bounded page index across gestures and buttons. Include a short caption and an accessible page count after navigation.

**Example** · A folding guide presents three diagrams for making a paper fan.

**Verify** · The buttons should stop at the first and last diagram and update the caption with the image.

**Find it** · My carousel is swipe only and people cannot move it.

**Workshop** · lab-ux-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/swipe-alternatives-for-paging) · [Commands and code](../starters/lab-ux-design-07.md#swipe-alternatives-for-paging) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/swipe-alternatives-for-paging/SKILL.md) · [W3C · Pointer gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html) · [↑ Contents](#contents)

## Writing for the screen

### Button labels that name the outcome

**Handbook skill** · Help people predict what a button will do before pressing it.

**How it works** · Continue can mean opening a preview, sending a message or publishing it to everyone. Use an action and an object so the consequence is visible.

**Technical detail** · Map each workflow state to its actual next operation. Keep the visible wording and accessible name consistent.

**Example** · An editor works through a newsletter draft, preview and delivery.

**Verify** · Only the final delivery step should use language that promises sending.

**Find it** · Make my submit button tell users what happens next.

**Workshop** · lab-ux-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/button-labels-that-name-the-outcome) · [Commands and code](../starters/lab-ux-design-08.md#button-labels-that-name-the-outcome) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/button-labels-that-name-the-outcome/SKILL.md) · [GOV.UK · Button labels](https://design-system.service.gov.uk/components/button/) · [↑ Contents](#contents)

### Error messages that point to a fix

**Handbook skill** · Turn a failure into a clear next step without blaming the reader.

**How it works** · A technical code alone does not tell someone what to do. Describe the affected item, what is wrong and a realistic way to recover.

**Technical detail** · Use a reviewed mapping from known failure codes to accurate messages. Keep an honest fallback for unknown outcomes and avoid exposing internals.

**Example** · A museum uploads a photograph to its digital archive.

**Verify** · Size errors should give a limit. A connection problem should keep the file and suggest retrying.

**Find it** · Rewrite cryptic technical errors in useful everyday words.

**Workshop** · lab-ux-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/error-messages-that-point-to-a-fix) · [Commands and code](../starters/lab-ux-design-08.md#error-messages-that-point-to-a-fix) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/error-messages-that-point-to-a-fix/SKILL.md) · [GOV.UK · Field error messages](https://design-system.service.gov.uk/components/error-message/) · [↑ Contents](#contents)

### Purpose statements for personal fields

**Handbook skill** · Explain what a personal detail will be used for when asking for it.

**How it works** · A phone number can feel unnecessary until a person knows who will use it. Accurate context helps them decide whether to provide it.

**Technical detail** · Connect a concise purpose statement to the field. Mark optional fields clearly and verify the promise against the actual data flow.

**Example** · A delivery service offers a driver call or an optional text update.

**Verify** · Only selected contact methods should ask for a number. The purpose must match the choice.

**Find it** · Why do you need my phone number on this form?

**Workshop** · lab-ux-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/purpose-statements-for-personal-fields) · [Commands and code](../starters/lab-ux-design-08.md#purpose-statements-for-personal-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/purpose-statements-for-personal-fields/SKILL.md) · [W3C · Input purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html) · [↑ Contents](#contents)

### Front-loading distinguishing words

**Handbook skill** · Put the detail that separates similar results where people can see it.

**How it works** · Long labels that begin with the same phrase become indistinguishable on narrow screens. Moving the unique part to the front makes scanning easier.

**Technical detail** · List common prefixes and move names or dates ahead of them. Keep the complete label available when visual text is clipped.

**Example** · A team browses quarterly progress reports in a narrow document picker.

**Verify** · The quarter should still identify every report at the shortest setting.

**Find it** · All my long file names look identical when truncated.

**Workshop** · lab-ux-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/front-loading-distinguishing-words) · [Commands and code](../starters/lab-ux-design-08.md#front-loading-distinguishing-words) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/front-loading-distinguishing-words/SKILL.md) · [Nielsen Norman Group · Plain language](https://www.nngroup.com/articles/plain-language-experts/) · [↑ Contents](#contents)

### Status copy for delayed work

**Handbook skill** · Tell people what they can do while a task is running.

**How it works** · A long wait feels uncertain when a page says only Loading. State the task, whether it can continue in the background and where the outcome will appear.

**Technical detail** · Tie each message to a real job state. Offer a delivery promise or estimate only if the system supports it.

**Example** · A sound studio prepares a rehearsal recording for a client.

**Verify** · A local render must warn that leaving interrupts it. A completed job must point to the result.

**Find it** · Tell me whether I can close the page while this runs.

**Workshop** · lab-ux-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/status-copy-for-delayed-work) · [Commands and code](../starters/lab-ux-design-08.md#status-copy-for-delayed-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/status-copy-for-delayed-work/SKILL.md) · [Nielsen Norman Group · Plain language](https://www.nngroup.com/articles/plain-language-experts/) · [↑ Contents](#contents)

### Clear choices without double negatives

**Handbook skill** · Make the checked state easy to understand at a glance.

**How it works** · A label such as Do not disable creates two mental reversals. Describe the positive outcome directly and show the resulting preference beside it.

**Technical detail** · Name the enabled behaviour in the label. When migrating a negative setting, invert the stored value exactly once at the boundary.

**Example** · A newsletter reader decides whether to receive a weekend edition.

**Verify** · When the original opt-out is on, the positive subscription checkbox should be off.

**Find it** · A negative checkbox makes me unsure what I agreed to.

**Workshop** · lab-ux-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/clear-choices-without-double-negatives) · [Commands and code](../starters/lab-ux-design-08.md#clear-choices-without-double-negatives) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/clear-choices-without-double-negatives/SKILL.md) · [Nielsen Norman Group · Plain language](https://www.nngroup.com/articles/plain-language-experts/) · [↑ Contents](#contents)

### Explaining unfamiliar abbreviations

**Handbook skill** · Introduce specialist terms in language a newcomer can use.

**How it works** · A reader can recognise a task without knowing the acronym used by a team. Spell out the first use and explain the practical effect.

**Technical detail** · Keep a terminology list for the audience. Define each uncommon abbreviation at first use in every standalone page or shared message.

**Example** · A print shop asks first-time customers for a digital artwork file.

**Verify** · A reader who opens just this page should understand what the abbreviation changes.

**Find it** · Explain jargon to beginners without losing the technical name.

**Workshop** · lab-ux-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/explaining-unfamiliar-abbreviations) · [Commands and code](../starters/lab-ux-design-08.md#explaining-unfamiliar-abbreviations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/explaining-unfamiliar-abbreviations/SKILL.md) · [W3C · Explaining abbreviations](https://www.w3.org/WAI/WCAG22/Understanding/abbreviations.html) · [↑ Contents](#contents)

### Specific date and time promises

**Handbook skill** · Replace vague deadlines with an exact, understandable cutoff.

**How it works** · Words like soon and tomorrow can mean different things to different readers. A date, time and named zone pin the instruction to one moment.

**Technical detail** · Render a single stored instant in a named zone. Include the calendar date when converting might cross midnight and preserve the source deadline.

**Example** · A remote film club closes its audience vote at one shared instant.

**Verify** · The displayed local day may change. The underlying closing instant must stay fixed.

**Find it** · Make tomorrow evening clear for people in different time zones.

**Workshop** · lab-ux-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/specific-date-and-time-promises) · [Commands and code](../starters/lab-ux-design-08.md#specific-date-and-time-promises) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/specific-date-and-time-promises/SKILL.md) · [Nielsen Norman Group · Plain language](https://www.nngroup.com/articles/plain-language-experts/) · [↑ Contents](#contents)

## Dates and scheduling

### Detect ambiguous numeric dates

**Handbook skill** · Catch a day and month mix-up before a booking is saved.

**How it works** · A date written as two small numbers can be valid in more than one order. Showing a full month name gives the reader a chance to spot a wrong assumption.

**Technical detail** · Use a labelled format or a date picker. Validate day, month and year separately and echo the parsed result with the month spelled out.

**Example** · A class enrolment arrives as two numbers and the year 2028.

**Verify** · Impossible months should be rejected. The same day and month should result in a single interpretation.

**Find it** · Is 03 07 March or July on this form?

**Workshop** · lab-ux-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/detect-ambiguous-numeric-dates) · [Commands and code](../starters/lab-ux-design-09.md#detect-ambiguous-numeric-dates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/detect-ambiguous-numeric-dates/SKILL.md) · [GOV.UK · Unambiguous dates](https://design-system.service.gov.uk/patterns/dates/) · [↑ Contents](#contents)

### Nights versus calendar days

**Handbook skill** · Explain how a stay is counted between arrival and departure.

**How it works** · A booking can touch three dates but use only two nights. Marking the departure separately keeps the charge understandable.

**Technical detail** · Calculate differences in calendar days for the property’s local dates. Require the end to follow the start and keep checkout out of the nightly price.

**Example** · A canal hostel quotes a short stay in May at 30 credits per night.

**Verify** · Next-day departure should cost one night. Same-day or earlier departure should request a later date.

**Find it** · Why am I paying for two nights over three dates?

**Workshop** · lab-ux-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nights-versus-calendar-days) · [Commands and code](../starters/lab-ux-design-09.md#nights-versus-calendar-days) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nights-versus-calendar-days/SKILL.md) · [USWDS · Date picker](https://designsystem.digital.gov/components/date-picker/) · [↑ Contents](#contents)

### Unavailable days with explanations

**Handbook skill** · Explain why a calendar date cannot be chosen.

**How it works** · A faded date can mean a closure, a full booking or a rule about advance notice. A short key and a nearby alternative let people decide what to try next.

**Technical detail** · Derive labels and disabled states from one availability map. Provide reasons outside disabled controls so they remain discoverable.

**Example** · A pottery school is closed on Monday and fully booked on Wednesday.

**Verify** · Unavailable dates must have a visible reason and should never produce a valid booking summary.

**Find it** · Why is this date greyed out on my booking calendar?

**Workshop** · lab-ux-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unavailable-days-with-explanations) · [Commands and code](../starters/lab-ux-design-09.md#unavailable-days-with-explanations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unavailable-days-with-explanations/SKILL.md) · [USWDS · Date picker](https://designsystem.digital.gov/components/date-picker/) · [↑ Contents](#contents)

### Month-end recurrence previews

**Handbook skill** · Show what a monthly plan does when the selected day is missing.

**How it works** · A monthly event set for the 31st has no exact match in every month. Make the fallback visible before the user agrees to the series.

**Technical detail** · Retain the originally requested day for each calculation. Compute each target month independently to avoid drifting after February.

**Example** · A drawing club plans monthly sketch exchanges from January through May.

**Verify** · March should return to the 31st even after a shorter February. Check February in a leap year.

**Find it** · My monthly event moved permanently to the 28th.

**Workshop** · lab-ux-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/month-end-recurrence-previews) · [Commands and code](../starters/lab-ux-design-09.md#month-end-recurrence-previews) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/month-end-recurrence-previews/SKILL.md) · [USWDS · Date picker](https://designsystem.digital.gov/components/date-picker/) · [↑ Contents](#contents)

### Default calendar week start

**Handbook skill** · Make the calendar line up with the week a reader expects.

**How it works** · Moving the first weekday changes every position on a calendar. The labels, leading blank cells and highlighted date must move together.

**Technical detail** · Build a seven-day header from the chosen start and calculate the month offset modulo seven. Keep the selection stored as a date.

**Example** · A club shares its June 2027 rehearsal schedule across regions.

**Verify** · June 1 should stay under Tuesday. The highlighted date must retain its number and weekday.

**Find it** · My calendar week starts on the wrong day.

**Workshop** · lab-ux-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/default-calendar-week-start) · [Commands and code](../starters/lab-ux-design-09.md#default-calendar-week-start) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/default-calendar-week-start/SKILL.md) · [MDN · Local calendar weeks](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getWeekInfo) · [↑ Contents](#contents)

### Scheduling with preparation time

**Handbook skill** · Show the earliest real appointment after allowing time to prepare.

**How it works** · An open slot may be too close for a team to get ready. Explain how the required notice changes what can be booked today.

**Technical detail** · Compute a cutoff from the current time and lead time, then select the first available slot at or after it. Recheck at confirmation.

**Example** · A florist needs time to wrap an order before a collection appointment.

**Verify** · A slot exactly on the cutoff should remain possible. After the last slot suggest another day.

**Find it** · Do not let somebody book a pickup before the order is ready.

**Workshop** · lab-ux-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scheduling-with-preparation-time) · [Commands and code](../starters/lab-ux-design-09.md#scheduling-with-preparation-time) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scheduling-with-preparation-time/SKILL.md) · [USWDS · Date picker](https://designsystem.digital.gov/components/date-picker/) · [↑ Contents](#contents)

### Editing one occurrence or a series

**Handbook skill** · Clarify which repeated events will change when someone edits one.

**How it works** · Changing a weekly meeting can affect many people. A preview of the actual dates helps the organiser pick the intended scope.

**Technical detail** · Track series identity, individual exceptions and the selected occurrence. Show affected dates before applying an update.

**Example** · A campus knitting group moves one session from four to five o’clock.

**Verify** · A future-only edit should leave earlier meetings unchanged and include the selected date.

**Find it** · How can I edit just one instance of a recurring event?

**Workshop** · lab-ux-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/editing-one-occurrence-or-a-series) · [Commands and code](../starters/lab-ux-design-09.md#editing-one-occurrence-or-a-series) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/editing-one-occurrence-or-a-series/SKILL.md) · [Google · Recurring events](https://developers.google.com/workspace/calendar/api/guides/recurringevents) · [↑ Contents](#contents)

### Expired booking holds

**Handbook skill** · Explain when a temporary reservation stops protecting a choice.

**How it works** · Selecting a seat can start a short hold. A clear expiry message avoids suggesting that a timed-out seat is already booked.

**Technical detail** · Display the authoritative hold deadline and confirm availability again at checkout. On expiry keep harmless details and return to seat selection.

**Example** · A small cinema holds seat C7 for ten minutes while a customer decides.

**Verify** · At zero the page should stop claiming the seat is held and offer a fresh availability check.

**Find it** · My selected seat timed out while I was checking out.

**Workshop** · lab-ux-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expired-booking-holds) · [Commands and code](../starters/lab-ux-design-09.md#expired-booking-holds) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/expired-booking-holds/SKILL.md) · [W3C · Adjustable time limits](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) · [↑ Contents](#contents)

## Working together

### Presence that grows stale

**Handbook skill** · Avoid presenting an old open tab as a person working right now.

**How it works** · A green marker can be misleading long after a browser disconnects. A timestamp and a cautious label show how recent the signal really is.

**Technical detail** · Base presence on a dated signal with an expiry window. Describe it as recent activity and avoid claiming someone is reading the page.

**Example** · A shared comic board receives an update from an illustrator and then goes quiet.

**Verify** · The label should become less certain as time passes and explicitly report stale information offline.

**Find it** · The app says people are online after they leave.

**Workshop** · lab-ux-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/presence-that-grows-stale) · [Commands and code](../starters/lab-ux-design-10.md#presence-that-grows-stale) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/presence-that-grows-stale/SKILL.md) · [W3C · Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

### Showing who can see a shared link

**Handbook skill** · Preview the audience before someone copies a link.

**How it works** · A link can grant access to one person, a group or anybody who receives it. Saying who can open it helps the sender choose a suitable scope.

**Technical detail** · Keep audience and allowed action as separate settings. Always enforce access on the server and show a concise effective access summary before sharing.

**Example** · A photographer sends a contact sheet to one editor or to a wider group.

**Verify** · A forwarded restricted link should never grant a stranger access in the preview.

**Find it** · Who can see this if I forward a share link?

**Workshop** · lab-ux-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/showing-who-can-see-a-shared-link) · [Commands and code](../starters/lab-ux-design-10.md#showing-who-can-see-a-shared-link) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/showing-who-can-see-a-shared-link/SKILL.md) · [W3C · Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

### Tracking resolved conversations

**Handbook skill** · Keep decisions discoverable after a comment thread closes.

**How it works** · Removing a resolved discussion entirely can hide the reason for a change. Move it out of the active queue while preserving its reply and a way to reopen it.

**Technical detail** · Keep resolution status separate from comment history. Update active counts and make closed threads reachable from a filter.

**Example** · An exhibition team settles a question about the wall label.

**Verify** · The reply should stay attached to the question throughout all three states.

**Find it** · Where did the old comments go after we marked them resolved?

**Workshop** · lab-ux-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-resolved-conversations) · [Commands and code](../starters/lab-ux-design-10.md#tracking-resolved-conversations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-resolved-conversations/SKILL.md) · [W3C · Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

### Notifications that group related activity

**Handbook skill** · Turn a burst of edits into a useful summary with details on demand.

**How it works** · Separate alerts for every tiny change make an inbox hard to scan. A grouped summary should preserve who changed what and which items are unrelated.

**Technical detail** · Group events by object and time window. Keep direct requests separate and retain the underlying records in an expandable view.

**Example** · A magazine editor receives several changes to a cover and one direct review request.

**Verify** · The direct request must remain separate and the summary count should match its expanded history.

**Find it** · Too many tiny alerts from the same file clutter my inbox.

**Workshop** · lab-ux-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/notifications-that-group-related-activity) · [Commands and code](../starters/lab-ux-design-10.md#notifications-that-group-related-activity) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/notifications-that-group-related-activity/SKILL.md) · [W3C · Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

### A clear editing handoff

**Handbook skill** · Show who has control and what another contributor can do next.

**How it works** · When only one person can edit, a disabled field alone looks broken. Name the current editor and provide a way to request or receive control.

**Technical detail** · Use an explicit editing owner with server-side checks. Keep read access separate and show request, grant and expiry states.

**Example** · Two announcers share a single live event rundown.

**Verify** · A pending request must leave the document read-only until ownership is actually granted.

**Find it** · A shared file is locked and I cannot tell who is editing.

**Workshop** · lab-ux-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-clear-editing-handoff) · [Commands and code](../starters/lab-ux-design-10.md#a-clear-editing-handoff) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-clear-editing-handoff/SKILL.md) · [W3C · Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

### Mentions with matching names

**Handbook skill** · Help someone choose the right collaborator when names repeat.

**How it works** · Two people can share a display name. A role or team beside each option and an identifiable mention token prevent confusion before a message is sent.

**Technical detail** · Resolve a mention to a stable member ID and render enough distinguishing context for the intended audience. Never route by display name alone.

**Example** · A production assistant wants Alex from lighting instead of Alex from sound.

**Verify** · Only the selected member identifier should appear in the recipient preview even when labels match.

**Find it** · Tag the correct person when two teammates have the same name.

**Workshop** · lab-ux-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mentions-with-matching-names) · [Commands and code](../starters/lab-ux-design-10.md#mentions-with-matching-names) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mentions-with-matching-names/SKILL.md) · [W3C · Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

### Unread markers in a busy feed

**Handbook skill** · Help readers pick up exactly where they left a conversation.

**How it works** · A badge tells someone how much is new but rarely where it starts. A marker at the first unseen message gives the count a physical location.

**Technical detail** · Store a per-reader position using a stable event order. Move it after messages are seen or when the reader explicitly marks them read.

**Example** · A stage crew checks five rehearsal updates after a break.

**Verify** · The divider should appear only before the first unread entry, and disappear once all are read.

**Find it** · Put a line where my new messages begin.

**Workshop** · lab-ux-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unread-markers-in-a-busy-feed) · [Commands and code](../starters/lab-ux-design-10.md#unread-markers-in-a-busy-feed) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unread-markers-in-a-busy-feed/SKILL.md) · [W3C · Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

### Meaningful change histories

**Handbook skill** · Show the actor and the exact difference behind an update.

**How it works** · A log that says Updated gives little help when someone needs to understand a decision. Keep the previous and new values alongside the actor and time.

**Technical detail** · Record changes as immutable events. Render field-specific differences and preserve the chronology even when another edit reverses a change.

**Example** · A festival team revises the meeting gate and opening time several times.

**Verify** · The reversal should be a new history entry with its own actor and timestamp.

**Find it** · Tell me what my coworker actually changed in the document.

**Workshop** · lab-ux-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/meaningful-change-histories) · [Commands and code](../starters/lab-ux-design-10.md#meaningful-change-histories) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/meaningful-change-histories/SKILL.md) · [W3C · Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

## Usability research

### Writing a neutral usability task

**Handbook skill** · Give a participant a goal without revealing the expected clicks.

**How it works** · If a task names the menu you are testing, a participant can follow instructions without understanding the page. Describe a realistic need and define success privately.

**Technical detail** · Separate the participant script from the facilitator’s success criteria. Remove interface labels and hints about the intended path.

**Example** · A researcher wants to see whether visitors can find Saturday opening hours.

**Verify** · The participant should hear the desired outcome without being handed a menu name or button label.

**Find it** · How can I write a usability test without giving away the answer?

**Workshop** · lab-ux-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-a-neutral-usability-task) · [Commands and code](../starters/lab-ux-design-11.md#writing-a-neutral-usability-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-a-neutral-usability-task/SKILL.md) · [GOV.UK · User research](https://www.gov.uk/service-manual/user-research) · [↑ Contents](#contents)

### First-click testing

**Handbook skill** · Find out where people expect to begin a task.

**How it works** · A first click shows how an interface is interpreted before trial and error begins. Record the initial destination even if the person eventually succeeds elsewhere.

**Technical detail** · Give each participant the same starting screen and one goal. Capture just the first destination and ask about their expectation afterwards.

**Example** · A customer wants to change the address on an order already placed.

**Verify** · A second click should not overwrite the first response. Distinguish a promising start from completion.

**Find it** · Which menu do people look in first for a task?

**Workshop** · lab-ux-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/first-click-testing) · [Commands and code](../starters/lab-ux-design-11.md#first-click-testing) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/first-click-testing/SKILL.md) · [GOV.UK · User research](https://www.gov.uk/service-manual/user-research) · [↑ Contents](#contents)

### Tree testing a navigation structure

**Handbook skill** · Test whether category names help people locate an item without visual clues.

**How it works** · Removing the page design isolates the labels and nesting. A wrong branch can reveal where two category names compete.

**Technical detail** · Use a plain text hierarchy, a specific target and a clear finish action. Record the first path separately from a recovery through another branch.

**Example** · A volunteer must locate the booking calendar for a community hall.

**Verify** · The participant should be able to backtrack, and the result should identify the selected destination.

**Find it** · Test the information architecture before designing the screen.

**Workshop** · lab-ux-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tree-testing-a-navigation-structure) · [Commands and code](../starters/lab-ux-design-11.md#tree-testing-a-navigation-structure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tree-testing-a-navigation-structure/SKILL.md) · [GOV.UK · User research](https://www.gov.uk/service-manual/user-research) · [↑ Contents](#contents)

### Card sorting agreements

**Handbook skill** · See which labels people naturally put together.

**How it works** · When several people group two items together that pairing may deserve a place in navigation. A split decision can be a useful question for a follow-up interview.

**Technical detail** · For each item pair divide the number of participants who grouped it together by the number who sorted both. Keep the sample size visible.

**Example** · A library compares where people place Renew alongside Loans or Events.

**Verify** · If nobody paired two cards the agreement should be zero. Full agreement should be 100 percent.

**Find it** · Which menu labels did participants group together?

**Workshop** · lab-ux-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/card-sorting-agreements) · [Commands and code](../starters/lab-ux-design-11.md#card-sorting-agreements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/card-sorting-agreements/SKILL.md) · [GOV.UK · User research](https://www.gov.uk/service-manual/user-research) · [↑ Contents](#contents)

### Task success with and without help

**Handbook skill** · Keep independent completions separate from guided completions.

**How it works** · An assisted success shows the task is possible but someone needed a hint. Counting every finish as independent hides where the interface struggled.

**Technical detail** · Define success before the session. Code each attempt as independent, assisted or unfinished, then report both counts and denominators.

**Example** · A local council tests its meeting-room booking form with a small group.

**Verify** · Each participant must count once. Moving assisted finishes up should change the denominator as well.

**Find it** · How many users really completed the task by themselves?

**Workshop** · lab-ux-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/task-success-with-and-without-help) · [Commands and code](../starters/lab-ux-design-11.md#task-success-with-and-without-help) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/task-success-with-and-without-help/SKILL.md) · [GOV.UK · User research](https://www.gov.uk/service-manual/user-research) · [↑ Contents](#contents)

### Typical time on task

**Handbook skill** · Show how a single long session can distort an average.

**How it works** · A very slow attempt can pull the mean away from the experience of most participants. The middle time gives another useful view while keeping the slow attempt visible.

**Technical detail** · Use consistent start and end events. Sort successful attempts numerically and report the median with the range, sample size and separate failed attempts.

**Example** · Five volunteers find a bus route, with one taking a long detour.

**Verify** · The median of these five sorted times stays at 24 seconds. The mean should change.

**Find it** · One user took forever and pushed the average time up.

**Workshop** · lab-ux-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/typical-time-on-task) · [Commands and code](../starters/lab-ux-design-11.md#typical-time-on-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/typical-time-on-task/SKILL.md) · [GOV.UK · User research](https://www.gov.uk/service-manual/user-research) · [↑ Contents](#contents)

### Prioritising observed usability issues

**Handbook skill** · Decide what to investigate using both impact and frequency.

**How it works** · A rare blocker may matter more than a frequent cosmetic annoyance. Keep those two observations visible instead of letting one score hide the trade-off.

**Technical detail** · Define impact levels in advance, count affected participants once per issue and record the evidence behind a proposed priority.

**Example** · A team compares a blocked form submission with a confusing button label.

**Verify** · A blocker with no workaround should stay visible even when fewer people experience it.

**Find it** · How do I decide which usability finding to fix first?

**Workshop** · lab-ux-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prioritising-observed-usability-issues) · [Commands and code](../starters/lab-ux-design-11.md#prioritising-observed-usability-issues) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/prioritising-observed-usability-issues/SKILL.md) · [GOV.UK · User research](https://www.gov.uk/service-manual/user-research) · [↑ Contents](#contents)

### Separating observation from interpretation

**Handbook skill** · Turn research notes into claims another person can check.

**How it works** · Seeing someone pause is evidence. Deciding they disliked the page is a possible explanation that needs another check. Keeping those apart reduces guesswork.

**Technical detail** · Write a behaviour, time or quote first. Add a labelled hypothesis and one neutral follow-up question that could disprove it.

**Example** · A facilitator watches someone hesitate during a library search.

**Verify** · An independent reviewer should be able to verify the observation from the session without inferring intent.

**Find it** · Rewrite my user interview notes without jumping to conclusions.

**Workshop** · lab-ux-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-observation-from-interpretation) · [Commands and code](../starters/lab-ux-design-11.md#separating-observation-from-interpretation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-observation-from-interpretation/SKILL.md) · [GOV.UK · User research](https://www.gov.uk/service-manual/user-research) · [↑ Contents](#contents)
