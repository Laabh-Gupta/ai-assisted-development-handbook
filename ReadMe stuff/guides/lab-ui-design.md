[Contents](../README.md) · [All examples](../starters/README.md)

# UI Design · Hands-on skills

Choose a short task, try a variation and check the result. These original handbook lessons work with local examples. Use the optional SKILL.md files with a compatible coding assistant after reviewing the instructions.

## Contents

| Topic | Skills |
| --- | --- |
| [Editorial typography](#editorial-typography) | [Balanced headlines](#balanced-headlines) · [Comfortable reading width](#comfortable-reading-width) · [Tabular figures in a price list](#tabular-figures-in-a-price-list) · [Typographic drop caps](#typographic-drop-caps) · [Truncation with full text access](#truncation-with-full-text-access) · [Label tracking for small capitals](#label-tracking-for-small-capitals) · [Hanging quotation marks](#hanging-quotation-marks) · [Footnote and reference styling](#footnote-and-reference-styling) |
| [Colour and hierarchy](#colour-and-hierarchy) | [Readable text over artwork](#readable-text-over-artwork) · [Action colour priority](#action-colour-priority) · [Colour contrast ratios](#colour-contrast-ratios) · [Colour independent categories](#colour-independent-categories) · [Neutral surface elevation](#neutral-surface-elevation) · [Palette steps for a heat scale](#palette-steps-for-a-heat-scale) · [Diverging value colours](#diverging-value-colours) · [Brand accent restraint](#brand-accent-restraint) |
| [Space and composition](#space-and-composition) | [Proximity in grouped settings](#proximity-in-grouped-settings) · [Asymmetric editorial grids](#asymmetric-editorial-grids) · [Aligning text by baseline](#aligning-text-by-baseline) · [Card density modes](#card-density-modes) · [Optical centring of icons](#optical-centring-of-icons) · [Negative space around a focal point](#negative-space-around-a-focal-point) · [Matching uneven card actions](#matching-uneven-card-actions) · [Rhythm across repeated sections](#rhythm-across-repeated-sections) |
| [Images and identity](#images-and-identity) | [Focal points in image crops](#focal-points-in-image-crops) · [Image containment for product grids](#image-containment-for-product-grids) · [Initials for missing portraits](#initials-for-missing-portraits) · [Overflow in avatar groups](#overflow-in-avatar-groups) · [Consistent icon strokes](#consistent-icon-strokes) · [A thumbnail strip with selected state](#a-thumbnail-strip-with-selected-state) · [Responsive wordmarks](#responsive-wordmarks) · [Custom map markers](#custom-map-markers) |
| [Wayfinding](#wayfinding) | [Breadcrumbs for deep pages](#breadcrumbs-for-deep-pages) · [Active section in a sidebar](#active-section-in-a-sidebar) · [Pagination with ellipses](#pagination-with-ellipses) · [Overflow actions in a toolbar](#overflow-actions-in-a-toolbar) · [Step indicators for multi-page tasks](#step-indicators-for-multi-page-tasks) · [Nested disclosure navigation](#nested-disclosure-navigation) · [Bottom navigation labels](#bottom-navigation-labels) · [Previous and next links with context](#previous-and-next-links-with-context) |
| [Selection controls](#selection-controls) | [Radio cards for a single choice](#radio-cards-for-a-single-choice) · [Mixed checkbox states](#mixed-checkbox-states) · [Quantity steppers with limits](#quantity-steppers-with-limits) · [Filter chips with removal](#filter-chips-with-removal) · [Segmented view selectors](#segmented-view-selectors) · [Switches with an immediate effect](#switches-with-an-immediate-effect) · [Rating controls with named levels](#rating-controls-with-named-levels) · [Swatches with readable names](#swatches-with-readable-names) |
| [Lists and tables](#lists-and-tables) | [Sortable column headings](#sortable-column-headings) · [Row headers that stay in view](#row-headers-that-stay-in-view) · [Inline expansion for row details](#inline-expansion-for-row-details) · [Summary rows with filtered totals](#summary-rows-with-filtered-totals) · [Comparing only different features](#comparing-only-different-features) · [Grouping activity by date](#grouping-activity-by-date) · [Row striping for long scans](#row-striping-for-long-scans) · [Showing unknown values honestly](#showing-unknown-values-honestly) |
| [Charts and comparisons](#charts-and-comparisons) | [Zero baselines for bars](#zero-baselines-for-bars) · [Direct labels on a line chart](#direct-labels-on-a-line-chart) · [Part to whole strips](#part-to-whole-strips) · [Inline sparklines](#inline-sparklines) · [Range bands for uncertain estimates](#range-bands-for-uncertain-estimates) · [Small multiples on a shared scale](#small-multiples-on-a-shared-scale) · [Dot plots for close comparisons](#dot-plots-for-close-comparisons) · [Accessible chart summaries](#accessible-chart-summaries) |
| [Status and feedback](#status-and-feedback) | [Progress with an unknown total](#progress-with-an-unknown-total) · [Save status that follows edits](#save-status-that-follows-edits) · [Inline validation with correction](#inline-validation-with-correction) · [Notification count badges](#notification-count-badges) · [Multi-stage file status](#multi-stage-file-status) · [Scoped service notices](#scoped-service-notices) · [Reconnecting without hiding work](#reconnecting-without-hiding-work) · [Task completion receipts](#task-completion-receipts) |
| [Product and pricing displays](#product-and-pricing-displays) | [Unit price comparisons](#unit-price-comparisons) · [Variant availability grids](#variant-availability-grids) · [Honest sale price presentation](#honest-sale-price-presentation) · [Billing period comparisons](#billing-period-comparisons) · [Tiered quantity pricing](#tiered-quantity-pricing) · [Purchase breakdowns](#purchase-breakdowns) · [Bundle contents previews](#bundle-contents-previews) · [Delivery estimate windows](#delivery-estimate-windows) |
| [Workspace panels](#workspace-panels) | [Resizable split panes](#resizable-split-panes) · [Contextual property inspectors](#contextual-property-inspectors) · [A master list with a detail view](#a-master-list-with-a-detail-view) · [Persistent tool selection](#persistent-tool-selection) · [Collapsible navigation rails](#collapsible-navigation-rails) · [Responsive tool palettes](#responsive-tool-palettes) · [Pinned context during long edits](#pinned-context-during-long-edits) · [Focus mode for writing](#focus-mode-for-writing) |
| [Maps and diagrams](#maps-and-diagrams) | [Route diagrams with transfer points](#route-diagrams-with-transfer-points) · [A labelled floor plan](#a-labelled-floor-plan) · [Direction of flow in diagrams](#direction-of-flow-in-diagrams) · [Hierarchy trees with collapsed branches](#hierarchy-trees-with-collapsed-branches) · [Clustered points on a small map](#clustered-points-on-a-small-map) · [Radial scales with labelled ticks](#radial-scales-with-labelled-ticks) · [Timeline intervals and overlaps](#timeline-intervals-and-overlaps) · [Legends for proportional symbols](#legends-for-proportional-symbols) |

## Editorial typography

### Balanced headlines

**Handbook skill** · Keep a lonely word off the last line of a short heading.

**How it works** · A browser usually fills one line before moving to the next. Balancing spreads a short title more evenly across the available lines.

**Technical detail** · Use text-wrap balance for headings. Check the longest translation and leave paragraph wrapping alone.

**Example** · An exhibition poster needs a title that still reads like a single phrase on a narrow wall.

**Verify** · Try several widths and a one-line title. The wording and reading order must stay the same.

**Find it** · Why is the last word of my title on a line by itself?

**Workshop** · lab-ui-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/balanced-headlines) · [Commands and code](../starters/lab-ui-design-01.md#balanced-headlines) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/balanced-headlines/SKILL.md) · [MDN · Balanced text wrapping](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap) · [↑ Contents](#contents)

### Comfortable reading width

**Handbook skill** · Control how far the eye travels before it finds the next line.

**How it works** · A wide paragraph can be hard to follow, even on a large screen. Limiting its width leaves space for notes without shrinking the letters.

**Technical detail** · Set max-inline-size in ch units and let the container shrink further on small screens. One ch reflects the zero glyph in the current font.

**Example** · A field journal opens on a wide monitor with the article running from edge to edge.

**Verify** · Zoom in and test long words. No sentence should require horizontal scrolling.

**Find it** · My blog paragraphs stretch too far across the page.

**Workshop** · lab-ui-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comfortable-reading-width) · [Commands and code](../starters/lab-ui-design-01.md#comfortable-reading-width) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comfortable-reading-width/SKILL.md) · [W3C · Reading width and visual presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html) · [↑ Contents](#contents)

### Tabular figures in a price list

**Handbook skill** · Align amounts so a reader can compare digits at a glance.

**How it works** · In many fonts a one is narrower than an eight. Giving every digit the same width makes the decimal points line up even as amounts change.

**Technical detail** · Use tabular-nums on the numeric column with a font that supports it. Align the end edges and keep the same decimal precision.

**Example** · A print shop changes the number of flyers in a quote while the other prices stay put.

**Verify** · Check an amount full of ones beside an amount full of eights. Inspect the decimal points with both settings.

**Find it** · How do I keep numbers from jumping around in a table?

**Workshop** · lab-ui-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tabular-figures-in-a-price-list) · [Commands and code](../starters/lab-ui-design-01.md#tabular-figures-in-a-price-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tabular-figures-in-a-price-list/SKILL.md) · [MDN · Numeric figure styles](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric) · [↑ Contents](#contents)

### Typographic drop caps

**Handbook skill** · Mark the beginning of an article with an enlarged first letter.

**How it works** · A drop cap belongs to the first word. Keeping the word intact lets readers copy it and hear it correctly with assistive technology.

**Technical detail** · Apply the first-letter pseudo-element to the opening paragraph only. Match the float height to the line spacing and test the font fallback.

**Example** · A short story opens with a decorative letter that should sit inside the first few lines.

**Verify** · Select the opening sentence and paste it as plain text. The initial should appear exactly once.

**Find it** · Make a magazine style large first letter at the start of my story.

**Workshop** · lab-ui-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/typographic-drop-caps) · [Commands and code](../starters/lab-ui-design-01.md#typographic-drop-caps) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/typographic-drop-caps/SKILL.md) · [MDN · Styling the first letter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::first-letter) · [↑ Contents](#contents)

### Truncation with full text access

**Handbook skill** · Keep a title compact while making the complete name easy to read.

**How it works** · A shortened label can hide the only part that distinguishes two documents. Keep the underlying title intact and offer a visible way to reveal it.

**Technical detail** · Constrain the text box with min-width zero in a flex row. Use overflow and text-overflow on the text, then remove the constraint when expanded.

**Example** · Two survey reports differ only in the district at the end of the filename.

**Verify** · Use a keyboard and a narrow screen. A reader must be able to inspect the full title without hovering.

**Find it** · My filenames get cut off with dots and look identical.

**Workshop** · lab-ui-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/truncation-with-full-text-access) · [Commands and code](../starters/lab-ui-design-01.md#truncation-with-full-text-access) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/truncation-with-full-text-access/SKILL.md) · [MDN · Text overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-overflow) · [↑ Contents](#contents)

### Label tracking for small capitals

**Handbook skill** · Make short uppercase labels readable without spreading a whole sentence apart.

**How it works** · Compact capitals can blend into a single block. A little space separates the letters. Too much space turns a word into individual marks.

**Technical detail** · Use letter-spacing in em units for the label and scope text-transform to it. Verify the actual typeface at its smallest intended size.

**Example** · A station sign has a small platform label above a large destination.

**Verify** · Compare short and long platform names. Ensure the label stays readable when it wraps.

**Find it** · My all caps labels look squashed together.

**Workshop** · lab-ui-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/label-tracking-for-small-capitals) · [Commands and code](../starters/lab-ui-design-01.md#label-tracking-for-small-capitals) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/label-tracking-for-small-capitals/SKILL.md) · [MDN · Letter spacing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/letter-spacing) · [↑ Contents](#contents)

### Hanging quotation marks

**Handbook skill** · Align quoted text with the surrounding paragraph edge.

**How it works** · A large opening quotation mark can create an accidental indent. Letting the mark sit in the margin aligns the first word with the rest of the text.

**Technical detail** · Use a small negative text-indent on the first line with enough inline padding for the hanging glyph. Test punctuation in the chosen font.

**Example** · An interview page puts a short quotation next to a photograph caption.

**Verify** · Inspect wrapping at phone width. The quotation mark must remain visible inside the padded area.

**Find it** · Line up the words of a quote without counting the quotation mark.

**Workshop** · lab-ui-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/hanging-quotation-marks) · [Commands and code](../starters/lab-ui-design-01.md#hanging-quotation-marks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/hanging-quotation-marks/SKILL.md) · [MDN · Hanging punctuation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hanging-punctuation) · [↑ Contents](#contents)

### Footnote and reference styling

**Handbook skill** · Keep a source close to a sentence without breaking its reading rhythm.

**How it works** · A reference marker signals that more information exists. A matching note and a clear way back help readers inspect the evidence and continue reading.

**Technical detail** · Use an ordinary inline link or button with a descriptive name. Keep superscripts from raising the line box and use the same number in the note.

**Example** · A local history booklet needs a short note explaining where a date came from.

**Verify** · Use Tab and Enter to open and close the note. The text and marker must remain in reading order.

**Find it** · Show citations without ruining my paragraph spacing.

**Workshop** · lab-ui-design-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/footnote-and-reference-styling) · [Commands and code](../starters/lab-ui-design-01.md#footnote-and-reference-styling) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/footnote-and-reference-styling/SKILL.md) · [W3C · Footnote references](https://www.w3.org/TR/dpub-aria-1.1/#doc-noteref) · [↑ Contents](#contents)

## Colour and hierarchy

### Readable text over artwork

**Handbook skill** · Keep a caption legible when the picture behind it changes.

**How it works** · A caption that looks clear over trees can disappear over snow. Put the caption on its own backing or darken the area directly behind the words.

**Technical detail** · Use a local gradient or opaque plate. Test the lightest pixel underneath the text, including different crops.

**Example** · A trail guide places a white route name over a changing landscape.

**Verify** · Check both crops with the longest route name. Measure the final pair of text and background colours.

**Find it** · Make a photo heading readable over the bright part of an image.

**Workshop** · lab-ui-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/readable-text-over-artwork) · [Commands and code](../starters/lab-ui-design-02.md#readable-text-over-artwork) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/readable-text-over-artwork/SKILL.md) · [W3C · Text contrast over backgrounds](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [↑ Contents](#contents)

### Action colour priority

**Handbook skill** · Give the main action one consistent colour and quieten nearby choices.

**How it works** · When every button looks equally important the eye has to read them all. A strong fill can indicate the next step while another action remains easy to find.

**Technical detail** · Assign primary and secondary button styles by intent. Keep keyboard order aligned with the visible layout.

**Example** · A writing tool offers to save a draft, preview a letter or send it.

**Verify** · Test the row with colour removed. Shape and weight should still identify the main action.

**Find it** · Which button should stand out when there are three actions?

**Workshop** · lab-ui-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/action-colour-priority) · [Commands and code](../starters/lab-ui-design-02.md#action-colour-priority) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/action-colour-priority/SKILL.md) · [USWDS · Colour](https://designsystem.digital.gov/design-tokens/color/overview/) · [↑ Contents](#contents)

### Colour contrast ratios

**Handbook skill** · Test whether a particular foreground works on a chosen background.

**How it works** · Colour contrast compares the brightness of two colours. A large difference helps text stay readable in bright surroundings or on a dim display.

**Technical detail** · Convert sRGB channels to relative luminance before taking the ratio. WCAG AA generally requires 4.5 to 1 for ordinary text and 3 to 1 for large text.

**Example** · A subtitle uses a grey chosen by eye on a plain white page.

**Verify** · A black foreground on white should give 21 to 1. Compare using unrounded numbers near the boundary.

**Find it** · Does this grey pass the text contrast check?

**Workshop** · lab-ui-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/colour-contrast-ratios) · [Commands and code](../starters/lab-ui-design-02.md#colour-contrast-ratios) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/colour-contrast-ratios/SKILL.md) · [W3C · Minimum contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [↑ Contents](#contents)

### Colour independent categories

**Handbook skill** · Tell categories apart using symbols and labels as well as colour.

**How it works** · An indicator may lose its colour in print. A shape or short label gives a second cue that remains usable in grey.

**Technical detail** · Keep a consistent shape for each category. Decorative marks can be hidden from assistive technology when equivalent text is beside them.

**Example** · A courier board groups parcels by urgency before printing a pick list.

**Verify** · Read the monochrome board using only the labels. Every item should still have a clear category.

**Find it** · How do I show categories to someone who cannot distinguish red and green?

**Workshop** · lab-ui-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/colour-independent-categories) · [Commands and code](../starters/lab-ui-design-02.md#colour-independent-categories) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/colour-independent-categories/SKILL.md) · [W3C · Use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) · [↑ Contents](#contents)

### Neutral surface elevation

**Handbook skill** · Separate stacked surfaces without outlining every edge.

**How it works** · A raised panel can be distinguished by brightness, a shadow or a fine edge. Subtle differences make overlapping layers easier to follow without adding strong decoration.

**Technical detail** · Define background, panel and floating layers as separate colour roles. Check edge visibility on both light and dark backgrounds.

**Example** · A pencil menu sits above a drawing board with a second sheet underneath.

**Verify** · Make sure the front sheet is distinguishable where the two layers overlap in either theme.

**Find it** · How can I make a popup stand out in dark mode?

**Workshop** · lab-ui-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/neutral-surface-elevation) · [Commands and code](../starters/lab-ui-design-02.md#neutral-surface-elevation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/neutral-surface-elevation/SKILL.md) · [USWDS · Colour](https://designsystem.digital.gov/design-tokens/color/overview/) · [↑ Contents](#contents)

### Palette steps for a heat scale

**Handbook skill** · Translate a range of values into clearly separated shades.

**How it works** · A stepped scale groups nearby readings. The legend tells the reader where one group ends and another begins, even when two swatches look similar.

**Technical detail** · Clamp the bucket index at both ends. Use a sequential palette for quantities that increase in a single direction.

**Example** · A greenhouse records soil moisture as a percentage along one planting bed.

**Verify** · Check zero and one hundred. Both endpoints must have a labelled band and a visible value.

**Find it** · Break a continuous number into colours for a heat map.

**Workshop** · lab-ui-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/palette-steps-for-a-heat-scale) · [Commands and code](../starters/lab-ui-design-02.md#palette-steps-for-a-heat-scale) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/palette-steps-for-a-heat-scale/SKILL.md) · [USWDS · Colour](https://designsystem.digital.gov/design-tokens/color/overview/) · [↑ Contents](#contents)

### Diverging value colours

**Handbook skill** · Show which measurements landed on either side of a target.

**How it works** · A diverging scale gives the centre a clear meaning. Two directions and a neutral middle distinguish values above and below the reference.

**Technical detail** · Place a visible zero line at the reference. Use equal scales on either side and print the signed difference as text.

**Example** · A baker compares the weight of a loaf with its target before packing.

**Verify** · At the target the bar should disappear and the label should indicate an exact match.

**Find it** · Display positive and negative differences around the same centre.

**Workshop** · lab-ui-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/diverging-value-colours) · [Commands and code](../starters/lab-ui-design-02.md#diverging-value-colours) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/diverging-value-colours/SKILL.md) · [USWDS · Colour](https://designsystem.digital.gov/design-tokens/color/overview/) · [↑ Contents](#contents)

### Brand accent restraint

**Handbook skill** · Use a small colour accent to connect an identity across a page.

**How it works** · One repeated colour can tie the name, a divider and a key fact together. Covering the entire surface changes the balance between the identity and the message.

**Technical detail** · Choose an accent role and a separate foreground for large filled areas. Check neutral content without relying on the brand colour for meaning.

**Example** · A neighbourhood cinema experiments with its season pass design.

**Verify** · Inspect the show date and venue in every combination. Both should remain easy to scan.

**Find it** · How much of my brand colour should I use on a card?

**Workshop** · lab-ui-design-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/brand-accent-restraint) · [Commands and code](../starters/lab-ui-design-02.md#brand-accent-restraint) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/brand-accent-restraint/SKILL.md) · [USWDS · Colour](https://designsystem.digital.gov/design-tokens/color/overview/) · [↑ Contents](#contents)

## Space and composition

### Proximity in grouped settings

**Handbook skill** · Show which controls belong together using space alone.

**How it works** · People tend to group nearby items. A wider gap before a new section lets you separate two tasks without drawing a border around everything.

**Technical detail** · Use one gap inside each field group and a larger margin between groups. Preserve headings for people navigating with assistive technology.

**Example** · A podcast app separates download options from listening preferences.

**Verify** · Cover the section title for a moment. Check whether each pair still reads as a unit.

**Find it** · My settings screen looks like an unbroken list of switches.

**Workshop** · lab-ui-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/proximity-in-grouped-settings) · [Commands and code](../starters/lab-ui-design-03.md#proximity-in-grouped-settings) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/proximity-in-grouped-settings/SKILL.md) · [MDN · Grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout) · [↑ Contents](#contents)

### Asymmetric editorial grids

**Handbook skill** · Give a lead story space without hiding the smaller ones.

**How it works** · A grid can reserve a wider track for the lead and a narrow rail for shorter stories. Equal tracks make all stories feel equally important.

**Technical detail** · Use minmax with a zero minimum for flexible tracks. Retain source order and stack the rail when space gets tight.

**Example** · A weekend bulletin leads with a landscape story and two short notices.

**Verify** · At the narrowest width every headline should remain readable without running into the next one.

**Find it** · Make one main article wider than the sidebar stories.

**Workshop** · lab-ui-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/asymmetric-editorial-grids) · [Commands and code](../starters/lab-ui-design-03.md#asymmetric-editorial-grids) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/asymmetric-editorial-grids/SKILL.md) · [MDN · Grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout) · [↑ Contents](#contents)

### Aligning text by baseline

**Handbook skill** · Line up words of different sizes on the same invisible writing line.

**How it works** · Aligning boxes at their centres can make a small unit label float half way up a large number. Aligning text baselines makes them read together.

**Technical detail** · Apply align-items baseline to a flex row. Use compatible line heights and inspect descenders such as g and y.

**Example** · A cycling display pairs a large speed reading with a small unit and a trend.

**Verify** · Confirm the unit sits beside the number at both sizes and can wrap safely when needed.

**Find it** · How do I line up tiny units with a huge number?

**Workshop** · lab-ui-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/aligning-text-by-baseline) · [Commands and code](../starters/lab-ui-design-03.md#aligning-text-by-baseline) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/aligning-text-by-baseline/SKILL.md) · [MDN · Aligning items and baselines](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-items) · [↑ Contents](#contents)

### Card density modes

**Handbook skill** · Offer a compact view without making controls harder to reach.

**How it works** · A reader browsing filenames often needs fewer details than someone checking ownership. Reduce padding or hide secondary facts before shrinking useful text.

**Technical detail** · Use density variables for row padding and metadata. Preserve button hit areas and expose omitted information on selection.

**Example** · A sound editor switches between browsing tracks and inspecting a recording.

**Verify** · Choose the last file in each mode. Its duration and recording location should stay available.

**Find it** · Fit more rows on screen without tiny buttons or unreadable text.

**Workshop** · lab-ui-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/card-density-modes) · [Commands and code](../starters/lab-ui-design-03.md#card-density-modes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/card-density-modes/SKILL.md) · [MDN · Grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout) · [↑ Contents](#contents)

### Optical centring of icons

**Handbook skill** · Centre an uneven symbol by its visible weight.

**How it works** · A triangle has more ink near its flat edge. A mathematically centred play icon can therefore appear to lean left inside a circle.

**Technical detail** · Keep the button box centred. Move only the inner drawing by a fraction of its width and compare with a centre guide at several sizes.

**Example** · An audio player has a triangular play mark inside a circular button.

**Verify** · Check the circle position never moves as the symbol moves. Test with a second icon size.

**Find it** · Why does my play icon look off centre even when CSS centres it?

**Workshop** · lab-ui-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/optical-centring-of-icons) · [Commands and code](../starters/lab-ui-design-03.md#optical-centring-of-icons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/optical-centring-of-icons/SKILL.md) · [MDN · Grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout) · [↑ Contents](#contents)

### Negative space around a focal point

**Handbook skill** · Use breathing room to make a single object feel important.

**How it works** · An object can attract attention because of the empty area around it. Moving surrounding labels closer or farther changes its weight without changing the object itself.

**Technical detail** · Control internal padding separately from image dimensions. Let the surrounding space contract before the subject becomes too small.

**Example** · A watch catalogue presents one small brass dial between its model name and price.

**Verify** · Compare the subject size at both extremes and make sure the name and price remain connected.

**Find it** · How do I make a product feel less crowded without shrinking it?

**Workshop** · lab-ui-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/negative-space-around-a-focal-point) · [Commands and code](../starters/lab-ui-design-03.md#negative-space-around-a-focal-point) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/negative-space-around-a-focal-point/SKILL.md) · [MDN · Grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout) · [↑ Contents](#contents)

### Matching uneven card actions

**Handbook skill** · Line up actions across cards containing different amounts of copy.

**How it works** · Two product cards can have the same height and still have buttons at different levels. Let the text consume free space so both actions sit on the same edge.

**Technical detail** · Use a stretching grid and flex columns. Place margin-block-start auto on the action and let the group grow with its contents.

**Example** · Two workshop sessions have descriptions of different lengths and one action each.

**Verify** · Replace one description with longer text. Both buttons must remain visible with no fixed-height cropping.

**Find it** · Make buttons align at the bottom of cards when text length varies.

**Workshop** · lab-ui-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-uneven-card-actions) · [Commands and code](../starters/lab-ui-design-03.md#matching-uneven-card-actions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-uneven-card-actions/SKILL.md) · [MDN · Grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout) · [↑ Contents](#contents)

### Rhythm across repeated sections

**Handbook skill** · Make page sections feel connected with a small spacing scale.

**How it works** · A repeated unit helps different blocks sit together. Changing that unit adjusts the page rhythm while retaining the differences between headings, notes and sections.

**Technical detail** · Express related gaps as multiples of a shared space value. Limit very large gaps on phones so labels stay beside their content.

**Example** · A concert programme needs a clear pause between acts and a shorter pause before each performer.

**Verify** · Try the longest performer name and largest unit together. A name should stay grouped with its set time.

**Find it** · How do I keep spacing consistent across a whole page?

**Workshop** · lab-ui-design-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rhythm-across-repeated-sections) · [Commands and code](../starters/lab-ui-design-03.md#rhythm-across-repeated-sections) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rhythm-across-repeated-sections/SKILL.md) · [MDN · Spacing between items](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap) · [↑ Contents](#contents)

## Images and identity

### Focal points in image crops

**Handbook skill** · Keep the important part of an image in view when its frame changes.

**How it works** · A portrait and a banner may share the same picture. Anchoring the crop near the subject prevents a face or landmark from disappearing at one size.

**Technical detail** · Set a focal point with object-position on a cover image. Preview every published aspect ratio with real artwork.

**Example** · A lighthouse sits at the right edge of a harbour postcard.

**Verify** · Check that the tower and lantern stay visible at both frame shapes.

**Find it** · How do I keep my subject from being cut off in thumbnails?

**Workshop** · lab-ui-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focal-points-in-image-crops) · [Commands and code](../starters/lab-ui-design-04.md#focal-points-in-image-crops) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/focal-points-in-image-crops/SKILL.md) · [MDN · Positioning a cropped image](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-position) · [↑ Contents](#contents)

### Image containment for product grids

**Handbook skill** · Show an entire product when cropping would remove useful details.

**How it works** · A cover crop fills the frame but can cut off the edges. A contained image preserves its full outline and leaves spare space around it.

**Technical detail** · Use contain for product pack shots and reserve the wrapper dimensions. Let the background fill any empty margin.

**Example** · A stationery shop sells a very long pencil in a square product slot.

**Verify** · Inspect square and tall slots. The whole pencil should fit in both with Contain.

**Find it** · Fit the whole product in a square without stretching the photo.

**Workshop** · lab-ui-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/image-containment-for-product-grids) · [Commands and code](../starters/lab-ui-design-04.md#image-containment-for-product-grids) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/image-containment-for-product-grids/SKILL.md) · [MDN · Object fit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit) · [↑ Contents](#contents)

### Initials for missing portraits

**Handbook skill** · Keep a person identifiable when an avatar cannot load.

**How it works** · A coloured circle alone tells you little. Initials supported by the full display name let readers recognise a person even when their picture is missing.

**Technical detail** · Derive initials from a display name with a fallback for empty input. Hide repeated decorative initials from screen readers.

**Example** · A volunteer directory includes a single name, a longer name and an unnamed guest.

**Verify** · Try the guest and the mixed-script name. A screen reader should announce the visible name just once.

**Find it** · What can replace a broken profile photo?

**Workshop** · lab-ui-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/initials-for-missing-portraits) · [Commands and code](../starters/lab-ui-design-04.md#initials-for-missing-portraits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/initials-for-missing-portraits/SKILL.md) · [Material UI · Avatars and avatar groups](https://mui.com/material-ui/react-avatar/) · [↑ Contents](#contents)

### Overflow in avatar groups

**Handbook skill** · Show a short participant list without losing the people who did not fit.

**How it works** · Overlapping portraits save space. A count tells the reader how many participants are hidden, and an expanded list restores every name.

**Technical detail** · Calculate remaining members from the actual visible slice. Provide an explicit expansion control with an accessible name.

**Example** · A workshop invitation has six attendees and limited room in its header.

**Verify** · Verify the hidden count at each limit and ensure everyone appears exactly once in the expanded list.

**Find it** · Stack profile pictures and show how many more people joined.

**Workshop** · lab-ui-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/overflow-in-avatar-groups) · [Commands and code](../starters/lab-ui-design-04.md#overflow-in-avatar-groups) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/overflow-in-avatar-groups/SKILL.md) · [Material UI · Avatars and avatar groups](https://mui.com/material-ui/react-avatar/) · [↑ Contents](#contents)

### Consistent icon strokes

**Handbook skill** · Match the apparent weight of icons at different sizes.

**How it works** · When an outline scales with a drawing it can look much heavier in a large icon. Controlling the stroke independently can keep a set visually consistent.

**Technical detail** · In SVG compare the normal scale with vector-effect non-scaling-stroke. Check diagonal lines and tight corners at the smallest size.

**Example** · A map legend shows a house icon beside the enlarged destination marker.

**Verify** · Inspect at 24 and 96 pixels. The path must remain readable and clear of the edges.

**Find it** · Why do my SVG borders get thick when the icon grows?

**Workshop** · lab-ui-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/consistent-icon-strokes) · [Commands and code](../starters/lab-ui-design-04.md#consistent-icon-strokes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/consistent-icon-strokes/SKILL.md) · [MDN · Icon stroke width](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-width) · [↑ Contents](#contents)

### A thumbnail strip with selected state

**Handbook skill** · Make the current image easy to pick out from a set of alternatives.

**How it works** · A persistent outline ties the small preview to the large image. A matching caption helps when two images have similar colours.

**Technical detail** · Use selectable buttons with pressed state. Draw the ring outside the thumbnail to avoid changing its dimensions.

**Example** · A rug catalogue has three woven patterns made from the same two dyes.

**Verify** · Activate all swatches with the keyboard. The large preview and its name should change together.

**Find it** · Build a small image gallery with clickable thumbnails.

**Workshop** · lab-ui-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-thumbnail-strip-with-selected-state) · [Commands and code](../starters/lab-ui-design-04.md#a-thumbnail-strip-with-selected-state) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-thumbnail-strip-with-selected-state/SKILL.md) · [W3C · Carousel controls](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) · [↑ Contents](#contents)

### Responsive wordmarks

**Handbook skill** · Simplify a logo gracefully as horizontal space disappears.

**How it works** · A long name that shrinks forever becomes unreadable. Switching to a compact mark can preserve recognition in a narrow header.

**Technical detail** · Give full and compact marks the same accessible name. Choose the switch point from the actual width required by the artwork.

**Example** · A bicycle repair co-op places its identity on a wide receipt and a small parts label.

**Verify** · Check just above and below the switch point. The mark must never clip or lose its name.

**Find it** · How can my logo turn into an icon on smaller screens?

**Workshop** · lab-ui-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/responsive-wordmarks) · [Commands and code](../starters/lab-ui-design-04.md#responsive-wordmarks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/responsive-wordmarks/SKILL.md) · [MDN · Responsive SVGs](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/viewBox) · [↑ Contents](#contents)

### Custom map markers

**Handbook skill** · Make a selected map location stand out without covering nearby points.

**How it works** · Increasing every marker makes a busy map harder to read. A distinct ring and a separate label can highlight just the selected stop.

**Technical detail** · Anchor each point by its centre. Use a separate details area and provide the same choices outside the map.

**Example** · A small walking route has a stop at a bridge, a park and a market.

**Verify** · Switch among stops at phone width. Confirm the ring and location name always agree.

**Find it** · How do I highlight the current pin on a map?

**Workshop** · lab-ui-design-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/custom-map-markers) · [Commands and code](../starters/lab-ui-design-04.md#custom-map-markers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/custom-map-markers/SKILL.md) · [MDN · SVG markers](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/marker-end) · [↑ Contents](#contents)

## Wayfinding

### Breadcrumbs for deep pages

**Handbook skill** · Show where the current page sits and let people move up one level.

**How it works** · A breadcrumb is the path through a catalogue. It stays consistent even if a visitor came directly from an outside search.

**Technical detail** · Use a labelled navigation region and an ordered list. Mark the current page and make parent levels actionable.

**Example** · A museum visitor lands directly on a particular vessel in a collection.

**Verify** · Test the root and deepest pages. The current item should appear once and be clearly identified.

**Find it** · Show the parent folders above a deep product page.

**Workshop** · lab-ui-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/breadcrumbs-for-deep-pages) · [Commands and code](../starters/lab-ui-design-05.md#breadcrumbs-for-deep-pages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/breadcrumbs-for-deep-pages/SKILL.md) · [GOV.UK · Breadcrumbs](https://design-system.service.gov.uk/components/breadcrumbs/) · [↑ Contents](#contents)

### Active section in a sidebar

**Handbook skill** · Show which view a reader has open while keeping its neighbours visible.

**How it works** · A selected row needs a persistent sign after the pointer moves away. An inset edge and heavier label help readers track their location.

**Technical detail** · Expose the current page with aria-current. Style it independently from keyboard focus and hover.

**Example** · A small astronomy log has three related screens with different summaries.

**Verify** · Use Tab without activating another item. Focus movement must keep the selected view unchanged.

**Find it** · Highlight the current sidebar link even when my mouse leaves.

**Workshop** · lab-ui-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/active-section-in-a-sidebar) · [Commands and code](../starters/lab-ui-design-05.md#active-section-in-a-sidebar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/active-section-in-a-sidebar/SKILL.md) · [USWDS · Side navigation](https://designsystem.digital.gov/components/side-navigation/) · [↑ Contents](#contents)

### Pagination with ellipses

**Handbook skill** · Let readers reach the beginning or end of a long list quickly.

**How it works** · A row of hundreds of page buttons overwhelms a small screen. Keep nearby pages and both ends visible, with a clear gap between them.

**Technical detail** · Treat an ellipsis as a gap in the range. Use labelled page controls and identify the current page with aria-current.

**Example** · A print archive has eighteen pages of public posters.

**Verify** · Confirm the first and last page are never duplicated and the dots cannot be selected.

**Find it** · How do I show just a few page numbers around the current one?

**Workshop** · lab-ui-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pagination-with-ellipses) · [Commands and code](../starters/lab-ui-design-05.md#pagination-with-ellipses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pagination-with-ellipses/SKILL.md) · [GOV.UK · Pagination](https://design-system.service.gov.uk/components/pagination/) · [↑ Contents](#contents)

### Overflow actions in a toolbar

**Handbook skill** · Keep frequent actions visible and collect occasional ones under More.

**How it works** · As the toolbar gets narrower the least used actions can move into a disclosure. The main action stays easy to find.

**Technical detail** · Keep action order stable and give the disclosure a text label and expanded state. Use ordinary buttons when a menu keyboard model is unnecessary.

**Example** · A photo editor has four actions but the phone toolbar can display only two.

**Verify** · Verify each action can be reached once in both layouts and that choosing an option closes the disclosure.

**Find it** · Move extra toolbar buttons under three dots on mobile.

**Workshop** · lab-ui-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/overflow-actions-in-a-toolbar) · [Commands and code](../starters/lab-ui-design-05.md#overflow-actions-in-a-toolbar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/overflow-actions-in-a-toolbar/SKILL.md) · [W3C · Toolbar interactions](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) · [↑ Contents](#contents)

### Step indicators for multi-page tasks

**Handbook skill** · Show completed, current and remaining stages in a short process.

**How it works** · A useful indicator answers what is done and how much is left. Distinct text for the current stage helps when the steps look similar.

**Technical detail** · Use an ordered list with aria-current step. Keep navigation independent from the progress graphic and mark completed steps explicitly.

**Example** · A club membership form has four pages and a final review.

**Verify** · At the first and last steps check the boundary controls. Returning should update the indicator.

**Find it** · Build a progress stepper for a form with four screens.

**Workshop** · lab-ui-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/step-indicators-for-multi-page-tasks) · [Commands and code](../starters/lab-ui-design-05.md#step-indicators-for-multi-page-tasks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/step-indicators-for-multi-page-tasks/SKILL.md) · [USWDS · Step indicators](https://designsystem.digital.gov/components/step-indicator/) · [↑ Contents](#contents)

### Nested disclosure navigation

**Handbook skill** · Let people explore a branch without flooding the screen with every link.

**How it works** · A parent label can reveal a small group of related destinations. Keeping expansion separate from selection prevents a branch closing from navigating elsewhere.

**Technical detail** · Use a button with aria-expanded for the parent. Remove collapsed children from the tab order and keep selection persistent.

**Example** · A collection of recipes is organised into breakfast and supper groups.

**Verify** · Tab through the closed menu. Hidden child actions must be skipped while the chosen dish stays visible.

**Find it** · Expand nested links in my sidebar without opening a different page.

**Workshop** · lab-ui-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nested-disclosure-navigation) · [Commands and code](../starters/lab-ui-design-05.md#nested-disclosure-navigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nested-disclosure-navigation/SKILL.md) · [W3C · Disclosure controls](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) · [↑ Contents](#contents)

### Bottom navigation labels

**Handbook skill** · Keep frequent destinations easy to tell apart on a small screen.

**How it works** · A symbol may look familiar while its destination stays unclear. Short text labels let someone compare choices before tapping.

**Technical detail** · Give each destination a stable name and preserve the active indicator when the bar shrinks. Avoid moving a button as it becomes selected.

**Example** · A transit companion puts routes, tickets and alerts under the map.

**Verify** · Test the smallest width with all labels visible. Check each control still has a usable accessible name when labels are hidden.

**Find it** · Do my mobile navigation icons also need text?

**Workshop** · lab-ui-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bottom-navigation-labels) · [Commands and code](../starters/lab-ui-design-05.md#bottom-navigation-labels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bottom-navigation-labels/SKILL.md) · [GOV.UK · Components](https://design-system.service.gov.uk/components/) · [↑ Contents](#contents)

### Previous and next links with context

**Handbook skill** · Tell readers what they will reach before they leave a page.

**How it works** · A bare arrow says which way to move. The name of the next lesson helps someone decide whether to continue or jump back.

**Technical detail** · Name each destination in the link text. Omit the unavailable direction at the boundaries and retain consistent placement.

**Example** · A weaving course ends every tutorial with its neighbouring project names.

**Verify** · Verify each label matches the destination heading after activation, including the first and last page.

**Find it** · Give next and previous page links useful titles.

**Workshop** · lab-ui-design-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/previous-and-next-links-with-context) · [Commands and code](../starters/lab-ui-design-05.md#previous-and-next-links-with-context) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/previous-and-next-links-with-context/SKILL.md) · [GOV.UK · Pagination](https://design-system.service.gov.uk/components/pagination/) · [↑ Contents](#contents)

## Selection controls

### Radio cards for a single choice

**Handbook skill** · Make a group of mutually exclusive options easy to compare.

**How it works** · Each card includes the information needed to choose it. A native radio button tells people that selecting one option replaces the last one.

**Technical detail** · Put radios in a fieldset with a legend. Use a shared name inside the form and wrap the whole card in a label.

**Example** · A photographer offers prints on either matte or glossy paper.

**Verify** · Ensure the entire card is clickable and exactly one finish stays selected.

**Find it** · Can I turn a whole pricing card into a radio button?

**Workshop** · lab-ui-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/radio-cards-for-a-single-choice) · [Commands and code](../starters/lab-ui-design-06.md#radio-cards-for-a-single-choice) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/radio-cards-for-a-single-choice/SKILL.md) · [W3C · Radio groups](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) · [↑ Contents](#contents)

### Mixed checkbox states

**Handbook skill** · Show whether some or all items in a group are selected.

**How it works** · A parent checkbox has a useful third appearance when only part of the list is chosen. The children remain the source of truth.

**Technical detail** · Set the native indeterminate property from the selected count after each update. Store the child selections rather than the parent appearance.

**Example** · An editor chooses which notes to include in a handout.

**Verify** · Test none, one and all selected. The parent should respond correctly when changed by keyboard.

**Find it** · Show a minus sign when only a few checkboxes are checked.

**Workshop** · lab-ui-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mixed-checkbox-states) · [Commands and code](../starters/lab-ui-design-06.md#mixed-checkbox-states) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mixed-checkbox-states/SKILL.md) · [W3C · Checkboxes and mixed states](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) · [↑ Contents](#contents)

### Quantity steppers with limits

**Handbook skill** · Adjust small quantities one unit at a time without typing.

**How it works** · A pair of buttons works well for small counts. Showing the remaining allowance explains why a control stops responding at the limit.

**Technical detail** · Use named buttons around a numeric output. Clamp changes in the update function as well as disabling unavailable directions.

**Example** · A bike rack holds at most five guest bicycles.

**Verify** · Check that the quantity never drops below zero or exceeds capacity after repeated clicks.

**Find it** · Stop my plus and minus buttons at a minimum and maximum.

**Workshop** · lab-ui-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quantity-steppers-with-limits) · [Commands and code](../starters/lab-ui-design-06.md#quantity-steppers-with-limits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quantity-steppers-with-limits/SKILL.md) · [W3C · Spin buttons](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/) · [↑ Contents](#contents)

### Filter chips with removal

**Handbook skill** · Keep active filters visible and easy to remove one at a time.

**How it works** · Once a filter panel closes people can forget what they selected. A short removable label explains why some results are missing.

**Technical detail** · Derive each chip from active filter state. Give every remove button a specific name and let users clear the whole set.

**Example** · A craft directory can show local, open and accessible studios.

**Verify** · Verify each removal broadens or preserves the result set and the final list matches the unfiltered records.

**Find it** · Display selected search filters with a removable cross.

**Workshop** · lab-ui-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filter-chips-with-removal) · [Commands and code](../starters/lab-ui-design-06.md#filter-chips-with-removal) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/filter-chips-with-removal/SKILL.md) · [W3C · Widget patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) · [↑ Contents](#contents)

### Segmented view selectors

**Handbook skill** · Switch between a small number of views without losing context.

**How it works** · A row of connected choices makes alternatives visible. Keeping the underlying items unchanged helps people see how the presentation differs.

**Technical detail** · Use pressed buttons in a labelled group for display modes. Keep the same selection and record identifiers across views.

**Example** · A playlist can be scanned as cover tiles or read as track names.

**Verify** · Switch repeatedly and check that the same three albums stay in the same order.

**Find it** · Build a grid and list switch for the same results.

**Workshop** · lab-ui-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/segmented-view-selectors) · [Commands and code](../starters/lab-ui-design-06.md#segmented-view-selectors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/segmented-view-selectors/SKILL.md) · [W3C · Widget patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) · [↑ Contents](#contents)

### Switches with an immediate effect

**Handbook skill** · Use a switch when the setting takes effect right away.

**How it works** · A switch tells a person that a setting is either on or off. An immediate change in the preview confirms which state they chose.

**Technical detail** · Keep the accessible label stable. Use role switch with aria-checked and separate visible text for the current state.

**Example** · A sound recorder can highlight pauses in its waveform.

**Verify** · Operate the switch with Space. The state, the label beside it and highlighted gaps should agree.

**Find it** · How do I make an on off toggle show what changed?

**Workshop** · lab-ui-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/switches-with-an-immediate-effect) · [Commands and code](../starters/lab-ui-design-06.md#switches-with-an-immediate-effect) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/switches-with-an-immediate-effect/SKILL.md) · [W3C · Switches](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) · [↑ Contents](#contents)

### Rating controls with named levels

**Handbook skill** · Let people understand a rating before they choose it.

**How it works** · Five identical symbols do little to explain the difference between a two and a three. A short phrase for each value makes the scale much clearer.

**Technical detail** · Use native radio inputs with descriptive labels. Present the selected level as text so the result survives a missing icon font.

**Example** · A recipe tester reports how spicy a curry tastes.

**Verify** · Check that the label matches the level and each choice can be made without a pointer.

**Find it** · Add a five star rating where each point means something clear.

**Workshop** · lab-ui-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rating-controls-with-named-levels) · [Commands and code](../starters/lab-ui-design-06.md#rating-controls-with-named-levels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rating-controls-with-named-levels/SKILL.md) · [W3C · Radio groups](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) · [↑ Contents](#contents)

### Swatches with readable names

**Handbook skill** · Let people identify a colour choice without comparing tiny dots.

**How it works** · A swatch is useful for a quick impression. A name and a visible selection ring make similar shades easier to tell apart.

**Technical detail** · Use a real labelled button for each swatch and give the selected button a pressed state. Reflect the choice in the main product preview.

**Example** · A ceramics studio offers a vase in three glazes with closely related colours.

**Verify** · Use the keyboard and listen for the colour names. Ensure the selected item has an indicator beyond hue.

**Find it** · Give colour picker circles accessible names and a clear selected ring.

**Workshop** · lab-ui-design-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/swatches-with-readable-names) · [Commands and code](../starters/lab-ui-design-06.md#swatches-with-readable-names) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/swatches-with-readable-names/SKILL.md) · [W3C · Use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) · [↑ Contents](#contents)

## Lists and tables

### Sortable column headings

**Handbook skill** · Show which table column controls the order of the rows.

**How it works** · When the order changes a visible arrow explains what happened. Keeping each row intact prevents a name being paired with the wrong number.

**Technical detail** · Sort a copy of the data. Put a button inside the column header and set aria-sort only on the active header.

**Example** · A seed bank sorts packets by crop name or days until germination.

**Verify** · Use both sort directions. Each crop must keep its original number of days.

**Find it** · Let people click a table heading to sort rows and reverse them.

**Workshop** · lab-ui-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sortable-column-headings) · [Commands and code](../starters/lab-ui-design-07.md#sortable-column-headings) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sortable-column-headings/SKILL.md) · [W3C · Sortable tables](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/) · [↑ Contents](#contents)

### Row headers that stay in view

**Handbook skill** · Keep names beside their values when readers scroll a wide table.

**How it works** · Looking up a value becomes error-prone once the row name disappears. Pinning just that column preserves the connection without covering most of the screen.

**Technical detail** · Use position sticky at the inline start of each row header, with an opaque background and a bounded scroll area.

**Example** · A small radio schedule shows several stations across five time slots.

**Verify** · Check the last time slot with the first column pinned. Station names must not overlap its text.

**Find it** · Keep the first column fixed when a table scrolls horizontally.

**Workshop** · lab-ui-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/row-headers-that-stay-in-view) · [Commands and code](../starters/lab-ui-design-07.md#row-headers-that-stay-in-view) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/row-headers-that-stay-in-view/SKILL.md) · [MDN · Sticky positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position) · [↑ Contents](#contents)

### Inline expansion for row details

**Handbook skill** · Reveal details on demand without losing a place in the list.

**How it works** · A permanently dense list makes common comparisons slow. A short summary with a disclosure lets a reader inspect one record in context.

**Technical detail** · Keep the expanded text beside its trigger in reading order and preserve the record identity through changes in order.

**Example** · An organiser checks the equipment needs of a guest speaker.

**Verify** · Collapse the current speaker with Enter. The focus should remain on that same name.

**Find it** · Show extra details under the selected list row.

**Workshop** · lab-ui-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inline-expansion-for-row-details) · [Commands and code](../starters/lab-ui-design-07.md#inline-expansion-for-row-details) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inline-expansion-for-row-details/SKILL.md) · [W3C · Disclosure controls](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) · [↑ Contents](#contents)

### Summary rows with filtered totals

**Handbook skill** · Make clear whether a total covers visible rows or the whole dataset.

**How it works** · A total can look correct while using a different set of records from the table. Name the scope and calculate the visible total from the same filtered rows.

**Technical detail** · Filter first, then reduce the selected records. Keep a separate grand total if both numbers matter.

**Example** · A book drive counts donated titles by drop-off location.

**Verify** · Add the numbers on screen by hand. The subtotal must match and the overall count must stay constant.

**Find it** · Make my totals update when I filter a table.

**Workshop** · lab-ui-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/summary-rows-with-filtered-totals) · [Commands and code](../starters/lab-ui-design-07.md#summary-rows-with-filtered-totals) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/summary-rows-with-filtered-totals/SKILL.md) · [MDN · Table footers](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tfoot) · [↑ Contents](#contents)

### Comparing only different features

**Handbook skill** · Help readers find the few details that distinguish two similar choices.

**How it works** · Hiding identical rows makes a long comparison easier to scan. A visible count and a way to restore all rows keep that choice transparent.

**Technical detail** · Compare normalised values with explicit units and preserve unknown values. Keep product headers when filtering rows.

**Example** · Two camera bodies share a lens mount and resolution but differ in weight.

**Verify** · Choose matching options. The empty view should say the models match and offer a return to all rows.

**Find it** · Hide identical rows in a side by side comparison.

**Workshop** · lab-ui-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-only-different-features) · [Commands and code](../starters/lab-ui-design-07.md#comparing-only-different-features) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-only-different-features/SKILL.md) · [USWDS · Tables](https://designsystem.digital.gov/components/table/) · [↑ Contents](#contents)

### Grouping activity by date

**Handbook skill** · Make a stream of updates easier to scan by day.

**How it works** · Repeating the same date on every event adds noise. A heading at the start of each day preserves context and leaves room for the action.

**Technical detail** · Group by the reader’s local calendar day with a stable sort within each group. Include dated labels for older activity.

**Example** · A garden log shows two jobs from Monday and one from Tuesday.

**Verify** · Check that each job appears once and that its day remains clear in both modes.

**Find it** · Organise a history list under date headings instead of repeating dates.

**Workshop** · lab-ui-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grouping-activity-by-date) · [Commands and code](../starters/lab-ui-design-07.md#grouping-activity-by-date) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grouping-activity-by-date/SKILL.md) · [USWDS · Tables](https://designsystem.digital.gov/components/table/) · [↑ Contents](#contents)

### Row striping for long scans

**Handbook skill** · Help readers follow a row across several columns.

**How it works** · Light shading on alternate rows can reduce mistakes when a table is wide. Very strong shading can compete with the values themselves.

**Technical detail** · Apply striping to visible body rows and use another cue for a selected record. Check text against both surfaces.

**Example** · A weekend results sheet connects lane numbers with names and times.

**Verify** · Scan across the highlighted lane. The selection should be distinguishable on odd and even rows.

**Find it** · Make wide tables easier to read with alternating row backgrounds.

**Workshop** · lab-ui-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/row-striping-for-long-scans) · [Commands and code](../starters/lab-ui-design-07.md#row-striping-for-long-scans) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/row-striping-for-long-scans/SKILL.md) · [USWDS · Tables](https://designsystem.digital.gov/components/table/) · [↑ Contents](#contents)

### Showing unknown values honestly

**Handbook skill** · Keep a real zero distinct from a reading that never arrived.

**How it works** · A dash can mean zero, missing or irrelevant. Direct labels help people decide whether the number is safe to use in a calculation.

**Technical detail** · Test for null or undefined explicitly. Use a separate state for values that do not apply and document how each affects totals.

**Example** · A rain gauge can report a dry day, lose its signal or be offline for repairs.

**Verify** · Check that zero remains numeric and a missing report does not count as a dry day.

**Find it** · Why does my UI replace a real zero with a missing value?

**Workshop** · lab-ui-design-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/showing-unknown-values-honestly) · [Commands and code](../starters/lab-ui-design-07.md#showing-unknown-values-honestly) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/showing-unknown-values-honestly/SKILL.md) · [USWDS · Tables](https://designsystem.digital.gov/components/table/) · [↑ Contents](#contents)

## Charts and comparisons

### Zero baselines for bars

**Handbook skill** · Keep a small change from looking like a dramatic jump.

**How it works** · The length of a bar represents the amount. Removing most of that length at the base makes a small difference look much larger.

**Technical detail** · Start quantitative bars at zero. If a tighter scale is needed, consider a labelled dot plot and show exact values.

**Example** · A bookshop sold 98 copies on Saturday and 103 on Sunday.

**Verify** · Compare the printed difference with the visual impression. The extra five books should be clear without exaggeration.

**Find it** · My bar chart makes a tiny increase look enormous.

**Workshop** · lab-ui-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/zero-baselines-for-bars) · [Commands and code](../starters/lab-ui-design-08.md#zero-baselines-for-bars) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/zero-baselines-for-bars/SKILL.md) · [USWDS · Data visualisations](https://designsystem.digital.gov/components/data-visualizations/) · [↑ Contents](#contents)

### Direct labels on a line chart

**Handbook skill** · Identify a series beside the line instead of looking up a colour.

**How it works** · Moving from a legend to the far side of a chart takes effort. Labelling the endpoint keeps the name close to the evidence.

**Technical detail** · Reserve space at the right edge and stagger labels if endpoints approach. Supply a text equivalent with the series and final values.

**Example** · Two cycle routes have different arrival counts over a morning.

**Verify** · Read the chart without colour. Each line should have a recognisable pattern and label.

**Find it** · Put line names next to the graph so I can remove the legend.

**Workshop** · lab-ui-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/direct-labels-on-a-line-chart) · [Commands and code](../starters/lab-ui-design-08.md#direct-labels-on-a-line-chart) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/direct-labels-on-a-line-chart/SKILL.md) · [USWDS · Data visualisations](https://designsystem.digital.gov/components/data-visualizations/) · [↑ Contents](#contents)

### Part to whole strips

**Handbook skill** · Show how a fixed amount is shared without forcing readers to compare angles.

**How it works** · Each section of a single strip takes a fraction of the same total. Keeping the total visible distinguishes a change in share from a change in volume.

**Technical detail** · Compute segment widths from unrounded values. Handle a zero total explicitly and use labels outside narrow slices.

**Example** · A nature reserve allocates 100 hectares to trees, pasture and ponds.

**Verify** · At the limit one region can have zero area. The legend should still include its value.

**Find it** · Draw a stacked horizontal bar for the parts of a whole.

**Workshop** · lab-ui-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/part-to-whole-strips) · [Commands and code](../starters/lab-ui-design-08.md#part-to-whole-strips) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/part-to-whole-strips/SKILL.md) · [USWDS · Data visualisations](https://designsystem.digital.gov/components/data-visualizations/) · [↑ Contents](#contents)

### Inline sparklines

**Handbook skill** · Show a short trend next to the current value.

**How it works** · Two machines can have the same final reading and very different histories. A tiny chart beside the number makes that difference easy to see.

**Technical detail** · Use a shared time interval and a comparable vertical scale. Include the latest value and a concise statement of the trend.

**Example** · An operator compares pump output after a sudden drop and after a steady climb.

**Verify** · Confirm the printed value always equals the last plotted reading and every sample uses the same scale.

**Find it** · Put a miniature trend chart next to a dashboard number.

**Workshop** · lab-ui-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inline-sparklines) · [Commands and code](../starters/lab-ui-design-08.md#inline-sparklines) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inline-sparklines/SKILL.md) · [USWDS · Data visualisations](https://designsystem.digital.gov/components/data-visualizations/) · [↑ Contents](#contents)

### Range bands for uncertain estimates

**Handbook skill** · Show both an estimate and the span of possible results.

**How it works** · A single number can sound more certain than the data supports. A band gives the reader an immediate sense of how wide the estimate is.

**Technical detail** · Use a labelled interval and the same scale for the centre marker. Explain what the bounds mean and avoid implying a confidence level without evidence.

**Example** · A craft fair estimates attendance using a central count and a planning margin.

**Verify** · At zero margin the centre marker should still be visible. Confirm the printed bounds agree with the band.

**Find it** · Display a forecast with upper and lower limits.

**Workshop** · lab-ui-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/range-bands-for-uncertain-estimates) · [Commands and code](../starters/lab-ui-design-08.md#range-bands-for-uncertain-estimates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/range-bands-for-uncertain-estimates/SKILL.md) · [USWDS · Data visualisations](https://designsystem.digital.gov/components/data-visualizations/) · [↑ Contents](#contents)

### Small multiples on a shared scale

**Handbook skill** · Compare the same measurement across groups in matching mini charts.

**How it works** · Separate charts reduce line crossings. They can also mislead if each chart quietly changes its scale to fill the frame.

**Technical detail** · Use the same time window and common range for direct comparisons. Label a local scale when the focus is only on shape.

**Example** · A library compares hourly visits at two branches with very different traffic.

**Verify** · Confirm 20 visits have the same height in either chart when the shared scale is selected.

**Find it** · Compare small charts without giving every group its own misleading scale.

**Workshop** · lab-ui-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/small-multiples-on-a-shared-scale) · [Commands and code](../starters/lab-ui-design-08.md#small-multiples-on-a-shared-scale) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/small-multiples-on-a-shared-scale/SKILL.md) · [USWDS · Data visualisations](https://designsystem.digital.gov/components/data-visualizations/) · [↑ Contents](#contents)

### Dot plots for close comparisons

**Handbook skill** · Compare nearby numbers using position rather than bar length.

**How it works** · A dot marks one value on a labelled line. A focused range can reveal small differences without implying that the marker length represents an amount.

**Technical detail** · Use a common horizontal axis and label the scale limits. Keep item names and exact values available in text.

**Example** · Two screens in a prototype have similar task completion scores.

**Verify** · Set the values equal. Both dots should line up vertically on the shared scale.

**Find it** · What chart can show a small difference between similar scores?

**Workshop** · lab-ui-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/dot-plots-for-close-comparisons) · [Commands and code](../starters/lab-ui-design-08.md#dot-plots-for-close-comparisons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/dot-plots-for-close-comparisons/SKILL.md) · [USWDS · Data visualisations](https://designsystem.digital.gov/components/data-visualizations/) · [↑ Contents](#contents)

### Accessible chart summaries

**Handbook skill** · Describe the point a reader should take away from a chart.

**How it works** · A list of numbers alone can hide the important comparison. A sentence naming the units, period and peak gives the chart a useful text alternative.

**Technical detail** · Use a short figure caption and a data table for exact readings. Recalculate both when filters change.

**Example** · A bakery compares loaves sold on three market days.

**Verify** · Read only the text version. It should give the market, busiest day and total without the drawing.

**Find it** · What should I write for screen readers under a data chart?

**Workshop** · lab-ui-design-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/accessible-chart-summaries) · [Commands and code](../starters/lab-ui-design-08.md#accessible-chart-summaries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/accessible-chart-summaries/SKILL.md) · [W3C · Text descriptions of charts](https://www.w3.org/WAI/tutorials/images/complex/) · [↑ Contents](#contents)

## Status and feedback

### Progress with an unknown total

**Handbook skill** · Show that work is happening without inventing a percentage.

**How it works** · A spinner or an unfilled progress track says work is in progress. A percentage becomes useful when the app actually knows how much work remains.

**Technical detail** · Omit the value attribute on an indeterminate progress element. Set a real maximum and update the accompanying status once a total arrives.

**Example** · An importer discovers a set of photographs before copying each one.

**Verify** · Test discovery, zero completed and all files complete. No percentage should appear before discovery finishes.

**Find it** · How do I show upload progress when I do not know the file size?

**Workshop** · lab-ui-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/progress-with-an-unknown-total) · [Commands and code](../starters/lab-ui-design-09.md#progress-with-an-unknown-total) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/progress-with-an-unknown-total/SKILL.md) · [MDN · Progress indicators](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress) · [↑ Contents](#contents)

### Save status that follows edits

**Handbook skill** · Distinguish unsaved changes from a save already in progress.

**How it works** · A saved label is a promise about the current version. If someone keeps typing while an earlier version is saving, the new text is still unsaved.

**Technical detail** · Track the edit revision separately from the last acknowledged revision. Prevent older acknowledgements from clearing newer edits.

**Example** · A note has reached version four while a delayed reply refers to version three.

**Verify** · Return an older confirmation after a newer edit. The note must stay marked as changed.

**Find it** · My editor says saved even though I typed after pressing save.

**Workshop** · lab-ui-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/save-status-that-follows-edits) · [Commands and code](../starters/lab-ui-design-09.md#save-status-that-follows-edits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/save-status-that-follows-edits/SKILL.md) · [W3C · Announcing status changes](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [↑ Contents](#contents)

### Inline validation with correction

**Handbook skill** · Tell someone exactly what to change beside the field.

**How it works** · A red outline shows where a problem occurred. A short instruction next to it tells the person what to do and keeps the original value available.

**Technical detail** · Connect help and error text to the input with aria-describedby. Avoid announcing errors before a person has tried to continue.

**Example** · A parcel locker needs a four-digit collection number.

**Verify** · Test letters and a leading zero. Preserve the typed value and show one clear correction.

**Find it** · Show me how to fix a field without starting the form over.

**Workshop** · lab-ui-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inline-validation-with-correction) · [Commands and code](../starters/lab-ui-design-09.md#inline-validation-with-correction) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inline-validation-with-correction/SKILL.md) · [GOV.UK · Field error messages](https://design-system.service.gov.uk/components/error-message/) · [↑ Contents](#contents)

### Notification count badges

**Handbook skill** · Keep a count meaningful even when the number becomes long.

**How it works** · A corner badge needs little space until a count grows. A short visible cap keeps the layout stable while the full number remains available in text.

**Technical detail** · Hide an empty badge and give the parent control an accessible name containing the uncapped count. Use a live region only for material changes.

**Example** · A team inbox is shown on a narrow task bar.

**Verify** · Check zero, the limit and one above it. Confirm the accessible name matches the exact count.

**Find it** · Make an unread counter that says 99 plus without clipping.

**Workshop** · lab-ui-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/notification-count-badges) · [Commands and code](../starters/lab-ui-design-09.md#notification-count-badges) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/notification-count-badges/SKILL.md) · [Material UI · Badges and accessible counts](https://mui.com/material-ui/react-badge/) · [↑ Contents](#contents)

### Multi-stage file status

**Handbook skill** · Show what has finished and where a file got stuck.

**How it works** · An upload can finish while conversion still needs work. Naming the current stage helps people decide whether to wait or retry.

**Technical detail** · Track transfer and processing independently. Retry only the failed step when the original upload is still available.

**Example** · A film club adds a clip and waits for a captioned preview.

**Verify** · Check every stage. A successful transfer must never be labelled as a published clip.

**Find it** · My file is uploaded but people still cannot watch it.

**Workshop** · lab-ui-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/multi-stage-file-status) · [Commands and code](../starters/lab-ui-design-09.md#multi-stage-file-status) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/multi-stage-file-status/SKILL.md) · [MDN · Progress indicators](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress) · [↑ Contents](#contents)

### Scoped service notices

**Handbook skill** · Explain which part of a product is unavailable and what still works.

**How it works** · An interruption in one tool should not imply the whole product has failed. Position the notice close to the affected task and give a practical alternative.

**Technical detail** · Distinguish local panel states from site-wide alerts. Update the wording and available controls together when service recovers.

**Example** · A photo desk can edit pictures locally while its sharing service is paused.

**Verify** · Check that a local action works during the interruption and the notice disappears when sharing returns.

**Find it** · Show a warning just for the part of a page that is down.

**Workshop** · lab-ui-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoped-service-notices) · [Commands and code](../starters/lab-ui-design-09.md#scoped-service-notices) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoped-service-notices/SKILL.md) · [GOV.UK · Notification banners](https://design-system.service.gov.uk/components/notification-banner/) · [↑ Contents](#contents)

### Reconnecting without hiding work

**Handbook skill** · Show when the screen has fallen behind live updates.

**How it works** · An offline badge needs a time reference. A last update label lets someone decide whether the information is still useful while the connection recovers.

**Technical detail** · Keep the last confirmed snapshot visible and distinguish an active connection from a successful synchronisation. Clear the warning only on fresh data.

**Example** · A platform sign temporarily loses updates from the station.

**Verify** · Verify stale data remains labelled until a new snapshot arrives, including after a failed reconnect.

**Find it** · How can a dashboard show stale data safely while reconnecting?

**Workshop** · lab-ui-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reconnecting-without-hiding-work) · [Commands and code](../starters/lab-ui-design-09.md#reconnecting-without-hiding-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reconnecting-without-hiding-work/SKILL.md) · [MDN · Connectivity hints](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine) · [↑ Contents](#contents)

### Task completion receipts

**Handbook skill** · Give people a stable record of what happened after submission.

**How it works** · A short success signal can disappear before someone copies a reference. A receipt repeats the important details and makes the next action obvious.

**Technical detail** · Render confirmation from the accepted record. Keep the reference selectable and omit it when the submission is still pending.

**Example** · A neighbourhood repair team acknowledges a broken streetlight report.

**Verify** · Check that the pending state never displays a reference and confirmation survives opening its details.

**Find it** · Show a confirmation number after a request is accepted.

**Workshop** · lab-ui-design-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/task-completion-receipts) · [Commands and code](../starters/lab-ui-design-09.md#task-completion-receipts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/task-completion-receipts/SKILL.md) · [GOV.UK · Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/) · [↑ Contents](#contents)

## Product and pricing displays

### Unit price comparisons

**Handbook skill** · Help shoppers compare different pack sizes fairly.

**How it works** · The lowest sticker price can belong to the smallest bag. Dividing the price by the weight gives every option the same unit for comparison.

**Technical detail** · Convert to a shared weight unit before dividing. Compare unrounded values and round only what you display.

**Example** · A grocer puts a 250 gram coffee bag beside a larger one.

**Verify** · Set the larger bag to double the weight and price. The unit prices should tie.

**Find it** · Which pack is cheaper per gram even if the total price is higher?

**Workshop** · lab-ui-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unit-price-comparisons) · [Commands and code](../starters/lab-ui-design-10.md#unit-price-comparisons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unit-price-comparisons/SKILL.md) · [Shopify · Product data](https://shopify.dev/docs/api/liquid/objects/product) · [↑ Contents](#contents)

### Variant availability grids

**Handbook skill** · Show which product choices are still possible after a selection.

**How it works** · A colour may be available in some sizes only. Updating the size choices immediately prevents someone from building an impossible combination.

**Technical detail** · Derive availability from variant pairs. Clear any incompatible choice when a related option changes and explain what happened.

**Example** · A raincoat comes in two colours, but the yellow run has no medium left.

**Verify** · Check every colour and size. No unavailable combination should reach the selection summary.

**Find it** · Grey out sold out sizes when I switch colours.

**Workshop** · lab-ui-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/variant-availability-grids) · [Commands and code](../starters/lab-ui-design-10.md#variant-availability-grids) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/variant-availability-grids/SKILL.md) · [Shopify · Product data](https://shopify.dev/docs/api/liquid/objects/product) · [↑ Contents](#contents)

### Honest sale price presentation

**Handbook skill** · Make the current price and a real saving easy to verify.

**How it works** · The amount someone pays needs more emphasis than the older number. A sale label only makes sense when the reference amount is actually higher.

**Technical detail** · Use the supplied comparable price for the same item and currency. Suppress the old price if it is absent, equal or lower.

**Example** · A lantern has a current price of 36 credits and an optional previous price.

**Verify** · Verify the crossed-out amount and savings agree. With no reference price show only the current price.

**Find it** · Show the original price crossed out only when there is a discount.

**Workshop** · lab-ui-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/honest-sale-price-presentation) · [Commands and code](../starters/lab-ui-design-10.md#honest-sale-price-presentation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/honest-sale-price-presentation/SKILL.md) · [Shopify · Product data](https://shopify.dev/docs/api/liquid/objects/product) · [↑ Contents](#contents)

### Billing period comparisons

**Handbook skill** · Show the actual charge beside any monthly equivalent.

**How it works** · A smaller monthly equivalent can hide a larger upfront charge. Keep the billing period and amount due together so readers can decide with the right numbers.

**Technical detail** · Calculate the equivalent from the full period amount and number of months. Preserve the real amount due even if the displayed average is rounded.

**Example** · A drawing tool offers a 12-credit monthly plan or a year for 108 credits.

**Verify** · Check the annual option by multiplying the equivalent by twelve. The full charge must remain visible.

**Find it** · How should I display annual billing next to a monthly plan?

**Workshop** · lab-ui-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/billing-period-comparisons) · [Commands and code](../starters/lab-ui-design-10.md#billing-period-comparisons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/billing-period-comparisons/SKILL.md) · [Shopify · Product data](https://shopify.dev/docs/api/liquid/objects/product) · [↑ Contents](#contents)

### Tiered quantity pricing

**Handbook skill** · Show when an extra unit changes the rate for the whole order.

**How it works** · A volume price can apply to every item once the order reaches a threshold. A different tier system may price only the additional units at a lower rate.

**Technical detail** · Identify whether a schedule is volume-based or graduated before computing it. Print the rate and the rule used in the total.

**Example** · A badge maker charges three credits per badge and two after a ten-badge threshold.

**Verify** · At ten units, volume pricing should total 20 and graduated pricing should total 29.

**Find it** · Does a bulk discount apply to the entire order or just extra items?

**Workshop** · lab-ui-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tiered-quantity-pricing) · [Commands and code](../starters/lab-ui-design-10.md#tiered-quantity-pricing) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tiered-quantity-pricing/SKILL.md) · [Shopify · Product data](https://shopify.dev/docs/api/liquid/objects/product) · [↑ Contents](#contents)

### Purchase breakdowns

**Handbook skill** · Explain a total by showing charges and reductions in order.

**How it works** · A receipt is easier to check when each adjustment has a sign and a clear label. Unavailable delivery prices should stay separate from confirmed charges.

**Technical detail** · Add values in the smallest currency unit. Distinguish estimated subtotals from final totals and avoid silently treating unknown costs as zero.

**Example** · A poster order includes a framing option, a studio voucher and delivery.

**Verify** · Sum the visible adjustments by hand and check that a pending fee never creates a final total.

**Find it** · Show where the extra charges in my basket came from.

**Workshop** · lab-ui-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/purchase-breakdowns) · [Commands and code](../starters/lab-ui-design-10.md#purchase-breakdowns) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/purchase-breakdowns/SKILL.md) · [Shopify · Product data](https://shopify.dev/docs/api/liquid/objects/product) · [↑ Contents](#contents)

### Bundle contents previews

**Handbook skill** · Make it clear what is included and what costs extra.

**How it works** · A photograph of a kit can imply that every visible accessory ships with it. Named contents and separate optional extras remove that uncertainty.

**Technical detail** · Build the contents list from the chosen bundle and selected extras. Keep quantities beside the item names.

**Example** · A sketch kit contains two pencils and a pad. A pouch is sold separately.

**Verify** · Compare the quantities with the selected kit count and verify that a separate pouch is added only once.

**Find it** · Show exactly which accessories come with a product bundle.

**Workshop** · lab-ui-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bundle-contents-previews) · [Commands and code](../starters/lab-ui-design-10.md#bundle-contents-previews) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bundle-contents-previews/SKILL.md) · [Shopify · Product data](https://shopify.dev/docs/api/liquid/objects/product) · [↑ Contents](#contents)

### Delivery estimate windows

**Handbook skill** · Give an arrival range when an exact day is uncertain.

**How it works** · Handling time and transit both affect arrival. Showing the earliest and latest possible dates makes those assumptions easier to understand.

**Technical detail** · State whether the range counts calendar days or business days. In a real checkout use the applicable shipping calendar and order cutoff.

**Example** · A ceramics maker packs a bowl after firing, then hands it to a courier.

**Verify** · Confirm a longer packing time moves both dates by the same amount. The latest day cannot precede the first.

**Find it** · Show an estimated delivery date range rather than a guaranteed date.

**Workshop** · lab-ui-design-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/delivery-estimate-windows) · [Commands and code](../starters/lab-ui-design-10.md#delivery-estimate-windows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/delivery-estimate-windows/SKILL.md) · [Shopify · Product data](https://shopify.dev/docs/api/liquid/objects/product) · [↑ Contents](#contents)

## Workspace panels

### Resizable split panes

**Handbook skill** · Set aside enough room for a list and the selected item.

**How it works** · A fixed split suits one task poorly when the other pane needs more detail. A keyboard-adjustable width gives control without relying on a draggable edge.

**Technical detail** · Use a native range or a focusable separator with limits. Define minimum widths and stack the panes when both cannot fit.

**Example** · A mail client shows an inbox beside a message about a delayed rehearsal.

**Verify** · Test the extreme positions with arrow keys. The sender and message must stay readable.

**Find it** · Resize a sidebar with the keyboard and keep the main panel visible.

**Workshop** · lab-ui-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resizable-split-panes) · [Commands and code](../starters/lab-ui-design-11.md#resizable-split-panes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resizable-split-panes/SKILL.md) · [W3C · Window splitters](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/) · [↑ Contents](#contents)

### Contextual property inspectors

**Handbook skill** · Show settings for the object a person has selected.

**How it works** · A shape has a fill and a caption has a font. An inspector can change its controls to match that distinction while keeping the canvas in place.

**Technical detail** · Keep a stable selected object ID. Store its settings independently of other objects and remove irrelevant controls from the focus order.

**Example** · An invitation designer edits a circle and a title on the same card.

**Verify** · Change each property and switch back. The first edit should remain intact and affect only its target.

**Find it** · Make the properties panel change based on what I clicked.

**Workshop** · lab-ui-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/contextual-property-inspectors) · [Commands and code](../starters/lab-ui-design-11.md#contextual-property-inspectors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/contextual-property-inspectors/SKILL.md) · [W3C · Component practices](https://www.w3.org/WAI/ARIA/apg/patterns/) · [↑ Contents](#contents)

### A master list with a detail view

**Handbook skill** · Let someone inspect records without losing their position in the list.

**How it works** · An overview gives quick comparisons while a detail pane explains one record. Keeping the active item visible makes the relationship clear.

**Technical detail** · Use stable IDs for selection. When the current item disappears, explicitly choose an empty state or an adjacent item.

**Example** · A reading room selects manuscripts from a short accession list.

**Verify** · Compare the heading, shelf number and selected row. No stale details should remain after deselection.

**Find it** · Clicking an item on the left should update the detail card on the right.

**Workshop** · lab-ui-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-master-list-with-a-detail-view) · [Commands and code](../starters/lab-ui-design-11.md#a-master-list-with-a-detail-view) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-master-list-with-a-detail-view/SKILL.md) · [W3C · Component practices](https://www.w3.org/WAI/ARIA/apg/patterns/) · [↑ Contents](#contents)

### Persistent tool selection

**Handbook skill** · Help people remember which tool the next click will use.

**How it works** · A persistent drawing tool changes the meaning of the next action. Echoing its name near the canvas helps prevent an accidental erase.

**Technical detail** · Separate selected tool state from command buttons. Announce the current tool and give the canvas a visible label for its next action.

**Example** · A pattern maker switches between marking and removing one sample tile.

**Verify** · Verify the last selected tool stays active until another is chosen and the result is reversible.

**Find it** · Keep the selected drawing tool clearly visible before I click on the canvas.

**Workshop** · lab-ui-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/persistent-tool-selection) · [Commands and code](../starters/lab-ui-design-11.md#persistent-tool-selection) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/persistent-tool-selection/SKILL.md) · [W3C · Toolbar patterns](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) · [↑ Contents](#contents)

### Collapsible navigation rails

**Handbook skill** · Recover space for a working document while keeping navigation within reach.

**How it works** · A narrow rail can retain the most common shortcuts. A visible expand control lets newcomers recover the full names when the icons are unfamiliar.

**Technical detail** · Keep each control’s accessible name identical in both modes. Give the collapse control a descriptive label and preserve the active destination.

**Example** · A note editor needs room for the paragraph being edited on a small laptop.

**Verify** · Compare both modes using keyboard and screen reader. No destination should disappear or change name.

**Find it** · Shrink the side menu into icons with an expand button.

**Workshop** · lab-ui-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/collapsible-navigation-rails) · [Commands and code](../starters/lab-ui-design-11.md#collapsible-navigation-rails) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/collapsible-navigation-rails/SKILL.md) · [USWDS · Side navigation](https://designsystem.digital.gov/components/side-navigation/) · [↑ Contents](#contents)

### Responsive tool palettes

**Handbook skill** · Keep shortcuts reachable when a workspace rotates.

**How it works** · A tall tool strip fits a wide canvas while a horizontal tray can free space on a phone. Reuse the same controls and retain their state when moving them.

**Technical detail** · Change the placement of one group using CSS layout. Avoid duplicate toolbars that create extra focus stops or conflicting values.

**Example** · A diagram board switches between a left rail and a compact header.

**Verify** · Move focus through the toolbar in both orientations. Each tool should appear once.

**Find it** · Move a vertical drawing toolbar to the top on a small screen.

**Workshop** · lab-ui-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/responsive-tool-palettes) · [Commands and code](../starters/lab-ui-design-11.md#responsive-tool-palettes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/responsive-tool-palettes/SKILL.md) · [W3C · Toolbar patterns](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) · [↑ Contents](#contents)

### Pinned context during long edits

**Handbook skill** · Keep the identity of the item being edited near its fields.

**How it works** · People can forget which record is open after scrolling down. A compact sticky heading repeats the identity without using a second navigation bar.

**Technical detail** · Set top on a sticky element inside the intended scroll container. Use a solid background and allow room for focused fields below the header.

**Example** · A conservator reviews a long list of notes for one painting.

**Verify** · Scroll to the last note by keyboard. Its text must remain visible under the pinned header.

**Find it** · Keep a title visible while scrolling through a long record.

**Workshop** · lab-ui-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pinned-context-during-long-edits) · [Commands and code](../starters/lab-ui-design-11.md#pinned-context-during-long-edits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pinned-context-during-long-edits/SKILL.md) · [MDN · Sticky positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position) · [↑ Contents](#contents)

### Focus mode for writing

**Handbook skill** · Hide supporting tools without losing the current draft.

**How it works** · A writer may want spelling notes while reviewing and a plain page while drafting. Keep the editor mounted while hiding the extra panels.

**Technical detail** · Separate presentation preferences from the document state. Leave a visible way to restore the interface and avoid moving focus into hidden controls.

**Example** · A short poem is being edited beside a word tally and revision note.

**Verify** · Toggle several times. The text, including a deliberately blank draft, must be preserved.

**Find it** · Hide distractions while I write without losing my words.

**Workshop** · lab-ui-design-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focus-mode-for-writing) · [Commands and code](../starters/lab-ui-design-11.md#focus-mode-for-writing) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/focus-mode-for-writing/SKILL.md) · [W3C · Component practices](https://www.w3.org/WAI/ARIA/apg/patterns/) · [↑ Contents](#contents)

## Maps and diagrams

### Route diagrams with transfer points

**Handbook skill** · Distinguish places to change lines from ordinary stops.

**How it works** · A route diagram can trade geographic precision for a clearer sequence of stops. Double rings help people recognise the point where routes meet.

**Technical detail** · Draw shared stations at the same coordinates and label the interchange in adjacent text. Keep line patterns distinguishable in monochrome.

**Example** · A tram visitor needs to change between two lines at Birch Square.

**Verify** · Trace a trip between different lines. The interchange and stop order should agree with the text.

**Find it** · Draw a subway style line map with a connection point.

**Workshop** · lab-ui-design-12

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/route-diagrams-with-transfer-points) · [Commands and code](../starters/lab-ui-design-12.md#route-diagrams-with-transfer-points) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/route-diagrams-with-transfer-points/SKILL.md) · [MDN · SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) · [↑ Contents](#contents)

### A labelled floor plan

**Handbook skill** · Connect a room name with its location on a simple plan.

**How it works** · Names inside a plan can crowd out small rooms. Numbered areas and a nearby key make it practical to find a room without tiny labels.

**Technical detail** · Use the same coordinate system for rooms and markers. Offer a keyboard-operable list alongside the drawing.

**Example** · A visitor chooses a workshop room in a community building.

**Verify** · Check that no room number appears twice and every choice highlights the right side of the drawing.

**Find it** · Create an interactive seating or floor plan with a key.

**Workshop** · lab-ui-design-12

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-labelled-floor-plan) · [Commands and code](../starters/lab-ui-design-12.md#a-labelled-floor-plan) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-labelled-floor-plan/SKILL.md) · [MDN · SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) · [↑ Contents](#contents)

### Direction of flow in diagrams

**Handbook skill** · Make the origin and destination of a connection unambiguous.

**How it works** · A line shows that two objects are related. An arrow and a verb show who sends what to whom. Changing a single arrow can reverse the meaning.

**Technical detail** · Keep arrowheads visible outside node boundaries. Provide a short text description of the same relationship and direction.

**Example** · A lending desk draws the direction a book moves when borrowed or returned.

**Verify** · Check both states with the graphic hidden. The sentence should name the correct sender and receiver.

**Find it** · How do I show which way information or objects are moving?

**Workshop** · lab-ui-design-12

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/direction-of-flow-in-diagrams) · [Commands and code](../starters/lab-ui-design-12.md#direction-of-flow-in-diagrams) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/direction-of-flow-in-diagrams/SKILL.md) · [MDN · SVG markers](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/marker-end) · [↑ Contents](#contents)

### Hierarchy trees with collapsed branches

**Handbook skill** · Let readers follow the parent of an item through nested groups.

**How it works** · A tree gives each item a parent and a place. Indenting child rows makes that relationship visible even when the branch has only one item.

**Technical detail** · Use nested lists and disclosure buttons for simple exploration. Use the full tree widget pattern only when its richer keyboard behaviour is needed.

**Example** · An orchestra chart divides strings into two smaller sections.

**Verify** · Collapsed branches should leave no hidden controls in the tab order.

**Find it** · Show an organisation chart with expandable levels.

**Workshop** · lab-ui-design-12

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/hierarchy-trees-with-collapsed-branches) · [Commands and code](../starters/lab-ui-design-12.md#hierarchy-trees-with-collapsed-branches) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/hierarchy-trees-with-collapsed-branches/SKILL.md) · [W3C · Tree navigation](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/) · [↑ Contents](#contents)

### Clustered points on a small map

**Handbook skill** · Replace crowded nearby dots with a count at a wider zoom level.

**How it works** · Nearby locations can hide one another. Combining them temporarily reduces clutter while preserving the count of real places.

**Technical detail** · Group nearby markers in screen coordinates at the current zoom. Make a cluster keyboard accessible and expose its member names when expanded.

**Example** · A map shows three bakeries on one block and a cafe across a river.

**Verify** · Both levels must account for four businesses without counting the cluster twice.

**Find it** · Group overlapping map pins and expand them when I zoom in.

**Workshop** · lab-ui-design-12

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/clustered-points-on-a-small-map) · [Commands and code](../starters/lab-ui-design-12.md#clustered-points-on-a-small-map) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/clustered-points-on-a-small-map/SKILL.md) · [MDN · SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) · [↑ Contents](#contents)

### Radial scales with labelled ticks

**Handbook skill** · Position a pointer against a bounded circular scale.

**How it works** · An instrument is useful when people can estimate position and still read the precise value. A marker on an arc gives both context and direction.

**Technical detail** · Map the bounded value to an angle with a constant radius. Keep a plain numeric equivalent and identify the endpoints.

**Example** · A pottery wheel has a speed dial running from zero to one hundred.

**Verify** · The pointer must be vertical at halfway and point to the endpoint marks at both limits.

**Find it** · Draw a semicircle gauge with a moving needle.

**Workshop** · lab-ui-design-12

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/radial-scales-with-labelled-ticks) · [Commands and code](../starters/lab-ui-design-12.md#radial-scales-with-labelled-ticks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/radial-scales-with-labelled-ticks/SKILL.md) · [MDN · SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) · [↑ Contents](#contents)

### Timeline intervals and overlaps

**Handbook skill** · Show which activities occupy the same stretch of time.

**How it works** · A shared time axis lets readers compare starts and finishes. Overlapping intervals can be hard to spot if rows use separate scales.

**Technical detail** · Map start to the left edge and duration to width. Compare exclusive end times so back-to-back events can share a boundary.

**Example** · A rehearsal room has a booking from 10 to 12 and a second booking that can move.

**Verify** · Starting at noon must be allowed. Moving it to 11 should give one hour of overlap.

**Find it** · How can I draw a schedule and flag clashing times?

**Workshop** · lab-ui-design-12

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/timeline-intervals-and-overlaps) · [Commands and code](../starters/lab-ui-design-12.md#timeline-intervals-and-overlaps) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/timeline-intervals-and-overlaps/SKILL.md) · [MDN · SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) · [↑ Contents](#contents)

### Legends for proportional symbols

**Handbook skill** · Let a larger bubble represent a larger amount without exaggerating its size.

**How it works** · A circle twice as wide covers four times as much area. Scale its radius by the square root of the value to encode the amount by area.

**Technical detail** · Keep the unit area per item constant and label reference circles with real values. Supply the counts in text as well.

**Example** · A tree survey uses bubbles to compare two neighbourhoods.

**Verify** · At four times the count the second diameter should double. Equal counts should give equal circles.

**Find it** · How do I show a value with bubble size without distorting it?

**Workshop** · lab-ui-design-12

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/legends-for-proportional-symbols) · [Commands and code](../starters/lab-ui-design-12.md#legends-for-proportional-symbols) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/legends-for-proportional-symbols/SKILL.md) · [MDN · SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) · [↑ Contents](#contents)
