[Contents](../README.md) · [All examples](../starters/README.md)

# Frontend & Motion · Hands-on skills

Choose a short task, try a variation and check the result. These original handbook lessons work with local examples. Use the optional SKILL.md files with a compatible coding assistant after reviewing the instructions.

## Contents

| Topic | Skills |
| --- | --- |
| [Native HTML features](#native-html-features) | [Native disclosure with details and summary](#native-disclosure-with-details-and-summary) · [Suggestions with a datalist](#suggestions-with-a-datalist) · [Meters for bounded measurements](#meters-for-bounded-measurements) · [Browser constraint validation](#browser-constraint-validation) · [FormData and successful controls](#formdata-and-successful-controls) · [Machine-readable dates with time](#machine-readable-dates-with-time) · [Native calculated output](#native-calculated-output) · [Disabling a group with fieldset](#disabling-a-group-with-fieldset) |
| [CSS layout techniques](#css-layout-techniques) | [Auto-fitting CSS grid tracks](#auto-fitting-css-grid-tracks) · [Shared row alignment with subgrid](#shared-row-alignment-with-subgrid) · [Logical spacing for mirrored layouts](#logical-spacing-for-mirrored-layouts) · [Flex children that can shrink](#flex-children-that-can-shrink) · [Fluid type with CSS clamp](#fluid-type-with-css-clamp) · [Reserving image space with aspect ratio](#reserving-image-space-with-aspect-ratio) · [Sticky footers for short content](#sticky-footers-for-short-content) · [CSS text wrapping for long identifiers](#css-text-wrapping-for-long-identifiers) |
| [Motion mechanics](#motion-mechanics) | [Easing curves for movement](#easing-curves-for-movement) · [Staggered entrance without a long wait](#staggered-entrance-without-a-long-wait) · [Transform origins for hinged motion](#transform-origins-for-hinged-motion) · [Animating a path reveal](#animating-a-path-reveal) · [Crossfading persistent layers](#crossfading-persistent-layers) · [Expanding content of unknown height](#expanding-content-of-unknown-height) · [Animation play state and resuming](#animation-play-state-and-resuming) · [Seamless looping backgrounds](#seamless-looping-backgrounds) |
| [Scroll and positioning](#scroll-and-positioning) | [Scroll snapping for a horizontal shelf](#scroll-snapping-for-a-horizontal-shelf) · [Offset targets below a sticky header](#offset-targets-below-a-sticky-header) · [Nested scroll containment](#nested-scroll-containment) · [Scroll progress from actual dimensions](#scroll-progress-from-actual-dimensions) · [Detecting the end of a scrolling list](#detecting-the-end-of-a-scrolling-list) · [Keeping an anchor when prepending rows](#keeping-an-anchor-when-prepending-rows) · [Positioned children and containing blocks](#positioned-children-and-containing-blocks) · [Stacking contexts for overlapping layers](#stacking-contexts-for-overlapping-layers) |
| [Responsive media](#responsive-media) | [Responsive image width candidates](#responsive-image-width-candidates) · [Art direction with picture sources](#art-direction-with-picture-sources) · [Format fallback chains](#format-fallback-chains) · [Pixel density for a canvas](#pixel-density-for-a-canvas) · [Video poster and playback states](#video-poster-and-playback-states) · [User-controlled animation alternatives](#user-controlled-animation-alternatives) · [Image decoding memory estimates](#image-decoding-memory-estimates) · [Preserving a responsive embed ratio](#preserving-a-responsive-embed-ratio) |
| [React interaction patterns](#react-interaction-patterns) | [Stable React keys during reordering](#stable-react-keys-during-reordering) · [Resetting a form with a React key](#resetting-a-form-with-a-react-key) · [Functional state updates in a batch](#functional-state-updates-in-a-batch) · [Deriving a filtered selection during render](#deriving-a-filtered-selection-during-render) · [Controlled and uncontrolled text inputs](#controlled-and-uncontrolled-text-inputs) · [Mutually exclusive component states](#mutually-exclusive-component-states) · [Immutable edits to nested records](#immutable-edits-to-nested-records) · [Preserving a draft across hidden panels](#preserving-a-draft-across-hidden-panels) |
| [Browser events](#browser-events) | [Handling nested clicks with delegation](#handling-nested-clicks-with-delegation) · [Capture and bubble event order](#capture-and-bubble-event-order) · [Preventing native form navigation](#preventing-native-form-navigation) · [Tracking a pointer outside its handle](#tracking-a-pointer-outside-its-handle) · [Composition-safe text events](#composition-safe-text-events) · [Distinguishing keyboard repeat events](#distinguishing-keyboard-repeat-events) · [Cleaning up event listeners](#cleaning-up-event-listeners) · [Settling asynchronous responses in order](#settling-asynchronous-responses-in-order) |
| [Formatting for different locales](#formatting-for-different-locales) | [Locale-aware number grouping](#locale-aware-number-grouping) · [Displaying currency without conversion](#displaying-currency-without-conversion) · [Plural forms beyond one and many](#plural-forms-beyond-one-and-many) · [Sorting human names by locale](#sorting-human-names-by-locale) · [Localised relative times](#localised-relative-times) · [Natural lists in translated text](#natural-lists-in-translated-text) · [Building styled dates from parts](#building-styled-dates-from-parts) · [Finding word boundaries without spaces](#finding-word-boundaries-without-spaces) |
| [Drawing with SVG](#drawing-with-svg) | [Scaling an SVG with viewBox](#scaling-an-svg-with-viewbox) · [Cutouts with the evenodd fill rule](#cutouts-with-the-evenodd-fill-rule) · [Vector clipping regions](#vector-clipping-regions) · [Gradients in shared coordinates](#gradients-in-shared-coordinates) · [Reusing SVG symbols](#reusing-svg-symbols) · [Non-scaling strokes for zoomed diagrams](#non-scaling-strokes-for-zoomed-diagrams) · [Quadratic Bézier control points](#quadratic-bézier-control-points) · [Accessible names for complex SVGs](#accessible-names-for-complex-svgs) |
| [Network and offline behaviour](#network-and-offline-behaviour) | [Classifying fetch failures](#classifying-fetch-failures) · [Cache-first offline assets](#cache-first-offline-assets) · [Stale while revalidate in a reader](#stale-while-revalidate-in-a-reader) · [A versioned service worker handover](#a-versioned-service-worker-handover) · [Persisting an offline outbox](#persisting-an-offline-outbox) · [Connectivity signals versus reachability](#connectivity-signals-versus-reachability) · [Resuming a partial file download](#resuming-a-partial-file-download) · [Handling storage quota limits](#handling-storage-quota-limits) |
| [Loading page resources](#loading-page-resources) | [Preloading a late-discovered hero asset](#preloading-a-late-discovered-hero-asset) · [Matching a font preload to its request](#matching-a-font-preload-to-its-request) · [Choosing a preconnect target](#choosing-a-preconnect-target) · [Script ordering with async and defer](#script-ordering-with-async-and-defer) · [Loading a feature only when opened](#loading-a-feature-only-when-opened) · [Tracking duplicate resources in a waterfall](#tracking-duplicate-resources-in-a-waterfall) · [Font loading and text visibility](#font-loading-and-text-visibility) · [Sharing a fresh module request](#sharing-a-fresh-module-request) |

## Native HTML features

### Native disclosure with details and summary

**Handbook skill** · Show supporting information without adding a custom collapse script.

**How it works** · A summary stays visible while the remaining content opens or closes beneath it. The browser supplies keyboard behaviour and reports the expanded state.

**Technical detail** · Use summary as the first child of details. Listen for toggle only when another part of the page needs to know the open state.

**Example** · A book bindery lists paper care instructions under a small label.

**Verify** · The summary stays reachable and the content expands without moving focus away from it.

**Find it** · How do I make a collapsible section with plain HTML?

**Workshop** · lab-frontend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/native-disclosure-with-details-and-summary) · [Commands and code](../starters/lab-frontend-01.md#native-disclosure-with-details-and-summary) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/native-disclosure-with-details-and-summary/SKILL.md) · [MDN · Native disclosure elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details) · [↑ Contents](#contents)

### Suggestions with a datalist

**Handbook skill** · Offer known choices while allowing a custom answer.

**How it works** · A dropdown forces someone to pick a listed option. A datalist gives a text field hints and still accepts a name the list does not contain.

**Technical detail** · Connect input list to a unique datalist id. Validate the actual text independently and keep the field usable in browsers without suggestion support.

**Example** · A tailor suggests common fabric names when recording a customer’s own material.

**Verify** · Custom text should survive even when no browser suggestion appears.

**Find it** · Let me type a custom value or choose from suggestions.

**Workshop** · lab-frontend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/suggestions-with-a-datalist) · [Commands and code](../starters/lab-frontend-01.md#suggestions-with-a-datalist) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/suggestions-with-a-datalist/SKILL.md) · [MDN · Suggested input values](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/datalist) · [↑ Contents](#contents)

### Meters for bounded measurements

**Handbook skill** · Display a measurement with a known scale and a preferred range.

**How it works** · A meter shows where a value sits between two limits. Low, high and optimum values can also describe which part of that range is desirable.

**Technical detail** · Use a meter for a reading and progress for work in flight. Provide the numeric value and a text explanation because browser colours vary.

**Example** · A studio checks the fill level of a refillable ink tank.

**Verify** · The label and native value must agree at empty, full and both thresholds.

**Find it** · Native HTML gauge for a level that goes up and down.

**Workshop** · lab-frontend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/meters-for-bounded-measurements) · [Commands and code](../starters/lab-frontend-01.md#meters-for-bounded-measurements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/meters-for-bounded-measurements/SKILL.md) · [MDN · Meter elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter) · [↑ Contents](#contents)

### Browser constraint validation

**Handbook skill** · Use the browser to explain an invalid value before submission.

**How it works** · A form already understands many common constraints, such as a minimum and a step size. Reading its validity flags helps explain the precise mismatch.

**Technical detail** · Set input attributes to match accepted values. Use checkValidity or reportValidity for the form and repeat the same checks on the server.

**Example** · A screen printer accepts orders from 12 to 60 shirts in packs of six.

**Verify** · The browser should report the step mismatch for 19 and accept a multiple of six within bounds.

**Find it** · How can the browser validate minimum quantity and multiples?

**Workshop** · lab-frontend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/browser-constraint-validation) · [Commands and code](../starters/lab-frontend-01.md#browser-constraint-validation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/browser-constraint-validation/SKILL.md) · [MDN · Form constraint validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation) · [↑ Contents](#contents)

### FormData and successful controls

**Handbook skill** · Inspect the names and values a browser actually submits.

**How it works** · A visible field does not guarantee a value is submitted. An unchecked box is left out and a disabled field is skipped, while a read-only field can still be included.

**Technical detail** · Create FormData from the form element, inspect entries and handle absent keys explicitly. Use getAll for repeated field names.

**Example** · A badge printer collects a batch name, a fixed paper code and an optional lanyard.

**Verify** · An unchecked box should be absent. The paper code appears only when enabled and named.

**Find it** · Why is my disabled field missing from form data?

**Workshop** · lab-frontend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/formdata-and-successful-controls) · [Commands and code](../starters/lab-frontend-01.md#formdata-and-successful-controls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/formdata-and-successful-controls/SKILL.md) · [MDN · Creating form data](https://developer.mozilla.org/en-US/docs/Web/API/FormData/FormData) · [↑ Contents](#contents)

### Machine-readable dates with time

**Handbook skill** · Pair a friendly date with an unambiguous value for software.

**How it works** · A readable phrase like Sunday morning can omit information needed by a calendar or parser. A time element keeps an exact value beside the visible wording.

**Technical detail** · Use a valid dateTime attribute matching the text. Include an offset for a specific instant and keep date-only values separate from instants.

**Example** · An observatory lists a dated open day and a timed telescope demonstration.

**Verify** · The event should include its UTC offset. The all-day entry should contain a date alone.

**Find it** · Show a human date while giving software the correct ISO value.

**Workshop** · lab-frontend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/machine-readable-dates-with-time) · [Commands and code](../starters/lab-frontend-01.md#machine-readable-dates-with-time) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/machine-readable-dates-with-time/SKILL.md) · [MDN · Date and time elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time) · [↑ Contents](#contents)

### Native calculated output

**Handbook skill** · Connect a live result to the controls used to calculate it.

**How it works** · A calculation belongs beside the choices that produced it. An output element labels the result and can identify its input fields for assistive technology.

**Technical detail** · Use output with htmlFor pointing to space-separated input IDs. Recompute from the current values and format the units in visible text.

**Example** · A framer adds an equal mount on both sides of a photograph.

**Verify** · One extra centimetre of mount adds two centimetres to the overall width.

**Find it** · Show a live calculation linked to two sliders in HTML.

**Workshop** · lab-frontend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/native-calculated-output) · [Commands and code](../starters/lab-frontend-01.md#native-calculated-output) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/native-calculated-output/SKILL.md) · [MDN · Calculation results](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/output) · [↑ Contents](#contents)

### Disabling a group with fieldset

**Handbook skill** · Turn related form controls on and off with one native attribute.

**How it works** · A whole section might be optional. A disabled fieldset prevents interaction with its descendants while keeping the toggle in its first legend available.

**Technical detail** · Place the enable control inside the first legend. Apply disabled to the fieldset and remember that its disabled descendants are left out of form submission.

**Example** · A craft seller offers gift wrapping with a ribbon and a note.

**Verify** · With wrapping off, the legend toggle stays usable while the remaining fields are skipped.

**Find it** · Disable a complete section of a form except its checkbox.

**Workshop** · lab-frontend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/disabling-a-group-with-fieldset) · [Commands and code](../starters/lab-frontend-01.md#disabling-a-group-with-fieldset) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/disabling-a-group-with-fieldset/SKILL.md) · [MDN · Grouping form controls](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset) · [↑ Contents](#contents)

## CSS layout techniques

### Auto-fitting CSS grid tracks

**Handbook skill** · Let the available space decide how many columns will fit.

**How it works** · A fixed count can squeeze every card at intermediate widths. Repeating a minimum track size automatically moves a card to the next row when space runs out.

**Technical detail** · Combine repeat, auto-fit and minmax. Wrap the preferred minimum in min with 100 percent so a single column can shrink on a narrow phone.

**Example** · An organiser uses one grid for a shelf of six seed varieties.

**Verify** · Every seed packet stays within its container even if one preferred track is wider than the shelf.

**Find it** · Grid should fit as many cards in each row as possible.

**Workshop** · lab-frontend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/auto-fitting-css-grid-tracks) · [Commands and code](../starters/lab-frontend-02.md#auto-fitting-css-grid-tracks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/auto-fitting-css-grid-tracks/SKILL.md) · [MDN · Automatic grid columns](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns) · [↑ Contents](#contents)

### Shared row alignment with subgrid

**Handbook skill** · Keep labels and details aligned across independently sized cards.

**How it works** · One long title can push its price lower than the next card’s price. A subgrid lets both cards share their parent’s row heights while remaining separate elements.

**Technical detail** · Make each child span the parent rows it needs. Use grid-template-rows subgrid on the child and keep a readable fallback layout.

**Example** · A ticket desk compares standard and extended workshop passes.

**Verify** · The two prices should begin on the same row even when just one title wraps.

**Find it** · Align content across cards without forcing a fixed height.

**Workshop** · lab-frontend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/shared-row-alignment-with-subgrid) · [Commands and code](../starters/lab-frontend-02.md#shared-row-alignment-with-subgrid) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/shared-row-alignment-with-subgrid/SKILL.md) · [MDN · Subgrid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid) · [↑ Contents](#contents)

### Logical spacing for mirrored layouts

**Handbook skill** · Use CSS that puts spacing on the correct side in both reading directions.

**How it works** · Left is a physical side. The start of a sentence moves to the right in a right-to-left language, so decorative rules and padding should follow it.

**Technical detail** · Use border-inline-start and padding-inline-start with an appropriate dir attribute. Avoid reversing arrays to imitate bidirectional text.

**Example** · A transit alert appears in English and Arabic.

**Verify** · The leading edge, alignment and padding should all change together while route 18 stays readable.

**Find it** · My left border stays on the wrong side for Arabic.

**Workshop** · lab-frontend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/logical-spacing-for-mirrored-layouts) · [Commands and code](../starters/lab-frontend-02.md#logical-spacing-for-mirrored-layouts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/logical-spacing-for-mirrored-layouts/SKILL.md) · [MDN · Logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values) · [↑ Contents](#contents)

### Flex children that can shrink

**Handbook skill** · Keep a long unbroken value from pushing a neighbour out of view.

**How it works** · A flex item can have a minimum width based on its contents. Explicitly allowing it to shrink keeps the adjacent action within the row.

**Technical detail** · Set min-width to zero on the flexible child and define overflow behaviour on the text. Keep a full value available for inspection.

**Example** · A download row holds a long filename and a fixed status icon.

**Verify** · The corrected row should keep its status on screen and expose the complete name below.

**Find it** · Why does a filename break my flex layout?

**Workshop** · lab-frontend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/flex-children-that-can-shrink) · [Commands and code](../starters/lab-frontend-02.md#flex-children-that-can-shrink) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/flex-children-that-can-shrink/SKILL.md) · [MDN · Shrinking flex items](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-shrink) · [↑ Contents](#contents)

### Fluid type with CSS clamp

**Handbook skill** · Grow a heading smoothly between a readable minimum and a chosen maximum.

**How it works** · A heading can scale with its container without jumping between breakpoints. A lower and upper limit protect narrow and very wide layouts.

**Technical detail** · Use a relative minimum and maximum with a fluid preferred size that includes a text-relative contribution. Check zoom and wrapping in the final layout.

**Example** · A theatre poster title follows the width of its poster frame.

**Verify** · Small frames should retain readable type. Large frames must respect the selected maximum.

**Find it** · Scale a headline with width but stop at a max size.

**Workshop** · lab-frontend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/fluid-type-with-css-clamp) · [Commands and code](../starters/lab-frontend-02.md#fluid-type-with-css-clamp) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/fluid-type-with-css-clamp/SKILL.md) · [MDN · Flexible sizes with clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp) · [↑ Contents](#contents)

### Reserving image space with aspect ratio

**Handbook skill** · Keep captions in place while a picture is loading.

**How it works** · Without dimensions, late images can push text down just as a reader begins to tap. Reserving the final shape makes that shift unnecessary.

**Technical detail** · Use the real image dimensions or aspect-ratio on the wrapper. Fill that box with the loaded image and match any intentional crop.

**Example** · A field guide loads an illustration above the species name.

**Verify** · When space is reserved the caption should stay in exactly the same position after loading.

**Find it** · Images loading late push my layout down.

**Workshop** · lab-frontend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reserving-image-space-with-aspect-ratio) · [Commands and code](../starters/lab-frontend-02.md#reserving-image-space-with-aspect-ratio) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reserving-image-space-with-aspect-ratio/SKILL.md) · [MDN · Reserving an aspect ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio) · [↑ Contents](#contents)

### Sticky footers for short content

**Handbook skill** · Keep a short page’s footer at the bottom without covering long content.

**How it works** · A footer can sit in the middle of an empty page or overlap a long article. A flexible middle track fills spare space and expands with its text.

**Technical detail** · Give the page a minimum viewport height and use grid rows auto, one flexible fraction and auto. Keep the footer in normal flow.

**Example** · A reading kiosk displays a short notice or a full activity schedule.

**Verify** · The footer sits at the bottom for a short list and follows the last activity for a long one.

**Find it** · Footer floats halfway up a mostly empty page.

**Workshop** · lab-frontend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sticky-footers-for-short-content) · [Commands and code](../starters/lab-frontend-02.md#sticky-footers-for-short-content) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sticky-footers-for-short-content/SKILL.md) · [MDN · Sticky footers](https://developer.mozilla.org/en-US/docs/Web/CSS/Layout_cookbook/Sticky_footers) · [↑ Contents](#contents)

### CSS text wrapping for long identifiers

**Handbook skill** · Break a long technical string only when a line needs it.

**How it works** · A reference number may have no natural spaces. Letting the browser break it as needed prevents horizontal scrolling while keeping ordinary words legible.

**Technical detail** · Use overflow-wrap anywhere for unpredictable strings. Keep the source text unchanged so copying returns the original identifier.

**Example** · A dispatch record displays a long parcel reference beside normal text.

**Verify** · The entire identifier must remain available without inserted spaces in the copied text.

**Find it** · Long URLs and ids go outside my card.

**Workshop** · lab-frontend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/css-text-wrapping-for-long-identifiers) · [Commands and code](../starters/lab-frontend-02.md#css-text-wrapping-for-long-identifiers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/css-text-wrapping-for-long-identifiers/SKILL.md) · [MDN · Wrapping long words](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-wrap) · [↑ Contents](#contents)

## Motion mechanics

### Easing curves for movement

**Handbook skill** · See how timing changes the feel of the same journey.

**How it works** · Two objects can start and end together while moving at very different speeds in the middle. An easing curve distributes the movement across the available time.

**Technical detail** · Transition a transform between two known positions. Compare one timing function at a time, include a linear reference and respect reduced motion.

**Example** · Two delivery carts travel along equal tracks with different acceleration.

**Verify** · Both carts must stop at the same point at the same time regardless of the curve.

**Find it** · Make movement start fast and slow down near the end.

**Workshop** · lab-frontend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/easing-curves-for-movement) · [Commands and code](../starters/lab-frontend-03.md#easing-curves-for-movement) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/easing-curves-for-movement/SKILL.md) · [MDN · Timing functions](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timing-function) · [↑ Contents](#contents)

### Staggered entrance without a long wait

**Handbook skill** · Introduce a small group in sequence without delaying the whole screen.

**How it works** · A small offset helps the eye follow several arrivals. A long list with an unlimited delay can make the final item feel broken.

**Technical detail** · Cap the per-item delay after a few elements. Render usable content immediately and use the replay control to demonstrate the optional entrance.

**Example** · A station board reveals departures as a group.

**Verify** · The last three rows should share the capped delay and all content should remain readable with motion reduced.

**Find it** · Animate items one by one without making the last one take forever.

**Workshop** · lab-frontend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/staggered-entrance-without-a-long-wait) · [Commands and code](../starters/lab-frontend-03.md#staggered-entrance-without-a-long-wait) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/staggered-entrance-without-a-long-wait/SKILL.md) · [MDN · Staggering animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-delay) · [↑ Contents](#contents)

### Transform origins for hinged motion

**Handbook skill** · Make a moving panel pivot around the edge where it is attached.

**How it works** · Rotation normally uses the centre of an element. Moving the origin to a hinge makes a gate or flap rotate around its fixed attachment point.

**Technical detail** · Set transform-origin in the same coordinate system as the animated element. Mark the pivot while tuning and constrain the travel to the available space.

**Example** · A floor plan shows how a door swings around a hinge.

**Verify** · With the hinge selected, the marked left end must remain on the post at every angle.

**Find it** · Rotate an object from a corner instead of its centre.

**Workshop** · lab-frontend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/transform-origins-for-hinged-motion) · [Commands and code](../starters/lab-frontend-03.md#transform-origins-for-hinged-motion) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/transform-origins-for-hinged-motion/SKILL.md) · [MDN · Transform origin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform-origin) · [↑ Contents](#contents)

### Animating a path reveal

**Handbook skill** · Draw a line gradually along its actual bends.

**How it works** · A rectangular wipe cuts across curves in several places at once. Moving a dash along a path follows the route continuously from its start to its end.

**Technical detail** · Give the SVG path a normalised pathLength, set the dash length to that scale and animate the remaining dash offset. Keep a text equivalent beside it.

**Example** · A hiking app traces a winding ridge from the camp to the lookout.

**Verify** · At zero the base route is still visible. At 100 the accent reaches the lookout without a gap.

**Find it** · How do I animate a curved SVG line as if drawn by hand?

**Workshop** · lab-frontend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/animating-a-path-reveal) · [Commands and code](../starters/lab-frontend-03.md#animating-a-path-reveal) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/animating-a-path-reveal/SKILL.md) · [MDN · Drawing a dashed stroke](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-dashoffset) · [↑ Contents](#contents)

### Crossfading persistent layers

**Handbook skill** · Swap two views while holding their shared geometry steady.

**How it works** · When an old image vanishes before the new one appears the empty frame can flash. A stable lower layer and one changing opacity keep the frame filled throughout.

**Technical detail** · Stack two preloaded layers in the same box. Animate the top layer only and hide decorative duplicates from the accessibility tree.

**Example** · A neighbourhood map switches between terrain and the street grid.

**Verify** · The marked station stays in the same place and the frame never turns blank.

**Find it** · Fade from one view to another without a white flash.

**Workshop** · lab-frontend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/crossfading-persistent-layers) · [Commands and code](../starters/lab-frontend-03.md#crossfading-persistent-layers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/crossfading-persistent-layers/SKILL.md) · [MDN · Layer opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/opacity) · [↑ Contents](#contents)

### Expanding content of unknown height

**Handbook skill** · Open a block smoothly without guessing how tall its text will be.

**How it works** · A hard-coded maximum can clip translated text or make short sections pause awkwardly. A grid track can grow from zero to the space the content needs.

**Technical detail** · Transition grid-template-rows from 0fr to 1fr. Give the inner element zero minimum height, clip its overflow and keep closed content out of keyboard navigation.

**Example** · A furniture listing reveals flexible assembly notes in two lengths.

**Verify** · Both versions should reveal the final line fully and collapse without leaving a blank gap.

**Find it** · Animate height auto when content length changes.

**Workshop** · lab-frontend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expanding-content-of-unknown-height) · [Commands and code](../starters/lab-frontend-03.md#expanding-content-of-unknown-height) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/expanding-content-of-unknown-height/SKILL.md) · [MDN · CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using) · [↑ Contents](#contents)

### Animation play state and resuming

**Handbook skill** · Pause an animation and continue from the same point.

**How it works** · Removing an animation can reset its clock. The play-state property lets someone inspect a moving object and then continue from the exact frame.

**Technical detail** · Keep the animation name stable and switch animation-play-state. Limit motion, offer a stop button and respect the device preference.

**Example** · A record sleeve preview rotates a small paper disc on demand.

**Verify** · Pausing should freeze the current angle. Resuming must continue from the held angle at the same speed setting.

**Find it** · How can CSS pause an animation without starting over?

**Workshop** · lab-frontend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/animation-play-state-and-resuming) · [Commands and code](../starters/lab-frontend-03.md#animation-play-state-and-resuming) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/animation-play-state-and-resuming/SKILL.md) · [MDN · Pausing and resuming animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-play-state) · [↑ Contents](#contents)

### Seamless looping backgrounds

**Handbook skill** · Move a repeating pattern without a visible jump at the join.

**How it works** · A repeating tile starts over cleanly only if it moves by a whole tile. An incorrect distance creates a small but distracting hitch each cycle.

**Technical detail** · Define one tile width and use the same dimension for background size and final offset. Offer a paused state and a motion-reduced alternative.

**Example** · An exhibit uses moving luggage-belt stripes to indicate direction.

**Verify** · The full tile should join cleanly. The partial tile should reveal a deliberate jump once per cycle.

**Find it** · My repeating background animation jumps when it loops.

**Workshop** · lab-frontend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/seamless-looping-backgrounds) · [Commands and code](../starters/lab-frontend-03.md#seamless-looping-backgrounds) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/seamless-looping-backgrounds/SKILL.md) · [MDN · CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using) · [↑ Contents](#contents)

## Scroll and positioning

### Scroll snapping for a horizontal shelf

**Handbook skill** · Make a scrolling strip settle with a whole card in view.

**How it works** · A horizontal list can stop midway through an item. Snap points let the browser align the nearest meaningful item after a scroll gesture.

**Technical detail** · Put scroll-snap-type on the scroll container and scroll-snap-align on its children. Avoid mandatory snapping when a child can exceed the viewport.

**Example** · A tram guide presents one stop at a time in a narrow route strip.

**Verify** · Every stop must remain reachable with a keyboard, including the last one.

**Find it** · My horizontal carousel stops between items.

**Workshop** · lab-frontend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scroll-snapping-for-a-horizontal-shelf) · [Commands and code](../starters/lab-frontend-04.md#scroll-snapping-for-a-horizontal-shelf) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scroll-snapping-for-a-horizontal-shelf/SKILL.md) · [MDN · Scroll snap](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll_snap) · [↑ Contents](#contents)

### Offset targets below a sticky header

**Handbook skill** · Keep the top of a jumped-to section visible under a fixed bar.

**How it works** · A jump normally aligns the target with the top of the scrolling area. A sticky heading may already occupy that space and hide the first line.

**Technical detail** · Use scroll-margin-block-start on targets or scroll-padding on the scroller. Match the offset to the actual header height and account for text zoom.

**Example** · A field manual has a pinned title and a jump to the tools section.

**Verify** · With the offset enabled the Tools heading should sit below the pinned title.

**Find it** · Clicking a table of contents link hides the heading behind my header.

**Workshop** · lab-frontend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/offset-targets-below-a-sticky-header) · [Commands and code](../starters/lab-frontend-04.md#offset-targets-below-a-sticky-header) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/offset-targets-below-a-sticky-header/SKILL.md) · [MDN · Scroll target offset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-top) · [↑ Contents](#contents)

### Nested scroll containment

**Handbook skill** · Decide what happens when a small panel reaches its scroll limit.

**How it works** · An inner panel can hand scrolling to its parent at the edge. In a compact activity log this can move the entire page and make someone lose their place.

**Technical detail** · Use overscroll-behavior-y contain on an independently scrollable region. Preserve normal page navigation and keyboard access outside the region.

**Example** · A dashboard embeds a machine log inside a scrolling shift report.

**Verify** · Contain should keep the outer report still when the wheel reaches an inner boundary.

**Find it** · Scrolling a popup moves the whole page behind it.

**Workshop** · lab-frontend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nested-scroll-containment) · [Commands and code](../starters/lab-frontend-04.md#nested-scroll-containment) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nested-scroll-containment/SKILL.md) · [MDN · Scroll chaining](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior) · [↑ Contents](#contents)

### Scroll progress from actual dimensions

**Handbook skill** · Measure how far a reader has moved through a scrolling document.

**How it works** · The bottom is reached before the top of a viewport gets to the end of the document. Subtracting the visible height gives the real travel distance.

**Technical detail** · Divide scrollTop by scrollHeight minus clientHeight. Handle zero distance explicitly, clamp overscroll and update the measurement after reflow.

**Example** · A long recipe displays a progress bar for its instructions.

**Verify** · The bottom must show 100 percent, including when the content already fits in full.

**Find it** · My progress bar never reaches 100 at the bottom of the page.

**Workshop** · lab-frontend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scroll-progress-from-actual-dimensions) · [Commands and code](../starters/lab-frontend-04.md#scroll-progress-from-actual-dimensions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scroll-progress-from-actual-dimensions/SKILL.md) · [MDN · Scroll height and end detection](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollHeight) · [↑ Contents](#contents)

### Detecting the end of a scrolling list

**Handbook skill** · Know when a new message can follow automatically without disturbing a reader.

**How it works** · A reader at the end expects to see a new message. Someone looking at older entries needs a quiet indication that more is available below.

**Technical detail** · Measure the remaining scroll distance before appending. Use a small tolerance for fractional positions and show a jump action if the user is away.

**Example** · A club chat receives a message while a reader is checking an earlier post.

**Verify** · At the threshold the list follows the new post. Beyond it the current reading position remains unchanged.

**Find it** · Chat scrolls me to the bottom when I am reading earlier messages.

**Workshop** · lab-frontend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/detecting-the-end-of-a-scrolling-list) · [Commands and code](../starters/lab-frontend-04.md#detecting-the-end-of-a-scrolling-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/detecting-the-end-of-a-scrolling-list/SKILL.md) · [MDN · Scroll height and end detection](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollHeight) · [↑ Contents](#contents)

### Keeping an anchor when prepending rows

**Handbook skill** · Load older records above a list without making the current item jump.

**How it works** · Adding rows to the top changes the coordinates of everything below. Restoring the position of a known item keeps a reader on the same line.

**Technical detail** · Measure a stable row before and after prepending. Correct scrollTop by the measured difference and avoid double compensation by browser anchoring.

**Example** · A ledger loads previous transactions above a visible receipt.

**Verify** · With compensation, receipt 41 should stay at the same viewport position after new rows appear.

**Find it** · List jumps when I fetch the previous page of results.

**Workshop** · lab-frontend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-an-anchor-when-prepending-rows) · [Commands and code](../starters/lab-frontend-04.md#keeping-an-anchor-when-prepending-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-an-anchor-when-prepending-rows/SKILL.md) · [MDN · Scroll anchoring](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll_anchoring/Overview) · [↑ Contents](#contents)

### Positioned children and containing blocks

**Handbook skill** · Anchor a badge to the intended part of a component.

**How it works** · An absolutely positioned label looks for a containing block. Moving that reference from the outer card to the image changes what the same offsets mean.

**Technical detail** · Set position relative on the intended containing block. Keep the same top and inline-end offsets while checking resized cards.

**Example** · An auction card marks a sold print with a small badge.

**Verify** · The badge should track the artwork’s corner only when the image wrapper establishes the containing block.

**Find it** · My absolute badge goes to the top of the page.

**Workshop** · lab-frontend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/positioned-children-and-containing-blocks) · [Commands and code](../starters/lab-frontend-04.md#positioned-children-and-containing-blocks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/positioned-children-and-containing-blocks/SKILL.md) · [MDN · Containing blocks](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Containing_block) · [↑ Contents](#contents)

### Stacking contexts for overlapping layers

**Handbook skill** · Explain why a huge z-index can still appear underneath a sibling.

**How it works** · A child competes inside its own stacking context. Raising its number cannot lift the entire parent above another context with a higher stack level.

**Technical detail** · Inspect the nearest stacking contexts first. Adjust the parent order or move an overlay to an appropriate shared layer instead of escalating child values.

**Example** · A packing label should appear above a second overlapping parcel.

**Verify** · The label should stay below the sibling until the parent context changes position.

**Find it** · Why does z index 999 still show under another element?

**Workshop** · lab-frontend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stacking-contexts-for-overlapping-layers) · [Commands and code](../starters/lab-frontend-04.md#stacking-contexts-for-overlapping-layers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stacking-contexts-for-overlapping-layers/SKILL.md) · [MDN · Stacking contexts](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context) · [↑ Contents](#contents)

## Responsive media

### Responsive image width candidates

**Handbook skill** · Pick useful source widths for different rendered image sizes.

**How it works** · A photo displayed at 300 CSS pixels on a high-density screen may need more than 300 image pixels. A width candidate list gives the browser a choice.

**Technical detail** · Describe real file widths with w descriptors and give an accurate sizes value. Use network tools to check actual browser decisions after deployment.

**Example** · A magazine offers four versions of its cover photo.

**Verify** · If no file meets the target the largest should be reported with a shortfall. A browser may choose differently.

**Find it** · Which srcset sizes do I need for a retina screen?

**Workshop** · lab-frontend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/responsive-image-width-candidates) · [Commands and code](../starters/lab-frontend-05.md#responsive-image-width-candidates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/responsive-image-width-candidates/SKILL.md) · [MDN · Responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images) · [↑ Contents](#contents)

### Art direction with picture sources

**Handbook skill** · Choose a different composition for a narrow screen.

**How it works** · A landscape can have important details far apart. A deliberately redrawn or recropped narrow source can keep those details readable when a simple shrink cannot.

**Technical detail** · Provide media-specific source elements before an img fallback inside picture. Use one alternative text that describes the meaning shared by the variants.

**Example** · A cycle festival banner shows two wheels and event lettering in wide and tall versions.

**Verify** · Both layouts should preserve the event name and the bicycle without stretching their shapes.

**Find it** · Use a different crop or composition for a phone hero image.

**Workshop** · lab-frontend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/art-direction-with-picture-sources) · [Commands and code](../starters/lab-frontend-05.md#art-direction-with-picture-sources) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/art-direction-with-picture-sources/SKILL.md) · [MDN · Picture sources and format fallback](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture) · [↑ Contents](#contents)

### Format fallback chains

**Handbook skill** · Serve an image format the current browser can display.

**How it works** · A newer format can be efficient while an older browser may need another option. Ordered sources let each viewer take the first supported choice.

**Technical detail** · List correctly typed picture sources in preference order and provide a broadly supported img fallback. Verify real files and MIME types.

**Example** · A ceramics archive offers an AVIF, a WebP and a JPEG scan.

**Verify** · Without either optional format, the JPEG fallback must still be chosen.

**Find it** · How do I support older browsers when serving AVIF?

**Workshop** · lab-frontend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/format-fallback-chains) · [Commands and code](../starters/lab-frontend-05.md#format-fallback-chains) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/format-fallback-chains/SKILL.md) · [MDN · Picture sources and format fallback](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture) · [↑ Contents](#contents)

### Pixel density for a canvas

**Handbook skill** · Keep a canvas drawing crisp on screens with extra device pixels.

**How it works** · A canvas has a display size and a separate bitmap size. Leaving the bitmap too small forces the browser to stretch each pixel.

**Technical detail** · Set the backing dimensions to rounded CSS dimensions times devicePixelRatio. Reset the transform after resizing and draw in CSS coordinates.

**Example** · A compass needle is drawn on a small map canvas.

**Verify** · The compass must keep the same CSS size while its backing pixel count changes with density.

**Find it** · Why is my HTML canvas blurry on a high resolution screen?

**Workshop** · lab-frontend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pixel-density-for-a-canvas) · [Commands and code](../starters/lab-frontend-05.md#pixel-density-for-a-canvas) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pixel-density-for-a-canvas/SKILL.md) · [MDN · Canvas resolution](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio) · [↑ Contents](#contents)

### Video poster and playback states

**Handbook skill** · Show a meaningful preview while video data is still unavailable.

**How it works** · A blank rectangle can look broken. A representative poster and a clear play control show what the clip contains before any frames arrive.

**Technical detail** · Use a poster URL and native controls on the real video. Keep loading, playing and error states tied to media events and retain a fallback link.

**Example** · A surf lesson has a poster, a first frame and an unavailable state.

**Verify** · A failed load must offer a readable alternative. Starting playback removes the poster state.

**Find it** · Show a useful image before the video is ready to play.

**Workshop** · lab-frontend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/video-poster-and-playback-states) · [Commands and code](../starters/lab-frontend-05.md#video-poster-and-playback-states) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/video-poster-and-playback-states/SKILL.md) · [MDN · Video playback and posters](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video) · [↑ Contents](#contents)

### User-controlled animation alternatives

**Handbook skill** · Serve a still version of moving media when requested.

**How it works** · An animated illustration can distract from the text or feel uncomfortable. A still frame can carry the same information without the continuous movement.

**Technical detail** · Use prefers-reduced-motion in the media source choice or CSS. Provide a separate pause control even when the system allows motion.

**Example** · A wind direction diagram can use a fixed arrow or a moving dash pattern.

**Verify** · The wind direction and label must remain clear in the static version. System motion settings still take precedence.

**Find it** · Show a static alternative for users who prefer less motion.

**Workshop** · lab-frontend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/user-controlled-animation-alternatives) · [Commands and code](../starters/lab-frontend-05.md#user-controlled-animation-alternatives) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/user-controlled-animation-alternatives/SKILL.md) · [MDN · Reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) · [↑ Contents](#contents)

### Image decoding memory estimates

**Handbook skill** · Estimate how much space a decoded photo needs in memory.

**How it works** · A small compressed file can expand into millions of pixels when displayed. Width and height often matter more for memory than the downloaded size.

**Technical detail** · Multiply decoded pixel dimensions by four for a basic eight-bit RGBA estimate. Include concurrently decoded images and leave room for extra buffers.

**Example** · A portfolio viewer keeps several large photo slides ready at once.

**Verify** · Doubling both dimensions should multiply this pixel estimate by four. Halving slide count should halve it.

**Find it** · Why does a small JPEG use so much memory in my browser?

**Workshop** · lab-frontend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/image-decoding-memory-estimates) · [Commands and code](../starters/lab-frontend-05.md#image-decoding-memory-estimates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/image-decoding-memory-estimates/SKILL.md) · [MDN · Responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images) · [↑ Contents](#contents)

### Preserving a responsive embed ratio

**Handbook skill** · Fit a third-party player inside a column without fixed heights.

**How it works** · A fixed-width embed can overflow a small column. An explicit ratio lets width determine the correct height while keeping surrounding content stable.

**Technical detail** · Give a wrapper aspect-ratio, then set the embedded frame to the wrapper’s full width and height. Supply a useful frame title and review third-party access separately.

**Example** · An online class alternates between widescreen slides and a tall tutorial.

**Verify** · The entire frame must stay inside its column and the width to height ratio must stay constant.

**Find it** · Make an iframe fit my mobile page without black gaps.

**Workshop** · lab-frontend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-a-responsive-embed-ratio) · [Commands and code](../starters/lab-frontend-05.md#preserving-a-responsive-embed-ratio) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-a-responsive-embed-ratio/SKILL.md) · [MDN · Reserving an aspect ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio) · [↑ Contents](#contents)

## React interaction patterns

### Stable React keys during reordering

**Handbook skill** · Keep a local edit attached to the item that owns it.

**How it works** · React uses keys to match rows across renders. If a position is used as the key, changing the order can put an unsaved note beside a different record.

**Technical detail** · Use a stable data ID on the outer mapped element. Check by typing in an uncontrolled field and sorting the list without saving.

**Example** · Two instruments have separate handwritten repair notes.

**Verify** · With stable keys the changed note stays with the flute. Position keys demonstrate the mismatch.

**Find it** · My inputs swap values when I sort a React list.

**Workshop** · lab-frontend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stable-react-keys-during-reordering) · [Commands and code](../starters/lab-frontend-06.md#stable-react-keys-during-reordering) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stable-react-keys-during-reordering/SKILL.md) · [React · Stable keys in lists](https://react.dev/learn/rendering-lists) · [↑ Contents](#contents)

### Resetting a form with a React key

**Handbook skill** · Start a fresh draft when the editor switches to a different record.

**How it works** · Two records can occupy the same component position. Changing its key asks React to recreate local state, which is useful when a draft must never carry across records.

**Technical detail** · Use a stable record identity as the key of the smallest resettable subtree. Confirm or persist valuable work before switching in a real editor.

**Example** · A practice editor writes a temporary caption for one of two images.

**Verify** · The temporary field starts fresh for every record change. Controls outside the keyed area stay in place.

**Find it** · Clear local state when switching to a different React item.

**Workshop** · lab-frontend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resetting-a-form-with-a-react-key) · [Commands and code](../starters/lab-frontend-06.md#resetting-a-form-with-a-react-key) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resetting-a-form-with-a-react-key/SKILL.md) · [React · Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state) · [↑ Contents](#contents)

### Functional state updates in a batch

**Handbook skill** · Apply several changes reliably during one button press.

**How it works** · Event handlers see the state snapshot for their render. Replacing the same old value three times gives one increase. Updater functions build on the pending result instead.

**Technical detail** · Use a functional update when the next value depends on the previous one. Keep updater functions pure and move external effects out of them.

**Example** · A stamp desk adds three stamps to a loyalty card in a single action.

**Verify** · A pack should increase a fresh counter by three with updaters and by one in the snapshot demonstration.

**Find it** · React setState called three times only increments once.

**Workshop** · lab-frontend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/functional-state-updates-in-a-batch) · [Commands and code](../starters/lab-frontend-06.md#functional-state-updates-in-a-batch) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/functional-state-updates-in-a-batch/SKILL.md) · [React · Functional updates](https://react.dev/learn/queueing-a-series-of-state-updates) · [↑ Contents](#contents)

### Deriving a filtered selection during render

**Handbook skill** · Keep the visible count and total in sync with the list.

**How it works** · Storing a count and a filtered array separately creates two places for bugs. Computing both from the same source makes them update together.

**Technical detail** · Filter during render using current props and state. Derive totals from that result before considering memoisation or effects.

**Example** · A film festival filters screenings by duration and language.

**Verify** · An empty list must have a count and runtime of zero. Every change should update both together.

**Find it** · My React filtered result count gets out of sync.

**Workshop** · lab-frontend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deriving-a-filtered-selection-during-render) · [Commands and code](../starters/lab-frontend-06.md#deriving-a-filtered-selection-during-render) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deriving-a-filtered-selection-during-render/SKILL.md) · [React · Deriving values during render](https://react.dev/learn/you-might-not-need-an-effect) · [↑ Contents](#contents)

### Controlled and uncontrolled text inputs

**Handbook skill** · Know whether React or the browser owns an input’s current value.

**How it works** · A controlled field displays the value passed on every render. An uncontrolled field takes an initial value and then keeps local edits in the browser.

**Technical detail** · Use value with onChange for a controlled field or defaultValue for a browser-owned draft. Keep the mode stable for the lifetime of the input.

**Example** · A sign painter compares a linked storefront title with an independent proof note.

**Verify** · Changing the shared value must update the linked field and leave the edited local draft alone.

**Find it** · Why does React defaultValue ignore later changes?

**Workshop** · lab-frontend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/controlled-and-uncontrolled-text-inputs) · [Commands and code](../starters/lab-frontend-06.md#controlled-and-uncontrolled-text-inputs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/controlled-and-uncontrolled-text-inputs/SKILL.md) · [React · Controlled inputs](https://react.dev/reference/react-dom/components/input) · [↑ Contents](#contents)

### Mutually exclusive component states

**Handbook skill** · Prevent a form from showing contradictory statuses at once.

**How it works** · Several booleans can accidentally show saving, success and failure together. One named state gives the interface exactly one valid branch to render.

**Technical detail** · Represent idle, sending, success and failure as a single status. Derive text and available actions from that status and constrain transitions.

**Example** · A library member requests a rare map from the archive.

**Verify** · A sent request cannot still offer a retry. The pending state should never display success.

**Find it** · My app shows an error and success at the same time.

**Workshop** · lab-frontend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mutually-exclusive-component-states) · [Commands and code](../starters/lab-frontend-06.md#mutually-exclusive-component-states) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mutually-exclusive-component-states/SKILL.md) · [React · Avoiding contradictory state](https://react.dev/learn/choosing-the-state-structure) · [↑ Contents](#contents)

### Immutable edits to nested records

**Handbook skill** · Change one nested field while preserving the original snapshot.

**How it works** · Copying only the array can still leave two versions pointing at the same inner object. Copy each changed level and share the untouched records.

**Technical detail** · Use map to replace the selected record and object spread for its changed child. Check object identity for the changed branch and its neighbours.

**Example** · A map maker edits the latitude of one landmark in a stored route.

**Verify** · The original coordinates must stay unchanged. The untouched landmark should keep its object reference.

**Find it** · React nested object updates are mutating my previous state.

**Workshop** · lab-frontend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/immutable-edits-to-nested-records) · [Commands and code](../starters/lab-frontend-06.md#immutable-edits-to-nested-records) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/immutable-edits-to-nested-records/SKILL.md) · [React · Updating nested data](https://react.dev/learn/updating-objects-in-state) · [↑ Contents](#contents)

### Preserving a draft across hidden panels

**Handbook skill** · Choose whether switching panels keeps a partially written note.

**How it works** · Removing a subtree destroys its local state. A hidden subtree remains mounted and keeps its draft, though it can still use memory and run effects.

**Technical detail** · Use hidden for a small persistent subtree or lift valuable data above panels that unmount. Keep hidden controls out of the keyboard path.

**Example** · A music teacher writes rehearsal notes while checking a room schedule.

**Verify** · A hidden panel should retain the note. An unmounted panel should return to its initial state.

**Find it** · My React tab clears everything I typed before switching.

**Workshop** · lab-frontend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-a-draft-across-hidden-panels) · [Commands and code](../starters/lab-frontend-06.md#preserving-a-draft-across-hidden-panels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-a-draft-across-hidden-panels/SKILL.md) · [React · Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state) · [↑ Contents](#contents)

## Browser events

### Handling nested clicks with delegation

**Handbook skill** · Use one list handler to identify a clicked action inside any row.

**How it works** · The click target may be a small icon inside a button. Looking for the enclosing button lets the list handle icon and label clicks consistently.

**Technical detail** · Use closest on the event target and check that the matched control belongs to the current list. Keep the event on a meaningful button for keyboard support.

**Example** · A tool crib records which return-bin button a volunteer pressed.

**Verify** · Both clicks must resolve to the same bin. Clicking empty space must leave the last selection unchanged.

**Find it** · My click handler sees an SVG instead of the button.

**Workshop** · lab-frontend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-nested-clicks-with-delegation) · [Commands and code](../starters/lab-frontend-07.md#handling-nested-clicks-with-delegation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-nested-clicks-with-delegation/SKILL.md) · [MDN · Event propagation and delegation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) · [↑ Contents](#contents)

### Capture and bubble event order

**Handbook skill** · Trace the route a click takes through its ancestors.

**How it works** · A click can be observed on the way down to a control and again on the way back up. Stopping the second phase leaves earlier observations intact.

**Technical detail** · Add a capture listener on the outer region and a normal listener on its action. Avoid using propagation control where a clearer control structure works.

**Example** · A board records a click at the board, the tile and the tile action.

**Verify** · Board capture should occur first. Stopping the button event should remove only the later bubble entry.

**Find it** · Which React click event handler runs first parent or child?

**Workshop** · lab-frontend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/capture-and-bubble-event-order) · [Commands and code](../starters/lab-frontend-07.md#capture-and-bubble-event-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/capture-and-bubble-event-order/SKILL.md) · [MDN · Event propagation and delegation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) · [↑ Contents](#contents)

### Preventing native form navigation

**Handbook skill** · Handle a local form submission without reloading the page.

**How it works** · Submitting a form normally navigates. Preventing that default action allows a local calculation while keeping keyboard submission and browser validation.

**Technical detail** · Handle submit on the form, call preventDefault before asynchronous work and use the submitted field values. Do not rely only on button clicks.

**Example** · A farm stall converts a basket weight into a label without leaving the page.

**Verify** · Clicking and pressing Enter should give identical results without changing the URL. Invalid weights must stay unsubmitted.

**Find it** · My form reloads the whole page when I press enter.

**Workshop** · lab-frontend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preventing-native-form-navigation) · [Commands and code](../starters/lab-frontend-07.md#preventing-native-form-navigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preventing-native-form-navigation/SKILL.md) · [MDN · Preventing default actions](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault) · [↑ Contents](#contents)

### Tracking a pointer outside its handle

**Handbook skill** · Keep a drag attached to the initiating control beyond its edges.

**How it works** · A narrow thumb is easy to leave during a drag. Pointer capture sends later movement back to the same element until the gesture ends.

**Technical detail** · Set pointer capture on pointerdown. Use the track bounds to clamp values, handle pointer cancellation and provide a native keyboard alternative.

**Example** · A desk mixer adjusts a channel level using a small draggable thumb.

**Verify** · Dragging beyond the ends clamps to the allowed values. Releasing the pointer stops adjustments.

**Find it** · My custom drag stops when the cursor leaves the thumb.

**Workshop** · lab-frontend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-a-pointer-outside-its-handle) · [Commands and code](../starters/lab-frontend-07.md#tracking-a-pointer-outside-its-handle) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-a-pointer-outside-its-handle/SKILL.md) · [MDN · Pointer capture](https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture) · [↑ Contents](#contents)

### Composition-safe text events

**Handbook skill** · Wait for an input method to finish before acting on a partial word.

**How it works** · Some keyboards build a character through several intermediate spellings. Acting on Enter during composition may submit an unfinished thought.

**Technical detail** · Track compositionstart and compositionend, and check isComposing before treating a key as a command. Test with a real input method in supported browsers.

**Example** · A vocabulary notebook adds the Japanese word for mountain after conversion.

**Verify** · The intermediate spelling must stay editable. Only a completed word may trigger the add command.

**Find it** · Enter submits too early while typing with an IME.

**Workshop** · lab-frontend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/composition-safe-text-events) · [Commands and code](../starters/lab-frontend-07.md#composition-safe-text-events) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/composition-safe-text-events/SKILL.md) · [MDN · Composition events](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing) · [↑ Contents](#contents)

### Distinguishing keyboard repeat events

**Handbook skill** · Choose whether a held key should trigger one action or many.

**How it works** · Holding a navigation key often should keep moving. A toggle can flicker on and off if it responds to every repeated keydown.

**Technical detail** · Inspect KeyboardEvent.repeat for one-shot commands. Keep continuous commands separate and handle events only while the control has focus.

**Example** · A tile editor moves the cursor repeatedly but toggles its grid once per press.

**Verify** · A held toggle should change once. A directional command should accept all repeated presses.

**Find it** · Holding a key down toggles my setting repeatedly.

**Workshop** · lab-frontend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-keyboard-repeat-events) · [Commands and code](../starters/lab-frontend-07.md#distinguishing-keyboard-repeat-events) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-keyboard-repeat-events/SKILL.md) · [MDN · Repeated key presses](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/repeat) · [↑ Contents](#contents)

### Cleaning up event listeners

**Handbook skill** · Prevent a reopened component from keeping old event handlers alive.

**How it works** · If a panel adds another listener on every visit without removing the old one, a single event can update several invisible copies. Cleanup keeps one active subscriber.

**Technical detail** · Remove the same function with matching capture settings or attach listeners to an AbortController and abort it during cleanup. Verify mount and unmount cycles.

**Example** · A dashboard opens a resize-aware chart panel several times.

**Verify** · After the previous panels close, one visible chart should receive exactly one callback. No listeners should remain when it also closes.

**Find it** · My event handler keeps firing more times after I reopen a modal.

**Workshop** · lab-frontend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cleaning-up-event-listeners) · [Commands and code](../starters/lab-frontend-07.md#cleaning-up-event-listeners) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cleaning-up-event-listeners/SKILL.md) · [MDN · Removing event listeners](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener) · [↑ Contents](#contents)

### Settling asynchronous responses in order

**Handbook skill** · Prevent a late response from replacing a newer result.

**How it works** · Two requests can finish in the opposite order from when they started. Only the response that belongs to the current choice should update the visible detail.

**Technical detail** · Give each request an incrementing identity, ignore outdated results and cancel unnecessary work where supported. Apply the same check to loading and error state.

**Example** · A weather reader opens Port and then Hill fifty milliseconds later.

**Verify** · The guarded view must show Hill for either response order. A late Port response should have no effect.

**Find it** · Old search results replace newer ones when the network is slow.

**Workshop** · lab-frontend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/settling-asynchronous-responses-in-order) · [Commands and code](../starters/lab-frontend-07.md#settling-asynchronous-responses-in-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/settling-asynchronous-responses-in-order/SKILL.md) · [React · Handling requests and cleanup](https://react.dev/reference/react/useEffect) · [↑ Contents](#contents)

## Formatting for different locales

### Locale-aware number grouping

**Handbook skill** · Show digit groups and decimal marks in the reader’s familiar format.

**How it works** · A long number can be difficult to scan when separators follow unfamiliar conventions. Grouping can also change from thousands to lakhs depending on locale.

**Technical detail** · Use Intl.NumberFormat for display and keep the original numeric value for calculation. Avoid parsing the formatted text as a plain number.

**Example** · A city displays its sample population in several language settings.

**Verify** · Every locale must represent the same original number even when the separators and group sizes change.

**Find it** · How do I show Indian comma separators in JavaScript?

**Workshop** · lab-frontend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/locale-aware-number-grouping) · [Commands and code](../starters/lab-frontend-08.md#locale-aware-number-grouping) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/locale-aware-number-grouping/SKILL.md) · [MDN · Formatting numbers and currencies](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) · [↑ Contents](#contents)

### Displaying currency without conversion

**Handbook skill** · Render an amount with the right currency symbol and decimal places.

**How it works** · Language determines how a number is presented. Currency determines the unit. Changing a locale should never silently change how much money the value represents.

**Technical detail** · Pass a currency code explicitly to Intl.NumberFormat and keep accounting arithmetic separate from display rounding. Preserve the original unit and amount.

**Example** · A print catalogue previews how a sample price would appear in regional storefronts.

**Verify** · Changing the locale alone cannot change the underlying amount. Selecting a currency only demonstrates formatting.

**Find it** · Format a price for another country without converting the amount.

**Workshop** · lab-frontend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/displaying-currency-without-conversion) · [Commands and code](../starters/lab-frontend-08.md#displaying-currency-without-conversion) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/displaying-currency-without-conversion/SKILL.md) · [MDN · Formatting numbers and currencies](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) · [↑ Contents](#contents)

### Plural forms beyond one and many

**Handbook skill** · Choose grammatically appropriate labels for different quantities.

**How it works** · Some languages distinguish several kinds of plural. A condition that checks only whether the count equals one misses those forms.

**Technical detail** · Use Intl.PluralRules to select the language category and map it to reviewed translations. Include a fallback for the other category.

**Example** · A photo album needs a natural label for its current number of images.

**Verify** · Polish should show different forms at 2 and 5. English should use the same plural for both.

**Find it** · My translation app adds s for every plural in every language.

**Workshop** · lab-frontend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/plural-forms-beyond-one-and-many) · [Commands and code](../starters/lab-frontend-08.md#plural-forms-beyond-one-and-many) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/plural-forms-beyond-one-and-many/SKILL.md) · [MDN · Plural categories](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules) · [↑ Contents](#contents)

### Sorting human names by locale

**Handbook skill** · Order a directory according to the language of its readers.

**How it works** · A simple character-code comparison can split accented letters from their expected neighbours. The same letters may belong in a different order in another language.

**Technical detail** · Create one Intl.Collator for the selected locale and pass its compare method to a sort on a copied list. Preserve original spellings in the output.

**Example** · A music school sorts a small list of Swedish and German names.

**Verify** · All original names must remain present once. Compare the position of accented initials relative to Z.

**Find it** · Sort names with accented letters in a way that feels natural.

**Workshop** · lab-frontend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sorting-human-names-by-locale) · [Commands and code](../starters/lab-frontend-08.md#sorting-human-names-by-locale) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sorting-human-names-by-locale/SKILL.md) · [MDN · Locale-aware comparison](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator) · [↑ Contents](#contents)

### Localised relative times

**Handbook skill** · Use natural words for dates just before or after today.

**How it works** · A manual string like minus one days ago sounds awkward. A relative formatter knows how to describe yesterday, today and future intervals in each language.

**Technical detail** · Use Intl.RelativeTimeFormat with a signed value and explicit unit. Choose the unit and compute the calendar difference in the intended zone before formatting.

**Example** · An exhibition board announces a show relative to its opening day.

**Verify** · At zero an automatic label may say today. Negative offsets must describe the past in every locale.

**Find it** · How can I show yesterday or in two days in different languages?

**Workshop** · lab-frontend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/localised-relative-times) · [Commands and code](../starters/lab-frontend-08.md#localised-relative-times) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/localised-relative-times/SKILL.md) · [MDN · Relative time](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat) · [↑ Contents](#contents)

### Natural lists in translated text

**Handbook skill** · Join a set of names using the right words and punctuation.

**How it works** · Commas and a hard-coded final and do not work in every language. Lists of one, two and many options can follow different rules.

**Technical detail** · Use Intl.ListFormat with conjunction for combined items and disjunction for alternatives. Use formatToParts if an individual item needs styling.

**Example** · A walking club presents stops on a route or a choice of alternatives.

**Verify** · One stop should have no extra separator. Switching to alternatives should change the connecting word.

**Find it** · Join items with and or or in different languages.

**Workshop** · lab-frontend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/natural-lists-in-translated-text) · [Commands and code](../starters/lab-frontend-08.md#natural-lists-in-translated-text) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/natural-lists-in-translated-text/SKILL.md) · [MDN · Localised lists](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat) · [↑ Contents](#contents)

### Building styled dates from parts

**Handbook skill** · Highlight just one part of a date without imposing a fixed date order.

**How it works** · Manually placing the day, month and year can conflict with a reader’s language. A parts formatter keeps the local sequence and separators intact.

**Technical detail** · Use Intl.DateTimeFormat.formatToParts with an explicit zone. Preserve literal parts and wrap only the chosen type with a styling element.

**Example** · A tour programme highlights the day on its printed ticket.

**Verify** · The unstyled text must match the native formatter, including punctuation and spacing.

**Find it** · Make the month bold but keep the local date order.

**Workshop** · lab-frontend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/building-styled-dates-from-parts) · [Commands and code](../starters/lab-frontend-08.md#building-styled-dates-from-parts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/building-styled-dates-from-parts/SKILL.md) · [MDN · Date and time parts](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts) · [↑ Contents](#contents)

### Finding word boundaries without spaces

**Handbook skill** · Split text into meaningful words even when spaces are scarce.

**How it works** · Splitting text on spaces misses many words in scripts that do not require visible spaces. A language-aware segmenter can locate more useful boundaries.

**Technical detail** · Use Intl.Segmenter in word mode and filter word-like segments. Check runtime support and choose a reviewed fallback for older clients.

**Example** · A reading app counts words in English and Japanese gallery captions.

**Verify** · Punctuation should not count as a word and the Japanese caption should not become one long token.

**Find it** · How do I count Japanese words without splitting on spaces?

**Workshop** · lab-frontend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-word-boundaries-without-spaces) · [Commands and code](../starters/lab-frontend-08.md#finding-word-boundaries-without-spaces) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-word-boundaries-without-spaces/SKILL.md) · [MDN · Word boundaries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter) · [↑ Contents](#contents)

## Drawing with SVG

### Scaling an SVG with viewBox

**Handbook skill** · Resize a drawing while keeping its internal coordinates consistent.

**How it works** · The viewBox describes the region of the drawing that is visible. The rendered width can change without rewriting the coordinates of every shape.

**Technical detail** · Set a correctly bounded viewBox, make the SVG responsive and choose a preserveAspectRatio policy. Leave space for the outermost stroke.

**Example** · A weather station fits a sun and cloud mark into a wide or square sign.

**Verify** · The sun should stay circular at every width. The detail view crops the sign while preserving its geometry.

**Find it** · My SVG gets stretched when I resize its container.

**Workshop** · lab-frontend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scaling-an-svg-with-viewbox) · [Commands and code](../starters/lab-frontend-09.md#scaling-an-svg-with-viewbox) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scaling-an-svg-with-viewbox/SKILL.md) · [MDN · View box coordinates](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/viewBox) · [↑ Contents](#contents)

### Cutouts with the evenodd fill rule

**Handbook skill** · Create a window inside a filled vector shape.

**How it works** · A path can contain an outer loop and an inner loop. The fill rule determines whether the middle stays filled or becomes a hole.

**Technical detail** · Draw closed subpaths and compare nonzero winding with the evenodd rule. Use the same subpath direction when demonstrating the difference.

**Example** · A designer cuts a square opening in a printed ticket stamp.

**Verify** · With evenodd the striped background should show through the opening. Nonzero should fill both same-direction loops.

**Find it** · How can I punch a transparent hole in an SVG path?

**Workshop** · lab-frontend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cutouts-with-the-evenodd-fill-rule) · [Commands and code](../starters/lab-frontend-09.md#cutouts-with-the-evenodd-fill-rule) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cutouts-with-the-evenodd-fill-rule/SKILL.md) · [MDN · Fill rules](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/fill-rule) · [↑ Contents](#contents)

### Vector clipping regions

**Handbook skill** · Reveal only the part of a drawing inside a precise silhouette.

**How it works** · A clipping path acts as a boundary for other elements. Everything outside it is hidden while the original shapes stay intact and editable.

**Technical detail** · Define a unique clipPath in the SVG definitions and reference it on a group. Keep the boundary and the artwork in the same coordinate system.

**Example** · A train window frames passing hills without changing the landscape shapes.

**Verify** · The window should stay put. Only the landscape inside it should move.

**Find it** · Show an illustration through a custom SVG window.

**Workshop** · lab-frontend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/vector-clipping-regions) · [Commands and code](../starters/lab-frontend-09.md#vector-clipping-regions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/vector-clipping-regions/SKILL.md) · [MDN · Clipping paths](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/clipPath) · [↑ Contents](#contents)

### Gradients in shared coordinates

**Handbook skill** · Keep a continuous colour transition across several independent shapes.

**How it works** · A bounding-box gradient repeats inside each shape. User-space coordinates let separate shapes reveal the same larger colour field.

**Technical detail** · Pick gradientUnits explicitly and define endpoints in the matching units. Keep a unique paint server identifier for every mounted illustration.

**Example** · Four glass panels form one coloured station window.

**Verify** · The shared gradient should continue across the gaps. The repeated gradient restarts its first colour in every panel.

**Find it** · How do I apply one SVG gradient across multiple shapes?

**Workshop** · lab-frontend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/gradients-in-shared-coordinates) · [Commands and code](../starters/lab-frontend-09.md#gradients-in-shared-coordinates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/gradients-in-shared-coordinates/SKILL.md) · [MDN · Gradient coordinates](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/gradientUnits) · [↑ Contents](#contents)

### Reusing SVG symbols

**Handbook skill** · Render several instances of one drawing without copying the paths.

**How it works** · A repeated icon can drift out of sync when every copy contains its own path. Defining the shape once keeps every instance consistent.

**Technical detail** · Put the shape in a symbol with its own viewBox and reference its local ID from use elements. Apply colour to each instance and name the overall graphic.

**Example** · A weather legend reuses one snowflake in a row of intensity markings.

**Verify** · Each additional instance must have identical geometry and stay inside the overall illustration.

**Find it** · Reuse the same SVG icon several times and change its colour.

**Workshop** · lab-frontend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reusing-svg-symbols) · [Commands and code](../starters/lab-frontend-09.md#reusing-svg-symbols) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reusing-svg-symbols/SKILL.md) · [MDN · Reusing SVG elements](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/use) · [↑ Contents](#contents)

### Non-scaling strokes for zoomed diagrams

**Handbook skill** · Keep a line’s thickness readable when a drawing is magnified.

**How it works** · Scaling normally increases the width of a stroke along with the shape. A non-scaling stroke can keep a thin route line clear at high zoom.

**Technical detail** · Use vector-effect non-scaling-stroke on the path that needs constant visual thickness. Check endpoints and joins at multiple zoom levels.

**Example** · A hiking map shows a narrow trail through a zoomed valley.

**Verify** · Only the second stroke should grow thicker when both coordinate systems are enlarged.

**Find it** · Stop SVG stroke width from scaling when I zoom.

**Workshop** · lab-frontend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/non-scaling-strokes-for-zoomed-diagrams) · [Commands and code](../starters/lab-frontend-09.md#non-scaling-strokes-for-zoomed-diagrams) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/non-scaling-strokes-for-zoomed-diagrams/SKILL.md) · [MDN · Non-scaling strokes](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/vector-effect) · [↑ Contents](#contents)

### Quadratic Bézier control points

**Handbook skill** · Bend a path using a point that pulls the curve toward it.

**How it works** · A quadratic curve starts and ends at its anchors. The middle control point influences its direction and height without usually lying on the curve.

**Technical detail** · Write the starting move followed by Q, the control point and the end coordinate. Show the guide lines while adjusting the shape.

**Example** · A path editor sketches an arch above a garden entrance.

**Verify** · Both ends should stay in place. The curve should generally stay inside the triangle made by the guides.

**Find it** · How do Q coordinates bend my SVG path?

**Workshop** · lab-frontend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quadratic-b-zier-control-points) · [Commands and code](../starters/lab-frontend-09.md#quadratic-bézier-control-points) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quadratic-b-zier-control-points/SKILL.md) · [MDN · Curve control points](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Paths) · [↑ Contents](#contents)

### Accessible names for complex SVGs

**Handbook skill** · Give a meaningful drawing a short name and a longer explanation.

**How it works** · A screen reader cannot infer the relationship between shapes. A brief title plus a description lets the reader understand the graphic without tracing paths.

**Technical detail** · Associate title and desc with the SVG through unique labelledby and describedby IDs. Include a visible equivalent for important information.

**Example** · An aquarium diagram shows the proportions of fresh and salt water tanks.

**Verify** · The accessible name should identify the subject and the description should match both values after an update.

**Find it** · How can screen readers understand an inline SVG diagram?

**Workshop** · lab-frontend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/accessible-names-for-complex-svgs) · [Commands and code](../starters/lab-frontend-09.md#accessible-names-for-complex-svgs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/accessible-names-for-complex-svgs/SKILL.md) · [MDN · Accessible SVG titles](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/title) · [↑ Contents](#contents)

## Network and offline behaviour

### Classifying fetch failures

**Handbook skill** · Show a helpful response when a request fails in different ways.

**How it works** · A fulfilled fetch can still carry an unsuccessful HTTP status. A lost network connection or unreadable response body needs a different recovery path.

**Technical detail** · Check response.ok before parsing the expected payload. Distinguish abort, transport, HTTP and decoding failures and preserve the last known good state.

**Example** · A harbour screen refreshes the morning boat schedule from a local response fixture.

**Verify** · A 404 must not be described as offline. A cancelled request should not display a failure banner.

**Find it** · Why does fetch go into then even for a 404 response?

**Workshop** · lab-frontend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/classifying-fetch-failures) · [Commands and code](../starters/lab-frontend-10.md#classifying-fetch-failures) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/classifying-fetch-failures/SKILL.md) · [MDN · Handling HTTP and network errors](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [↑ Contents](#contents)

### Cache-first offline assets

**Handbook skill** · Make a previously saved static resource available without a connection.

**How it works** · A browser cache can serve a versioned file immediately. On a miss the app still needs a network path or a clear explanation of what is unavailable.

**Technical detail** · Use a versioned cache for eligible public GET requests. Check the stored response before fetching, store only successful intended responses and handle a complete miss.

**Example** · A visitor opens a previously saved park trail map with no mobile signal.

**Verify** · A stored copy should work with the network off. With no copy and no connection, report a local miss.

**Find it** · Open an offline map I have already downloaded.

**Workshop** · lab-frontend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cache-first-offline-assets) · [Commands and code](../starters/lab-frontend-10.md#cache-first-offline-assets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cache-first-offline-assets/SKILL.md) · [web.dev · Offline caching strategies](https://web.dev/articles/offline-cookbook) · [↑ Contents](#contents)

### Stale while revalidate in a reader

**Handbook skill** · Show saved content immediately while checking for a more recent copy.

**How it works** · A reader can begin with yesterday’s safe reference data while a background request checks for a new edition. The page should distinguish saved from refreshed content.

**Technical detail** · Return a usable cached response promptly, refresh separately and notify the view when the updated data is available. Never silently replace an active edit.

**Example** · An arts guide has yesterday’s programme and checks for a revised gallery time.

**Verify** · A failed refresh must keep the previous programme with a saved-data label. A changed version should show the new time.

**Find it** · Show cached results while fetching fresh data in the background.

**Workshop** · lab-frontend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stale-while-revalidate-in-a-reader) · [Commands and code](../starters/lab-frontend-10.md#stale-while-revalidate-in-a-reader) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stale-while-revalidate-in-a-reader/SKILL.md) · [web.dev · Offline caching strategies](https://web.dev/articles/offline-cookbook) · [↑ Contents](#contents)

### A versioned service worker handover

**Handbook skill** · Offer a new app release without interrupting an open task.

**How it works** · An installed update can wait while the current page still uses an older version. Switching code under a draft risks discarding edits or mixing incompatible assets.

**Technical detail** · Track the waiting worker, ask before refreshing an active task and handle controller changes once. Use compatible cache versions across clients.

**Example** · A recipe editor detects an update while a baker is halfway through writing notes.

**Verify** · An unsaved draft keeps the update pending. No refresh should be triggered when there is no waiting release.

**Find it** · My PWA refreshes suddenly and loses unsaved work.

**Workshop** · lab-frontend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-versioned-service-worker-handover) · [Commands and code](../starters/lab-frontend-10.md#a-versioned-service-worker-handover) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-versioned-service-worker-handover/SKILL.md) · [web.dev · Service worker lifecycle](https://web.dev/articles/service-worker-lifecycle) · [↑ Contents](#contents)

### Persisting an offline outbox

**Handbook skill** · Keep pending submissions visible until a server confirms them.

**How it works** · An offline action should survive a refresh and should never look delivered just because it was saved locally. Separate pending, acknowledged and blocked records.

**Technical detail** · Use durable browser storage suited to the data, stable operation IDs and server deduplication. Remove a pending entry only after a matching acknowledgement.

**Example** · A field survey captures three plant sightings during a walk without reception.

**Verify** · Only acknowledged sightings should be marked delivered. Reloading must preserve unconfirmed local entries.

**Find it** · How do I save form submissions offline and send them later?

**Workshop** · lab-frontend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/persisting-an-offline-outbox) · [Commands and code](../starters/lab-frontend-10.md#persisting-an-offline-outbox) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/persisting-an-offline-outbox/SKILL.md) · [MDN · Offline synchronisation](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API) · [↑ Contents](#contents)

### Connectivity signals versus reachability

**Handbook skill** · Use the result of a real request to judge whether a service works.

**How it works** · A device may be connected to Wi-Fi while the app service is unreachable. A browser connectivity flag is a useful hint but cannot guarantee the next request.

**Technical detail** · Treat online and offline events as cues to refresh status. Verify an appropriate same-service response with a deadline and avoid disabling work solely from the flag.

**Example** · A reading room has local Wi-Fi but the catalogue may be temporarily unavailable.

**Verify** · A successful recent response should outweigh an old offline hint. An untested connection should remain unconfirmed.

**Find it** · Browser says online but the API is unreachable.

**Workshop** · lab-frontend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/connectivity-signals-versus-reachability) · [Commands and code](../starters/lab-frontend-10.md#connectivity-signals-versus-reachability) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/connectivity-signals-versus-reachability/SKILL.md) · [MDN · Connectivity hints](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine) · [↑ Contents](#contents)

### Resuming a partial file download

**Handbook skill** · Continue from saved bytes only when the remote file is still the same.

**How it works** · A connection can drop halfway through a download. Appending data from a newer file to old bytes can produce a broken result.

**Technical detail** · Request a byte range starting at the next missing offset and use a compatible validator. Check for a matching 206 response and Content-Range before appending. Replace on a full response.

**Example** · A museum kiosk saves the first part of a 1,000-byte sample audio guide.

**Verify** · A valid partial reply begins at the saved byte count. A full response should replace the partial copy completely.

**Find it** · Can I resume a download without starting over when Wi-Fi drops?

**Workshop** · lab-frontend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resuming-a-partial-file-download) · [Commands and code](../starters/lab-frontend-10.md#resuming-a-partial-file-download) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resuming-a-partial-file-download/SKILL.md) · [MDN · Range requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Range_requests) · [↑ Contents](#contents)

### Handling storage quota limits

**Handbook skill** · Recover gracefully when the browser cannot save another offline file.

**How it works** · Browser storage is finite and shared with other data for the same origin. A space estimate helps planning but the final write can still fail.

**Technical detail** · Check the storage estimate where available. Catch quota failures, preserve user-created data and offer a choice to remove regenerable cached files or reduce the download.

**Example** · A student tries to store a 90 MB lecture pack alongside personal notes.

**Verify** · A failed write must never produce a saved badge. User notes should remain untouched in every state.

**Find it** · What should happen when local storage is full during offline download?

**Workshop** · lab-frontend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-storage-quota-limits) · [Commands and code](../starters/lab-frontend-10.md#handling-storage-quota-limits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-storage-quota-limits/SKILL.md) · [MDN · Storage quotas and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) · [↑ Contents](#contents)

## Loading page resources

### Preloading a late-discovered hero asset

**Handbook skill** · Start an important resource sooner when the browser otherwise finds it late.

**How it works** · An image named only in a stylesheet may wait until that stylesheet arrives. A preload can tell the browser about the dependency earlier, if the page truly needs it.

**Technical detail** · Use a matching href, as destination and request mode. Confirm reuse and an earlier start in the browser network panel before retaining the hint.

**Example** · A magazine cover uses a background pattern discovered after the theme file.

**Verify** · The same image should download once and be used in both cases. Verify the simulated gain with a real trace.

**Find it** · My hero background starts downloading too late.

**Workshop** · lab-frontend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preloading-a-late-discovered-hero-asset) · [Commands and code](../starters/lab-frontend-11.md#preloading-a-late-discovered-hero-asset) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preloading-a-late-discovered-hero-asset/SKILL.md) · [MDN · Preloading resources](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload) · [↑ Contents](#contents)

### Matching a font preload to its request

**Handbook skill** · Avoid fetching the same font twice because the request settings differ.

**How it works** · A visually identical font URL can still result in a separate request when the preload and the actual font load use different modes. Matching the request matters.

**Technical detail** · Set as font, the correct font type and matching crossorigin behaviour. Compare the final URL and initiator in browser tools and check that the face is used.

**Example** · A station sign preloads one WOFF2 file before the timetable styles arrive.

**Verify** · Matching metadata should make the request eligible for reuse. A wrong path must be flagged before shipping.

**Find it** · Why is the same web font getting downloaded twice?

**Workshop** · lab-frontend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-a-font-preload-to-its-request) · [Commands and code](../starters/lab-frontend-11.md#matching-a-font-preload-to-its-request) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-a-font-preload-to-its-request/SKILL.md) · [MDN · Preloading resources](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload) · [↑ Contents](#contents)

### Choosing a preconnect target

**Handbook skill** · Prepare a connection to an important external origin before it is needed.

**How it works** · An external host can require several connection steps before a transfer begins. Starting those steps early can hide part of the wait, but unused connections waste resources.

**Technical detail** · Reserve preconnect for a small number of verified critical origins. Match the connection mode, review privacy implications and compare cold-load traces.

**Example** · An authorised image host is first used a short time after the page begins loading.

**Verify** · The estimated saving should never exceed the setup time or the time before discovery. An unused connection should show no benefit.

**Find it** · Speed up the first request to a separate image domain.

**Workshop** · lab-frontend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-preconnect-target) · [Commands and code](../starters/lab-frontend-11.md#choosing-a-preconnect-target) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-preconnect-target/SKILL.md) · [MDN · Connecting to another origin](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preconnect) · [↑ Contents](#contents)

### Script ordering with async and defer

**Handbook skill** · Load independent scripts without breaking dependencies between them.

**How it works** · Two downloads can finish in either order. For classic external scripts, deferred execution preserves document order while async execution follows availability.

**Technical detail** · Use defer for ordered classic scripts that depend on parsed markup. Use async for genuinely independent work and express module dependencies with imports.

**Example** · A gallery loads a small viewer plugin after a larger base library.

**Verify** · With defer, the base library must always run before the plugin. With async the faster plugin can arrive first.

**Find it** · Why does a plugin load before its library with async scripts?

**Workshop** · lab-frontend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/script-ordering-with-async-and-defer) · [Commands and code](../starters/lab-frontend-11.md#script-ordering-with-async-and-defer) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/script-ordering-with-async-and-defer/SKILL.md) · [MDN · Script execution order](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script) · [↑ Contents](#contents)

### Loading a feature only when opened

**Handbook skill** · Keep rarely used code out of the initial page download.

**How it works** · A large editor might be unnecessary for most visits. A dynamic import can defer it until someone chooses Edit, with a loading state during the wait.

**Technical detail** · Split at a meaningful feature boundary and cache the imported module. Handle loading, failed import and retry without losing the surrounding page.

**Example** · A recipe reader has an optional 290 KiB diagram editor above a 95 KiB reading shell.

**Verify** · A reader who never edits should avoid the editor bytes. Once opened, the model should count the editor only once.

**Find it** · Do not load my heavy editor until someone clicks edit.

**Workshop** · lab-frontend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/loading-a-feature-only-when-opened) · [Commands and code](../starters/lab-frontend-11.md#loading-a-feature-only-when-opened) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/loading-a-feature-only-when-opened/SKILL.md) · [MDN · Dynamic imports](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) · [↑ Contents](#contents)

### Tracking duplicate resources in a waterfall

**Handbook skill** · Find repeated transfers that use different URLs for the same asset.

**How it works** · A page can request the same bytes through separate version strings or paths. Those resources may end up as different cache entries and cost another transfer.

**Technical detail** · Group network records by resolved URL, request mode and content identity. Standardise only genuinely equivalent files and preserve required parameters.

**Example** · A shop’s header and receipt panel request two identical logo files.

**Verify** · Matching requests should share the first copy. Different content must keep separate identities.

**Find it** · Why is my website downloading its logo two times?

**Workshop** · lab-frontend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-duplicate-resources-in-a-waterfall) · [Commands and code](../starters/lab-frontend-11.md#tracking-duplicate-resources-in-a-waterfall) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-duplicate-resources-in-a-waterfall/SKILL.md) · [MDN · Resource timings](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming) · [↑ Contents](#contents)

### Font loading and text visibility

**Handbook skill** · Make the page readable while a custom font is on its way.

**How it works** · A long blank heading delays reading. A fallback can show the words sooner, though the layout may move if the final typeface has different measurements.

**Technical detail** · Select font-display deliberately and tune fallback metrics. Compare the initial view, final wrapping and a failed font download under throttling.

**Example** · A theatre listing loads its display lettering on a slow connection.

**Verify** · The title must remain readable if the font fails. Check whether the final font changes the line break.

**Find it** · Prevent invisible text while my custom font loads.

**Workshop** · lab-frontend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/font-loading-and-text-visibility) · [Commands and code](../starters/lab-frontend-11.md#font-loading-and-text-visibility) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/font-loading-and-text-visibility/SKILL.md) · [MDN · Font loading behaviour](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display) · [↑ Contents](#contents)

### Sharing a fresh module request

**Handbook skill** · Avoid starting separate loads when two controls open the same feature.

**How it works** · Two buttons can request the same panel before its first load is finished. Sharing a pending promise lets both callers wait for a single preparation step.

**Technical detail** · Cache a promise by module key, release failed entries for a later retry and separate shared module loading from instance-specific UI state.

**Example** · A lesson opens a chart in a reading pane and a larger dialog at the same time.

**Verify** · Concurrent callers should share the same pending initialisation and a failed attempt should allow a later retry.

**Find it** · How do I avoid running expensive setup twice while a module loads?

**Workshop** · lab-frontend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sharing-a-fresh-module-request) · [Commands and code](../starters/lab-frontend-11.md#sharing-a-fresh-module-request) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sharing-a-fresh-module-request/SKILL.md) · [MDN · Dynamic imports](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) · [↑ Contents](#contents)
