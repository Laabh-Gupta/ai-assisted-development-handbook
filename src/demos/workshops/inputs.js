// Fictional inputs for the original handbook exercises.
export const inputs = {
  'balanced-headlines': {
    fields: [
      {
        label: 'Wrapping',
        kind: 'choice',
        choices: ['Balanced', 'Normal'],
        initial: 'Balanced',
      },
      {
        label: 'Poster width',
        kind: 'range',
        min: 180,
        max: 440,
        initial: 330,
        step: 10,
        suffix: 'px',
      },
    ],
    caption:
      'An exhibition poster needs a title that still reads like a single phrase on a narrow wall.',
    shade: 'sage',
    guide:
      'Try several widths and a one-line title. The wording and reading order must stay the same.',
  },
  'comfortable-reading-width': {
    fields: [
      {
        label: 'Line length',
        kind: 'range',
        min: 18,
        max: 64,
        initial: 36,
        step: 2,
        suffix: 'ch',
      },
      {
        label: 'Text size',
        kind: 'range',
        min: 14,
        max: 22,
        initial: 18,
        step: 1,
        suffix: 'px',
      },
    ],
    caption: 'A field journal opens on a wide monitor with the article running from edge to edge.',
    shade: 'gold',
    guide: 'Zoom in and test long words. No sentence should require horizontal scrolling.',
    variation: [18, 18],
  },
  'tabular-figures-in-a-price-list': {
    fields: [
      {
        label: 'Figures',
        kind: 'choice',
        choices: ['Tabular', 'Proportional'],
        initial: 'Tabular',
      },
      {
        label: 'Print cost',
        kind: 'range',
        min: 11,
        max: 99,
        initial: 41,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A print shop changes the number of flyers in a quote while the other prices stay put.',
    shade: 'plum',
    guide:
      'Check an amount full of ones beside an amount full of eights. Inspect the decimal points with both settings.',
  },
  'typographic-drop-caps': {
    fields: [
      {
        label: 'Initial',
        kind: 'choice',
        choices: ['Large', 'Small', 'Plain'],
        initial: 'Large',
      },
      {
        label: 'Ink',
        kind: 'choice',
        choices: ['Red', 'Indigo'],
        initial: 'Red',
      },
    ],
    caption:
      'A short story opens with a decorative letter that should sit inside the first few lines.',
    shade: 'dusk',
    guide:
      'Select the opening sentence and paste it as plain text. The initial should appear exactly once.',
  },
  'truncation-with-full-text-access': {
    fields: [
      {
        label: 'District',
        kind: 'choice',
        choices: ['North', 'South'],
        initial: 'North',
      },
      {
        label: 'Full title',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'Two survey reports differ only in the district at the end of the filename.',
    shade: 'berry',
    guide:
      'Use a keyboard and a narrow screen. A reader must be able to inspect the full title without hovering.',
    variation: ['North', true],
  },
  'label-tracking-for-small-capitals': {
    fields: [
      {
        label: 'Letter spacing',
        kind: 'range',
        min: 0,
        max: 28,
        initial: 12,
        step: 2,
        suffix: '',
      },
      {
        label: 'Label',
        kind: 'choice',
        choices: ['Platform four', 'North entrance'],
        initial: 'Platform four',
      },
    ],
    caption: 'A station sign has a small platform label above a large destination.',
    shade: 'sea',
    guide: 'Compare short and long platform names. Ensure the label stays readable when it wraps.',
  },
  'hanging-quotation-marks': {
    fields: [
      {
        label: 'Hang mark',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Quote size',
        kind: 'range',
        min: 20,
        max: 32,
        initial: 26,
        step: 2,
        suffix: 'px',
      },
    ],
    caption: 'An interview page puts a short quotation next to a photograph caption.',
    shade: 'rust',
    guide:
      'Inspect wrapping at phone width. The quotation mark must remain visible inside the padded area.',
  },
  'footnote-and-reference-styling': {
    fields: [
      {
        label: 'Show note',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Archive',
        kind: 'choice',
        choices: ['Journal', 'Map'],
        initial: 'Journal',
      },
    ],
    caption: 'A local history booklet needs a short note explaining where a date came from.',
    shade: 'sky',
    guide:
      'Use Tab and Enter to open and close the note. The text and marker must remain in reading order.',
  },
  'readable-text-over-artwork': {
    fields: [
      {
        label: 'Sky',
        kind: 'choice',
        choices: ['Snow', 'Dusk'],
        initial: 'Snow',
      },
      {
        label: 'Backing',
        kind: 'choice',
        choices: ['Fade', 'Plate'],
        initial: 'Fade',
      },
    ],
    caption: 'A trail guide places a white route name over a changing landscape.',
    shade: 'gold',
    guide:
      'Check both crops with the longest route name. Measure the final pair of text and background colours.',
  },
  'action-colour-priority': {
    fields: [
      {
        label: 'Primary action',
        kind: 'choice',
        choices: ['Preview', 'Save draft', 'Send'],
        initial: 'Preview',
      },
      {
        label: 'Selected',
        kind: 'choice',
        choices: ['Nothing', 'Preview', 'Save draft', 'Send'],
        initial: 'Nothing',
      },
    ],
    caption: 'A writing tool offers to save a draft, preview a letter or send it.',
    shade: 'plum',
    guide:
      'Test the row with colour removed. Shape and weight should still identify the main action.',
  },
  'colour-contrast-ratios': {
    fields: [
      {
        label: 'Grey channel',
        kind: 'range',
        min: 0,
        max: 255,
        initial: 130,
        step: 5,
        suffix: '',
      },
      {
        label: 'Text size',
        kind: 'choice',
        choices: ['Ordinary', 'Large'],
        initial: 'Ordinary',
      },
    ],
    caption: 'A subtitle uses a grey chosen by eye on a plain white page.',
    shade: 'dusk',
    guide:
      'A black foreground on white should give 21 to 1. Compare using unrounded numbers near the boundary.',
  },
  'colour-independent-categories': {
    fields: [
      {
        label: 'Monochrome',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Symbols',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A courier board groups parcels by urgency before printing a pick list.',
    shade: 'berry',
    guide:
      'Read the monochrome board using only the labels. Every item should still have a clear category.',
  },
  'neutral-surface-elevation': {
    fields: [
      {
        label: 'Surface',
        kind: 'choice',
        choices: ['Night', 'Day'],
        initial: 'Night',
      },
      {
        label: 'Separation',
        kind: 'choice',
        choices: ['Outline', 'Shadow', 'Tint'],
        initial: 'Outline',
      },
    ],
    caption: 'A pencil menu sits above a drawing board with a second sheet underneath.',
    shade: 'sea',
    guide:
      'Make sure the front sheet is distinguishable where the two layers overlap in either theme.',
  },
  'palette-steps-for-a-heat-scale': {
    fields: [
      {
        label: 'Moisture',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 55,
        step: 1,
        suffix: '%',
      },
      {
        label: 'Bands',
        kind: 'range',
        min: 3,
        max: 6,
        initial: 5,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A greenhouse records soil moisture as a percentage along one planting bed.',
    shade: 'rust',
    guide:
      'Check zero and one hundred. Both endpoints must have a labelled band and a visible value.',
  },
  'diverging-value-colours': {
    fields: [
      {
        label: 'Loaf weight',
        kind: 'range',
        min: 400,
        max: 600,
        initial: 480,
        step: 5,
        suffix: 'g',
      },
      {
        label: 'Target',
        kind: 'range',
        min: 475,
        max: 525,
        initial: 500,
        step: 5,
        suffix: 'g',
      },
    ],
    caption: 'A baker compares the weight of a loaf with its target before packing.',
    shade: 'sky',
    guide: 'At the target the bar should disappear and the label should indicate an exact match.',
  },
  'brand-accent-restraint': {
    fields: [
      {
        label: 'Accent',
        kind: 'choice',
        choices: ['Edge', 'Full', 'Emblem'],
        initial: 'Edge',
      },
      {
        label: 'Colour',
        kind: 'choice',
        choices: ['Moss', 'Cobalt', 'Brick'],
        initial: 'Moss',
      },
    ],
    caption: 'A neighbourhood cinema experiments with its season pass design.',
    shade: 'sage',
    guide: 'Inspect the show date and venue in every combination. Both should remain easy to scan.',
    variation: ['Full', 'Moss'],
  },
  'proximity-in-grouped-settings': {
    fields: [
      {
        label: 'Section gap',
        kind: 'range',
        min: 6,
        max: 42,
        initial: 28,
        step: 2,
        suffix: 'px',
      },
      {
        label: 'Inside gap',
        kind: 'range',
        min: 4,
        max: 16,
        initial: 8,
        step: 2,
        suffix: 'px',
      },
    ],
    caption: 'A podcast app separates download options from listening preferences.',
    shade: 'plum',
    guide: 'Cover the section title for a moment. Check whether each pair still reads as a unit.',
  },
  'asymmetric-editorial-grids': {
    fields: [
      {
        label: 'Layout',
        kind: 'choice',
        choices: ['Lead wide', 'Equal', 'Stack'],
        initial: 'Lead wide',
      },
    ],
    caption: 'A weekend bulletin leads with a landscape story and two short notices.',
    shade: 'dusk',
    guide:
      'At the narrowest width every headline should remain readable without running into the next one.',
  },
  'aligning-text-by-baseline': {
    fields: [
      {
        label: 'Alignment',
        kind: 'choice',
        choices: ['Baseline', 'Centre'],
        initial: 'Baseline',
      },
      {
        label: 'Reading size',
        kind: 'range',
        min: 30,
        max: 64,
        initial: 48,
        step: 2,
        suffix: 'px',
      },
    ],
    caption: 'A cycling display pairs a large speed reading with a small unit and a trend.',
    shade: 'berry',
    guide: 'Confirm the unit sits beside the number at both sizes and can wrap safely when needed.',
  },
  'card-density-modes': {
    fields: [
      {
        label: 'Density',
        kind: 'choice',
        choices: ['Comfortable', 'Compact'],
        initial: 'Comfortable',
      },
      {
        label: 'Track',
        kind: 'choice',
        choices: ['Drizzle', 'Swallows', 'Ferry'],
        initial: 'Drizzle',
      },
    ],
    caption: 'A sound editor switches between browsing tracks and inspecting a recording.',
    shade: 'sea',
    guide:
      'Choose the last file in each mode. Its duration and recording location should stay available.',
  },
  'optical-centring-of-icons': {
    fields: [
      {
        label: 'Offset',
        kind: 'range',
        min: -6,
        max: 8,
        initial: 2,
        step: 1,
        suffix: 'px',
      },
      {
        label: 'Guides',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'An audio player has a triangular play mark inside a circular button.',
    shade: 'rust',
    guide:
      'Check the circle position never moves as the symbol moves. Test with a second icon size.',
  },
  'negative-space-around-a-focal-point': {
    fields: [
      {
        label: 'Breathing room',
        kind: 'range',
        min: 4,
        max: 54,
        initial: 28,
        step: 2,
        suffix: 'px',
      },
    ],
    caption: 'A watch catalogue presents one small brass dial between its model name and price.',
    shade: 'sky',
    guide:
      'Compare the subject size at both extremes and make sure the name and price remain connected.',
  },
  'matching-uneven-card-actions': {
    fields: [
      {
        label: 'Align actions',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Pick',
        kind: 'choice',
        choices: ['None', 'Ink', 'Clay'],
        initial: 'None',
      },
    ],
    caption: 'Two workshop sessions have descriptions of different lengths and one action each.',
    shade: 'sage',
    guide:
      'Replace one description with longer text. Both buttons must remain visible with no fixed-height cropping.',
  },
  'rhythm-across-repeated-sections': {
    fields: [
      {
        label: 'Base unit',
        kind: 'range',
        min: 3,
        max: 12,
        initial: 6,
        step: 1,
        suffix: 'px',
      },
      {
        label: 'Include dates',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A concert programme needs a clear pause between acts and a shorter pause before each performer.',
    shade: 'gold',
    guide:
      'Try the longest performer name and largest unit together. A name should stay grouped with its set time.',
  },
  'focal-points-in-image-crops': {
    fields: [
      {
        label: 'Anchor',
        kind: 'choice',
        choices: ['Middle', 'Right', 'Left'],
        initial: 'Middle',
      },
      {
        label: 'Frame',
        kind: 'choice',
        choices: ['Portrait', 'Wide'],
        initial: 'Portrait',
      },
    ],
    caption: 'A lighthouse sits at the right edge of a harbour postcard.',
    shade: 'dusk',
    guide: 'Check that the tower and lantern stay visible at both frame shapes.',
    variation: ['Right', 'Portrait'],
  },
  'image-containment-for-product-grids': {
    fields: [
      {
        label: 'Fit',
        kind: 'choice',
        choices: ['Contain', 'Cover'],
        initial: 'Contain',
      },
      {
        label: 'Slot',
        kind: 'choice',
        choices: ['Square', 'Portrait'],
        initial: 'Square',
      },
    ],
    caption: 'A stationery shop sells a very long pencil in a square product slot.',
    shade: 'berry',
    guide: 'Inspect square and tall slots. The whole pencil should fit in both with Contain.',
  },
  'initials-for-missing-portraits': {
    fields: [
      {
        label: 'Volunteer',
        kind: 'choice',
        choices: ['Kei Morgan', 'Nur', '玲 Chen', 'Guest'],
        initial: 'Kei Morgan',
      },
      {
        label: 'Portrait available',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A volunteer directory includes a single name, a longer name and an unnamed guest.',
    shade: 'sea',
    guide:
      'Try the guest and the mixed-script name. A screen reader should announce the visible name just once.',
    variation: ['Kei Morgan', true],
  },
  'overflow-in-avatar-groups': {
    fields: [
      {
        label: 'Visible',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Show everyone',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A workshop invitation has six attendees and limited room in its header.',
    shade: 'rust',
    guide:
      'Verify the hidden count at each limit and ensure everyone appears exactly once in the expanded list.',
  },
  'consistent-icon-strokes': {
    fields: [
      {
        label: 'Icon size',
        kind: 'range',
        min: 32,
        max: 96,
        initial: 72,
        step: 8,
        suffix: 'px',
      },
      {
        label: 'Constant stroke',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A map legend shows a house icon beside the enlarged destination marker.',
    shade: 'sky',
    guide: 'Inspect at 24 and 96 pixels. The path must remain readable and clear of the edges.',
  },
  'a-thumbnail-strip-with-selected-state': {
    fields: [
      {
        label: 'Pattern',
        kind: 'choice',
        choices: ['Herringbone', 'Reed', 'Stripe'],
        initial: 'Herringbone',
      },
    ],
    caption: 'A rug catalogue has three woven patterns made from the same two dyes.',
    shade: 'sage',
    guide:
      'Activate all swatches with the keyboard. The large preview and its name should change together.',
  },
  'responsive-wordmarks': {
    fields: [
      {
        label: 'Label width',
        kind: 'range',
        min: 90,
        max: 370,
        initial: 260,
        step: 10,
        suffix: 'px',
      },
    ],
    caption:
      'A bicycle repair co-op places its identity on a wide receipt and a small parts label.',
    shade: 'gold',
    guide:
      'Check just above and below the switch point. The mark must never clip or lose its name.',
  },
  'custom-map-markers': {
    fields: [
      {
        label: 'Stop',
        kind: 'choice',
        choices: ['Bridge', 'Park', 'Market'],
        initial: 'Bridge',
      },
      {
        label: 'Highlight size',
        kind: 'range',
        min: 8,
        max: 22,
        initial: 14,
        step: 2,
        suffix: 'px',
      },
    ],
    caption: 'A small walking route has a stop at a bridge, a park and a market.',
    shade: 'plum',
    guide: 'Switch among stops at phone width. Confirm the ring and location name always agree.',
  },
  'breadcrumbs-for-deep-pages': {
    fields: [
      {
        label: 'Page',
        kind: 'choice',
        choices: ['Tea bowl', 'Ceramics', 'Collection', 'Museum'],
        initial: 'Tea bowl',
      },
    ],
    caption: 'A museum visitor lands directly on a particular vessel in a collection.',
    shade: 'berry',
    guide:
      'Test the root and deepest pages. The current item should appear once and be clearly identified.',
  },
  'active-section-in-a-sidebar': {
    fields: [
      {
        label: 'Section',
        kind: 'choice',
        choices: ['Objects', 'Nights', 'Gear'],
        initial: 'Objects',
      },
    ],
    caption: 'A small astronomy log has three related screens with different summaries.',
    shade: 'sea',
    guide:
      'Use Tab without activating another item. Focus movement must keep the selected view unchanged.',
  },
  'pagination-with-ellipses': {
    fields: [
      {
        label: 'Current page',
        kind: 'range',
        min: 1,
        max: 18,
        initial: 9,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A print archive has eighteen pages of public posters.',
    shade: 'rust',
    guide: 'Confirm the first and last page are never duplicated and the dots cannot be selected.',
  },
  'overflow-actions-in-a-toolbar': {
    fields: [
      {
        label: 'Toolbar',
        kind: 'choice',
        choices: ['Compact', 'Wide'],
        initial: 'Compact',
      },
      {
        label: 'More open',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Last action',
        kind: 'choice',
        choices: ['None', 'Crop', 'Adjust', 'Rotate', 'Export'],
        initial: 'None',
      },
    ],
    caption: 'A photo editor has four actions but the phone toolbar can display only two.',
    shade: 'sky',
    guide:
      'Verify each action can be reached once in both layouts and that choosing an option closes the disclosure.',
  },
  'step-indicators-for-multi-page-tasks': {
    fields: [
      {
        label: 'Stage',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A club membership form has four pages and a final review.',
    shade: 'sage',
    guide:
      'At the first and last steps check the boundary controls. Returning should update the indicator.',
  },
  'nested-disclosure-navigation': {
    fields: [
      {
        label: 'Branch',
        kind: 'choice',
        choices: ['Breakfast', 'Supper', 'Closed'],
        initial: 'Breakfast',
      },
      {
        label: 'Recipe',
        kind: 'choice',
        choices: ['Toast', 'Porridge', 'Stew', 'Soup'],
        initial: 'Toast',
      },
    ],
    caption: 'A collection of recipes is organised into breakfast and supper groups.',
    shade: 'gold',
    guide:
      'Tab through the closed menu. Hidden child actions must be skipped while the chosen dish stays visible.',
    variation: ['Supper', 'Soup'],
  },
  'bottom-navigation-labels': {
    fields: [
      {
        label: 'Labels',
        kind: 'choice',
        choices: ['All', 'Selected'],
        initial: 'All',
      },
      {
        label: 'Page',
        kind: 'choice',
        choices: ['Routes', 'Tickets', 'Alerts'],
        initial: 'Routes',
      },
    ],
    caption: 'A transit companion puts routes, tickets and alerts under the map.',
    shade: 'plum',
    guide:
      'Test the smallest width with all labels visible. Check each control still has a usable accessible name when labels are hidden.',
  },
  'previous-and-next-links-with-context': {
    fields: [
      {
        label: 'Lesson',
        kind: 'choice',
        choices: ['Warp threads', 'First knot', 'Weave rows', 'Trim ends'],
        initial: 'Warp threads',
      },
      {
        label: 'Show names',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A weaving course ends every tutorial with its neighbouring project names.',
    shade: 'dusk',
    guide:
      'Verify each label matches the destination heading after activation, including the first and last page.',
  },
  'radio-cards-for-a-single-choice': {
    fields: [
      {
        label: 'Paper',
        kind: 'choice',
        choices: ['Matte', 'Glossy'],
        initial: 'Matte',
      },
    ],
    caption: 'A photographer offers prints on either matte or glossy paper.',
    shade: 'sea',
    guide: 'Ensure the entire card is clickable and exactly one finish stays selected.',
  },
  'mixed-checkbox-states': {
    fields: [
      {
        label: 'Notes',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Sketches',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'References',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'An editor chooses which notes to include in a handout.',
    shade: 'rust',
    guide:
      'Test none, one and all selected. The parent should respond correctly when changed by keyboard.',
  },
  'quantity-steppers-with-limits': {
    fields: [
      {
        label: 'Bicycles',
        kind: 'range',
        min: 0,
        max: 5,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A bike rack holds at most five guest bicycles.',
    shade: 'sky',
    guide:
      'Check that the quantity never drops below zero or exceeds capacity after repeated clicks.',
  },
  'filter-chips-with-removal': {
    fields: [
      {
        label: 'Local',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Open',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Step free',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A craft directory can show local, open and accessible studios.',
    shade: 'sage',
    guide:
      'Verify each removal broadens or preserves the result set and the final list matches the unfiltered records.',
  },
  'segmented-view-selectors': {
    fields: [
      {
        label: 'View',
        kind: 'choice',
        choices: ['Tiles', 'List'],
        initial: 'Tiles',
      },
    ],
    caption: 'A playlist can be scanned as cover tiles or read as track names.',
    shade: 'gold',
    guide: 'Switch repeatedly and check that the same three albums stay in the same order.',
  },
  'switches-with-an-immediate-effect': {
    fields: [
      {
        label: 'Mark silence',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A sound recorder can highlight pauses in its waveform.',
    shade: 'plum',
    guide:
      'Operate the switch with Space. The state, the label beside it and highlighted gaps should agree.',
  },
  'rating-controls-with-named-levels': {
    fields: [
      {
        label: 'Heat',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A recipe tester reports how spicy a curry tastes.',
    shade: 'dusk',
    guide: 'Check that the label matches the level and each choice can be made without a pointer.',
  },
  'swatches-with-readable-names': {
    fields: [
      {
        label: 'Glaze',
        kind: 'choice',
        choices: ['Lagoon', 'Petrol', 'Spruce'],
        initial: 'Lagoon',
      },
    ],
    caption: 'A ceramics studio offers a vase in three glazes with closely related colours.',
    shade: 'berry',
    guide:
      'Use the keyboard and listen for the colour names. Ensure the selected item has an indicator beyond hue.',
  },
  'sortable-column-headings': {
    fields: [
      {
        label: 'Sort by',
        kind: 'choice',
        choices: ['Days', 'Crop'],
        initial: 'Days',
      },
      {
        label: 'Reverse',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A seed bank sorts packets by crop name or days until germination.',
    shade: 'rust',
    guide: 'Use both sort directions. Each crop must keep its original number of days.',
  },
  'row-headers-that-stay-in-view': {
    fields: [
      {
        label: 'Pin station names',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A small radio schedule shows several stations across five time slots.',
    shade: 'sky',
    guide:
      'Check the last time slot with the first column pinned. Station names must not overlap its text.',
  },
  'inline-expansion-for-row-details': {
    fields: [
      {
        label: 'Open speaker',
        kind: 'choice',
        choices: ['Nila', 'Omar', 'Lee', 'None'],
        initial: 'Nila',
      },
    ],
    caption: 'An organiser checks the equipment needs of a guest speaker.',
    shade: 'sage',
    guide: 'Collapse the current speaker with Enter. The focus should remain on that same name.',
  },
  'summary-rows-with-filtered-totals': {
    fields: [
      {
        label: 'Branch',
        kind: 'choice',
        choices: ['All', 'East', 'West'],
        initial: 'All',
      },
    ],
    caption: 'A book drive counts donated titles by drop-off location.',
    shade: 'gold',
    guide:
      'Add the numbers on screen by hand. The subtotal must match and the overall count must stay constant.',
  },
  'comparing-only-different-features': {
    fields: [
      {
        label: 'Only differences',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Second model',
        kind: 'choice',
        choices: ['Travel', 'Studio'],
        initial: 'Travel',
      },
    ],
    caption: 'Two camera bodies share a lens mount and resolution but differ in weight.',
    shade: 'plum',
    guide:
      'Choose matching options. The empty view should say the models match and offer a return to all rows.',
  },
  'grouping-activity-by-date': {
    fields: [
      {
        label: 'Group by day',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Newest day first',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A garden log shows two jobs from Monday and one from Tuesday.',
    shade: 'dusk',
    guide: 'Check that each job appears once and that its day remains clear in both modes.',
  },
  'row-striping-for-long-scans': {
    fields: [
      {
        label: 'Stripes',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Lane',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A weekend results sheet connects lane numbers with names and times.',
    shade: 'berry',
    guide:
      'Scan across the highlighted lane. The selection should be distinguishable on odd and even rows.',
  },
  'showing-unknown-values-honestly': {
    fields: [
      {
        label: 'Station',
        kind: 'choice',
        choices: ['Reporting', 'No signal', 'Under repair'],
        initial: 'Reporting',
      },
      {
        label: 'Rain',
        kind: 'range',
        min: 0,
        max: 10,
        initial: 0,
        step: 1,
        suffix: 'mm',
      },
    ],
    caption: 'A rain gauge can report a dry day, lose its signal or be offline for repairs.',
    shade: 'sea',
    guide: 'Check that zero remains numeric and a missing report does not count as a dry day.',
  },
  'zero-baselines-for-bars': {
    fields: [
      {
        label: 'Baseline',
        kind: 'choice',
        choices: ['Zero', 'Cropped'],
        initial: 'Zero',
      },
      {
        label: 'Sunday',
        kind: 'range',
        min: 96,
        max: 110,
        initial: 103,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A bookshop sold 98 copies on Saturday and 103 on Sunday.',
    shade: 'sky',
    guide:
      'Compare the printed difference with the visual impression. The extra five books should be clear without exaggeration.',
  },
  'direct-labels-on-a-line-chart': {
    fields: [
      {
        label: 'Labels',
        kind: 'choice',
        choices: ['At end', 'Legend'],
        initial: 'At end',
      },
    ],
    caption: 'Two cycle routes have different arrival counts over a morning.',
    shade: 'sage',
    guide: 'Read the chart without colour. Each line should have a recognisable pattern and label.',
  },
  'part-to-whole-strips': {
    fields: [
      {
        label: 'Forest',
        kind: 'range',
        min: 0,
        max: 80,
        initial: 55,
        step: 5,
        suffix: 'ha',
      },
      {
        label: 'Ponds',
        kind: 'range',
        min: 5,
        max: 20,
        initial: 10,
        step: 5,
        suffix: 'ha',
      },
    ],
    caption: 'A nature reserve allocates 100 hectares to trees, pasture and ponds.',
    shade: 'gold',
    guide: 'At the limit one region can have zero area. The legend should still include its value.',
  },
  'inline-sparklines': {
    fields: [
      {
        label: 'History',
        kind: 'choice',
        choices: ['Recovered', 'Steady climb', 'Decline'],
        initial: 'Recovered',
      },
    ],
    caption: 'An operator compares pump output after a sudden drop and after a steady climb.',
    shade: 'plum',
    guide:
      'Confirm the printed value always equals the last plotted reading and every sample uses the same scale.',
  },
  'range-bands-for-uncertain-estimates': {
    fields: [
      {
        label: 'Expected guests',
        kind: 'range',
        min: 100,
        max: 300,
        initial: 200,
        step: 10,
        suffix: '',
      },
      {
        label: 'Margin',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 40,
        step: 10,
        suffix: '',
      },
    ],
    caption: 'A craft fair estimates attendance using a central count and a planning margin.',
    shade: 'dusk',
    guide:
      'At zero margin the centre marker should still be visible. Confirm the printed bounds agree with the band.',
  },
  'small-multiples-on-a-shared-scale': {
    fields: [
      {
        label: 'Scale',
        kind: 'choice',
        choices: ['Shared', 'Independent'],
        initial: 'Shared',
      },
    ],
    caption: 'A library compares hourly visits at two branches with very different traffic.',
    shade: 'berry',
    guide:
      'Confirm 20 visits have the same height in either chart when the shared scale is selected.',
  },
  'dot-plots-for-close-comparisons': {
    fields: [
      {
        label: 'Screen B',
        kind: 'range',
        min: 80,
        max: 100,
        initial: 94,
        step: 1,
        suffix: '%',
      },
    ],
    caption: 'Two screens in a prototype have similar task completion scores.',
    shade: 'sea',
    guide: 'Set the values equal. Both dots should line up vertically on the shared scale.',
  },
  'accessible-chart-summaries': {
    fields: [
      {
        label: 'Market',
        kind: 'choice',
        choices: ['Square', 'River'],
        initial: 'Square',
      },
      {
        label: 'Show data',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A bakery compares loaves sold on three market days.',
    shade: 'rust',
    guide:
      'Read only the text version. It should give the market, busiest day and total without the drawing.',
  },
  'progress-with-an-unknown-total': {
    fields: [
      {
        label: 'Total known',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Copied',
        kind: 'range',
        min: 0,
        max: 20,
        initial: 7,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'An importer discovers a set of photographs before copying each one.',
    shade: 'sage',
    guide:
      'Test discovery, zero completed and all files complete. No percentage should appear before discovery finishes.',
  },
  'save-status-that-follows-edits': {
    fields: [
      {
        label: 'Current version',
        kind: 'range',
        min: 3,
        max: 7,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Confirmed',
        kind: 'range',
        min: 0,
        max: 4,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Sending',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A note has reached version four while a delayed reply refers to version three.',
    shade: 'gold',
    guide: 'Return an older confirmation after a newer edit. The note must stay marked as changed.',
    variation: [4, 4, false],
  },
  'inline-validation-with-correction': {
    fields: [
      {
        label: 'Code',
        kind: 'text',
        initial: '043',
      },
      {
        label: 'Attempted',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A parcel locker needs a four-digit collection number.',
    shade: 'plum',
    guide:
      'Test letters and a leading zero. Preserve the typed value and show one clear correction.',
    variation: ['043', true],
  },
  'notification-count-badges': {
    fields: [
      {
        label: 'Unread',
        kind: 'range',
        min: 0,
        max: 180,
        initial: 105,
        step: 1,
        suffix: '',
      },
      {
        label: 'Inbox open',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A team inbox is shown on a narrow task bar.',
    shade: 'dusk',
    guide:
      'Check zero, the limit and one above it. Confirm the accessible name matches the exact count.',
    variation: [105, true],
  },
  'multi-stage-file-status': {
    fields: [
      {
        label: 'State',
        kind: 'choice',
        choices: ['Processing', 'Failed', 'Ready', 'Uploading'],
        initial: 'Processing',
      },
    ],
    caption: 'A film club adds a clip and waits for a captioned preview.',
    shade: 'berry',
    guide: 'Check every stage. A successful transfer must never be labelled as a published clip.',
    variation: ['Failed'],
  },
  'scoped-service-notices': {
    fields: [
      {
        label: 'Sharing available',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Draft edited',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A photo desk can edit pictures locally while its sharing service is paused.',
    shade: 'sea',
    guide:
      'Check that a local action works during the interruption and the notice disappears when sharing returns.',
  },
  'reconnecting-without-hiding-work': {
    fields: [
      {
        label: 'Connection',
        kind: 'choice',
        choices: ['Offline', 'Reconnecting', 'Waiting for data', 'Fresh'],
        initial: 'Offline',
      },
    ],
    caption: 'A platform sign temporarily loses updates from the station.',
    shade: 'rust',
    guide:
      'Verify stale data remains labelled until a new snapshot arrives, including after a failed reconnect.',
  },
  'task-completion-receipts': {
    fields: [
      {
        label: 'Response',
        kind: 'choice',
        choices: ['Accepted', 'Pending'],
        initial: 'Accepted',
      },
      {
        label: 'Details',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A neighbourhood repair team acknowledges a broken streetlight report.',
    shade: 'sky',
    guide:
      'Check that the pending state never displays a reference and confirmation survives opening its details.',
  },
  'unit-price-comparisons': {
    fields: [
      {
        label: 'Large bag price',
        kind: 'range',
        min: 6,
        max: 20,
        initial: 10,
        step: 1,
        suffix: '',
      },
      {
        label: 'Large bag weight',
        kind: 'range',
        min: 400,
        max: 700,
        initial: 500,
        step: 50,
        suffix: 'g',
      },
    ],
    caption: 'A grocer puts a 250 gram coffee bag beside a larger one.',
    shade: 'gold',
    guide: 'Set the larger bag to double the weight and price. The unit prices should tie.',
  },
  'variant-availability-grids': {
    fields: [
      {
        label: 'Colour',
        kind: 'choice',
        choices: ['Navy', 'Yellow'],
        initial: 'Navy',
      },
      {
        label: 'Size',
        kind: 'choice',
        choices: ['M', 'S', 'L', 'None'],
        initial: 'M',
      },
    ],
    caption: 'A raincoat comes in two colours, but the yellow run has no medium left.',
    shade: 'plum',
    guide:
      'Check every colour and size. No unavailable combination should reach the selection summary.',
  },
  'honest-sale-price-presentation': {
    fields: [
      {
        label: 'Reference price',
        kind: 'range',
        min: 20,
        max: 60,
        initial: 48,
        step: 2,
        suffix: '',
      },
      {
        label: 'Reference known',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A lantern has a current price of 36 credits and an optional previous price.',
    shade: 'dusk',
    guide:
      'Verify the crossed-out amount and savings agree. With no reference price show only the current price.',
  },
  'billing-period-comparisons': {
    fields: [
      {
        label: 'Period',
        kind: 'choice',
        choices: ['Annual', 'Monthly'],
        initial: 'Annual',
      },
    ],
    caption: 'A drawing tool offers a 12-credit monthly plan or a year for 108 credits.',
    shade: 'berry',
    guide:
      'Check the annual option by multiplying the equivalent by twelve. The full charge must remain visible.',
  },
  'tiered-quantity-pricing': {
    fields: [
      {
        label: 'Badges',
        kind: 'range',
        min: 1,
        max: 20,
        initial: 10,
        step: 1,
        suffix: '',
      },
      {
        label: 'Pricing',
        kind: 'choice',
        choices: ['Volume', 'Graduated'],
        initial: 'Volume',
      },
    ],
    caption: 'A badge maker charges three credits per badge and two after a ten-badge threshold.',
    shade: 'sea',
    guide: 'At ten units, volume pricing should total 20 and graduated pricing should total 29.',
  },
  'purchase-breakdowns': {
    fields: [
      {
        label: 'Frame',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Voucher',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Delivery',
        kind: 'choice',
        choices: ['Pickup', 'Post', 'Unknown'],
        initial: 'Pickup',
      },
    ],
    caption: 'A poster order includes a framing option, a studio voucher and delivery.',
    shade: 'rust',
    guide:
      'Sum the visible adjustments by hand and check that a pending fee never creates a final total.',
    variation: [true, true, 'Unknown'],
  },
  'bundle-contents-previews': {
    fields: [
      {
        label: 'Kit count',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 1,
        step: 1,
        suffix: '',
      },
      {
        label: 'Extra pouch',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A sketch kit contains two pencils and a pad. A pouch is sold separately.',
    shade: 'sky',
    guide:
      'Compare the quantities with the selected kit count and verify that a separate pouch is added only once.',
    variation: [2, true],
  },
  'delivery-estimate-windows': {
    fields: [
      {
        label: 'Packing days',
        kind: 'range',
        min: 0,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Service',
        kind: 'choice',
        choices: ['Standard', 'Express'],
        initial: 'Standard',
      },
    ],
    caption: 'A ceramics maker packs a bowl after firing, then hands it to a courier.',
    shade: 'sage',
    guide:
      'Confirm a longer packing time moves both dates by the same amount. The latest day cannot precede the first.',
  },
  'resizable-split-panes': {
    fields: [
      {
        label: 'Inbox width',
        kind: 'range',
        min: 25,
        max: 55,
        initial: 35,
        step: 5,
        suffix: '%',
      },
      {
        label: 'Layout',
        kind: 'choice',
        choices: ['Side by side', 'Stacked'],
        initial: 'Side by side',
      },
    ],
    caption: 'A mail client shows an inbox beside a message about a delayed rehearsal.',
    shade: 'plum',
    guide: 'Test the extreme positions with arrow keys. The sender and message must stay readable.',
  },
  'contextual-property-inspectors': {
    fields: [
      {
        label: 'Object',
        kind: 'choice',
        choices: ['Title', 'Circle'],
        initial: 'Title',
      },
      {
        label: 'Size',
        kind: 'range',
        min: 16,
        max: 34,
        initial: 24,
        step: 2,
        suffix: 'px',
      },
      {
        label: 'Colour',
        kind: 'choice',
        choices: ['Brown', 'Blue'],
        initial: 'Brown',
      },
    ],
    caption: 'An invitation designer edits a circle and a title on the same card.',
    shade: 'dusk',
    guide:
      'Change each property and switch back. The first edit should remain intact and affect only its target.',
  },
  'a-master-list-with-a-detail-view': {
    fields: [
      {
        label: 'Selection',
        kind: 'choice',
        choices: ['A17', 'B34', 'D09', 'None'],
        initial: 'A17',
      },
    ],
    caption: 'A reading room selects manuscripts from a short accession list.',
    shade: 'berry',
    guide:
      'Compare the heading, shelf number and selected row. No stale details should remain after deselection.',
    variation: ['B34'],
  },
  'persistent-tool-selection': {
    fields: [
      {
        label: 'Tool',
        kind: 'choice',
        choices: ['Brush', 'Eraser'],
        initial: 'Brush',
      },
      {
        label: 'Painted',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A pattern maker switches between marking and removing one sample tile.',
    shade: 'sea',
    guide:
      'Verify the last selected tool stays active until another is chosen and the result is reversible.',
  },
  'collapsible-navigation-rails': {
    fields: [
      {
        label: 'Expanded',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Area',
        kind: 'choice',
        choices: ['Notes', 'Starred', 'Bin'],
        initial: 'Notes',
      },
    ],
    caption: 'A note editor needs room for the paragraph being edited on a small laptop.',
    shade: 'rust',
    guide:
      'Compare both modes using keyboard and screen reader. No destination should disappear or change name.',
  },
  'responsive-tool-palettes': {
    fields: [
      {
        label: 'Position',
        kind: 'choice',
        choices: ['Top', 'Left'],
        initial: 'Top',
      },
      {
        label: 'Shape',
        kind: 'choice',
        choices: ['Square', 'Dot', 'Line'],
        initial: 'Square',
      },
    ],
    caption: 'A diagram board switches between a left rail and a compact header.',
    shade: 'sky',
    guide: 'Move focus through the toolbar in both orientations. Each tool should appear once.',
  },
  'pinned-context-during-long-edits': {
    fields: [
      {
        label: 'Pin record',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Work',
        kind: 'choice',
        choices: ['Bridge', 'Mill'],
        initial: 'Bridge',
      },
    ],
    caption: 'A conservator reviews a long list of notes for one painting.',
    shade: 'sage',
    guide:
      'Scroll to the last note by keyboard. Its text must remain visible under the pinned header.',
  },
  'focus-mode-for-writing': {
    fields: [
      {
        label: 'Focus mode',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Verse',
        kind: 'text',
        initial: 'Fog gathers at the river bend',
      },
    ],
    caption: 'A short poem is being edited beside a word tally and revision note.',
    shade: 'gold',
    guide:
      'Toggle several times. The text, including a deliberately blank draft, must be preserved.',
  },
  'route-diagrams-with-transfer-points': {
    fields: [
      {
        label: 'Line',
        kind: 'choice',
        choices: ['Coast', 'Forest'],
        initial: 'Coast',
      },
    ],
    caption: 'A tram visitor needs to change between two lines at Birch Square.',
    shade: 'dusk',
    guide:
      'Trace a trip between different lines. The interchange and stop order should agree with the text.',
  },
  'a-labelled-floor-plan': {
    fields: [
      {
        label: 'Room',
        kind: 'choice',
        choices: ['Studio', 'Office', 'Kiln'],
        initial: 'Studio',
      },
    ],
    caption: 'A visitor chooses a workshop room in a community building.',
    shade: 'berry',
    guide:
      'Check that no room number appears twice and every choice highlights the right side of the drawing.',
  },
  'direction-of-flow-in-diagrams': {
    fields: [
      {
        label: 'Action',
        kind: 'choice',
        choices: ['Borrow', 'Return'],
        initial: 'Borrow',
      },
    ],
    caption: 'A lending desk draws the direction a book moves when borrowed or returned.',
    shade: 'sea',
    guide:
      'Check both states with the graphic hidden. The sentence should name the correct sender and receiver.',
  },
  'hierarchy-trees-with-collapsed-branches': {
    fields: [
      {
        label: 'Orchestra',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Strings',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'An orchestra chart divides strings into two smaller sections.',
    shade: 'rust',
    guide: 'Collapsed branches should leave no hidden controls in the tab order.',
  },
  'clustered-points-on-a-small-map': {
    fields: [
      {
        label: 'Zoom',
        kind: 'choice',
        choices: ['District', 'Block'],
        initial: 'District',
      },
    ],
    caption: 'A map shows three bakeries on one block and a cafe across a river.',
    shade: 'sky',
    guide: 'Both levels must account for four businesses without counting the cluster twice.',
  },
  'radial-scales-with-labelled-ticks': {
    fields: [
      {
        label: 'Speed',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 60,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'A pottery wheel has a speed dial running from zero to one hundred.',
    shade: 'sage',
    guide:
      'The pointer must be vertical at halfway and point to the endpoint marks at both limits.',
  },
  'timeline-intervals-and-overlaps': {
    fields: [
      {
        label: 'Second start',
        kind: 'range',
        min: 8,
        max: 14,
        initial: 11,
        step: 1,
        suffix: '',
      },
      {
        label: 'Duration',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 2,
        step: 1,
        suffix: 'h',
      },
    ],
    caption: 'A rehearsal room has a booking from 10 to 12 and a second booking that can move.',
    shade: 'gold',
    guide: 'Starting at noon must be allowed. Moving it to 11 should give one hour of overlap.',
  },
  'legends-for-proportional-symbols': {
    fields: [
      {
        label: 'Second grove',
        kind: 'range',
        min: 25,
        max: 225,
        initial: 100,
        step: 25,
        suffix: '',
      },
    ],
    caption: 'A tree survey uses bubbles to compare two neighbourhoods.',
    shade: 'plum',
    guide:
      'At four times the count the second diameter should double. Equal counts should give equal circles.',
  },
  'skip-repeated-navigation': {
    fields: [
      {
        label: 'Categories',
        kind: 'range',
        min: 3,
        max: 6,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Details',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A radio archive has several categories before the first recording.',
    shade: 'sage',
    guide:
      'The first Tab after the jump reaches the recording. Shift and Tab can still reach categories.',
  },
  'roving-focus-in-a-toolbar': {
    fields: [
      {
        label: 'Applied',
        kind: 'choice',
        choices: ['Normal', 'Italic', 'Bold', 'Caps'],
        initial: 'Normal',
      },
      {
        label: 'Last tool',
        kind: 'choice',
        choices: ['Normal', 'Italic', 'Bold', 'Caps'],
        initial: 'Normal',
      },
    ],
    caption: 'A poster editor puts four type tools over its headline.',
    shade: 'gold',
    guide: 'Only one button is in the Tab order even after moving focus with the mouse.',
    variation: ['Italic', 'Italic'],
  },
  'escape-to-close-a-popup': {
    fields: [
      {
        label: 'Guide visible',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A print shop offers a short paper size guide beside the order.',
    shade: 'plum',
    guide:
      'Escape inside the open guide closes only that guide. Escape again is free for the parent window.',
  },
  'returning-focus-after-a-dialog': {
    fields: [
      {
        label: 'Selected proof',
        kind: 'choice',
        choices: ['North', 'South'],
        initial: 'North',
      },
    ],
    caption: 'A print queue previews either of two proof sheets in one window.',
    shade: 'dusk',
    guide: 'Closing with both the button and Escape should return to the chosen proof sheet.',
  },
  'scoped-keyboard-shortcuts': {
    fields: [
      {
        label: 'Shortcut enabled',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Flagged',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A casting assistant flags a take with the letter F and also writes a note.',
    shade: 'berry',
    guide: 'The clip changes only when the clip itself has focus and shortcuts are enabled.',
  },
  'keyboard-movement-in-a-grid': {
    fields: [
      {
        label: 'Planted bed',
        kind: 'range',
        min: 1,
        max: 9,
        initial: 5,
        step: 1,
        suffix: '',
      },
      {
        label: 'Starting bed',
        kind: 'range',
        min: 1,
        max: 9,
        initial: 5,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A gardener selects one of nine beds for a new seedling.',
    shade: 'sea',
    guide: 'From the right edge, Right stays put. Down moves exactly one row if possible.',
  },
  'enter-and-multiline-messages': {
    fields: [
      {
        label: 'Writing mode',
        kind: 'choice',
        choices: ['Quick reply', 'Postcard'],
        initial: 'Quick reply',
      },
      {
        label: 'Preview sent',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A language exchange has a quick reply and a longer postcard mode.',
    shade: 'rust',
    guide:
      'A quick reply submits once. A postcard keeps its newline until the send button is used.',
  },
  'focus-after-removing-an-item': {
    fields: [
      {
        label: 'News',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Waves',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Orchard',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A listener removes podcasts from a short queue.',
    shade: 'sky',
    guide: 'Every removal leaves focus on an available row or the restore action.',
  },
  'form-errors-with-jump-links': {
    fields: [
      {
        label: 'Team',
        kind: 'text',
        initial: '',
      },
      {
        label: 'Contact',
        kind: 'text',
        initial: '',
      },
    ],
    caption: 'A volunteer form needs a team name and a contact person.',
    shade: 'gold',
    guide: 'Both links should focus the named input. Whitespace alone must keep the error visible.',
  },
  'conditional-follow-up-questions': {
    fields: [
      {
        label: 'Handover',
        kind: 'choice',
        choices: ['Collection', 'Delivery'],
        initial: 'Collection',
      },
      {
        label: 'Shelf',
        kind: 'text',
        initial: 'B7',
      },
    ],
    caption: 'A kiln studio asks for a shelf number only when a pot is left for collection.',
    shade: 'plum',
    guide: 'Delivery must exclude the shelf even if a number was previously entered.',
  },
  'counters-for-a-text-limit': {
    fields: [
      {
        label: 'Label length',
        kind: 'range',
        min: 8,
        max: 36,
        initial: 20,
        step: 1,
        suffix: '',
      },
      {
        label: 'Painting label',
        kind: 'text',
        initial: 'Evening by the river',
      },
    ],
    caption: 'A gallery accepts short labels for miniature paintings.',
    shade: 'dusk',
    guide: 'A single combined emoji should count once and long text should stay editable.',
  },
  'review-answers-before-submission': {
    fields: [
      {
        label: 'Page',
        kind: 'choice',
        choices: ['Review', 'Credit', 'Finish'],
        initial: 'Review',
      },
      {
        label: 'Credit',
        kind: 'text',
        initial: 'M. Liao',
      },
      {
        label: 'Finish',
        kind: 'choice',
        choices: ['Oak', 'Black'],
        initial: 'Oak',
      },
    ],
    caption: 'An artist reviews the credit line and frame finish for an exhibition.',
    shade: 'berry',
    guide:
      'Editing one answer leaves the other intact and returns the keyboard to the correct row.',
  },
  'flexible-reference-number-entry': {
    fields: [
      {
        label: 'Ticket',
        kind: 'text',
        initial: '00-42 18',
      },
    ],
    caption: 'A coat check desk issues a six digit ticket printed in pairs.',
    shade: 'sea',
    guide:
      'All digit groups should keep leading zeros. A letter must be reported instead of silently discarded.',
  },
  'personal-names-without-forced-splitting': {
    fields: [
      {
        label: 'Full name',
        kind: 'text',
        initial: 'Ayu',
      },
      {
        label: 'Display as',
        kind: 'text',
        initial: '',
      },
    ],
    caption: 'A literary festival prints a badge and a smaller table card.',
    shade: 'rust',
    guide: 'One-word names should work. Clearing the display preference returns to the full name.',
  },
  'form-progress-that-accounts-for-branching': {
    fields: [
      {
        label: 'Power',
        kind: 'choice',
        choices: ['Needed', 'None', 'Undecided'],
        initial: 'Needed',
      },
      {
        label: 'Section',
        kind: 'choice',
        choices: ['Contact', 'Stall', 'Review'],
        initial: 'Contact',
      },
    ],
    caption: 'A craft fair adds a power request section for one kind of stall.',
    shade: 'sky',
    guide:
      'The review section must be last, and the total must include the power form only when requested.',
  },
  'repeatable-form-sections': {
    fields: [
      {
        label: 'Second player',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'First name',
        kind: 'text',
        initial: 'Ravi',
      },
      {
        label: 'Partner name',
        kind: 'text',
        initial: 'Noa',
      },
    ],
    caption: 'An orchestra registers a player and an optional stand partner.',
    shade: 'sage',
    guide:
      'Hiding the second player keeps the first player untouched and removes the hidden player from the total.',
  },
  'first-task-from-an-empty-screen': {
    fields: [
      {
        label: 'First sighting',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Bird',
        kind: 'choice',
        choices: ['Robin', 'Swift', 'Sparrow'],
        initial: 'Robin',
      },
    ],
    caption: 'A bird watcher opens a brand new field notebook.',
    shade: 'plum',
    guide: 'The first action should create exactly one entry and remove introductory instructions.',
  },
  'a-removable-sample-workspace': {
    fields: [
      {
        label: 'Sample blocks',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Extra personal block',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A quilt planner opens with two practice blocks and one personal square.',
    shade: 'dusk',
    guide: 'The personal square and any added block must stay in place during sample removal.',
  },
  'ask-for-permission-in-context': {
    fields: [
      {
        label: 'Stage',
        kind: 'choice',
        choices: ['Start', 'Explain', 'Manual', 'Scan'],
        initial: 'Start',
      },
    ],
    caption: 'A seed library can read a packet label or accept its printed number.',
    shade: 'berry',
    guide:
      'The first screen must work without camera access. Declining still leaves a working manual route.',
    variation: ['Explain'],
  },
  'optional-onboarding-checklists': {
    fields: [
      {
        label: 'Place set',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Date set',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Poster uploaded',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A neighbourhood book swap needs a location and a date. A poster is optional.',
    shade: 'sea',
    guide:
      'The swap should be ready as soon as location and date are set, regardless of poster status.',
    variation: [true, true, false],
  },
  'resume-a-partially-completed-setup': {
    fields: [
      {
        label: 'Shop saved',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Range saved',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Pickup saved',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'An independent shop sets up a weekend stall over several visits.',
    shade: 'rust',
    guide:
      'With every section complete the next action becomes a review. A missing first section takes priority.',
  },
  'feature-hints-that-retire-themselves': {
    fields: [
      {
        label: 'Show hint',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Pinned',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'An editor suggests pinning a frequently opened score.',
    shade: 'sky',
    guide:
      'The first-use tip should stay dismissed when the score is unpinned. Manual help should remain available.',
  },
  'guest-access-before-registration': {
    fields: [
      {
        label: 'Stage',
        kind: 'choice',
        choices: ['Guest', 'Save request', 'Saved'],
        initial: 'Guest',
      },
      {
        label: 'Greeting',
        kind: 'text',
        initial: 'See you by the sea',
      },
    ],
    caption: 'A postcard maker offers a guest design before saving to a shared shelf.',
    shade: 'sage',
    guide:
      'The greeting stays visible throughout. A guest should understand what will happen to the draft.',
    variation: ['Save request', 'See you by the sea'],
  },
  'choosing-notification-frequency': {
    fields: [
      {
        label: 'Delivery',
        kind: 'choice',
        choices: ['Each post', 'Daily', 'Weekly', 'Off'],
        initial: 'Each post',
      },
      {
        label: 'Monday posts',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Other days active',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A community garden posts updates on Monday, Tuesday and Friday.',
    shade: 'gold',
    guide:
      'A day with several posts produces one daily message. A week without posts produces none.',
  },
  'undo-an-accidental-archive': {
    fields: [
      {
        label: 'Archived',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A travel writer archives the middle itinerary from a short reading list.',
    shade: 'dusk',
    guide: 'The guide should return between the other routes exactly once.',
  },
  'explicit-confirmation-for-a-destructive-action': {
    fields: [
      {
        label: 'Stage',
        kind: 'choice',
        choices: ['Ready', 'Review', 'Removed'],
        initial: 'Ready',
      },
      {
        label: 'Seats',
        kind: 'range',
        min: 10,
        max: 80,
        initial: 32,
        step: 2,
        suffix: '',
      },
    ],
    caption: 'A planner wants to remove an old seating chart while keeping the guest list.',
    shade: 'berry',
    guide: 'Cancel should keep every seat. Completing the example must preserve the guest list.',
    variation: ['Review', 32],
  },
  'warning-about-an-unsaved-draft': {
    fields: [
      {
        label: 'Draft',
        kind: 'text',
        initial: 'June notes revised',
      },
      {
        label: 'Screen',
        kind: 'choice',
        choices: ['Editor', 'Confirm', 'Calendar'],
        initial: 'Editor',
      },
    ],
    caption: 'A newsletter editor heads to the calendar with a revised subject line.',
    shade: 'sea',
    guide: 'A saved draft leaves without a warning. Staying must retain the exact edit.',
    variation: ['June notes revised', 'Confirm'],
  },
  'retry-just-the-failed-items': {
    fields: [
      {
        label: 'Cover retried',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Retry succeeds',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'Three zine spreads are exported and only the cover fails on the first attempt.',
    shade: 'rust',
    guide: 'The successful pages should stay at one attempt and the cover should be present once.',
  },
  'correcting-a-failed-optimistic-update': {
    fields: [
      {
        label: 'Response',
        kind: 'choice',
        choices: ['Pending', 'Rejected', 'Accepted', 'Idle'],
        initial: 'Pending',
      },
    ],
    caption: 'A visitor adds an exhibit to a personal tour while reception is poor.',
    shade: 'sky',
    guide:
      'Rejection restores the previous count and announces the unsaved exhibit. Acceptance adds exactly one.',
    variation: ['Rejected'],
  },
  'restore-a-previous-version': {
    fields: [
      {
        label: 'Revision',
        kind: 'choice',
        choices: ['Monday', 'Tuesday', 'Wednesday'],
        initial: 'Monday',
      },
      {
        label: 'Restore as new',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A theatre restores yesterday’s curtain time to a programme.',
    shade: 'sage',
    guide: 'Restoring an earlier line should leave the current version accessible in history.',
  },
  'grace-period-before-a-session-ends': {
    fields: [
      {
        label: 'Seconds to expiry',
        kind: 'range',
        min: 0,
        max: 120,
        initial: 25,
        step: 5,
        suffix: '',
      },
      {
        label: 'Extension confirmed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A volunteer entering a garden inventory is interrupted near the end of a session.',
    shade: 'gold',
    guide: 'The warning appears near expiry. At zero an expired session requires a fresh sign-in.',
  },
  'resolving-conflicting-edits': {
    fields: [
      {
        label: 'Keep',
        kind: 'choice',
        choices: ['Both', 'My edit', 'Their edit'],
        initial: 'Both',
      },
    ],
    caption: 'Two guides edit the same walking tour directions after a path closes.',
    shade: 'plum',
    guide:
      'The final preview must clearly show which instruction would be saved and leave the source drafts visible.',
  },
  'suggest-a-spelling-correction': {
    fields: [
      {
        label: 'Query',
        kind: 'text',
        initial: 'helmt',
      },
    ],
    caption: 'A climber searches an equipment list with a common typo.',
    shade: 'berry',
    guide:
      'An exact match should have no correction prompt. Distant queries should receive no invented correction.',
  },
  'synonyms-for-everyday-search-terms': {
    fields: [
      {
        label: 'Search',
        kind: 'text',
        initial: 'eggplant',
      },
      {
        label: 'Use local names',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A market lists aubergines under one regional spelling.',
    shade: 'sea',
    guide:
      'Both words in an alias pair should return the same item, and plant alone should not match eggplant.',
  },
  'facet-counts-before-filtering': {
    fields: [
      {
        label: 'Case required',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Family',
        kind: 'choice',
        choices: ['All', 'Keys', 'Strings', 'Wind'],
        initial: 'All',
      },
    ],
    caption: 'A lending library filters instruments by family and whether a case is included.',
    shade: 'rust',
    guide: 'Every count must equal the number of rows visible after that family is chosen.',
  },
  'highlighting-the-matched-passage': {
    fields: [
      {
        label: 'Find in transcript',
        kind: 'text',
        initial: 'lantern',
      },
    ],
    caption: 'A local historian searches a long oral history transcript.',
    shade: 'sky',
    guide:
      'The result should include the original capitalisation and never interpret typed HTML as markup.',
  },
  'recovering-from-an-empty-search': {
    fields: [
      {
        label: 'Shade',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Power',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A camper wants a lakeside tent pitch with electricity and shade.',
    shade: 'sage',
    guide:
      'The suggested count should match the recovered list, with the remaining filter still active.',
  },
  'keeping-a-search-on-the-way-back': {
    fields: [
      {
        label: 'Region',
        kind: 'choice',
        choices: ['Coast', 'Hills'],
        initial: 'Coast',
      },
      {
        label: 'View',
        kind: 'choice',
        choices: ['List', 'Detail'],
        initial: 'List',
      },
      {
        label: 'Stamp',
        kind: 'choice',
        choices: ['Heron', 'Crane'],
        initial: 'Heron',
      },
    ],
    caption: 'A collector checks a stamp while browsing a filtered catalogue.',
    shade: 'gold',
    guide:
      'The region and the marked result should survive the round trip without an extra history entry.',
  },
  'search-within-a-chosen-area': {
    fields: [
      {
        label: 'Scope',
        kind: 'choice',
        choices: ['Scenery', 'Costumes', 'All folders'],
        initial: 'Scenery',
      },
      {
        label: 'Term',
        kind: 'text',
        initial: 'velvet',
      },
    ],
    caption: 'A stage designer searches across costumes, scenery and the entire theatre archive.',
    shade: 'plum',
    guide: 'The broader search should include the previous results and show their source folders.',
  },
  'recent-searches-with-private-controls': {
    fields: [
      {
        label: 'Remember',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'History',
        kind: 'choice',
        choices: ['Previous', 'New query', 'Clear'],
        initial: 'Previous',
      },
      {
        label: 'Next search',
        kind: 'text',
        initial: 'basil',
      },
    ],
    caption: 'A public seed catalogue offers a short list of previous searches.',
    shade: 'dusk',
    guide: 'Clearing removes earlier terms. With remembering off, a new query leaves no new entry.',
    variation: [true, 'Clear', 'basil'],
  },
  'alternative-text-that-fits-the-context': {
    fields: [
      {
        label: 'Role',
        kind: 'choice',
        choices: ['Instruction', 'Decoration', 'Action'],
        initial: 'Instruction',
      },
      {
        label: 'Simulate sending',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A paper plane drawing appears in three parts of a letter writing app.',
    shade: 'sea',
    guide:
      'The decorative version should disappear from the accessibility tree. The action must have a useful name.',
  },
  'text-transcripts-for-recorded-speech': {
    fields: [
      {
        label: 'Playhead',
        kind: 'range',
        min: 0,
        max: 14,
        initial: 6,
        step: 1,
        suffix: 's',
      },
      {
        label: 'Full transcript',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A short sound walk includes a guide, a bell and an answer.',
    shade: 'rust',
    guide:
      'The highlighted line should match the chosen time and include the bell as a meaningful cue.',
  },
  'text-zoom-and-reflow': {
    fields: [
      {
        label: 'Text size',
        kind: 'range',
        min: 100,
        max: 200,
        initial: 125,
        step: 25,
        suffix: '%',
      },
      {
        label: 'Ticket width',
        kind: 'range',
        min: 190,
        max: 440,
        initial: 390,
        step: 10,
        suffix: 'px',
      },
    ],
    caption: 'A repair counter displays the service, expected time and collection number.',
    shade: 'sky',
    guide: 'No part of the collection number or description should be hidden at double size.',
  },
  'visible-labels-for-voice-input': {
    fields: [
      {
        label: 'Book',
        kind: 'choice',
        choices: ['Wild Clay', 'The Narrows'],
        initial: 'Wild Clay',
      },
    ],
    caption: 'A book list has two Reserve buttons that need different spoken targets.',
    shade: 'sage',
    guide: 'Both accessible names begin with Reserve and include a different book title.',
  },
  'live-announcements-without-interruption': {
    fields: [
      {
        label: 'Include reference copies',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A library patron includes or excludes reference copies in a shelf search.',
    shade: 'gold',
    guide:
      'Focus should stay on the checkbox. A screen reader should announce just the updated count.',
  },
  'reading-order-in-rearranged-layouts': {
    fields: [
      {
        label: 'Arrangement',
        kind: 'choice',
        choices: ['Columns', 'Stack'],
        initial: 'Columns',
      },
    ],
    caption: 'A makerspace lists three preparation steps for a printing workshop.',
    shade: 'plum',
    guide: 'The path remains paper, ink and proof in both layouts.',
  },
  'pause-automatically-changing-content': {
    fields: [
      {
        label: 'Clock tick',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 1,
        step: 1,
        suffix: '',
      },
      {
        label: 'Paused',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Held notice',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A museum lobby rotates three programme notices on a simulated timer.',
    shade: 'dusk',
    guide:
      'While paused, clock ticks must leave the chosen notice unchanged. Next still moves forward.',
  },
  'distinguishable-link-destinations': {
    fields: [
      {
        label: 'Wording',
        kind: 'choice',
        choices: ['Specific', 'Generic'],
        initial: 'Specific',
      },
      {
        label: 'Links only',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A ceramics school offers a timetable, a tool list and a booking form.',
    shade: 'berry',
    guide: 'Each link should name a distinct destination even without the surrounding sentences.',
  },
  'an-alternative-to-dragging': {
    fields: [
      {
        label: 'Encore position',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A conductor changes the position of the encore in a four-piece rehearsal.',
    shade: 'rust',
    guide:
      'The other pieces should retain their relative order and the boundary buttons must stop at the edges.',
  },
  'one-finger-zoom-controls': {
    fields: [
      {
        label: 'Magnification',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 0.5,
        suffix: '×',
      },
    ],
    caption: 'A visitor magnifies the central detail of a mosaic tile.',
    shade: 'sky',
    guide:
      'The centre diamond should stay fixed and the upper zoom limit should disable further enlargement.',
  },
  'pointer-cancellation-before-activation': {
    fields: [
      {
        label: 'Cue count',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 0,
        step: 1,
        suffix: '',
      },
      {
        label: 'Pressed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A stage operator tests a cue button before a rehearsal.',
    shade: 'sage',
    guide:
      'The simulated cue count should change only on a completed activation, including keyboard activation.',
  },
  'touch-targets-beyond-the-icon': {
    fields: [
      {
        label: 'Target size',
        kind: 'range',
        min: 28,
        max: 60,
        initial: 44,
        step: 4,
        suffix: 'px',
      },
      {
        label: 'Transport',
        kind: 'choice',
        choices: ['Play', 'Pause', 'Stop'],
        initial: 'Play',
      },
    ],
    caption: 'A field recorder shows three small transport controls in a narrow strip.',
    shade: 'gold',
    guide:
      'The whole outlined button should activate its own action, including blank space around the icon.',
  },
  'actions-without-a-long-press': {
    fields: [
      {
        label: 'Menu open',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Saved',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A collector saves or shares a plant observation from a phone.',
    shade: 'plum',
    guide: 'No action depends on the length of a press. A chosen action closes the options.',
  },
  'safe-space-below-a-fixed-action': {
    fields: [
      {
        label: 'Bottom inset',
        kind: 'range',
        min: 0,
        max: 48,
        initial: 28,
        step: 4,
        suffix: 'px',
      },
      {
        label: 'Protect action',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A museum pass has a bottom action on phones with different gesture bars.',
    shade: 'dusk',
    guide: 'With protection turned on, the entire button stays above the shaded system region.',
  },
  'mobile-keyboard-clearance': {
    fields: [
      {
        label: 'Keyboard height',
        kind: 'range',
        min: 0,
        max: 140,
        initial: 80,
        step: 10,
        suffix: 'px',
      },
      {
        label: 'Layout',
        kind: 'choice',
        choices: ['Resize', 'Overlay'],
        initial: 'Resize',
      },
    ],
    caption: 'A courier updates a delivery instruction from a short phone screen.',
    shade: 'berry',
    guide:
      'The instruction and save action should stay above the keyboard even in the shortest preview.',
  },
  'swipe-alternatives-for-paging': {
    fields: [
      {
        label: 'Page',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A folding guide presents three diagrams for making a paper fan.',
    shade: 'sea',
    guide:
      'The buttons should stop at the first and last diagram and update the caption with the image.',
  },
  'button-labels-that-name-the-outcome': {
    fields: [
      {
        label: 'State',
        kind: 'choice',
        choices: ['Draft', 'Review', 'Scheduled'],
        initial: 'Draft',
      },
      {
        label: 'Recipients',
        kind: 'range',
        min: 10,
        max: 90,
        initial: 30,
        step: 10,
        suffix: '',
      },
    ],
    caption: 'An editor works through a newsletter draft, preview and delivery.',
    shade: 'sky',
    guide: 'Only the final delivery step should use language that promises sending.',
    variation: ['Review', 30],
  },
  'error-messages-that-point-to-a-fix': {
    fields: [
      {
        label: 'Problem',
        kind: 'choice',
        choices: ['Large file', 'Wrong format', 'Connection', 'Unknown'],
        initial: 'Large file',
      },
    ],
    caption: 'A museum uploads a photograph to its digital archive.',
    shade: 'sage',
    guide:
      'Size errors should give a limit. A connection problem should keep the file and suggest retrying.',
  },
  'purpose-statements-for-personal-fields': {
    fields: [
      {
        label: 'Contact',
        kind: 'choice',
        choices: ['Driver call', 'Text update', 'No contact'],
        initial: 'Driver call',
      },
    ],
    caption: 'A delivery service offers a driver call or an optional text update.',
    shade: 'gold',
    guide:
      'Only selected contact methods should ask for a number. The purpose must match the choice.',
    variation: ['Text update'],
  },
  'front-loading-distinguishing-words': {
    fields: [
      {
        label: 'Order',
        kind: 'choice',
        choices: ['Shared phrase first', 'Quarter first'],
        initial: 'Shared phrase first',
      },
      {
        label: 'Characters shown',
        kind: 'range',
        min: 8,
        max: 35,
        initial: 18,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A team browses quarterly progress reports in a narrow document picker.',
    shade: 'plum',
    guide: 'The quarter should still identify every report at the shortest setting.',
  },
  'status-copy-for-delayed-work': {
    fields: [
      {
        label: 'Runner',
        kind: 'choice',
        choices: ['Local', 'Background'],
        initial: 'Local',
      },
      {
        label: 'Stage',
        kind: 'choice',
        choices: ['Rendering', 'Queued', 'Ready'],
        initial: 'Rendering',
      },
    ],
    caption: 'A sound studio prepares a rehearsal recording for a client.',
    shade: 'dusk',
    guide:
      'A local render must warn that leaving interrupts it. A completed job must point to the result.',
  },
  'clear-choices-without-double-negatives': {
    fields: [
      {
        label: 'Old opt out',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A newsletter reader decides whether to receive a weekend edition.',
    shade: 'berry',
    guide: 'When the original opt-out is on, the positive subscription checkbox should be off.',
  },
  'explaining-unfamiliar-abbreviations': {
    fields: [
      {
        label: 'Term',
        kind: 'choice',
        choices: ['DPI', 'CMYK', 'SVG'],
        initial: 'DPI',
      },
    ],
    caption: 'A print shop asks first-time customers for a digital artwork file.',
    shade: 'sea',
    guide: 'A reader who opens just this page should understand what the abbreviation changes.',
  },
  'specific-date-and-time-promises': {
    fields: [
      {
        label: 'City',
        kind: 'choice',
        choices: ['London', 'Delhi', 'Tokyo', 'Honolulu'],
        initial: 'London',
      },
    ],
    caption: 'A remote film club closes its audience vote at one shared instant.',
    shade: 'rust',
    guide: 'The displayed local day may change. The underlying closing instant must stay fixed.',
  },
  'detect-ambiguous-numeric-dates': {
    fields: [
      {
        label: 'First number',
        kind: 'range',
        min: 1,
        max: 31,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Second number',
        kind: 'range',
        min: 1,
        max: 31,
        initial: 7,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A class enrolment arrives as two numbers and the year 2028.',
    shade: 'sage',
    guide:
      'Impossible months should be rejected. The same day and month should result in a single interpretation.',
  },
  'nights-versus-calendar-days': {
    fields: [
      {
        label: 'Arrival',
        kind: 'range',
        min: 1,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Departure',
        kind: 'range',
        min: 1,
        max: 7,
        initial: 5,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A canal hostel quotes a short stay in May at 30 credits per night.',
    shade: 'gold',
    guide:
      'Next-day departure should cost one night. Same-day or earlier departure should request a later date.',
  },
  'unavailable-days-with-explanations': {
    fields: [
      {
        label: 'Friday closed',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Requested day',
        kind: 'choice',
        choices: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        initial: 'Mon',
      },
    ],
    caption: 'A pottery school is closed on Monday and fully booked on Wednesday.',
    shade: 'plum',
    guide:
      'Unavailable dates must have a visible reason and should never produce a valid booking summary.',
    variation: [true, 'Fri'],
  },
  'month-end-recurrence-previews': {
    fields: [
      {
        label: 'Requested day',
        kind: 'range',
        min: 28,
        max: 31,
        initial: 31,
        step: 1,
        suffix: '',
      },
      {
        label: 'Rule',
        kind: 'choice',
        choices: ['Last available', 'Skip month'],
        initial: 'Last available',
      },
      {
        label: 'Year',
        kind: 'choice',
        choices: ['2028', '2027'],
        initial: '2028',
      },
    ],
    caption: 'A drawing club plans monthly sketch exchanges from January through May.',
    shade: 'dusk',
    guide:
      'March should return to the 31st even after a shorter February. Check February in a leap year.',
    variation: [31, 'Skip month', '2028'],
  },
  'default-calendar-week-start': {
    fields: [
      {
        label: 'Week begins',
        kind: 'choice',
        choices: ['Monday', 'Sunday', 'Saturday'],
        initial: 'Monday',
      },
      {
        label: 'Rehearsal',
        kind: 'range',
        min: 1,
        max: 30,
        initial: 12,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A club shares its June 2027 rehearsal schedule across regions.',
    shade: 'berry',
    guide:
      'June 1 should stay under Tuesday. The highlighted date must retain its number and weekday.',
  },
  'scheduling-with-preparation-time': {
    fields: [
      {
        label: 'Current hour',
        kind: 'range',
        min: 9,
        max: 17,
        initial: 12,
        step: 1,
        suffix: '',
      },
      {
        label: 'Preparation',
        kind: 'range',
        min: 15,
        max: 120,
        initial: 75,
        step: 15,
        suffix: 'min',
      },
    ],
    caption: 'A florist needs time to wrap an order before a collection appointment.',
    shade: 'sea',
    guide:
      'A slot exactly on the cutoff should remain possible. After the last slot suggest another day.',
  },
  'editing-one-occurrence-or-a-series': {
    fields: [
      {
        label: 'Apply to',
        kind: 'choice',
        choices: ['This date', 'This and later', 'All dates'],
        initial: 'This date',
      },
      {
        label: 'Selected week',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A campus knitting group moves one session from four to five o’clock.',
    shade: 'rust',
    guide:
      'A future-only edit should leave earlier meetings unchanged and include the selected date.',
  },
  'expired-booking-holds': {
    fields: [
      {
        label: 'Seconds elapsed',
        kind: 'range',
        min: 0,
        max: 620,
        initial: 599,
        step: 1,
        suffix: '',
      },
      {
        label: 'Current availability',
        kind: 'choice',
        choices: ['Free', 'Taken'],
        initial: 'Free',
      },
    ],
    caption: 'A small cinema holds seat C7 for ten minutes while a customer decides.',
    shade: 'sky',
    guide:
      'At zero the page should stop claiming the seat is held and offer a fresh availability check.',
  },
  'presence-that-grows-stale': {
    fields: [
      {
        label: 'Last signal',
        kind: 'range',
        min: 0,
        max: 60,
        initial: 2,
        step: 1,
        suffix: 'min',
      },
      {
        label: 'Connected',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A shared comic board receives an update from an illustrator and then goes quiet.',
    shade: 'gold',
    guide:
      'The label should become less certain as time passes and explicitly report stale information offline.',
  },
  'showing-who-can-see-a-shared-link': {
    fields: [
      {
        label: 'Audience',
        kind: 'choice',
        choices: ['Invite only', 'Studio', 'Anyone with link'],
        initial: 'Invite only',
      },
      {
        label: 'Permission',
        kind: 'choice',
        choices: ['View', 'Comment'],
        initial: 'View',
      },
    ],
    caption: 'A photographer sends a contact sheet to one editor or to a wider group.',
    shade: 'plum',
    guide: 'A forwarded restricted link should never grant a stranger access in the preview.',
  },
  'tracking-resolved-conversations': {
    fields: [
      {
        label: 'Resolved',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Show closed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'An exhibition team settles a question about the wall label.',
    shade: 'dusk',
    guide: 'The reply should stay attached to the question throughout all three states.',
  },
  'notifications-that-group-related-activity': {
    fields: [
      {
        label: 'Cover edits',
        kind: 'range',
        min: 1,
        max: 6,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Group related',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A magazine editor receives several changes to a cover and one direct review request.',
    shade: 'berry',
    guide:
      'The direct request must remain separate and the summary count should match its expanded history.',
    variation: [4, false],
  },
  'a-clear-editing-handoff': {
    fields: [
      {
        label: 'Control',
        kind: 'choice',
        choices: ['Imani', 'Requested', 'You', 'Expired'],
        initial: 'Imani',
      },
    ],
    caption: 'Two announcers share a single live event rundown.',
    shade: 'sea',
    guide:
      'A pending request must leave the document read-only until ownership is actually granted.',
  },
  'mentions-with-matching-names': {
    fields: [
      {
        label: 'Recipient',
        kind: 'choice',
        choices: ['Sound', 'Lighting'],
        initial: 'Sound',
      },
    ],
    caption: 'A production assistant wants Alex from lighting instead of Alex from sound.',
    shade: 'rust',
    guide:
      'Only the selected member identifier should appear in the recipient preview even when labels match.',
  },
  'unread-markers-in-a-busy-feed': {
    fields: [
      {
        label: 'Read through',
        kind: 'range',
        min: 0,
        max: 5,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A stage crew checks five rehearsal updates after a break.',
    shade: 'sky',
    guide:
      'The divider should appear only before the first unread entry, and disappear once all are read.',
  },
  'meaningful-change-histories': {
    fields: [
      {
        label: 'Change',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A festival team revises the meeting gate and opening time several times.',
    shade: 'sage',
    guide: 'The reversal should be a new history entry with its own actor and timestamp.',
  },
  'writing-a-neutral-usability-task': {
    fields: [
      {
        label: 'Task',
        kind: 'choice',
        choices: ['Opening hours', 'Change pickup', 'Find receipt'],
        initial: 'Opening hours',
      },
      {
        label: 'Show observer notes',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A researcher wants to see whether visitors can find Saturday opening hours.',
    shade: 'plum',
    guide:
      'The participant should hear the desired outcome without being handed a menu name or button label.',
    variation: ['Opening hours', true],
  },
  'first-click-testing': {
    fields: [
      {
        label: 'Recorded first click',
        kind: 'choice',
        choices: ['None', 'Profile', 'Orders', 'Support'],
        initial: 'None',
      },
    ],
    caption: 'A customer wants to change the address on an order already placed.',
    shade: 'dusk',
    guide:
      'A second click should not overwrite the first response. Distinguish a promising start from completion.',
  },
  'tree-testing-a-navigation-structure': {
    fields: [
      {
        label: 'Branch',
        kind: 'choice',
        choices: ['Start', 'Spaces', 'Events', 'Members'],
        initial: 'Start',
      },
      {
        label: 'Selection',
        kind: 'choice',
        choices: ['None', 'First', 'Second'],
        initial: 'None',
      },
    ],
    caption: 'A volunteer must locate the booking calendar for a community hall.',
    shade: 'berry',
    guide:
      'The participant should be able to backtrack, and the result should identify the selected destination.',
  },
  'card-sorting-agreements': {
    fields: [
      {
        label: 'Renew with Loans',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 6,
        step: 1,
        suffix: '',
      },
      {
        label: 'Renew with Events',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A library compares where people place Renew alongside Loans or Events.',
    shade: 'sea',
    guide:
      'If nobody paired two cards the agreement should be zero. Full agreement should be 100 percent.',
  },
  'task-success-with-and-without-help': {
    fields: [
      {
        label: 'Independent',
        kind: 'range',
        min: 1,
        max: 10,
        initial: 5,
        step: 1,
        suffix: '',
      },
      {
        label: 'Assisted',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Unfinished',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A local council tests its meeting-room booking form with a small group.',
    shade: 'rust',
    guide:
      'Each participant must count once. Moving assisted finishes up should change the denominator as well.',
  },
  'typical-time-on-task': {
    fields: [
      {
        label: 'Last session',
        kind: 'range',
        min: 32,
        max: 300,
        initial: 120,
        step: 4,
        suffix: 's',
      },
    ],
    caption: 'Five volunteers find a bus route, with one taking a long detour.',
    shade: 'sky',
    guide: 'The median of these five sorted times stays at 24 seconds. The mean should change.',
  },
  'prioritising-observed-usability-issues': {
    fields: [
      {
        label: 'Blocked out of ten',
        kind: 'range',
        min: 1,
        max: 10,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Label confusion',
        kind: 'range',
        min: 1,
        max: 10,
        initial: 8,
        step: 1,
        suffix: '',
      },
      {
        label: 'Workaround available',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A team compares a blocked form submission with a confusing button label.',
    shade: 'sage',
    guide: 'A blocker with no workaround should stay visible even when fewer people experience it.',
    variation: [2, 8, true],
  },
  'separating-observation-from-interpretation': {
    fields: [
      {
        label: 'Event',
        kind: 'choice',
        choices: ['Pause', 'Return', 'Repeated tap'],
        initial: 'Pause',
      },
    ],
    caption: 'A facilitator watches someone hesitate during a library search.',
    shade: 'gold',
    guide:
      'An independent reviewer should be able to verify the observation from the session without inferring intent.',
  },
  'native-disclosure-with-details-and-summary': {
    fields: [
      {
        label: 'Expanded',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A book bindery lists paper care instructions under a small label.',
    shade: 'sage',
    guide: 'The summary stays reachable and the content expands without moving focus away from it.',
  },
  'suggestions-with-a-datalist': {
    fields: [
      {
        label: 'Material',
        kind: 'text',
        initial: 'Linen',
      },
    ],
    caption: 'A tailor suggests common fabric names when recording a customer’s own material.',
    shade: 'gold',
    guide: 'Custom text should survive even when no browser suggestion appears.',
  },
  'meters-for-bounded-measurements': {
    fields: [
      {
        label: 'Ink',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 62,
        step: 2,
        suffix: '%',
      },
    ],
    caption: 'A studio checks the fill level of a refillable ink tank.',
    shade: 'plum',
    guide: 'The label and native value must agree at empty, full and both thresholds.',
    variation: [14],
  },
  'browser-constraint-validation': {
    fields: [
      {
        label: 'Quantity',
        kind: 'range',
        min: 6,
        max: 66,
        initial: 19,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A screen printer accepts orders from 12 to 60 shirts in packs of six.',
    shade: 'dusk',
    guide:
      'The browser should report the step mismatch for 19 and accept a multiple of six within bounds.',
  },
  'formdata-and-successful-controls': {
    fields: [
      {
        label: 'Include lanyard',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Paper field',
        kind: 'choice',
        choices: ['Read only', 'Disabled'],
        initial: 'Read only',
      },
    ],
    caption: 'A badge printer collects a batch name, a fixed paper code and an optional lanyard.',
    shade: 'berry',
    guide: 'An unchecked box should be absent. The paper code appears only when enabled and named.',
  },
  'machine-readable-dates-with-time': {
    fields: [
      {
        label: 'Event',
        kind: 'choice',
        choices: ['Open day', 'Demo start'],
        initial: 'Open day',
      },
    ],
    caption: 'An observatory lists a dated open day and a timed telescope demonstration.',
    shade: 'sea',
    guide:
      'The event should include its UTC offset. The all-day entry should contain a date alone.',
  },
  'native-calculated-output': {
    fields: [
      {
        label: 'Photo',
        kind: 'range',
        min: 10,
        max: 40,
        initial: 22,
        step: 1,
        suffix: 'cm',
      },
      {
        label: 'Mount',
        kind: 'range',
        min: 0,
        max: 10,
        initial: 4,
        step: 1,
        suffix: 'cm',
      },
    ],
    caption: 'A framer adds an equal mount on both sides of a photograph.',
    shade: 'rust',
    guide: 'One extra centimetre of mount adds two centimetres to the overall width.',
  },
  'disabling-a-group-with-fieldset': {
    fields: [
      {
        label: 'Gift wrap',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A craft seller offers gift wrapping with a ribbon and a note.',
    shade: 'sky',
    guide:
      'With wrapping off, the legend toggle stays usable while the remaining fields are skipped.',
  },
  'auto-fitting-css-grid-tracks': {
    fields: [
      {
        label: 'Minimum',
        kind: 'range',
        min: 86,
        max: 226,
        initial: 126,
        step: 10,
        suffix: 'px',
      },
      {
        label: 'Shelf',
        kind: 'range',
        min: 220,
        max: 660,
        initial: 510,
        step: 10,
        suffix: 'px',
      },
    ],
    caption: 'An organiser uses one grid for a shelf of six seed varieties.',
    shade: 'gold',
    guide:
      'Every seed packet stays within its container even if one preferred track is wider than the shelf.',
    variation: [86, 510],
  },
  'shared-row-alignment-with-subgrid': {
    fields: [
      {
        label: 'Use subgrid',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Long title',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A ticket desk compares standard and extended workshop passes.',
    shade: 'plum',
    guide: 'The two prices should begin on the same row even when just one title wraps.',
  },
  'logical-spacing-for-mirrored-layouts': {
    fields: [
      {
        label: 'Language',
        kind: 'choice',
        choices: ['English', 'Arabic'],
        initial: 'English',
      },
      {
        label: 'Inset',
        kind: 'range',
        min: 4,
        max: 36,
        initial: 16,
        step: 4,
        suffix: 'px',
      },
    ],
    caption: 'A transit alert appears in English and Arabic.',
    shade: 'dusk',
    guide:
      'The leading edge, alignment and padding should all change together while route 18 stays readable.',
  },
  'flex-children-that-can-shrink': {
    fields: [
      {
        label: 'Allow shrinking',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Available width',
        kind: 'range',
        min: 180,
        max: 460,
        initial: 320,
        step: 20,
        suffix: 'px',
      },
    ],
    caption: 'A download row holds a long filename and a fixed status icon.',
    shade: 'berry',
    guide: 'The corrected row should keep its status on screen and expose the complete name below.',
  },
  'fluid-type-with-css-clamp': {
    fields: [
      {
        label: 'Frame',
        kind: 'range',
        min: 160,
        max: 620,
        initial: 320,
        step: 20,
        suffix: 'px',
      },
      {
        label: 'Maximum',
        kind: 'range',
        min: 28,
        max: 62,
        initial: 42,
        step: 2,
        suffix: 'px',
      },
    ],
    caption: 'A theatre poster title follows the width of its poster frame.',
    shade: 'sea',
    guide:
      'Small frames should retain readable type. Large frames must respect the selected maximum.',
    variation: [160, 42],
  },
  'reserving-image-space-with-aspect-ratio': {
    fields: [
      {
        label: 'Reserve space',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Loaded',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A field guide loads an illustration above the species name.',
    shade: 'rust',
    guide:
      'When space is reserved the caption should stay in exactly the same position after loading.',
  },
  'sticky-footers-for-short-content': {
    fields: [
      {
        label: 'Activities',
        kind: 'range',
        min: 1,
        max: 10,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Kiosk height',
        kind: 'range',
        min: 175,
        max: 320,
        initial: 240,
        step: 5,
        suffix: 'px',
      },
    ],
    caption: 'A reading kiosk displays a short notice or a full activity schedule.',
    shade: 'sky',
    guide:
      'The footer sits at the bottom for a short list and follows the last activity for a long one.',
  },
  'css-text-wrapping-for-long-identifiers': {
    fields: [
      {
        label: 'Wrap',
        kind: 'choice',
        choices: ['Anywhere', 'Normal'],
        initial: 'Anywhere',
      },
      {
        label: 'Label width',
        kind: 'range',
        min: 160,
        max: 440,
        initial: 280,
        step: 20,
        suffix: 'px',
      },
    ],
    caption: 'A dispatch record displays a long parcel reference beside normal text.',
    shade: 'sage',
    guide:
      'The entire identifier must remain available without inserted spaces in the copied text.',
  },
  'easing-curves-for-movement': {
    fields: [
      {
        label: 'Curve',
        kind: 'choice',
        choices: ['ease-out', 'ease-in', 'ease-in-out'],
        initial: 'ease-out',
      },
      {
        label: 'Travel',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Duration',
        kind: 'range',
        min: 300,
        max: 1800,
        initial: 1000,
        step: 100,
        suffix: 'ms',
      },
    ],
    caption: 'Two delivery carts travel along equal tracks with different acceleration.',
    shade: 'plum',
    guide: 'Both carts must stop at the same point at the same time regardless of the curve.',
    variation: ['ease-out', true, 1000],
  },
  'staggered-entrance-without-a-long-wait': {
    fields: [
      {
        label: 'Offset',
        kind: 'range',
        min: 0,
        max: 150,
        initial: 70,
        step: 10,
        suffix: 'ms',
      },
      {
        label: 'Replay',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A station board reveals departures as a group.',
    shade: 'dusk',
    guide:
      'The last three rows should share the capped delay and all content should remain readable with motion reduced.',
  },
  'transform-origins-for-hinged-motion': {
    fields: [
      {
        label: 'Pivot',
        kind: 'choice',
        choices: ['Left', 'Centre'],
        initial: 'Left',
      },
      {
        label: 'Opening',
        kind: 'range',
        min: 0,
        max: 90,
        initial: 45,
        step: 5,
        suffix: '°',
      },
    ],
    caption: 'A floor plan shows how a door swings around a hinge.',
    shade: 'berry',
    guide: 'With the hinge selected, the marked left end must remain on the post at every angle.',
  },
  'animating-a-path-reveal': {
    fields: [
      {
        label: 'Complete',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 35,
        step: 5,
        suffix: '%',
      },
      {
        label: 'Duration',
        kind: 'range',
        min: 300,
        max: 1800,
        initial: 1100,
        step: 100,
        suffix: 'ms',
      },
    ],
    caption: 'A hiking app traces a winding ridge from the camp to the lookout.',
    shade: 'sea',
    guide:
      'At zero the base route is still visible. At 100 the accent reaches the lookout without a gap.',
  },
  'crossfading-persistent-layers': {
    fields: [
      {
        label: 'View',
        kind: 'choice',
        choices: ['Terrain', 'Streets'],
        initial: 'Terrain',
      },
      {
        label: 'Duration',
        kind: 'range',
        min: 150,
        max: 1200,
        initial: 450,
        step: 50,
        suffix: 'ms',
      },
    ],
    caption: 'A neighbourhood map switches between terrain and the street grid.',
    shade: 'rust',
    guide: 'The marked station stays in the same place and the frame never turns blank.',
  },
  'expanding-content-of-unknown-height': {
    fields: [
      {
        label: 'Expanded',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Note',
        kind: 'choice',
        choices: ['Short', 'Long'],
        initial: 'Short',
      },
    ],
    caption: 'A furniture listing reveals flexible assembly notes in two lengths.',
    shade: 'sky',
    guide:
      'Both versions should reveal the final line fully and collapse without leaving a blank gap.',
  },
  'animation-play-state-and-resuming': {
    fields: [
      {
        label: 'Playing',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Seconds per turn',
        kind: 'range',
        min: 2,
        max: 9,
        initial: 5,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A record sleeve preview rotates a small paper disc on demand.',
    shade: 'sage',
    guide:
      'Pausing should freeze the current angle. Resuming must continue from the held angle at the same speed setting.',
  },
  'seamless-looping-backgrounds': {
    fields: [
      {
        label: 'Shift',
        kind: 'choice',
        choices: ['Full tile', 'Partial tile'],
        initial: 'Full tile',
      },
      {
        label: 'Playing',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'An exhibit uses moving luggage-belt stripes to indicate direction.',
    shade: 'gold',
    guide:
      'The full tile should join cleanly. The partial tile should reveal a deliberate jump once per cycle.',
  },
  'scroll-snapping-for-a-horizontal-shelf': {
    fields: [
      {
        label: 'Alignment',
        kind: 'choice',
        choices: ['mandatory', 'proximity', 'none'],
        initial: 'mandatory',
      },
      {
        label: 'Start',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A tram guide presents one stop at a time in a narrow route strip.',
    shade: 'dusk',
    guide: 'Every stop must remain reachable with a keyboard, including the last one.',
  },
  'offset-targets-below-a-sticky-header': {
    fields: [
      {
        label: 'Reserve header',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Header',
        kind: 'range',
        min: 36,
        max: 70,
        initial: 48,
        step: 2,
        suffix: 'px',
      },
    ],
    caption: 'A field manual has a pinned title and a jump to the tools section.',
    shade: 'berry',
    guide: 'With the offset enabled the Tools heading should sit below the pinned title.',
  },
  'nested-scroll-containment': {
    fields: [
      {
        label: 'Boundary',
        kind: 'choice',
        choices: ['contain', 'auto'],
        initial: 'contain',
      },
    ],
    caption: 'A dashboard embeds a machine log inside a scrolling shift report.',
    shade: 'sea',
    guide: 'Contain should keep the outer report still when the wheel reaches an inner boundary.',
  },
  'scroll-progress-from-actual-dimensions': {
    fields: [
      {
        label: 'Steps',
        kind: 'range',
        min: 2,
        max: 12,
        initial: 8,
        step: 1,
        suffix: '',
      },
      {
        label: 'Progress',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 0,
        step: 1,
        suffix: '%',
      },
    ],
    caption: 'A long recipe displays a progress bar for its instructions.',
    shade: 'rust',
    guide: 'The bottom must show 100 percent, including when the content already fits in full.',
    variation: [8, 75],
  },
  'detecting-the-end-of-a-scrolling-list': {
    fields: [
      {
        label: 'Distance to bottom',
        kind: 'range',
        min: 0,
        max: 120,
        initial: 8,
        step: 2,
        suffix: 'px',
      },
      {
        label: 'Tolerance',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 4,
        step: 1,
        suffix: 'px',
      },
    ],
    caption: 'A club chat receives a message while a reader is checking an earlier post.',
    shade: 'sky',
    guide:
      'At the threshold the list follows the new post. Beyond it the current reading position remains unchanged.',
    variation: [2, 4],
  },
  'keeping-an-anchor-when-prepending-rows': {
    fields: [
      {
        label: 'Compensate',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Earlier rows',
        kind: 'range',
        min: 0,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A ledger loads previous transactions above a visible receipt.',
    shade: 'sage',
    guide:
      'With compensation, receipt 41 should stay at the same viewport position after new rows appear.',
  },
  'positioned-children-and-containing-blocks': {
    fields: [
      {
        label: 'Anchor',
        kind: 'choice',
        choices: ['Artwork', 'Card'],
        initial: 'Artwork',
      },
      {
        label: 'Offset',
        kind: 'range',
        min: 0,
        max: 24,
        initial: 8,
        step: 2,
        suffix: 'px',
      },
    ],
    caption: 'An auction card marks a sold print with a small badge.',
    shade: 'gold',
    guide:
      'The badge should track the artwork’s corner only when the image wrapper establishes the containing block.',
  },
  'stacking-contexts-for-overlapping-layers': {
    fields: [
      {
        label: 'First parcel',
        kind: 'choice',
        choices: ['Behind', 'In front'],
        initial: 'Behind',
      },
      {
        label: 'Label z-index',
        kind: 'range',
        min: 1,
        max: 999,
        initial: 99,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A packing label should appear above a second overlapping parcel.',
    shade: 'plum',
    guide: 'The label should stay below the sibling until the parent context changes position.',
  },
  'responsive-image-width-candidates': {
    fields: [
      {
        label: 'Slot',
        kind: 'range',
        min: 180,
        max: 720,
        initial: 360,
        step: 20,
        suffix: 'px',
      },
      {
        label: 'Density',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 2,
        step: 0.5,
        suffix: '×',
      },
    ],
    caption: 'A magazine offers four versions of its cover photo.',
    shade: 'berry',
    guide:
      'If no file meets the target the largest should be reported with a shortfall. A browser may choose differently.',
  },
  'art-direction-with-picture-sources': {
    fields: [
      {
        label: 'Preview',
        kind: 'range',
        min: 220,
        max: 600,
        initial: 440,
        step: 20,
        suffix: 'px',
      },
    ],
    caption:
      'A cycle festival banner shows two wheels and event lettering in wide and tall versions.',
    shade: 'sea',
    guide:
      'Both layouts should preserve the event name and the bicycle without stretching their shapes.',
    variation: [260],
  },
  'format-fallback-chains': {
    fields: [
      {
        label: 'AVIF supported',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'WebP supported',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A ceramics archive offers an AVIF, a WebP and a JPEG scan.',
    shade: 'rust',
    guide: 'Without either optional format, the JPEG fallback must still be chosen.',
  },
  'pixel-density-for-a-canvas': {
    fields: [
      {
        label: 'Device scale',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 2,
        step: 0.5,
        suffix: '×',
      },
      {
        label: 'Scale bitmap',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A compass needle is drawn on a small map canvas.',
    shade: 'sky',
    guide:
      'The compass must keep the same CSS size while its backing pixel count changes with density.',
  },
  'video-poster-and-playback-states': {
    fields: [
      {
        label: 'Event',
        kind: 'choice',
        choices: ['Poster', 'Waiting', 'Playing', 'Error'],
        initial: 'Poster',
      },
    ],
    caption: 'A surf lesson has a poster, a first frame and an unavailable state.',
    shade: 'sage',
    guide:
      'A failed load must offer a readable alternative. Starting playback removes the poster state.',
  },
  'user-controlled-animation-alternatives': {
    fields: [
      {
        label: 'Preference',
        kind: 'choice',
        choices: ['Reduce', 'Allow'],
        initial: 'Reduce',
      },
      {
        label: 'Pause',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A wind direction diagram can use a fixed arrow or a moving dash pattern.',
    shade: 'gold',
    guide:
      'The wind direction and label must remain clear in the static version. System motion settings still take precedence.',
  },
  'image-decoding-memory-estimates': {
    fields: [
      {
        label: 'Width',
        kind: 'range',
        min: 800,
        max: 4800,
        initial: 3200,
        step: 400,
        suffix: 'px',
      },
      {
        label: 'Slides ready',
        kind: 'range',
        min: 1,
        max: 8,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A portfolio viewer keeps several large photo slides ready at once.',
    shade: 'plum',
    guide:
      'Doubling both dimensions should multiply this pixel estimate by four. Halving slide count should halve it.',
  },
  'preserving-a-responsive-embed-ratio': {
    fields: [
      {
        label: 'Shape',
        kind: 'choice',
        choices: ['16 by 9', '4 by 3', '9 by 16'],
        initial: '16 by 9',
      },
      {
        label: 'Column',
        kind: 'range',
        min: 140,
        max: 360,
        initial: 260,
        step: 20,
        suffix: 'px',
      },
    ],
    caption: 'An online class alternates between widescreen slides and a tall tutorial.',
    shade: 'dusk',
    guide:
      'The entire frame must stay inside its column and the width to height ratio must stay constant.',
  },
  'stable-react-keys-during-reordering': {
    fields: [
      {
        label: 'Keys',
        kind: 'choice',
        choices: ['Record ID', 'Position'],
        initial: 'Record ID',
      },
      {
        label: 'Reverse order',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'Two instruments have separate handwritten repair notes.',
    shade: 'sea',
    guide:
      'With stable keys the changed note stays with the flute. Position keys demonstrate the mismatch.',
  },
  'resetting-a-form-with-a-react-key': {
    fields: [
      {
        label: 'Photo',
        kind: 'choice',
        choices: ['Pier', 'Cove'],
        initial: 'Pier',
      },
    ],
    caption: 'A practice editor writes a temporary caption for one of two images.',
    shade: 'rust',
    guide:
      'The temporary field starts fresh for every record change. Controls outside the keyed area stay in place.',
  },
  'functional-state-updates-in-a-batch': {
    fields: [
      {
        label: 'Strategy',
        kind: 'choice',
        choices: ['Updater', 'Snapshot'],
        initial: 'Updater',
      },
      {
        label: 'Stamps',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 0,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A stamp desk adds three stamps to a loyalty card in a single action.',
    shade: 'sky',
    guide:
      'A pack should increase a fresh counter by three with updaters and by one in the snapshot demonstration.',
  },
  'deriving-a-filtered-selection-during-render': {
    fields: [
      {
        label: 'Maximum runtime',
        kind: 'range',
        min: 15,
        max: 100,
        initial: 75,
        step: 5,
        suffix: 'min',
      },
      {
        label: 'Language',
        kind: 'choice',
        choices: ['All', 'Hindi', 'Spanish'],
        initial: 'All',
      },
    ],
    caption: 'A film festival filters screenings by duration and language.',
    shade: 'sage',
    guide:
      'An empty list must have a count and runtime of zero. Every change should update both together.',
  },
  'controlled-and-uncontrolled-text-inputs': {
    fields: [
      {
        label: 'Shared value',
        kind: 'text',
        initial: 'Moon Cafe',
      },
    ],
    caption: 'A sign painter compares a linked storefront title with an independent proof note.',
    shade: 'gold',
    guide:
      'Changing the shared value must update the linked field and leave the edited local draft alone.',
  },
  'mutually-exclusive-component-states': {
    fields: [
      {
        label: 'Status',
        kind: 'choice',
        choices: ['Idle', 'Sending', 'Failed', 'Sent'],
        initial: 'Idle',
      },
    ],
    caption: 'A library member requests a rare map from the archive.',
    shade: 'plum',
    guide:
      'A sent request cannot still offer a retry. The pending state should never display success.',
    variation: ['Failed'],
  },
  'immutable-edits-to-nested-records': {
    fields: [
      {
        label: 'Edit',
        kind: 'choice',
        choices: ['Beacon', 'Bridge'],
        initial: 'Beacon',
      },
      {
        label: 'New latitude',
        kind: 'range',
        min: 40,
        max: 56,
        initial: 51,
        step: 1,
        suffix: '°',
      },
    ],
    caption: 'A map maker edits the latitude of one landmark in a stored route.',
    shade: 'dusk',
    guide:
      'The original coordinates must stay unchanged. The untouched landmark should keep its object reference.',
  },
  'preserving-a-draft-across-hidden-panels': {
    fields: [
      {
        label: 'Strategy',
        kind: 'choice',
        choices: ['Keep mounted', 'Unmount'],
        initial: 'Keep mounted',
      },
      {
        label: 'Panel',
        kind: 'choice',
        choices: ['Notes', 'Schedule'],
        initial: 'Notes',
      },
    ],
    caption: 'A music teacher writes rehearsal notes while checking a room schedule.',
    shade: 'berry',
    guide:
      'A hidden panel should retain the note. An unmounted panel should return to its initial state.',
  },
  'handling-nested-clicks-with-delegation': {
    fields: [
      {
        label: 'Last bin',
        kind: 'choice',
        choices: ['Red', 'Green', 'Blue'],
        initial: 'Red',
      },
      {
        label: 'Origin',
        kind: 'choice',
        choices: ['Button', 'Symbol'],
        initial: 'Button',
      },
    ],
    caption: 'A tool crib records which return-bin button a volunteer pressed.',
    shade: 'rust',
    guide:
      'Both clicks must resolve to the same bin. Clicking empty space must leave the last selection unchanged.',
  },
  'capture-and-bubble-event-order': {
    fields: [
      {
        label: 'Stop at target',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Trace',
        kind: 'text',
        initial: '',
      },
    ],
    caption: 'A board records a click at the board, the tile and the tile action.',
    shade: 'sky',
    guide:
      'Board capture should occur first. Stopping the button event should remove only the later bubble entry.',
  },
  'preventing-native-form-navigation': {
    fields: [
      {
        label: 'Weight in kg',
        kind: 'text',
        initial: '3',
      },
      {
        label: 'Preview submitted state',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A farm stall converts a basket weight into a label without leaving the page.',
    shade: 'sage',
    guide:
      'Clicking and pressing Enter should give identical results without changing the URL. Invalid weights must stay unsubmitted.',
    variation: ['3', true],
  },
  'tracking-a-pointer-outside-its-handle': {
    fields: [
      {
        label: 'Capture',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Level',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 42,
        step: 1,
        suffix: '%',
      },
    ],
    caption: 'A desk mixer adjusts a channel level using a small draggable thumb.',
    shade: 'gold',
    guide:
      'Dragging beyond the ends clamps to the allowed values. Releasing the pointer stops adjustments.',
  },
  'composition-safe-text-events': {
    fields: [
      {
        label: 'Phase',
        kind: 'choice',
        choices: ['Composing', 'Committed'],
        initial: 'Composing',
      },
      {
        label: 'Key',
        kind: 'choice',
        choices: ['Enter', 'Letter'],
        initial: 'Enter',
      },
    ],
    caption: 'A vocabulary notebook adds the Japanese word for mountain after conversion.',
    shade: 'plum',
    guide:
      'The intermediate spelling must stay editable. Only a completed word may trigger the add command.',
  },
  'distinguishing-keyboard-repeat-events': {
    fields: [
      {
        label: 'Repeated events',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Command',
        kind: 'choice',
        choices: ['Toggle grid', 'Move right'],
        initial: 'Toggle grid',
      },
    ],
    caption: 'A tile editor moves the cursor repeatedly but toggles its grid once per press.',
    shade: 'dusk',
    guide:
      'A held toggle should change once. A directional command should accept all repeated presses.',
    variation: [4, 'Move right'],
  },
  'cleaning-up-event-listeners': {
    fields: [
      {
        label: 'Visits',
        kind: 'range',
        min: 1,
        max: 8,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Cleanup enabled',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Last panel open',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A dashboard opens a resize-aware chart panel several times.',
    shade: 'berry',
    guide:
      'After the previous panels close, one visible chart should receive exactly one callback. No listeners should remain when it also closes.',
    variation: [4, false, true],
  },
  'settling-asynchronous-responses-in-order': {
    fields: [
      {
        label: 'First duration',
        kind: 'range',
        min: 50,
        max: 800,
        initial: 600,
        step: 50,
        suffix: 'ms',
      },
      {
        label: 'Second duration',
        kind: 'range',
        min: 50,
        max: 800,
        initial: 150,
        step: 50,
        suffix: 'ms',
      },
      {
        label: 'Latest only',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A weather reader opens Port and then Hill fifty milliseconds later.',
    shade: 'sea',
    guide:
      'The guarded view must show Hill for either response order. A late Port response should have no effect.',
    variation: [600, 150, false],
  },
  'locale-aware-number-grouping': {
    fields: [
      {
        label: 'Locale',
        kind: 'choice',
        choices: ['en-IN', 'en-US', 'de-DE', 'fr-FR'],
        initial: 'en-IN',
      },
      {
        label: 'Millions',
        kind: 'range',
        min: 1,
        max: 20,
        initial: 12,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A city displays its sample population in several language settings.',
    shade: 'sky',
    guide:
      'Every locale must represent the same original number even when the separators and group sizes change.',
  },
  'displaying-currency-without-conversion': {
    fields: [
      {
        label: 'Currency',
        kind: 'choice',
        choices: ['JPY', 'EUR', 'USD', 'KWD'],
        initial: 'JPY',
      },
      {
        label: 'Locale',
        kind: 'choice',
        choices: ['en-US', 'ja-JP', 'fr-FR'],
        initial: 'en-US',
      },
    ],
    caption: 'A print catalogue previews how a sample price would appear in regional storefronts.',
    shade: 'sage',
    guide:
      'Changing the locale alone cannot change the underlying amount. Selecting a currency only demonstrates formatting.',
  },
  'plural-forms-beyond-one-and-many': {
    fields: [
      {
        label: 'Language',
        kind: 'choice',
        choices: ['Polish', 'English'],
        initial: 'Polish',
      },
      {
        label: 'Photos',
        kind: 'range',
        min: 0,
        max: 30,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A photo album needs a natural label for its current number of images.',
    shade: 'gold',
    guide:
      'Polish should show different forms at 2 and 5. English should use the same plural for both.',
  },
  'sorting-human-names-by-locale': {
    fields: [
      {
        label: 'Locale',
        kind: 'choice',
        choices: ['sv-SE', 'de-DE', 'en-GB'],
        initial: 'sv-SE',
      },
    ],
    caption: 'A music school sorts a small list of Swedish and German names.',
    shade: 'plum',
    guide:
      'All original names must remain present once. Compare the position of accented initials relative to Z.',
  },
  'localised-relative-times': {
    fields: [
      {
        label: 'Days from today',
        kind: 'range',
        min: -5,
        max: 5,
        initial: -1,
        step: 1,
        suffix: '',
      },
      {
        label: 'Locale',
        kind: 'choice',
        choices: ['en-GB', 'es-ES', 'hi-IN'],
        initial: 'en-GB',
      },
      {
        label: 'Automatic words',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'An exhibition board announces a show relative to its opening day.',
    shade: 'dusk',
    guide:
      'At zero an automatic label may say today. Negative offsets must describe the past in every locale.',
  },
  'natural-lists-in-translated-text': {
    fields: [
      {
        label: 'Locale',
        kind: 'choice',
        choices: ['en-US', 'es-ES', 'fr-FR'],
        initial: 'en-US',
      },
      {
        label: 'Stops',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Pick one',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A walking club presents stops on a route or a choice of alternatives.',
    shade: 'berry',
    guide:
      'One stop should have no extra separator. Switching to alternatives should change the connecting word.',
  },
  'building-styled-dates-from-parts': {
    fields: [
      {
        label: 'Locale',
        kind: 'choice',
        choices: ['en-US', 'en-GB', 'ja-JP'],
        initial: 'en-US',
      },
      {
        label: 'Emphasis',
        kind: 'choice',
        choices: ['day', 'month'],
        initial: 'day',
      },
    ],
    caption: 'A tour programme highlights the day on its printed ticket.',
    shade: 'sea',
    guide: 'The unstyled text must match the native formatter, including punctuation and spacing.',
  },
  'finding-word-boundaries-without-spaces': {
    fields: [
      {
        label: 'Caption',
        kind: 'choice',
        choices: ['Japanese', 'English'],
        initial: 'Japanese',
      },
      {
        label: 'Method',
        kind: 'choice',
        choices: ['Word aware', 'Spaces'],
        initial: 'Word aware',
      },
    ],
    caption: 'A reading app counts words in English and Japanese gallery captions.',
    shade: 'rust',
    guide:
      'Punctuation should not count as a word and the Japanese caption should not become one long token.',
  },
  'scaling-an-svg-with-viewbox': {
    fields: [
      {
        label: 'Width',
        kind: 'range',
        min: 120,
        max: 400,
        initial: 280,
        step: 20,
        suffix: 'px',
      },
      {
        label: 'Frame',
        kind: 'choice',
        choices: ['Whole', 'Detail'],
        initial: 'Whole',
      },
    ],
    caption: 'A weather station fits a sun and cloud mark into a wide or square sign.',
    shade: 'sage',
    guide:
      'The sun should stay circular at every width. The detail view crops the sign while preserving its geometry.',
    variation: [280, 'Detail'],
  },
  'cutouts-with-the-evenodd-fill-rule': {
    fields: [
      {
        label: 'Rule',
        kind: 'choice',
        choices: ['evenodd', 'nonzero'],
        initial: 'evenodd',
      },
      {
        label: 'Half width',
        kind: 'range',
        min: 10,
        max: 36,
        initial: 22,
        step: 2,
        suffix: '',
      },
    ],
    caption: 'A designer cuts a square opening in a printed ticket stamp.',
    shade: 'gold',
    guide:
      'With evenodd the striped background should show through the opening. Nonzero should fill both same-direction loops.',
  },
  'vector-clipping-regions': {
    fields: [
      {
        label: 'Window',
        kind: 'choice',
        choices: ['Round', 'Square'],
        initial: 'Round',
      },
      {
        label: 'Shift',
        kind: 'range',
        min: -40,
        max: 40,
        initial: 10,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'A train window frames passing hills without changing the landscape shapes.',
    shade: 'plum',
    guide: 'The window should stay put. Only the landscape inside it should move.',
  },
  'gradients-in-shared-coordinates': {
    fields: [
      {
        label: 'Units',
        kind: 'choice',
        choices: ['Shared', 'Per pane'],
        initial: 'Shared',
      },
      {
        label: 'End colour',
        kind: 'choice',
        choices: ['Teal', 'Violet'],
        initial: 'Teal',
      },
    ],
    caption: 'Four glass panels form one coloured station window.',
    shade: 'dusk',
    guide:
      'The shared gradient should continue across the gaps. The repeated gradient restarts its first colour in every panel.',
  },
  'reusing-svg-symbols': {
    fields: [
      {
        label: 'Flakes',
        kind: 'range',
        min: 1,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Ink',
        kind: 'choice',
        choices: ['Blue', 'Purple'],
        initial: 'Blue',
      },
    ],
    caption: 'A weather legend reuses one snowflake in a row of intensity markings.',
    shade: 'berry',
    guide:
      'Each additional instance must have identical geometry and stay inside the overall illustration.',
  },
  'non-scaling-strokes-for-zoomed-diagrams': {
    fields: [
      {
        label: 'Zoom',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 0.5,
        suffix: '×',
      },
      {
        label: 'Thickness',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 1,
        suffix: 'px',
      },
    ],
    caption: 'A hiking map shows a narrow trail through a zoomed valley.',
    shade: 'sea',
    guide: 'Only the second stroke should grow thicker when both coordinate systems are enlarged.',
  },
  'quadratic-b-zier-control-points': {
    fields: [
      {
        label: 'Control X',
        kind: 'range',
        min: 30,
        max: 250,
        initial: 140,
        step: 5,
        suffix: '',
      },
      {
        label: 'Control Y',
        kind: 'range',
        min: 10,
        max: 135,
        initial: 30,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'A path editor sketches an arch above a garden entrance.',
    shade: 'rust',
    guide:
      'Both ends should stay in place. The curve should generally stay inside the triangle made by the guides.',
  },
  'accessible-names-for-complex-svgs': {
    fields: [
      {
        label: 'Freshwater tanks',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 7,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'An aquarium diagram shows the proportions of fresh and salt water tanks.',
    shade: 'sky',
    guide:
      'The accessible name should identify the subject and the description should match both values after an update.',
  },
  'classifying-fetch-failures': {
    fields: [
      {
        label: 'Reply',
        kind: 'choice',
        choices: ['200 OK', '404', 'Network error', 'Invalid JSON', 'Cancelled'],
        initial: '200 OK',
      },
    ],
    caption: 'A harbour screen refreshes the morning boat schedule from a local response fixture.',
    shade: 'gold',
    guide:
      'A 404 must not be described as offline. A cancelled request should not display a failure banner.',
  },
  'cache-first-offline-assets': {
    fields: [
      {
        label: 'Stored map',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Network',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A visitor opens a previously saved park trail map with no mobile signal.',
    shade: 'plum',
    guide:
      'A stored copy should work with the network off. With no copy and no connection, report a local miss.',
  },
  'stale-while-revalidate-in-a-reader': {
    fields: [
      {
        label: 'Refresh',
        kind: 'choice',
        choices: ['New edition', 'Unchanged', 'Failed'],
        initial: 'New edition',
      },
    ],
    caption: 'An arts guide has yesterday’s programme and checks for a revised gallery time.',
    shade: 'dusk',
    guide:
      'A failed refresh must keep the previous programme with a saved-data label. A changed version should show the new time.',
  },
  'a-versioned-service-worker-handover': {
    fields: [
      {
        label: 'Worker',
        kind: 'choice',
        choices: ['Waiting', 'Installing', 'Current'],
        initial: 'Waiting',
      },
      {
        label: 'Draft dirty',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A recipe editor detects an update while a baker is halfway through writing notes.',
    shade: 'berry',
    guide:
      'An unsaved draft keeps the update pending. No refresh should be triggered when there is no waiting release.',
  },
  'persisting-an-offline-outbox': {
    fields: [
      {
        label: 'Confirmed',
        kind: 'range',
        min: 0,
        max: 3,
        initial: 1,
        step: 1,
        suffix: '',
      },
      {
        label: 'Reload page',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Persistent outbox',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A field survey captures three plant sightings during a walk without reception.',
    shade: 'sea',
    guide:
      'Only acknowledged sightings should be marked delivered. Reloading must preserve unconfirmed local entries.',
  },
  'connectivity-signals-versus-reachability': {
    fields: [
      {
        label: 'Browser hint',
        kind: 'choice',
        choices: ['Online', 'Offline'],
        initial: 'Online',
      },
      {
        label: 'Last check',
        kind: 'choice',
        choices: ['Timed out', 'Success', 'Not checked'],
        initial: 'Timed out',
      },
    ],
    caption: 'A reading room has local Wi-Fi but the catalogue may be temporarily unavailable.',
    shade: 'rust',
    guide:
      'A successful recent response should outweigh an old offline hint. An untested connection should remain unconfirmed.',
    variation: ['Online', 'Success'],
  },
  'resuming-a-partial-file-download': {
    fields: [
      {
        label: 'Saved bytes',
        kind: 'range',
        min: 100,
        max: 900,
        initial: 400,
        step: 100,
        suffix: '',
      },
      {
        label: 'Response',
        kind: 'choice',
        choices: ['Matching 206', 'Full 200', 'Wrong offset'],
        initial: 'Matching 206',
      },
    ],
    caption: 'A museum kiosk saves the first part of a 1,000-byte sample audio guide.',
    shade: 'sky',
    guide:
      'A valid partial reply begins at the saved byte count. A full response should replace the partial copy completely.',
  },
  'handling-storage-quota-limits': {
    fields: [
      {
        label: 'Free space',
        kind: 'range',
        min: 10,
        max: 200,
        initial: 70,
        step: 10,
        suffix: 'MB',
      },
      {
        label: 'Write rejected',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A student tries to store a 90 MB lecture pack alongside personal notes.',
    shade: 'sage',
    guide:
      'A failed write must never produce a saved badge. User notes should remain untouched in every state.',
  },
  'preloading-a-late-discovered-hero-asset': {
    fields: [
      {
        label: 'Preload',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Theme delay',
        kind: 'range',
        min: 50,
        max: 600,
        initial: 300,
        step: 50,
        suffix: 'ms',
      },
    ],
    caption: 'A magazine cover uses a background pattern discovered after the theme file.',
    shade: 'plum',
    guide:
      'The same image should download once and be used in both cases. Verify the simulated gain with a real trace.',
  },
  'matching-a-font-preload-to-its-request': {
    fields: [
      {
        label: 'Mode',
        kind: 'choice',
        choices: ['Anonymous', 'Missing attribute'],
        initial: 'Anonymous',
      },
      {
        label: 'Same URL',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A station sign preloads one WOFF2 file before the timetable styles arrive.',
    shade: 'dusk',
    guide:
      'Matching metadata should make the request eligible for reuse. A wrong path must be flagged before shipping.',
  },
  'choosing-a-preconnect-target': {
    fields: [
      {
        label: 'Discovery delay',
        kind: 'range',
        min: 0,
        max: 400,
        initial: 160,
        step: 20,
        suffix: 'ms',
      },
      {
        label: 'Setup',
        kind: 'range',
        min: 40,
        max: 240,
        initial: 140,
        step: 20,
        suffix: 'ms',
      },
      {
        label: 'Origin used',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'An authorised image host is first used a short time after the page begins loading.',
    shade: 'berry',
    guide:
      'The estimated saving should never exceed the setup time or the time before discovery. An unused connection should show no benefit.',
    variation: [160, 140, false],
  },
  'script-ordering-with-async-and-defer': {
    fields: [
      {
        label: 'Attribute',
        kind: 'choice',
        choices: ['async', 'defer'],
        initial: 'async',
      },
      {
        label: 'Base download',
        kind: 'range',
        min: 50,
        max: 500,
        initial: 300,
        step: 50,
        suffix: 'ms',
      },
      {
        label: 'Plugin download',
        kind: 'range',
        min: 50,
        max: 500,
        initial: 100,
        step: 50,
        suffix: 'ms',
      },
    ],
    caption: 'A gallery loads a small viewer plugin after a larger base library.',
    shade: 'sea',
    guide:
      'With defer, the base library must always run before the plugin. With async the faster plugin can arrive first.',
  },
  'loading-a-feature-only-when-opened': {
    fields: [
      {
        label: 'Separate module',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Opened editor',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A recipe reader has an optional 290 KiB diagram editor above a 95 KiB reading shell.',
    shade: 'rust',
    guide:
      'A reader who never edits should avoid the editor bytes. Once opened, the model should count the editor only once.',
  },
  'tracking-duplicate-resources-in-a-waterfall': {
    fields: [
      {
        label: 'Second URL',
        kind: 'choice',
        choices: ['Different suffix', 'Same path', 'Another file'],
        initial: 'Different suffix',
      },
      {
        label: 'Contents match',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A shop’s header and receipt panel request two identical logo files.',
    shade: 'sky',
    guide:
      'Matching requests should share the first copy. Different content must keep separate identities.',
    variation: ['Same path', true],
  },
  'font-loading-and-text-visibility': {
    fields: [
      {
        label: 'Display',
        kind: 'choice',
        choices: ['swap', 'block'],
        initial: 'swap',
      },
      {
        label: 'Phase',
        kind: 'choice',
        choices: ['Waiting', 'Loaded', 'Failed'],
        initial: 'Waiting',
      },
    ],
    caption: 'A theatre listing loads its display lettering on a slow connection.',
    shade: 'sage',
    guide:
      'The title must remain readable if the font fails. Check whether the final font changes the line break.',
  },
  'sharing-a-fresh-module-request': {
    fields: [
      {
        label: 'Callers',
        kind: 'range',
        min: 1,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Share promise',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Outcome',
        kind: 'choice',
        choices: ['Ready', 'Failed'],
        initial: 'Ready',
      },
    ],
    caption: 'A lesson opens a chart in a reading pane and a larger dialog at the same time.',
    shade: 'gold',
    guide:
      'Concurrent callers should share the same pending initialisation and a failed attempt should allow a later retry.',
    variation: [2, false, 'Ready'],
  },
  'returning-the-address-of-a-created-resource': {
    fields: [
      {
        label: 'Assigned ID',
        kind: 'range',
        min: 301,
        max: 360,
        initial: 317,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A library API files a new repair request and assigns a number.',
    shade: 'sage',
    guide:
      'The Location value and the next GET path must refer to the saved number, including when IDs skip a value.',
  },
  'head-requests-for-metadata': {
    fields: [
      {
        label: 'Method',
        kind: 'choice',
        choices: ['HEAD', 'GET'],
        initial: 'HEAD',
      },
      {
        label: 'Guide size',
        kind: 'range',
        min: 1,
        max: 16,
        initial: 5,
        step: 1,
        suffix: 'MiB',
      },
    ],
    caption: 'A map kiosk checks the size of an offline trail guide.',
    shade: 'gold',
    guide:
      'Both methods should describe the same representation. Only GET transfers the example file contents.',
  },
  'method-restrictions-with-allow': {
    fields: [
      {
        label: 'Method',
        kind: 'choice',
        choices: ['PATCH', 'GET', 'DELETE'],
        initial: 'PATCH',
      },
      {
        label: 'Document',
        kind: 'choice',
        choices: ['Published', 'Draft'],
        initial: 'Published',
      },
    ],
    caption: 'A published poster can be read but only drafts can be edited.',
    shade: 'plum',
    guide:
      'A rejected method returns the applicable list. A supported method should reach the normal handler.',
    variation: ['PATCH', 'Draft'],
  },
  'empty-success-responses': {
    fields: [
      {
        label: 'Return list',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A playlist service removes a song and optionally returns the shortened list.',
    shade: 'dusk',
    guide:
      'The 204 path should send no payload and make zero parser calls. The 200 path should return the remaining items.',
  },
  'redirect-after-a-form-submission': {
    fields: [
      {
        label: 'Use 303',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Ticket number',
        kind: 'range',
        min: 12,
        max: 27,
        initial: 18,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A lecture registration sends the attendee to a ticket receipt.',
    shade: 'berry',
    guide:
      'With the redirect enabled a refresh should read the receipt. It must not create another registration.',
  },
  'negotiating-a-response-format': {
    fields: [
      {
        label: 'Accept',
        kind: 'choice',
        choices: ['text/csv', 'application/json', 'application/pdf'],
        initial: 'text/csv',
      },
    ],
    caption: 'A city publishes a cycle-count dataset as CSV and JSON.',
    shade: 'sea',
    guide:
      'A supported format should set its exact content type. In this strict service an unsupported request returns 406.',
  },
  'distinguishing-missing-and-retired-resources': {
    fields: [
      {
        label: 'Archive record',
        kind: 'choice',
        choices: ['Withdrawn', 'Unknown', 'Current'],
        initial: 'Withdrawn',
      },
    ],
    caption:
      'A public art archive removes one edition permanently and receives an unrelated unknown identifier.',
    shade: 'rust',
    guide:
      'An unknown ID should never be presented as a confirmed retirement. The current edition should remain readable.',
  },
  'conflicts-with-a-resources-current-state': {
    fields: [
      {
        label: 'Parcel',
        kind: 'choice',
        choices: ['Packing', 'Dispatched', 'Delivered'],
        initial: 'Packing',
      },
    ],
    caption: 'A parcel address can be changed while packing but becomes fixed after dispatch.',
    shade: 'sky',
    guide:
      'Only the packing stage can change the saved address. Later attempts should keep the previous value and explain the refusal.',
  },
  'calculating-http-freshness-from-response-age': {
    fields: [
      {
        label: 'Incoming age',
        kind: 'range',
        min: 0,
        max: 120,
        initial: 45,
        step: 5,
        suffix: 's',
      },
      {
        label: 'Time on device',
        kind: 'range',
        min: 0,
        max: 120,
        initial: 30,
        step: 5,
        suffix: 's',
      },
    ],
    caption:
      'A ferry timetable arrives from a shared cache with part of its lifetime already spent.',
    shade: 'gold',
    guide:
      'With a 120-second lifetime, a total age of exactly 120 seconds should require a stale-response decision.',
  },
  'conditional-reads-with-entity-tags': {
    fields: [
      {
        label: 'Menu revision',
        kind: 'range',
        min: 1,
        max: 8,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Local copy',
        kind: 'choice',
        choices: ['Yes', 'No'],
        initial: 'Yes',
      },
    ],
    caption: 'A public menu is checked again after a price review.',
    shade: 'plum',
    guide:
      'A matching conditional GET returns 304 with no new body. A changed menu should deliver its replacement and current tag.',
  },
  'separating-cached-language-variants': {
    fields: [
      {
        label: 'Vary language',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Next language',
        kind: 'choice',
        choices: ['fr', 'en'],
        initial: 'fr',
      },
    ],
    caption: 'A museum serves English and French visitor information at the same URL.',
    shade: 'dusk',
    guide:
      'When the language differs, a correctly varied cache must obtain the French variant before reuse.',
  },
  'separate-browser-and-shared-cache-lifetimes': {
    fields: [
      {
        label: 'Age',
        kind: 'range',
        min: 0,
        max: 150,
        initial: 45,
        step: 5,
        suffix: 's',
      },
      {
        label: 'Shared lifetime',
        kind: 'range',
        min: 60,
        max: 180,
        initial: 120,
        step: 15,
        suffix: 's',
      },
    ],
    caption:
      'A public score table is fresh for 30 seconds in browsers and 120 seconds at the edge.',
    shade: 'berry',
    guide:
      'At 45 seconds the browser should consider this response stale while the shared copy is still fresh.',
  },
  'revalidation-versus-no-storage': {
    fields: [
      {
        label: 'Directive',
        kind: 'choice',
        choices: ['no-cache', 'no-store'],
        initial: 'no-cache',
      },
      {
        label: 'Content changed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A public event notice must be checked on every visit while a temporary private notice must never be retained.',
    shade: 'sea',
    guide:
      'The validation path can reuse a confirmed body. The no-store path must not depend on a retained copy.',
  },
  'respecting-mandatory-cache-revalidation': {
    fields: [
      {
        label: 'Age',
        kind: 'range',
        min: 0,
        max: 120,
        initial: 70,
        step: 5,
        suffix: 's',
      },
      {
        label: 'Origin online',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A theatre seat chart becomes stale 60 seconds after it is issued.',
    shade: 'rust',
    guide:
      'With a stale copy and no way to revalidate it, the cache should return an error instead of serving that copy.',
    variation: [70, true],
  },
  'invalidating-cached-views-after-writes': {
    fields: [
      {
        label: 'Invalidate summary',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Write succeeds',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A volunteer adds a fourth book to a shelf that is also counted on a dashboard.',
    shade: 'sky',
    guide:
      'Both screens should eventually show four. A failed write must leave both counts unchanged.',
  },
  'sharing-one-cache-refill-across-requests': {
    fields: [
      {
        label: 'Simultaneous readers',
        kind: 'range',
        min: 2,
        max: 80,
        initial: 40,
        step: 2,
        suffix: '',
      },
      {
        label: 'Routes',
        kind: 'choice',
        choices: ['One', 'Two'],
        initial: 'One',
      },
      {
        label: 'Coalesce',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A public route planner receives a rush of identical requests just after its map index expires.',
    shade: 'sage',
    guide:
      'A shared refill should make one origin call per distinct missing key. A failure must allow a future attempt.',
    variation: [40, 'One', false],
  },
  'required-fields-and-explicit-empty-values': {
    fields: [
      {
        label: 'Credit',
        kind: 'choice',
        choices: ['Omitted', 'Null', 'Blank', 'Present'],
        initial: 'Omitted',
      },
    ],
    caption: 'A gallery submission needs a nonblank artist credit.',
    shade: 'plum',
    guide: 'Only a nonblank string should pass all three requirements in this form.',
  },
  'exactly-one-request-shape': {
    fields: [
      {
        label: 'Locker code',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Street address',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A dispatch request supplies a locker code or a destination street.',
    shade: 'dusk',
    guide:
      'Exactly one matching branch should pass. Both matches and zero matches must give a useful explanation.',
  },
  'dependent-request-properties': {
    fields: [
      {
        label: 'Reading',
        kind: 'choice',
        choices: ['Zero', 'Positive', 'Absent'],
        initial: 'Zero',
      },
      {
        label: 'Unit supplied',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A weather station can send a note alone or include a wind speed with units.',
    shade: 'berry',
    guide:
      'Zero is a supplied measurement and still needs a unit. A note without speed is valid here.',
  },
  'rejecting-unknown-write-fields': {
    fields: [
      {
        label: 'Nickname key',
        kind: 'choice',
        choices: ['nicknme', 'nickname'],
        initial: 'nicknme',
      },
      {
        label: 'Strict',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A profile update sends a misspelled nickname property and a correctly named colour.',
    shade: 'sea',
    guide:
      'The strict path should report the exact unknown key. The intended nickname should change only when correctly supplied.',
  },
  'array-limits-and-distinct-entries': {
    fields: [
      {
        label: 'Codes',
        kind: 'choice',
        choices: ['Repeated', 'Distinct', 'Empty', 'Too many'],
        initial: 'Repeated',
      },
    ],
    caption: 'A workshop signup accepts one to three different session codes.',
    shade: 'rust',
    guide:
      'Three different codes should pass. Repeating a code should fail even when the length is allowed.',
    variation: ['Distinct'],
  },
  'validating-a-discriminated-request': {
    fields: [
      {
        label: 'Kind',
        kind: 'choice',
        choices: ['Booklet', 'Poster', 'Unknown'],
        initial: 'Booklet',
      },
      {
        label: 'Detail',
        kind: 'choice',
        choices: ['Dimensions', 'Pages'],
        initial: 'Dimensions',
      },
    ],
    caption: 'A print shop accepts a poster with dimensions or a booklet with a page count.',
    shade: 'sky',
    guide:
      'A booklet must ask for pages even if dimensions are present. Unknown formats should not fall into a default branch.',
  },
  'defaults-without-overwriting-false-values': {
    fields: [
      {
        label: 'Input',
        kind: 'choice',
        choices: ['Zero', 'Omitted', 'Three'],
        initial: 'Zero',
      },
    ],
    caption: 'A team sets the number of reminder emails to zero to stop reminders.',
    shade: 'sage',
    guide:
      'An explicit zero must survive. An omitted count should use the documented default of two.',
  },
  'validation-errors-with-precise-field-paths': {
    fields: [
      {
        label: 'Stop',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Field',
        kind: 'choice',
        choices: ['postcode', 'town'],
        initial: 'postcode',
      },
    ],
    caption: 'A route contains three stops with one missing town or postcode.',
    shade: 'gold',
    guide:
      'The pointer starts counting at zero and the visible message starts at one. Both should select the same field.',
  },
  'deterministic-ordering-for-ties': {
    fields: [
      {
        label: 'Use ID tie-breaker',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Input reversed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A contest leaderboard has three players tied on 70 points.',
    shade: 'dusk',
    guide:
      'When the tie-breaker is enabled the displayed player sequence should remain identical for both input orders.',
  },
  'cursor-boundaries-on-a-changing-list': {
    fields: [
      {
        label: 'New arrivals',
        kind: 'range',
        min: 0,
        max: 3,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A news reader has seen issues 8, 7 and 6 when new issues arrive.',
    shade: 'berry',
    guide:
      'The key-based next page should start at issue 5 and avoid repeating issue 6 in this descending list.',
  },
  'rejecting-mismatched-page-tokens': {
    fields: [
      {
        label: 'Medium',
        kind: 'choice',
        choices: ['Oils', 'Watercolours'],
        initial: 'Oils',
      },
      {
        label: 'Sort',
        kind: 'choice',
        choices: ['Title', 'Year'],
        initial: 'Title',
      },
    ],
    caption:
      'A gallery creates a continuation for oils sorted by title and a visitor switches to watercolours.',
    shade: 'sea',
    guide:
      'Only the original query can continue. A changed query should ask for a fresh starting page.',
  },
  'bounded-response-sizes': {
    fields: [
      {
        label: 'Requested size',
        kind: 'range',
        min: -5,
        max: 50,
        initial: 15,
        step: 5,
        suffix: '',
      },
      {
        label: 'Directory size',
        kind: 'range',
        min: 1,
        max: 81,
        initial: 61,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'A directory of 61 pottery studios returns 10 by default and allows up to 25 at once.',
    shade: 'rust',
    guide:
      'This contract treats zero as default, rejects negatives and clamps a large request to 25.',
  },
  'repeated-filters-in-a-query-string': {
    fields: [
      {
        label: 'Mode',
        kind: 'choice',
        choices: ['Any', 'All'],
        initial: 'Any',
      },
      {
        label: 'Include veggie',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A recipe search sends a tag for quick cooking and another for vegetarian food.',
    shade: 'sky',
    guide:
      'With a single term the two modes agree. With two terms the all-mode result must be a subset.',
  },
  'field-selection-for-compact-responses': {
    fields: [
      {
        label: 'Include hours',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Include summary',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A city directory shows café names in a picker and includes extra opening times on the full page.',
    shade: 'sage',
    guide:
      'The identifier should stay consistent. An unrequested summary should be absent and its builder skipped.',
  },
  'batch-lookups-in-caller-order': {
    fields: [
      {
        label: 'Pattern',
        kind: 'choice',
        choices: ['Missing', 'Repeated', 'Reversed'],
        initial: 'Missing',
      },
    ],
    caption: 'A colour picker requests swatches by code with a repeat and an unavailable shade.',
    shade: 'gold',
    guide:
      'Repeated inputs should preserve their positions and a missing code should not shift later values.',
  },
  'per-item-outcomes-in-a-bulk-operation': {
    fields: [
      {
        label: 'Outcome',
        kind: 'choice',
        choices: ['Mixed', 'Busy', 'Complete'],
        initial: 'Mixed',
      },
    ],
    caption:
      'A library updates three shelf labels. A blocked shelf is temporary and a missing label needs an edit.',
    shade: 'plum',
    guide:
      'Completed updates must stay out of retries. Invalid labels should be corrected before resubmission.',
  },
  'problem-details-for-api-errors': {
    fields: [
      {
        label: 'Problem',
        kind: 'choice',
        choices: ['Class full', 'Deadline passed'],
        initial: 'Class full',
      },
    ],
    caption:
      'A booking endpoint explains a full class and a registration deadline that has passed.',
    shade: 'berry',
    guide:
      'The body status must match the HTTP response. Client decisions should rely on the type rather than the prose.',
  },
  'json-merge-patch-for-small-edits': {
    fields: [
      {
        label: 'Edit',
        kind: 'choice',
        choices: ['Replace', 'Omit', 'Remove'],
        initial: 'Replace',
      },
    ],
    caption: 'A studio owner updates the contact line on a directory card.',
    shade: 'sea',
    guide:
      'Unmentioned fields should survive every change. An explicit removal should leave no phone key.',
  },
  'ordered-json-patch-operations': {
    fields: [
      {
        label: 'Current second track',
        kind: 'choice',
        choices: ['Dawn', 'Noon'],
        initial: 'Dawn',
      },
    ],
    caption: 'A playlist editor replaces its second song only if it is still Dawn.',
    shade: 'rust',
    guide:
      'When the test fails the original playlist must remain unchanged. Only the second song may change on success.',
  },
  'introducing-optional-response-fields': {
    fields: [
      {
        label: 'Add platform',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Reader',
        kind: 'choice',
        choices: ['Tolerant', 'Strict'],
        initial: 'Tolerant',
      },
    ],
    caption: 'A transport service adds a platform number to a departure card.',
    shade: 'sky',
    guide:
      'The tolerant client should still display the original route. Record the strict client failure before rollout.',
    variation: [true, 'Strict'],
  },
  'unknown-enum-values-in-older-clients': {
    fields: [
      {
        label: 'Server status',
        kind: 'choice',
        choices: ['Repair', 'Loaned', 'Returned'],
        initial: 'Repair',
      },
    ],
    caption: 'An older library app receives a newly introduced repair status for a borrowed item.',
    shade: 'sage',
    guide:
      'An unknown status should keep the card readable without enabling a return or renewal by assumption.',
  },
  'deprecation-notices-for-api-clients': {
    fields: [
      {
        label: 'Route',
        kind: 'choice',
        choices: ['Legacy', 'Current'],
        initial: 'Legacy',
      },
      {
        label: 'Retirement scheduled',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A timetable provider moves partners from its old stops route to a new format.',
    shade: 'gold',
    guide:
      'A deprecated endpoint may still return success. Without a scheduled withdrawal there should be no invented shutdown date.',
  },
  'lossless-large-identifiers-in-json': {
    fields: [
      {
        label: 'Encode as',
        kind: 'choice',
        choices: ['Number', 'String'],
        initial: 'Number',
      },
    ],
    caption: 'A media archive sends two neighbouring asset identifiers to a browser.',
    shade: 'plum',
    guide: 'String transport must preserve both full identifiers and their distinct lookup keys.',
  },
  'migrating-a-renamed-api-property': {
    fields: [
      {
        label: 'Caller',
        kind: 'choice',
        choices: ['Old', 'New', 'Both agree', 'Conflict'],
        initial: 'Old',
      },
    ],
    caption: 'An event service changes a field from venue to location.',
    shade: 'dusk',
    guide:
      'Both compatible requests should yield the same canonical value. Conflicting names should produce an explicit error.',
  },
  'designing-an-asynchronous-status-resource': {
    fields: [
      {
        label: 'Job',
        kind: 'range',
        min: 501,
        max: 530,
        initial: 512,
        step: 1,
        suffix: '',
      },
      {
        label: 'Stage',
        kind: 'choice',
        choices: ['Preparing', 'Ready', 'Failed'],
        initial: 'Preparing',
      },
    ],
    caption: 'A 3D printer service prepares a model and exposes a job-specific status page.',
    shade: 'sea',
    guide:
      'The status address should stay the same for the job. A failed operation must contain no successful output URL.',
  },
  'choosing-a-polling-interval': {
    fields: [
      {
        label: 'Interval',
        kind: 'range',
        min: 1,
        max: 15,
        initial: 5,
        step: 1,
        suffix: 's',
      },
      {
        label: 'Job duration',
        kind: 'range',
        min: 20,
        max: 60,
        initial: 37,
        step: 1,
        suffix: 's',
      },
    ],
    caption: 'A video thumbnail job takes 37 seconds and clients check at regular intervals.',
    shade: 'rust',
    guide:
      'A job completing exactly on a poll should have no extra delay. Count only status checks after acceptance.',
  },
  'cooperative-job-cancellation': {
    fields: [
      {
        label: 'Cancel at',
        kind: 'range',
        min: 0,
        max: 55,
        initial: 23,
        step: 1,
        suffix: 's',
      },
    ],
    caption:
      'A binder produces five sections of a catalogue, checking for cancellation after each completed section.',
    shade: 'sky',
    guide:
      'A request after all five sections finish should leave the job complete. Earlier requests stop at the next safe boundary.',
  },
  'restartable-checkpoints-for-batch-work': {
    fields: [
      {
        label: 'Completed',
        kind: 'range',
        min: 0,
        max: 120,
        initial: 73,
        step: 1,
        suffix: '',
      },
      {
        label: 'Batch size',
        kind: 'range',
        min: 5,
        max: 30,
        initial: 20,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'A type foundry converts 120 glyphs and writes a checkpoint at each batch boundary.',
    shade: 'sage',
    guide:
      'The restart position must never skip work after the last durable checkpoint. A crash at a boundary needs no repeated conversion.',
  },
  'worker-leases-with-an-expiry': {
    fields: [
      {
        label: 'Elapsed',
        kind: 'range',
        min: 0,
        max: 50,
        initial: 25,
        step: 5,
        suffix: 's',
      },
      {
        label: 'Takeover',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Writer',
        kind: 'choice',
        choices: ['A', 'B'],
        initial: 'A',
      },
    ],
    caption: 'Two indexing workers compete for a collection with a 30-second claim.',
    shade: 'gold',
    guide:
      'An expired owner must not commit. Once another worker claims the job only its current ownership token may succeed.',
  },
  'fair-scheduling-across-workspaces': {
    fields: [
      {
        label: 'Policy',
        kind: 'choice',
        choices: ['First in', 'Alternate'],
        initial: 'First in',
      },
      {
        label: 'Studio A jobs',
        kind: 'range',
        min: 2,
        max: 12,
        initial: 7,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A print farm queues many posters for studio A and two labels for studio B.',
    shade: 'plum',
    guide:
      'With equally sized jobs and two active studios, alternating should give B a turn by the second slot.',
  },
  'preventing-overlapping-scheduled-runs': {
    fields: [
      {
        label: 'Runtime',
        kind: 'range',
        min: 5,
        max: 35,
        initial: 20,
        step: 5,
        suffix: 'min',
      },
      {
        label: 'Policy',
        kind: 'choice',
        choices: ['Skip', 'Wait'],
        initial: 'Skip',
      },
    ],
    caption: 'A photo archive tries to refresh its public index every fifteen minutes.',
    shade: 'dusk',
    guide:
      'No two runs should overlap in either policy. Waiting moves start times and skipping omits a scheduled refresh.',
    variation: [20, 'Wait'],
  },
  'job-result-retention-after-completion': {
    fields: [
      {
        label: 'Hours since finish',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Lifetime',
        kind: 'range',
        min: 2,
        max: 10,
        initial: 6,
        step: 1,
        suffix: 'h',
      },
    ],
    caption: 'A conference badge pack is downloadable for six hours after generation.',
    shade: 'berry',
    guide:
      'At the six-hour boundary the download must disappear while the completed status remains in the example history.',
  },
  'acknowledging-work-after-persistence': {
    fields: [
      {
        label: 'Acknowledge',
        kind: 'choice',
        choices: ['After save', 'Before save'],
        initial: 'After save',
      },
      {
        label: 'Crash',
        kind: 'choice',
        choices: ['Before save', 'After save', 'No crash'],
        initial: 'Before save',
      },
    ],
    caption: 'A print worker stops just before recording a new poster order.',
    shade: 'rust',
    guide:
      'A crash before saving should leave unacknowledged work eligible for another delivery. A saved order must tolerate a repeated message.',
  },
  'publisher-confirmation-versus-consumer-completion': {
    fields: [
      {
        label: 'Milestone',
        kind: 'choice',
        choices: ['Broker confirmed', 'Processing', 'Finished'],
        initial: 'Broker confirmed',
      },
    ],
    caption: 'A library posts a binding request and waits for the bindery’s receipt.',
    shade: 'sky',
    guide:
      'The publisher confirmation must not make the customer see a finished order. Only a recorded result can do so.',
  },
  'routing-messages-by-topic-pattern': {
    fields: [
      {
        label: 'Binding',
        kind: 'choice',
        choices: ['west.*.ready', 'west.#', '*.stage.ready'],
        initial: 'west.*.ready',
      },
    ],
    caption: 'A theatre group routes events by city, department and action.',
    shade: 'sage',
    guide:
      'The one-segment wildcard should reject extra levels. The trailing hash should include longer matching descendants.',
    variation: ['west.#'],
  },
  'queue-prefetch-and-uneven-work': {
    fields: [
      {
        label: 'Prefetch',
        kind: 'range',
        min: 1,
        max: 8,
        initial: 5,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'Two label workers share eight parcels. The first worker receives a long-running job before the second joins.',
    shade: 'gold',
    guide:
      'At prefetch one the first worker holds one parcel and leaves seven available. Track ready and unacknowledged separately.',
  },
  'inbox-deduplication-per-subscriber': {
    fields: [
      {
        label: 'Key',
        kind: 'choice',
        choices: ['Subscriber and event', 'Event only', 'None'],
        initial: 'Subscriber and event',
      },
    ],
    caption:
      'Accounting and inventory both process shipment S17 and inventory receives a second copy.',
    shade: 'plum',
    guide:
      'Each independent consumer should handle S17 once and the repeated inventory delivery should be skipped.',
  },
  'transactional-outbox-delivery': {
    fields: [
      {
        label: 'Delivery',
        kind: 'choice',
        choices: ['Outbox', 'Direct'],
        initial: 'Outbox',
      },
      {
        label: 'Broker available',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A courier saves a new route while the message broker is unavailable.',
    shade: 'dusk',
    guide:
      'When the broker is unavailable the outbox must retain the pending event. A later relay can retry without recreating the route.',
  },
  'handling-gaps-in-event-order': {
    fields: [
      {
        label: 'Incoming sequence',
        kind: 'range',
        min: 4,
        max: 10,
        initial: 7,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A train’s current station display has processed update six and receives another numbered movement.',
    shade: 'berry',
    guide:
      'Only seven should advance the stored sequence in this fixture. Nine must request the missing updates first.',
  },
  'versioned-event-envelopes': {
    fields: [
      {
        label: 'Revision',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A gate scanner receives admission events in two supported formats and one future format.',
    shade: 'sea',
    guide:
      'Both supported revisions must yield ticket A9. An unknown revision should never be treated as a successful admission.',
  },
  'bounded-memory-for-streamed-exports': {
    fields: [
      {
        label: 'Rows',
        kind: 'range',
        min: 1000,
        max: 20000,
        initial: 8000,
        step: 1000,
        suffix: '',
      },
      {
        label: 'Batch',
        kind: 'range',
        min: 100,
        max: 1000,
        initial: 400,
        step: 100,
        suffix: '',
      },
    ],
    caption: 'A mailroom exports address labels as equally sized record batches.',
    shade: 'sky',
    guide:
      'With a fixed batch size the streamed estimate should stay bounded while whole-file memory grows with row count.',
  },
  'respecting-writable-stream-backpressure': {
    fields: [
      {
        label: 'Drain per tick',
        kind: 'range',
        min: 2,
        max: 10,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Respect signal',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A log forwarder creates ten blocks per tick and the archive accepts fewer.',
    shade: 'sage',
    guide:
      'After a negative write result the producer should pause until capacity returns. The current chunk has already been accepted.',
  },
  'keeping-partial-lines-between-chunks': {
    fields: [
      {
        label: 'Split at',
        kind: 'range',
        min: 1,
        max: 13,
        initial: 7,
        step: 1,
        suffix: '',
      },
      {
        label: 'Carry suffix',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A reading log arrives as two pieces containing three plant names.',
    shade: 'gold',
    guide:
      'The correct reader must always recover three exact names, including the final line without a newline.',
    variation: [7, false],
  },
  'incremental-unicode-decoding': {
    fields: [
      {
        label: 'Split byte',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A café sign arrives in two byte sequences split inside the final accented letter.',
    shade: 'plum',
    guide:
      'The shared decoder should return Café for every split. Splitting inside the final character should reveal the naive failure.',
  },
  'escaping-delimited-export-fields': {
    fields: [
      {
        label: 'Title',
        kind: 'choice',
        choices: ['Comma', 'Quote', 'Both', 'Plain'],
        initial: 'Comma',
      },
    ],
    caption:
      'An archive exports a title containing a comma and quotation marks beside an accession number.',
    shade: 'dusk',
    guide:
      'A standards-aware reader should reconstruct exactly two columns and the original punctuation for every example.',
  },
  'publishing-complete-files-atomically': {
    fields: [
      {
        label: 'Sections written',
        kind: 'range',
        min: 0,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Stage first',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Validation passed',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A station regenerates its route index from five sections while passengers read it.',
    shade: 'berry',
    guide:
      'Before a successful replacement the previous complete index must stay available. Only a validated five-section file should replace it.',
  },
  'stopping-work-after-a-client-disconnects': {
    fields: [
      {
        label: 'Disconnect after',
        kind: 'range',
        min: 1,
        max: 12,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Propagate abort',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A live preview generates twelve thumbnails until the reader closes the panel.',
    shade: 'sea',
    guide:
      'With cancellation on, later thumbnails should no longer be generated. The data source must be released on both normal completion and interruption.',
  },
  'streaming-records-as-newline-delimited-json': {
    fields: [
      {
        label: 'Complete lines',
        kind: 'range',
        min: 0,
        max: 3,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Partial tail',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A telescope feed transmits three small observation records, one with an embedded line break.',
    shade: 'rust',
    guide:
      'A newline inside the encoded note should stay escaped. A trailing partial record must wait for more bytes.',
  },
  'scheduling-with-a-named-time-zone': {
    fields: [
      {
        label: 'Month',
        kind: 'choice',
        choices: ['January', 'July'],
        initial: 'January',
      },
      {
        label: 'Schedule',
        kind: 'choice',
        choices: ['Named zone', 'Fixed UTC-5'],
        initial: 'Named zone',
      },
    ],
    caption: 'A New York drawing class meets at 10 am in both January and July.',
    shade: 'sage',
    guide:
      'The named-zone schedule must stay at 10 am local in both months. The UTC hour should change in this example.',
  },
  'ambiguous-times-during-the-autumn-clock-change': {
    fields: [
      {
        label: 'Occurrence',
        kind: 'choice',
        choices: ['Earlier', 'Later'],
        initial: 'Earlier',
      },
    ],
    caption: 'A night editor schedules a release at 01:30 in New York on 2 November 2025.',
    shade: 'gold',
    guide:
      'The local display should stay at 01:30 while the two selected instants differ by exactly one hour.',
  },
  'nonexistent-times-during-the-spring-clock-change': {
    fields: [
      {
        label: 'Hour',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Policy',
        kind: 'choice',
        choices: ['Reject', 'Shift by gap'],
        initial: 'Reject',
      },
    ],
    caption: 'A New York service schedules a maintenance note for the morning of 9 March 2025.',
    shade: 'plum',
    guide: 'On this date 02:30 is unavailable. A normal 01:30 or 03:30 should remain unchanged.',
  },
  'querying-one-local-calendar-day': {
    fields: [
      {
        label: 'Day',
        kind: 'choice',
        choices: ['Spring', 'Normal', 'Autumn'],
        initial: 'Spring',
      },
    ],
    caption: 'A New York bike counter prepares a daily report for three dates in 2025.',
    shade: 'dusk',
    guide:
      'The example spans 23, 24 and 25 hours respectively. The next midnight should belong to the following report.',
  },
  'business-days-with-a-holiday-calendar': {
    fields: [
      {
        label: 'Workdays',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Monday closed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A print request arrives Friday 4 June 2027 and needs two workshop days after receipt.',
    shade: 'berry',
    guide:
      'With Monday open, two working days ends on Tuesday. With Monday closed, the same job finishes Wednesday.',
  },
  'testing-time-dependent-behaviour-with-a-fake-clock': {
    fields: [
      {
        label: 'Clock',
        kind: 'range',
        min: 89997,
        max: 90003,
        initial: 90000,
        step: 1,
        suffix: 'ms',
      },
      {
        label: 'Boundary',
        kind: 'choice',
        choices: ['Exclusive', 'Inclusive'],
        initial: 'Exclusive',
      },
    ],
    caption: 'A draft link becomes unavailable 90 seconds after it is issued.',
    shade: 'sea',
    guide: 'For an exclusive expiry the link is valid at 89999 ms and expired at 90000 ms.',
    variation: [90000, 'Inclusive'],
  },
  'measuring-elapsed-time-with-a-monotonic-clock': {
    fields: [
      {
        label: 'Wall adjustment',
        kind: 'range',
        min: -1000,
        max: 1000,
        initial: -500,
        step: 50,
        suffix: 'ms',
      },
    ],
    caption: 'An image scaler takes 350 milliseconds while the system clock is corrected.',
    shade: 'rust',
    guide:
      'The monotonic duration must remain 350 milliseconds even when the ordinary time difference becomes negative.',
  },
  'calendar-dates-without-time-zone-drift': {
    fields: [
      {
        label: 'Zone',
        kind: 'choice',
        choices: ['America/Los_Angeles', 'Europe/Paris', 'Asia/Tokyo'],
        initial: 'America/Los_Angeles',
      },
    ],
    caption: 'A club stores a membership anniversary as 15 May and displays it in several cities.',
    shade: 'sky',
    guide:
      'The anniversary should always read 15 May. A midnight UTC conversion should reveal the preceding day in Los Angeles.',
  },
  'isolating-slow-work-with-bulkheads': {
    fields: [
      {
        label: 'Cover requests',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 8,
        step: 1,
        suffix: '',
      },
      {
        label: 'Reserve checkout',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A bookshop shares eight workers between cover processing and checkout.',
    shade: 'gold',
    guide:
      'Under the reserved policy at least two checkout slots remain available even when there are eight cover requests.',
    variation: [8, false],
  },
  'load-shedding-before-a-queue-overflows': {
    fields: [
      {
        label: 'Requests',
        kind: 'range',
        min: 1,
        max: 24,
        initial: 15,
        step: 1,
        suffix: '',
      },
      {
        label: 'Waiting places',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 6,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A poster generator can start four jobs now and has six waiting places.',
    shade: 'plum',
    guide:
      'Running, queued and rejected counts must always sum to the number of requests. Accepted work must never exceed capacity.',
  },
  'avoiding-retry-multiplication-across-layers': {
    fields: [
      {
        label: 'Client attempts',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Gateway attempts',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Worker attempts',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A travel planner sends one request through a gateway to a timetable adapter.',
    shade: 'dusk',
    guide:
      'Three attempts at all three layers can produce 27 downstream attempts if nothing stops them earlier.',
  },
  'budgeting-parallel-service-calls': {
    fields: [
      {
        label: 'Concurrent limit',
        kind: 'range',
        min: 1,
        max: 12,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Lookups',
        kind: 'range',
        min: 2,
        max: 12,
        initial: 9,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A museum page needs nine independent collection lookups, each taking 80 milliseconds in a test fixture.',
    shade: 'berry',
    guide:
      'One slot should require nine waves. A limit above the number of requests should not start phantom work.',
  },
  'designing-a-partial-response': {
    fields: [
      {
        label: 'Reviews',
        kind: 'choice',
        choices: ['Unavailable', 'Empty', 'Available'],
        initial: 'Unavailable',
      },
      {
        label: 'Title available',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A book page requires the title and can optionally show reader reviews.',
    shade: 'sea',
    guide:
      'An empty review list and an unavailable review service must have distinct representations. Missing core data should fail the page.',
  },
  'time-limited-fallback-data': {
    fields: [
      {
        label: 'Age',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 4,
        step: 1,
        suffix: 'h',
      },
      {
        label: 'Feed available',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A community hall can display the last public programme for up to six hours while its feed is unavailable.',
    shade: 'rust',
    guide:
      'Only a failed live request may use the labelled fallback. A copy older than six hours must not be shown.',
  },
  'accounting-for-fan-out-reliability': {
    fields: [
      {
        label: 'Required suppliers',
        kind: 'range',
        min: 1,
        max: 20,
        initial: 6,
        step: 1,
        suffix: '',
      },
      {
        label: 'Each succeeds',
        kind: 'range',
        min: 95,
        max: 100,
        initial: 99,
        step: 0.5,
        suffix: '%',
      },
    ],
    caption: 'A comparison page needs a successful quote from each required supplier.',
    shade: 'sky',
    guide:
      'With one supplier the combined rate equals the input rate. At 100 percent it stays unchanged for any count.',
  },
  'bounded-duplicate-reads-for-tail-latency': {
    fields: [
      {
        label: 'Primary',
        kind: 'range',
        min: 50,
        max: 600,
        initial: 450,
        step: 25,
        suffix: 'ms',
      },
      {
        label: 'Backup',
        kind: 'range',
        min: 50,
        max: 500,
        initial: 100,
        step: 25,
        suffix: 'ms',
      },
      {
        label: 'Delay',
        kind: 'range',
        min: 100,
        max: 300,
        initial: 150,
        step: 25,
        suffix: 'ms',
      },
    ],
    caption:
      'A map client compares one slow replica with an optional second read after 150 milliseconds.',
    shade: 'sage',
    guide:
      'If the first read finishes before the delay no extra call should start. A late second result should never replace the winner.',
    variation: [50, 100, 150],
  },
  'graphql-selection-sets': {
    fields: [
      {
        label: 'Include platforms',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Include district',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A station picker needs the name and optionally its platform count and district.',
    shade: 'plum',
    guide:
      'The result should contain the requested keys only. The nested station must stay an object.',
  },
  'graphql-operation-variables': {
    fields: [
      {
        label: 'Event ID',
        kind: 'text',
        initial: 'E12',
      },
    ],
    caption: 'A theatre retrieves a programme by its event identifier.',
    shade: 'dusk',
    guide:
      'The query document should stay identical. A missing required ID must stop the operation before lookup.',
  },
  'graphql-aliases-for-repeated-fields': {
    fields: [
      {
        label: 'Use aliases',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A dashboard compares morning and evening attendance in the same hall.',
    shade: 'berry',
    guide:
      'Different arguments under one response key should fail validation. Distinct aliases must expose both values.',
  },
  'shared-graphql-fragments': {
    fields: [
      {
        label: 'Include organisation',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A conference shows a speaker and a host using the same Person fields.',
    shade: 'sea',
    guide:
      'A fragment edit should change the shared fields on both objects without duplicating their selections.',
  },
  'conditional-fields-with-graphql-directives': {
    fields: [
      {
        label: 'Open panel',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Biography present',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A book listing asks for a biography only when the author panel expands.',
    shade: 'rust',
    guide:
      'A closed panel should omit bio. An open panel may include an empty string when the source has no text.',
  },
  'graphql-unions-with-inline-fragments': {
    fields: [
      {
        label: 'Match',
        kind: 'choice',
        choices: ['Person', 'Book', 'Audio'],
        initial: 'Person',
      },
    ],
    caption: 'A library searches across writers, books and a new audio edition.',
    shade: 'sky',
    guide:
      'People should return names and books should return titles. A new type should still have a readable fallback.',
  },
  'graphql-null-propagation': {
    fields: [
      {
        label: 'Room type',
        kind: 'choice',
        choices: ['Room', 'Room!'],
        initial: 'Room',
      },
      {
        label: 'Capacity fails',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A museum query returns the venue name and a room whose required capacity lookup fails.',
    shade: 'sage',
    guide:
      'When the room can be null the venue name survives. A required room should propagate failure to the nullable venue.',
  },
  'batched-graphql-field-resolvers': {
    fields: [
      {
        label: 'Issue count',
        kind: 'range',
        min: 2,
        max: 12,
        initial: 6,
        step: 1,
        suffix: '',
      },
      {
        label: 'Shared artist',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A comic list has several issues by the same two illustrators.',
    shade: 'gold',
    guide:
      'One combined batch should still map each issue to the correct illustrator. A separate request starts with an empty loader.',
  },
  'choosing-a-stable-primary-key': {
    fields: [
      {
        label: 'Stage name',
        kind: 'choice',
        choices: ['New name', 'Original'],
        initial: 'New name',
      },
      {
        label: 'Join by',
        kind: 'choice',
        choices: ['ID', 'Name'],
        initial: 'ID',
      },
    ],
    caption: 'A local orchestra changes a performer’s stage name while preserving concert history.',
    shade: 'sage',
    guide:
      'The booking linked by identifier should still resolve after a rename. The stored key must remain the same.',
  },
  'composite-keys-for-many-to-many-relationships': {
    fields: [
      {
        label: 'Learner',
        kind: 'range',
        min: 3,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Course',
        kind: 'choice',
        choices: ['A', 'B', 'C'],
        initial: 'A',
      },
    ],
    caption: 'A workshop system already contains enrolments for learner 3 in courses A and B.',
    shade: 'gold',
    guide:
      'Learner 4 can join course A. Repeating learner 3 in course A should fail without changing existing relationships.',
  },
  'foreign-keys-and-missing-parents': {
    fields: [
      {
        label: 'Room number',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Room two exists',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'An art collection accepts a painting only if its room exists.',
    shade: 'plum',
    guide:
      'A missing room should prevent insertion. An existing room should allow this relationship check to pass.',
  },
  'delete-behaviour-for-related-rows': {
    fields: [
      {
        label: 'Policy',
        kind: 'choice',
        choices: ['RESTRICT', 'CASCADE', 'SET NULL'],
        initial: 'RESTRICT',
      },
      {
        label: 'Notes',
        kind: 'range',
        min: 0,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A mock folder contains three stored note references and is marked for removal.',
    shade: 'dusk',
    guide:
      'Restrict should keep the parent while children exist. Set null keeps the notes. Cascade removes dependent notes in this model.',
  },
  'cross-column-check-constraints': {
    fields: [
      {
        label: 'Start',
        kind: 'range',
        min: 8,
        max: 18,
        initial: 12,
        step: 1,
        suffix: '',
      },
      {
        label: 'Finish',
        kind: 'range',
        min: 9,
        max: 20,
        initial: 14,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A rehearsal room booking needs a finish hour strictly after its start hour on the same day.',
    shade: 'berry',
    guide:
      'Equal hours and a finish before the start must be rejected. A one-hour interval should pass.',
  },
  'nullable-uniqueness-in-postgresql': {
    fields: [
      {
        label: 'Null treatment',
        kind: 'choice',
        choices: ['Distinct', 'Not distinct'],
        initial: 'Distinct',
      },
      {
        label: 'New locker',
        kind: 'choice',
        choices: ['Missing', 'Locker 12', 'Locker 15'],
        initial: 'Missing',
      },
    ],
    caption: 'One attendee already has no assigned locker and another has locker 12.',
    shade: 'sea',
    guide:
      'An existing nonempty locker number must conflict in both modes. A missing value follows the selected policy.',
  },
  'deferring-relationship-checks-until-commit': {
    fields: [
      {
        label: 'Timing',
        kind: 'choice',
        choices: ['Deferred', 'Immediate'],
        initial: 'Deferred',
      },
      {
        label: 'Add parent later',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'An archival import receives the page for a volume before the volume record itself.',
    shade: 'rust',
    guide:
      'Deferral allows a later parent in the same transaction. It must never allow an orphan to commit.',
  },
  'exclusion-constraints-for-overlapping-reservations': {
    fields: [
      {
        label: 'New start',
        kind: 'range',
        min: 8,
        max: 15,
        initial: 11,
        step: 1,
        suffix: '',
      },
      {
        label: 'Same room',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A studio room is reserved from 10 to 12. Another booking lasts two hours.',
    shade: 'sky',
    guide:
      'Same-room overlap must conflict. A booking starting at 12 or in a different room should pass.',
  },
  'matching-rows-with-an-inner-join': {
    fields: [
      {
        label: 'Juno tracks',
        kind: 'range',
        min: 0,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A music archive pairs performers with their recorded tracks.',
    shade: 'gold',
    guide:
      'Two recordings by the same performer should produce two rows. An unmatched performer should be absent.',
  },
  'preserving-rows-in-a-filtered-outer-join': {
    fields: [
      {
        label: 'Filter in',
        kind: 'choice',
        choices: ['ON', 'WHERE'],
        initial: 'ON',
      },
      {
        label: 'East open',
        kind: 'range',
        min: 1,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A library shows every branch and the number of open loans. West has only closed loans.',
    shade: 'plum',
    guide:
      'With the condition in ON, West should remain present with zero open loans. The WHERE variant should omit it.',
  },
  'membership-checks-with-exists': {
    fields: [
      {
        label: 'Sami visits',
        kind: 'range',
        min: 0,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Bea visited',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A museum wants a mailing list of members who visited at least once.',
    shade: 'dusk',
    guide:
      'Extra visits from someone already on the list should not increase the number of recipients.',
  },
  'finding-absent-relationships-with-not-exists': {
    fields: [
      {
        label: 'Unassigned loan',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Camera three borrowed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'An equipment desk finds cameras without loans. One loan has no assigned camera yet.',
    shade: 'berry',
    guide:
      'Cameras 2 and 3 should remain available to the absence check even with an unassigned loan.',
    variation: [true, true],
  },
  'self-joins-for-reporting-lines': {
    fields: [
      {
        label: 'Stagehand reports to',
        kind: 'choice',
        choices: ['Ri', 'Uma'],
        initial: 'Ri',
      },
      {
        label: 'Keep top lead',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A small theatre lists three crew members and their immediate lead.',
    shade: 'sea',
    guide:
      'The top lead should appear once with no manager in the left join. Other names should resolve from the same table.',
    variation: ['Ri', false],
  },
  'cross-joins-for-a-complete-planning-grid': {
    fields: [
      {
        label: 'Rooms',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Days',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A rehearsal planner creates one row for every room and day including unused slots.',
    shade: 'rust',
    guide:
      'Three rooms over two days must generate six unique pairs even when there are no bookings.',
  },
  'full-joins-for-two-sided-reconciliation': {
    fields: [
      {
        label: 'Box B scanned',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Extra box D',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A warehouse compares its manifest with the boxes scanned at arrival.',
    shade: 'sky',
    guide:
      'A manifest-only box and a scan-only box should both be visible and labelled differently.',
  },
  'recursive-queries-for-folder-descendants': {
    fields: [
      {
        label: 'Start',
        kind: 'choice',
        choices: ['Edition', 'Features', 'Ads'],
        initial: 'Edition',
      },
      {
        label: 'Depth',
        kind: 'range',
        min: 0,
        max: 2,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A publishing archive contains issues, their sections and individual pages.',
    shade: 'sage',
    guide:
      'Choosing an inner folder must exclude unrelated siblings. At depth zero only the starting node should appear.',
  },
  'counting-rows-versus-known-values': {
    fields: [
      {
        label: 'Blank scores',
        kind: 'range',
        min: 0,
        max: 9,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A workshop receives ten feedback forms, including blanks and one zero score.',
    shade: 'plum',
    guide:
      'At nine blanks there should be ten submitted forms and one recorded score, even if that score is zero.',
  },
  'counting-distinct-visitors': {
    fields: [
      {
        label: 'Return visits',
        kind: 'range',
        min: 0,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Guest visit',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A library kiosk logs repeat visits and some entries without a member ID.',
    shade: 'dusk',
    guide:
      'A repeat visit must increase events only. An anonymous row cannot establish a new known member.',
  },
  'weighted-averages-across-groups': {
    fields: [
      {
        label: 'Second tour stops',
        kind: 'range',
        min: 1,
        max: 12,
        initial: 8,
        step: 1,
        suffix: '',
      },
      {
        label: 'First tour stops',
        kind: 'range',
        min: 1,
        max: 12,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'One tour averages four minutes per stop and another averages ten minutes with a different number of stops.',
    shade: 'berry',
    guide:
      'With equal counts the two averages agree. Adding longer stops should pull the weighted result toward ten.',
  },
  'conditional-totals-in-one-query': {
    fields: [
      {
        label: 'Repaired',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Rejected',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A kiln report separates accepted pots, repaired pots and rejected pots in one firing.',
    shade: 'sea',
    guide:
      'All three categories should account for the whole batch with no overlap. Zero repairs should yield zero repaired items.',
  },
  'filtering-groups-with-having': {
    fields: [
      {
        label: 'Minimum seats',
        kind: 'range',
        min: 3,
        max: 18,
        initial: 10,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A theatre needs shows with enough seats booked across multiple separate orders.',
    shade: 'rust',
    guide: 'Two orders for four and six seats should meet a ten-seat threshold together.',
  },
  'predictable-order-inside-a-grouped-list': {
    fields: [
      {
        label: 'Order',
        kind: 'choice',
        choices: ['Credits', 'Alphabetical'],
        initial: 'Credits',
      },
    ],
    caption: 'A gallery prints contributors either in credit order or alphabetical order.',
    shade: 'sky',
    guide:
      'The input sequence stays the same. The output must follow the chosen inner order every time.',
  },
  'safe-ratios-when-a-group-has-no-observations': {
    fields: [
      {
        label: 'Completed',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 4,
        step: 1,
        suffix: '',
      },
      {
        label: 'Failed',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A print lab reports successful jobs for machines that may have been idle.',
    shade: 'sage',
    guide:
      'No attempts should show no data. One failed attempt and no successes should show zero percent.',
  },
  'subtotals-with-grouping-sets': {
    fields: [
      {
        label: 'West pier',
        kind: 'range',
        min: 1,
        max: 40,
        initial: 18,
        step: 1,
        suffix: '',
      },
      {
        label: 'Show subtotals',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A theatre chain reports tickets by location and by region.',
    shade: 'gold',
    guide:
      'The overall row should sum the three original outlet rows only. Subtotals should never be counted twice.',
  },
  'row-numbers-within-each-group': {
    fields: [
      {
        label: 'Partition by van',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Van A parcels',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A mail centre numbers parcels within each delivery van.',
    shade: 'dusk',
    guide:
      'Van B should restart at one only when the partition is active. The number of parcels must stay the same.',
  },
  'ranking-tied-scores-with-and-without-gaps': {
    fields: [
      {
        label: 'Ben score',
        kind: 'range',
        min: 80,
        max: 100,
        initial: 100,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'A puzzle league publishes four scores including a tie at the top.',
    shade: 'berry',
    guide: 'Two equal top scores should produce 1, 1, 3 with rank and 1, 1, 2 with dense rank.',
  },
  'running-totals-with-an-explicit-row-frame': {
    fields: [
      {
        label: 'Second delivery',
        kind: 'range',
        min: 1,
        max: 12,
        initial: 6,
        step: 1,
        suffix: '',
      },
      {
        label: 'Frame',
        kind: 'choice',
        choices: ['Rows', 'Date peers'],
        initial: 'Rows',
      },
    ],
    caption: 'A craft store records two deliveries on Monday and a sale on Tuesday.',
    shade: 'sea',
    guide:
      'The first row in the row-based result includes only the first delivery. The last total should agree in both calculations.',
  },
  'previous-row-changes-with-lag': {
    fields: [
      {
        label: 'Third depth',
        kind: 'range',
        min: 140,
        max: 190,
        initial: 166,
        step: 2,
        suffix: 'cm',
      },
    ],
    caption: 'A reservoir sensor reports four consecutive depth readings.',
    shade: 'rust',
    guide:
      'The first row should have no prior change. Editing one internal reading affects its own difference and the next one.',
  },
  'intervals-to-the-next-event-with-lead': {
    fields: [
      {
        label: 'Sorting starts',
        kind: 'range',
        min: 5,
        max: 25,
        initial: 15,
        step: 5,
        suffix: 'min',
      },
      {
        label: 'Use current time',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A parcel spends time at intake, sorting and dispatch during one shift.',
    shade: 'sky',
    guide:
      'Closed intervals should meet without overlap. The last row should remain open until an observation time is supplied.',
  },
  'trailing-moving-averages': {
    fields: [
      {
        label: 'Window',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Peak scans',
        kind: 'range',
        min: 15,
        max: 60,
        initial: 45,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'A theatre measures ticket scans in six equal time slots with one busy interval.',
    shade: 'sage',
    guide:
      'A window of one must match the original row. The first row uses one value under this partial-window policy.',
  },
  'latest-row-per-entity': {
    fields: [
      {
        label: 'New direction',
        kind: 'choice',
        choices: ['North', 'East'],
        initial: 'North',
      },
      {
        label: 'Same timestamp',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A weather display needs the latest wind direction from each of two stations.',
    shade: 'gold',
    guide:
      'Each station should return one complete row. When times tie the larger observation ID should win in this example.',
  },
  'window-shares-of-a-group-total': {
    fields: [
      {
        label: 'Drums',
        kind: 'range',
        min: 1,
        max: 12,
        initial: 6,
        step: 1,
        suffix: '',
      },
      {
        label: 'Share of',
        kind: 'choice',
        choices: ['Room', 'Centre'],
        initial: 'Room',
      },
    ],
    caption: 'An arts centre compares how rehearsal hours are split within two rooms.',
    shade: 'plum',
    guide:
      'Room-based shares should add to roughly 100 percent in each room. The centre-based view should sum to 100 percent overall.',
    variation: [6, 'Centre'],
  },
  'partial-rollback-with-savepoints': {
    fields: [
      {
        label: 'Savepoint',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Description valid',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A festival import saves a programme and then tries to attach an optional poster description.',
    shade: 'berry',
    guide: 'A recovered failure keeps the programme only. A full rollback persists neither change.',
  },
  'row-locks-for-scarce-inventory': {
    fields: [
      {
        label: 'In stock',
        kind: 'range',
        min: 1,
        max: 8,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'First picker wants',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'Two warehouse pickers request the same limited stock of sketchbooks.',
    shade: 'sea',
    guide:
      'The second picker should never reserve more than the remaining quantity, and stock must never become negative.',
  },
  'skipping-locked-jobs-in-a-work-queue': {
    fields: [
      {
        label: 'Skip locked',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Busy tickets',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'One lab worker holds ticket 101 while another looks for a ready ticket.',
    shade: 'rust',
    guide:
      'The skipping worker should claim the first unlocked ticket or report no available work when all are busy.',
  },
  'statement-snapshots-and-repeatable-reads': {
    fields: [
      {
        label: 'Isolation',
        kind: 'choice',
        choices: ['Read committed', 'Repeatable read'],
        initial: 'Read committed',
      },
      {
        label: 'Committed rows',
        kind: 'range',
        min: 1,
        max: 12,
        initial: 5,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A stock report counts parcels twice while a second session adds five more.',
    shade: 'sky',
    guide:
      'The repeatable read fixture should return the same count twice. Read committed should see the later commit on its second query.',
  },
  'consistent-lock-acquisition-order': {
    fields: [
      {
        label: 'Editor B order',
        kind: 'choice',
        choices: ['2 then 1', '1 then 2'],
        initial: '2 then 1',
      },
    ],
    caption: 'Two editors need the same pair of room records in opposite business order.',
    shade: 'sage',
    guide:
      'With the same acquisition order one editor can wait but neither holds the other’s required second lock in this example.',
  },
  'atomic-increments-under-concurrency': {
    fields: [
      {
        label: 'Door A',
        kind: 'range',
        min: 1,
        max: 9,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Door B',
        kind: 'range',
        min: 1,
        max: 9,
        initial: 5,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'Two doors count visitors to the same exhibition starting at 50.',
    shade: 'gold',
    guide:
      'The atomic path must end at 50 plus both arrivals. The stale path should reveal which update is missing.',
  },
  'retrying-a-serialisation-failure': {
    fields: [
      {
        label: 'On duty',
        kind: 'range',
        min: 2,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Recheck on retry',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'Two coordinators each try to release one of the last available support staff while keeping at least one person on duty.',
    shade: 'plum',
    guide:
      'With two staff at first, the second release should be declined after a retry sees only one remaining person.',
  },
  'lock-waits-versus-statement-timeouts': {
    fields: [
      {
        label: 'Wait',
        kind: 'range',
        min: 25,
        max: 425,
        initial: 125,
        step: 50,
        suffix: 'ms',
      },
      {
        label: 'Execution',
        kind: 'range',
        min: 25,
        max: 725,
        initial: 525,
        step: 50,
        suffix: 'ms',
      },
    ],
    caption:
      'A schedule update is allowed 200 milliseconds for one lock and 600 milliseconds for the full statement.',
    shade: 'dusk',
    guide:
      'A short wait with slow execution should hit the statement limit. A long initial wait should hit the lock limit first.',
  },
  'ordering-columns-in-a-composite-index': {
    fields: [
      {
        label: 'Leading key',
        kind: 'choice',
        choices: ['Workshop', 'Day'],
        initial: 'Workshop',
      },
      {
        label: 'Days',
        kind: 'range',
        min: 1,
        max: 30,
        initial: 7,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A studio searches one of ten workshops for bookings in the final seven days of a 30-day period.',
    shade: 'sea',
    guide:
      'Both orders should return the same matches. The estimated candidate span should reflect the leading column.',
  },
  'partial-indexes-for-active-records': {
    fields: [
      {
        label: 'Open percentage',
        kind: 'range',
        min: 1,
        max: 50,
        initial: 5,
        step: 1,
        suffix: '%',
      },
      {
        label: 'View',
        kind: 'choice',
        choices: ['Open queue', 'All rows'],
        initial: 'Open queue',
      },
    ],
    caption: 'A help desk has 10,000 tickets and a small queue awaiting a reply.',
    shade: 'rust',
    guide:
      'The partial index should contain only the open subset. It cannot answer an unfiltered request by itself.',
  },
  'indexes-on-calculated-expressions': {
    fields: [
      {
        label: 'Index',
        kind: 'choice',
        choices: ['Raw', 'Lowercase'],
        initial: 'Raw',
      },
      {
        label: 'Query',
        kind: 'choice',
        choices: ['Lowercase', 'Raw'],
        initial: 'Lowercase',
      },
    ],
    caption: 'A record shop looks up album codes in lowercase while preserving their printed case.',
    shade: 'sky',
    guide:
      'The expression index should match the lowercase query. A plain equality search uses a different expression.',
  },
  'covering-indexes-and-heap-visits': {
    fields: [
      {
        label: 'Status included',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Visible rows',
        kind: 'range',
        min: 0,
        max: 40,
        initial: 30,
        step: 5,
        suffix: '',
      },
    ],
    caption:
      'A dispatch desk looks up tracking codes and wants the delivery status for 40 matching parcels.',
    shade: 'sage',
    guide:
      'With the field missing, all sample matches need table data. With full visibility and coverage the estimate reaches zero heap fetches.',
  },
  'indexes-for-sorted-first-page-queries': {
    fields: [
      {
        label: 'Index order',
        kind: 'choice',
        choices: ['Mixed', 'Both ascending'],
        initial: 'Mixed',
      },
      {
        label: 'Limit',
        kind: 'range',
        min: 5,
        max: 50,
        initial: 10,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'An auction page shows the highest offers first and the oldest among equal offers.',
    shade: 'gold',
    guide:
      'The mixed order must preserve earlier times within each price. Reversing both columns would reverse ties as well.',
  },
  'estimating-index-selectivity': {
    fields: [
      {
        label: 'Rows matching',
        kind: 'range',
        min: 1,
        max: 99,
        initial: 6,
        step: 1,
        suffix: '%',
      },
    ],
    caption:
      'An archive filters a 20,000-row catalogue by a rare collection code or a common town.',
    shade: 'plum',
    guide:
      'One percent should produce 200 matching rows and 99 percent 19,800. The example must not promise a fixed planner cutoff.',
  },
  'balancing-index-benefits-against-writes': {
    fields: [
      {
        label: 'Secondary indexes',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Inserts per second',
        kind: 'range',
        min: 50,
        max: 500,
        initial: 200,
        step: 50,
        suffix: '',
      },
    ],
    caption: 'A telemetry service writes samples to a table with several full indexes.',
    shade: 'dusk',
    guide:
      'Zero secondary indexes should still leave the primary index cost. Each full secondary index adds one entry per inserted row.',
  },
  'block-range-indexes-for-ordered-data': {
    fields: [
      {
        label: 'Storage',
        kind: 'choice',
        choices: ['Chronological', 'Shuffled'],
        initial: 'Chronological',
      },
      {
        label: 'Day',
        kind: 'range',
        min: 1,
        max: 20,
        initial: 8,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A sensor archive groups readings into four physical ranges with a day minimum and maximum.',
    shade: 'berry',
    guide:
      'A day inside a summary is only a candidate. A summary outside the day can be safely excluded in the model.',
  },
  'extracting-json-values-as-text-or-json': {
    fields: [
      {
        label: 'Operator',
        kind: 'choice',
        choices: ['JSON', 'Text'],
        initial: 'JSON',
      },
      {
        label: 'Field',
        kind: 'choice',
        choices: ['station', 'temperature'],
        initial: 'station',
      },
    ],
    caption: 'A weather record contains a numeric temperature and a station name.',
    shade: 'rust',
    guide:
      'The JSON string should keep its quotes while text extraction returns its contents. Numeric text still has a text type.',
  },
  'distinguishing-a-missing-json-key-from-json-null': {
    fields: [
      {
        label: 'Lens',
        kind: 'choice',
        choices: ['Missing', 'Unknown', 'Named'],
        initial: 'Missing',
      },
    ],
    caption: 'A camera profile sometimes omits a lens field and sometimes records an unknown lens.',
    shade: 'sky',
    guide:
      'An explicit null should have a key and a JSON type of null. An omitted field has no key at all.',
  },
  'querying-nested-json-paths': {
    fields: [
      {
        label: 'Index',
        kind: 'range',
        min: 0,
        max: 3,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'An itinerary contains two stops and a nested city field within each address.',
    shade: 'sage',
    guide:
      'Index zero returns the first city. An absent stop should yield a missing value without being confused with a blank city.',
  },
  'expanding-a-json-array-into-rows': {
    fields: [
      {
        label: 'Items',
        kind: 'range',
        min: 0,
        max: 4,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A bakery receipt contains a changing number of different pastries.',
    shade: 'gold',
    guide:
      'The expansion should preserve order. An empty array should generate no child rows in this cross join.',
  },
  'json-containment-for-nested-filters': {
    fields: [
      {
        label: 'Size',
        kind: 'choice',
        choices: ['M', 'S'],
        initial: 'M',
      },
      {
        label: 'Colour',
        kind: 'choice',
        choices: ['Green', 'Blue'],
        initial: 'Green',
      },
    ],
    caption: 'A bike shop wants a single variant that is both green and medium.',
    shade: 'plum',
    guide: 'A green small and a blue medium must not qualify as one green medium variant.',
  },
  'updating-one-nested-json-value': {
    fields: [
      {
        label: 'Size',
        kind: 'range',
        min: 12,
        max: 24,
        initial: 18,
        step: 2,
        suffix: 'px',
      },
      {
        label: 'Theme exists',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A reader changes the font size inside a stored theme with an existing contrast setting.',
    shade: 'dusk',
    guide:
      'The contrast choice should survive a valid update. An absent parent should be handled deliberately before setting the nested key.',
  },
  'building-nested-json-from-related-rows': {
    fields: [
      {
        label: 'Exercises',
        kind: 'range',
        min: 0,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A lesson response embeds its exercises underneath one chapter name.',
    shade: 'berry',
    guide:
      'An empty chapter should return an empty list, with no fabricated child containing a null ID.',
  },
  'sorting-json-numbers-by-value': {
    fields: [
      {
        label: 'Ordering',
        kind: 'choice',
        choices: ['Text', 'Numeric'],
        initial: 'Text',
      },
      {
        label: 'Unknown weight',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A tool list contains weights of 3, 20 and 100 grams stored in JSON.',
    shade: 'sea',
    guide: 'Numeric order should place 3 before 20 before 100, with any missing reading last.',
  },
  'normalising-words-for-full-text-search': {
    fields: [
      {
        label: 'Dictionary',
        kind: 'choice',
        choices: ['English', 'Simple'],
        initial: 'English',
      },
      {
        label: 'Query',
        kind: 'choice',
        choices: ['run', 'runs'],
        initial: 'run',
      },
    ],
    caption: 'A sports archive compares a query for run with three short captions.',
    shade: 'sky',
    guide:
      'The English fixture should connect running and runs with run. A prefix in an unrelated word must not count.',
  },
  'stop-words-and-empty-search-queries': {
    fields: [
      {
        label: 'Input',
        kind: 'choice',
        choices: ['the and of', 'the moon', 'moon and tide'],
        initial: 'the and of',
      },
    ],
    caption: 'A journal reader searches the archive for a phrase made entirely of common words.',
    shade: 'sage',
    guide: 'An empty token set must result in a suggestion. A meaningful word should be preserved.',
  },
  'phrase-matching-by-word-position': {
    fields: [
      {
        label: 'Mode',
        kind: 'choice',
        choices: ['All words', 'Phrase'],
        initial: 'All words',
      },
    ],
    caption: 'A birdwatching archive needs red kite as a phrase to identify a species.',
    shade: 'gold',
    guide:
      'A red balloon near a kite should pass the word test but fail the adjacent phrase requirement.',
  },
  'combining-required-and-excluded-search-terms': {
    fields: [
      {
        label: 'Exclude',
        kind: 'choice',
        choices: ['milk', 'coconut', 'nothing'],
        initial: 'milk',
      },
    ],
    caption: 'A menu reader looks for rice dishes while leaving out milk or coconut.',
    shade: 'plum',
    guide:
      'Every result must contain rice and none should contain the selected excluded term. A plain rice dish should always remain.',
  },
  'boosting-titles-in-document-ranking': {
    fields: [
      {
        label: 'Title points',
        kind: 'range',
        min: 1,
        max: 8,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A craft guide ranks a page titled Marbling against a general page with three body mentions.',
    shade: 'dusk',
    guide:
      'At a weight of three both examples tie in the toy score. A larger weight should favour the heading.',
  },
  'prefix-queries-for-autocomplete': {
    fields: [
      {
        label: 'Prefix',
        kind: 'choice',
        choices: ['cer', 'ceramic', 'art'],
        initial: 'cer',
      },
    ],
    caption: 'A class finder suggests courses from the first letters of a craft name.',
    shade: 'berry',
    guide:
      'The prefix cer should include ceramic and ceramics. It must not include concert just because those letters appear inside it.',
  },
  'choosing-full-text-versus-substring-search': {
    fields: [
      {
        label: 'Term',
        kind: 'choice',
        choices: ['520', 'motor', 'AX520Z'],
        initial: '520',
      },
      {
        label: 'Mode',
        kind: 'choice',
        choices: ['Word', 'Substring'],
        initial: 'Word',
      },
    ],
    caption: 'A repair catalogue contains part code AX520Z and a short phrase naming the part.',
    shade: 'sea',
    guide:
      'A middle fragment should match in substring mode. A whole-token match should still find motor.',
  },
  'keeping-a-stored-search-vector-current': {
    fields: [
      {
        label: 'Refresh automatically',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Title',
        kind: 'choice',
        choices: ['Wetlands', 'Beaches'],
        initial: 'Wetlands',
      },
    ],
    caption: 'A guide originally titled Beaches is renamed to Wetlands in an admin editor.',
    shade: 'rust',
    guide:
      'A current index should respond to the new term as soon as the change commits. A stale copy exposes the mismatch.',
  },
  'preserving-leading-zeroes-during-import': {
    fields: [
      {
        label: 'Read as',
        kind: 'choice',
        choices: ['Numbers', 'Text'],
        initial: 'Numbers',
      },
    ],
    caption: 'Three store codes arrive in a CSV, including 007 and 7 as distinct branches.',
    shade: 'sage',
    guide:
      'A text import must preserve both forms exactly. The numeric preview should expose an accidental collision.',
  },
  'recognising-missing-value-markers': {
    fields: [
      {
        label: 'Policy',
        kind: 'choice',
        choices: ['Default example', 'Explicit markers'],
        initial: 'Default example',
      },
    ],
    caption: 'A sales export uses NA for North America and a dash for unknown territory.',
    shade: 'gold',
    guide:
      'The reviewed policy should keep NA as a region, mark the dash missing and preserve Europe.',
  },
  'keeping-the-right-duplicate-record': {
    fields: [
      {
        label: 'Method',
        kind: 'choice',
        choices: ['Last arrival', 'Latest revision'],
        initial: 'Last arrival',
      },
      {
        label: 'Newest first',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A supplier sends the newest catalogue price before yesterday’s older price.',
    shade: 'plum',
    guide: 'The revision-based result must remain the same regardless of arrival order.',
  },
  'validating-merge-cardinality': {
    fields: [
      {
        label: 'Directory copies',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Orders',
        kind: 'range',
        min: 1,
        max: 8,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A report joins multiple ticket purchases to a venue directory with an accidental duplicate venue.',
    shade: 'dusk',
    guide:
      'A many-to-one validation must reject duplicated venue keys even when the purchase records are valid.',
    variation: [1, 3],
  },
  'unpivoting-wide-spreadsheets': {
    fields: [
      {
        label: 'Months',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A vegetable co-op records two growers with one column per monthly delivery.',
    shade: 'berry',
    guide:
      'Two growers and three months should create six measurements while retaining the grower names.',
  },
  'pivot-tables-with-duplicate-coordinates': {
    fields: [
      {
        label: 'Aggregate',
        kind: 'choice',
        choices: ['sum', 'mean'],
        initial: 'sum',
      },
      {
        label: 'Second shift',
        kind: 'range',
        min: 2,
        max: 20,
        initial: 14,
        step: 2,
        suffix: '',
      },
    ],
    caption: 'A garden centre records two Monday shifts and one Tuesday shift at the same till.',
    shade: 'sea',
    guide:
      'The single Tuesday shift must stay unchanged. Monday should combine both observations according to the selected function.',
  },
  'filling-short-gaps-within-groups': {
    fields: [
      {
        label: 'Carry limit',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Group by panel',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'Two display panels report brightness every minute, with two missing readings and a new device.',
    shade: 'rust',
    guide:
      'A new device’s first missing value must stay unknown until it reports. A long run should stop filling at the limit.',
    variation: [2, false],
  },
  'safe-numeric-conversion-with-rejected-rows': {
    fields: [
      {
        label: 'Sample',
        kind: 'choice',
        choices: ['8 kg', '8', '0', 'Blank'],
        initial: '8 kg',
      },
    ],
    caption: 'An orchard records a sample weight as 8, zero, a blank or a mistyped unit.',
    shade: 'sky',
    guide:
      'A real zero should remain valid. A blank should be missing and a text mistake should enter the review count.',
  },
  'sqlite-type-affinity-and-strict-tables': {
    fields: [
      {
        label: 'Mode',
        kind: 'choice',
        choices: ['Flexible', 'Strict'],
        initial: 'Flexible',
      },
      {
        label: 'Input',
        kind: 'choice',
        choices: ['three', '12', '2.5'],
        initial: 'three',
      },
    ],
    caption: 'A field app imports a bag count from a small text file.',
    shade: 'gold',
    guide:
      'A numeric string representing an exact integer can be converted. A word must fail in a strict integer column.',
  },
  'sqlite-row-ids-and-automatic-numbering': {
    fields: [
      {
        label: 'Allocation',
        kind: 'choice',
        choices: ['Ordinary', 'Autoincrement'],
        initial: 'Ordinary',
      },
      {
        label: 'Highest row removed',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A sticker register once had labels 1 through 5. The highest label is removed before another is added.',
    shade: 'plum',
    guide:
      'In the sample the next ordinary ID can be 5 after removal. The autoincrement example should move past the historic maximum.',
  },
  'enabling-sqlite-foreign-key-checks-per-connection': {
    fields: [
      {
        label: 'Window A',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Window B',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'Two app windows open one catalogue and attempt to reference a missing category.',
    shade: 'dusk',
    guide:
      'Both connections should reject the missing parent when enabled. Opening a fresh connection needs its own verified setting.',
  },
  'targeted-sqlite-upserts': {
    fields: [
      {
        label: 'Incoming revision',
        kind: 'range',
        min: 2,
        max: 8,
        initial: 5,
        step: 1,
        suffix: '',
      },
      {
        label: 'Incoming count',
        kind: 'range',
        min: 60,
        max: 140,
        initial: 110,
        step: 10,
        suffix: '',
      },
    ],
    caption:
      'A trail counter receives a new total and revision for station X while preserving a local note.',
    shade: 'berry',
    guide:
      'An older or identical revision should leave revision 4 intact. A newer one should update the count without deleting the note.',
    variation: [4, 110],
  },
  'sqlite-wal-readers-and-writers': {
    fields: [
      {
        label: 'First write committed',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Reopen reader',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A local journal has one open reader while two windows try to edit.',
    shade: 'sea',
    guide:
      'An existing snapshot should keep its prior view. A fresh read after commit should see the new version and the next writer can proceed.',
  },
  'sqlite-busy-timeouts': {
    fields: [
      {
        label: 'Lock held',
        kind: 'range',
        min: 0,
        max: 800,
        initial: 350,
        step: 50,
        suffix: 'ms',
      },
      {
        label: 'Wait budget',
        kind: 'range',
        min: 0,
        max: 900,
        initial: 200,
        step: 50,
        suffix: 'ms',
      },
    ],
    caption: 'A note editor tries to save while another short transaction holds a lock.',
    shade: 'rust',
    guide:
      'An immediately available lock should not need a retry. A much longer conflict should yield a recoverable busy message.',
    variation: [350, 400],
  },
  'scope-of-an-in-memory-sqlite-database': {
    fields: [
      {
        label: 'Database',
        kind: 'choice',
        choices: ['Memory', 'Test file'],
        initial: 'Memory',
      },
      {
        label: 'Reader',
        kind: 'choice',
        choices: ['New connection', 'Same connection'],
        initial: 'New connection',
      },
    ],
    caption: 'A test creates a sample product table and then invokes a repository query.',
    shade: 'sky',
    guide:
      'A fresh plain in-memory connection should not see the original table. A new connection to the same file should see committed data.',
  },
  'sqlite-date-storage-conventions': {
    fields: [
      {
        label: 'Month format',
        kind: 'choice',
        choices: ['Unpadded', 'Padded'],
        initial: 'Unpadded',
      },
    ],
    caption: 'A library stores two due dates in February and October.',
    shade: 'sage',
    guide:
      'With four-digit years and two-digit months, February should sort before October. Unpadded month strings reveal the risk.',
  },
  'declaring-the-grain-of-a-fact-table': {
    fields: [
      {
        label: 'Order lines',
        kind: 'range',
        min: 1,
        max: 8,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A bike shop charges six credits to deliver one order containing several parts.',
    shade: 'plum',
    guide:
      'One order with four lines should still cost six credits to deliver. A repeated header total will report 24.',
  },
  'role-playing-calendar-dimensions': {
    fields: [
      {
        label: 'Group by',
        kind: 'choice',
        choices: ['Booked', 'Visited'],
        initial: 'Booked',
      },
    ],
    caption: 'A gallery sells tickets in March for tours that run in April.',
    shade: 'dusk',
    guide:
      'The month of the visit must contain all three tickets. Switching to the booking month should split them across March and April.',
  },
  'tracking-changes-in-a-dimension': {
    fields: [
      {
        label: 'Change policy',
        kind: 'choice',
        choices: ['Overwrite', 'Keep dated versions'],
        initial: 'Overwrite',
      },
    ],
    caption: 'A flower shop moves from Pier to Hill on 1 July.',
    shade: 'berry',
    guide:
      'With dated versions, a June receipt stays at Pier and a receipt on 1 July belongs to Hill. Verify there is no overlap.',
  },
  'surrogate-keys-for-combined-sources': {
    fields: [
      {
        label: 'Lookup',
        kind: 'choice',
        choices: ['Number only', 'Source and number'],
        initial: 'Number only',
      },
    ],
    caption: 'Two clubs send a member list to one events team.',
    shade: 'sea',
    guide:
      'Each club’s member 101 needs an independent key. Replaying the same source file must reuse the assigned keys.',
  },
  'unknown-dimension-members': {
    fields: [
      {
        label: 'Policy',
        kind: 'choice',
        choices: ['Skip unmatched', 'Unknown bucket'],
        initial: 'Skip unmatched',
      },
      {
        label: 'Route file ready',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A courier logs parcels before the route file finishes loading.',
    shade: 'rust',
    guide:
      'When the file is missing, the unknown bucket should keep the total at 24. After matching, every parcel has a route.',
  },
  'late-events-in-an-incremental-load': {
    fields: [
      {
        label: 'Read by',
        kind: 'choice',
        choices: ['Scan time', 'Arrival time'],
        initial: 'Scan time',
      },
      {
        label: 'Replay file',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A station uploads old ticket scans when its connection returns.',
    shade: 'sky',
    guide:
      'A Monday scan uploaded on Wednesday must change Monday’s total exactly once, including when the import is retried.',
  },
  'snapshot-and-flow-measures': {
    fields: [
      {
        label: 'Measure',
        kind: 'choice',
        choices: ['Delivered', 'Closing stock'],
        initial: 'Delivered',
      },
    ],
    caption: 'A bakery records new flour bags and the number left each night.',
    shade: 'sage',
    guide:
      'Three deliveries of two, one and four bags total seven. The final stock must equal the last count of nine bags.',
  },
  'weighted-many-to-many-bridges': {
    fields: [
      {
        label: 'Sound share',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 40,
        step: 5,
        suffix: '%',
      },
    ],
    caption: 'A festival splits 80 hours of work between sound and lighting.',
    shade: 'gold',
    guide:
      'A 25 percent share must allocate 20 hours to sound and 60 to lighting. The two figures must always add to 80.',
  },
  'standardising-a-numeric-feature': {
    fields: [
      {
        label: 'Humidity',
        kind: 'range',
        min: 30,
        max: 90,
        initial: 70,
        step: 1,
        suffix: '',
      },
      {
        label: 'Training spread',
        kind: 'choice',
        choices: ['5', '10'],
        initial: '5',
      },
    ],
    caption: 'A greenhouse model compares humidity readings around a training average of 60.',
    shade: 'sage',
    guide:
      'At 70 with a spread of 5 the score should be 2. At 60 the result must be zero for either spread.',
  },
  'min-max-scaling-beyond-the-training-range': {
    fields: [
      {
        label: 'Parcel weight',
        kind: 'range',
        min: 0,
        max: 20,
        initial: 15,
        step: 1,
        suffix: '',
      },
      {
        label: 'Clip result',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A new parcel is heavier than any parcel in the sample.',
    shade: 'gold',
    guide:
      'A weight of 15 maps to 1.3 before clipping and 1 after clipping. Confirm the stored training bounds remain unchanged.',
  },
  'median-imputation-for-missing-measurements': {
    fields: [
      {
        label: 'Last training count',
        kind: 'range',
        min: 6,
        max: 100,
        initial: 20,
        step: 1,
        suffix: '',
      },
      {
        label: 'New entry',
        kind: 'choice',
        choices: ['Missing', 'Recorded zero'],
        initial: 'Missing',
      },
    ],
    caption: 'A bike counter sometimes goes offline overnight.',
    shade: 'plum',
    guide:
      'With readings 1, 2, 4, 6 and 100 the median stays at 4. A recorded zero must still be zero.',
    variation: [20, 'Recorded zero'],
  },
  'one-hot-encoding-with-unseen-categories': {
    fields: [
      {
        label: 'Colour',
        kind: 'choice',
        choices: ['Blue', 'Gold', 'Red', 'Teal'],
        initial: 'Blue',
      },
    ],
    caption: 'A catalogue adds teal to a range that previously had three colours.',
    shade: 'dusk',
    guide:
      'The output must stay three columns wide. Teal should leave all switches off under this policy.',
  },
  'ordinal-encoding-for-ordered-labels': {
    fields: [
      {
        label: 'Level',
        kind: 'choice',
        choices: ['Beginner', 'Intermediate', 'Advanced'],
        initial: 'Beginner',
      },
      {
        label: 'Ordering',
        kind: 'choice',
        choices: ['Course order', 'Alphabetical'],
        initial: 'Course order',
      },
    ],
    caption: 'A learning app groups lessons into three difficulty levels.',
    shade: 'berry',
    guide:
      'Course order must map Beginner to 0, Intermediate to 1 and Advanced to 2, regardless of input row order.',
  },
  'encoding-time-on-a-circle': {
    fields: [
      {
        label: 'Start hour',
        kind: 'range',
        min: 0,
        max: 23,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A radio station groups shows near the midnight slot.',
    shade: 'sea',
    guide:
      'Hours 1 and 23 should be equally far from midnight on the clock and have opposite sine coordinates.',
  },
  'log-transforms-for-skewed-counts': {
    fields: [
      {
        label: 'Scale',
        kind: 'choice',
        choices: ['Raw', 'Log one plus'],
        initial: 'Raw',
      },
      {
        label: 'Largest channel',
        kind: 'range',
        min: 100,
        max: 10000,
        initial: 2200,
        step: 100,
        suffix: '',
      },
    ],
    caption: 'A video library wants to compare reach across small and large channels.',
    shade: 'rust',
    guide:
      'A count of zero must map to zero. The transformed values should keep the same order as the raw counts.',
  },
  'bucket-boundaries-for-continuous-values': {
    fields: [
      {
        label: 'Session minutes',
        kind: 'range',
        min: 0,
        max: 45,
        initial: 9,
        step: 1,
        suffix: '',
      },
      {
        label: 'First cut',
        kind: 'range',
        min: 5,
        max: 20,
        initial: 10,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A reading app labels sessions as short, regular or long.',
    shade: 'sky',
    guide:
      'Exactly ten minutes belongs to Regular with the 10 and 30 cut points. Exactly 30 belongs to Long.',
  },
  'reserving-a-final-test-set': {
    fields: [
      {
        label: 'Test share',
        kind: 'range',
        min: 10,
        max: 30,
        initial: 20,
        step: 5,
        suffix: '%',
      },
      {
        label: 'Choose settings on',
        kind: 'choice',
        choices: ['Validation', 'Test'],
        initial: 'Validation',
      },
    ],
    caption: 'A postcard sorter has 500 labelled cards available for development.',
    shade: 'gold',
    guide:
      'With a 20 percent test split and 50 validation cards, 350 remain for training. Tuning on test cards should flag a problem.',
    variation: [20, 'Test'],
  },
  'stratifying-a-split-by-label': {
    fields: [
      {
        label: 'Sampling',
        kind: 'choice',
        choices: ['Unlucky draw', 'Stratified'],
        initial: 'Unlucky draw',
      },
      {
        label: 'Test clips',
        kind: 'range',
        min: 10,
        max: 40,
        initial: 20,
        step: 10,
        suffix: '',
      },
    ],
    caption: 'A set of 100 sound clips includes only ten whistles.',
    shade: 'plum',
    guide:
      'With 20 test clips, a proportionate split puts two whistles in test and eight in training.',
  },
  'keeping-related-samples-together': {
    fields: [
      {
        label: 'Split by',
        kind: 'choice',
        choices: ['Photo', 'Mug'],
        initial: 'Photo',
      },
    ],
    caption: 'A ceramics shop takes two photos of each mug, front and back.',
    shade: 'dusk',
    guide: 'No mug identifier should occur in both columns when the split uses object IDs.',
  },
  'rolling-forecast-validation': {
    fields: [
      {
        label: 'Last training week',
        kind: 'range',
        min: 4,
        max: 9,
        initial: 5,
        step: 1,
        suffix: '',
      },
      {
        label: 'Wait one week',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A boat operator forecasts passenger counts two weeks ahead at a time.',
    shade: 'berry',
    guide:
      'With four training weeks and one gap week, testing must use weeks six and seven. No future week can enter training.',
  },
  'fitting-preprocessing-inside-a-fold': {
    fields: [
      {
        label: 'Fit average on',
        kind: 'choice',
        choices: ['All rows', 'Training only'],
        initial: 'All rows',
      },
      {
        label: 'Held-out value',
        kind: 'range',
        min: 8,
        max: 60,
        initial: 28,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A seed-size model has training measurements 2, 4 and 6 and one unusually large test sample.',
    shade: 'sea',
    guide:
      'Using only training data must always centre the value 4 at zero, regardless of the test measurement.',
  },
  'interpreting-scores-across-folds': {
    fields: [
      {
        label: 'Reader',
        kind: 'choice',
        choices: ['Steady', 'Uneven'],
        initial: 'Steady',
      },
    ],
    caption: 'Two handwriting readers each score 80 percent on average across four equal folds.',
    shade: 'rust',
    guide:
      'The steady reader has a four-point range and the uneven one has a forty-point range despite equal means.',
  },
  'learning-curves-and-data-needs': {
    fields: [
      {
        label: 'Pattern',
        kind: 'choice',
        choices: ['Closing gap', 'Flat scores'],
        initial: 'Closing gap',
      },
    ],
    caption: 'A garden app recognises plant varieties from photos of leaves.',
    shade: 'sky',
    guide:
      'In the flat case both scores stay near 60 percent. In the other case the gap shrinks as more examples arrive.',
  },
  'deduplicating-before-evaluation': {
    fields: [
      {
        label: 'Comparison',
        kind: 'choice',
        choices: ['Exact', 'Clean spacing and case'],
        initial: 'Exact',
      },
      {
        label: 'Test review',
        kind: 'choice',
        choices: ['Same words', 'Different adjective'],
        initial: 'Same words',
      },
    ],
    caption: 'A cafe review collection includes quoted copies with extra spaces.',
    shade: 'sage',
    guide:
      'Extra spaces and capitalisation should match. A meaningful change from warm to cold must remain distinct.',
  },
  'reading-a-confusion-matrix': {
    fields: [
      {
        label: 'Actual comment',
        kind: 'choice',
        choices: ['Spam', 'Useful'],
        initial: 'Spam',
      },
      {
        label: 'Decision',
        kind: 'choice',
        choices: ['Flag', 'Allow'],
        initial: 'Flag',
      },
    ],
    caption: 'A forum moderator reviews eight comments that have already been classified.',
    shade: 'plum',
    guide:
      'If a useful message is flagged, only the false-alarm cell should increase. All four cells must sum to nine.',
  },
  'precision-and-recall-at-a-threshold': {
    fields: [
      {
        label: 'Minimum score',
        kind: 'range',
        min: 10,
        max: 90,
        initial: 40,
        step: 10,
        suffix: '',
      },
    ],
    caption: 'A wildlife camera sorts six images for a bird watcher. Four contain birds.',
    shade: 'dusk',
    guide:
      'At 80 the two retained images are birds. Precision reaches 100 percent, but recall falls to half.',
  },
  'detecting-misleading-accuracy': {
    fields: [
      {
        label: 'Damaged parcels',
        kind: 'range',
        min: 1,
        max: 40,
        initial: 8,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'An inspection line checks 100 parcels and reports them all as intact.',
    shade: 'berry',
    guide:
      'At one damaged parcel the overall accuracy is 99 percent and damaged-item recall is zero. Balanced accuracy remains 50 percent.',
  },
  'f1-as-a-balance-between-two-rates': {
    fields: [
      {
        label: 'Correct tags',
        kind: 'range',
        min: 1,
        max: 10,
        initial: 5,
        step: 1,
        suffix: '',
      },
      {
        label: 'False tags',
        kind: 'range',
        min: 0,
        max: 10,
        initial: 0,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A recipe tagger finds some of ten vegetarian recipes and also labels some meat dishes.',
    shade: 'sea',
    guide:
      'With five correct tags and no false tags, precision should be 100 percent, recall 50 percent and F1 about 67 percent.',
  },
  'macro-and-weighted-averages': {
    fields: [
      {
        label: 'Book requests',
        kind: 'range',
        min: 10,
        max: 190,
        initial: 90,
        step: 10,
        suffix: '',
      },
    ],
    caption: 'A request sorter recognises all book requests and half of the ten map requests.',
    shade: 'rust',
    guide:
      'With 90 book requests, macro recall should be 75 percent and weighted recall 95 percent.',
  },
  'checking-probability-calibration': {
    fields: [
      {
        label: 'On-time deliveries',
        kind: 'range',
        min: 20,
        max: 100,
        initial: 60,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A depot collects 100 estimates that each say 80 percent on time.',
    shade: 'sky',
    guide:
      'An outcome of 60 out of 100 shows a 20-point overestimate in this band. One band alone cannot validate the whole model.',
  },
  'abstaining-on-uncertain-predictions': {
    fields: [
      {
        label: 'Confidence floor',
        kind: 'range',
        min: 50,
        max: 95,
        initial: 70,
        step: 5,
        suffix: '',
      },
    ],
    caption:
      'An archive assigns genres to six recordings with a human available for doubtful items.',
    shade: 'sage',
    guide: 'At a cutoff of 90 only two items should be auto-filed and four should wait for review.',
  },
  'pairwise-intuition-for-roc-auc': {
    fields: [
      {
        label: 'Second saved score',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 30,
        step: 10,
        suffix: '',
      },
    ],
    caption: 'A music app scores two saved tracks and two skipped tracks.',
    shade: 'gold',
    guide:
      'With saved scores 90 and 50 and skipped scores 50 and 20, the ranking should earn 3.5 of four points.',
  },
  'mean-absolute-error-in-everyday-units': {
    fields: [
      {
        label: 'Third arrival',
        kind: 'range',
        min: 2,
        max: 20,
        initial: 12,
        step: 1,
        suffix: 'min',
      },
    ],
    caption: 'A transit display predicts ten minutes for each of three arrivals.',
    shade: 'dusk',
    guide:
      'At 8, 10 and 12 minutes the errors have sizes 2, 0 and 2. Their mean should be about 1.33 minutes.',
  },
  'root-mean-squared-error-and-large-misses': {
    fields: [
      {
        label: 'Fifth miss',
        kind: 'range',
        min: 1,
        max: 30,
        initial: 9,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A print shop gets four sheet counts wrong by one and a fifth by a variable amount.',
    shade: 'berry',
    guide:
      'Five one-sheet errors must give both scores a value of one. A ten-sheet miss should put RMSE above MAE.',
  },
  'signed-residuals-and-forecast-bias': {
    fields: [
      {
        label: 'Forecast adjustment',
        kind: 'range',
        min: -5,
        max: 15,
        initial: 0,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A lunch counter predicts 50 sandwiches every day for four days.',
    shade: 'sea',
    guide:
      'Adding five should give a mean residual of zero across these days while individual misses remain visible.',
  },
  'interpreting-negative-r-squared': {
    fields: [
      {
        label: 'Estimates',
        kind: 'choice',
        choices: ['Close', 'Mean', 'Poor'],
        initial: 'Close',
      },
    ],
    caption:
      'A planner predicts the number of empty desks on three days with actual counts 2, 4 and 6.',
    shade: 'rust',
    guide:
      'Always predicting four must give zero. Predicting eight every day should produce a negative score.',
  },
  'percentage-error-near-zero': {
    fields: [
      {
        label: 'Actual passengers',
        kind: 'range',
        min: 0,
        max: 50,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A ferry’s forecast is two passengers above the true count on each run.',
    shade: 'sky',
    guide:
      'At one passenger the absolute percentage error is 200 percent. At zero show the missing denominator explicitly.',
  },
  'seasonal-naive-baselines': {
    fields: [
      {
        label: 'Saturday visitors',
        kind: 'range',
        min: 10,
        max: 100,
        initial: 67,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A pool has 18 visitors on Friday and 65 on the previous Saturday. The model predicts 72 for Saturday.',
    shade: 'sage',
    guide:
      'For 65 visitors last Saturday is exact. For 72 visitors the model should beat both historical estimates.',
  },
  'prediction-interval-coverage': {
    fields: [
      {
        label: 'Margin',
        kind: 'range',
        min: 0,
        max: 20,
        initial: 5,
        step: 1,
        suffix: 'min',
      },
    ],
    caption: 'A repair desk quotes a central time of 30 minutes for five sample jobs.',
    shade: 'gold',
    guide:
      'A five-minute margin covers three jobs, including the upper endpoint. A fifteen-minute margin covers all five.',
  },
  'quantile-loss-for-uneven-consequences': {
    fields: [
      {
        label: 'Chairs',
        kind: 'range',
        min: 35,
        max: 65,
        initial: 45,
        step: 1,
        suffix: '',
      },
      {
        label: 'Target percentile',
        kind: 'range',
        min: 50,
        max: 90,
        initial: 80,
        step: 10,
        suffix: '',
      },
    ],
    caption:
      'A library expects 50 guests for a reading and gives extra weight to an undersupply of chairs.',
    shade: 'plum',
    guide:
      'At the 80th percentile, five too few costs four loss units and five too many costs one. At the median both cost 2.5.',
  },
  'choosing-a-neighbour-count': {
    fields: [
      {
        label: 'Neighbours',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 2,
        suffix: '',
      },
    ],
    caption:
      'A plant nursery guesses whether a seedling is a fern or a palm from five similar records.',
    shade: 'berry',
    guide:
      'The nearest record is a fern. The first three favour palm and all five together favour fern.',
  },
  'distance-weighted-neighbour-voting': {
    fields: [
      {
        label: 'Voting',
        kind: 'choice',
        choices: ['Equal', 'Inverse distance'],
        initial: 'Equal',
      },
      {
        label: 'Linen distance',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A textile search has one close linen match and two more distant wool matches.',
    shade: 'sea',
    guide:
      'With distances 1, 4 and 5, linen should win with inverse weighting while wool wins with one vote per item.',
  },
  'radius-based-neighbourhoods': {
    fields: [
      {
        label: 'Radius',
        kind: 'range',
        min: 0,
        max: 10,
        initial: 3,
        step: 1,
        suffix: 'km',
      },
    ],
    caption: 'A cyclist looks for repair stations within a chosen distance along a straight route.',
    shade: 'rust',
    guide:
      'A radius of three should include stations at one and three kilometres. Zero must return a useful empty state.',
  },
  'moving-a-cluster-centre': {
    fields: [
      {
        label: 'Fourth stop',
        kind: 'range',
        min: 0,
        max: 20,
        initial: 8,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A warehouse tests a shelf position for items collected at stops 2, 4 and 6 and one new stop.',
    shade: 'sky',
    guide: 'At stop 12 the new centre should be 6. It falls at 4 when the fourth stop is also 4.',
  },
  'inspecting-the-elbow-in-cluster-cost': {
    fields: [
      {
        label: 'Groups',
        kind: 'range',
        min: 2,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A retailer compares six ways to group stores by their order patterns.',
    shade: 'sage',
    guide:
      'Moving from two to three groups saves 33 units. Going from three to four saves only four.',
  },
  'interpreting-a-silhouette-score': {
    fields: [
      {
        label: 'Within group',
        kind: 'range',
        min: 1,
        max: 10,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Closest other group',
        kind: 'range',
        min: 1,
        max: 10,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A podcast collection puts a mixed-language episode into one of three topics.',
    shade: 'gold',
    guide:
      'When both averages are four, the score must be zero. At eight within and four outside it should be minus one half.',
  },
  'density-clusters-and-isolated-points': {
    fields: [
      {
        label: 'Minimum samples',
        kind: 'range',
        min: 2,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Radius',
        kind: 'range',
        min: 1,
        max: 4,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A map team groups bike parking observations along a path.',
    shade: 'plum',
    guide:
      'At radius two and minimum three, position 5 is a border point next to the core at 3. Position 12 is isolated.',
  },
  'cutting-a-hierarchical-cluster-tree': {
    fields: [
      {
        label: 'Merge height',
        kind: 'range',
        min: 0,
        max: 9,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A cookbook groups herbs and fruit in a small tree of ingredient similarities.',
    shade: 'dusk',
    guide:
      'At height three the two herbs should be together and the two fruits together. At eight all four belong to one group.',
  },
  'choosing-how-many-results-to-retrieve': {
    fields: [
      {
        label: 'Results to keep',
        kind: 'range',
        min: 1,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A search for a kiln manual has three useful pages in a list of six.',
    shade: 'sea',
    guide:
      'At four results there are two relevant pages. Precision should be 50 percent and recall about 67 percent.',
  },
  'reciprocal-rank-of-the-first-good-answer': {
    fields: [
      {
        label: 'Correct page rank',
        kind: 'range',
        min: 1,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'An employee searches for the one page that explains room booking.',
    shade: 'rust',
    guide:
      'At rank two credit is 0.5. Beyond the visible cutoff it is zero, even if another page exists later.',
  },
  'average-precision-over-several-good-matches': {
    fields: [
      {
        label: 'Ordering',
        kind: 'choice',
        choices: ['Scattered', 'One missing', 'Best first'],
        initial: 'Scattered',
      },
    ],
    caption: 'A researcher wants all three reports on a bridge project.',
    shade: 'sky',
    guide:
      'The scattered order earns precision 1, 2/3 and 3/5 at its hits. Three hits at the top earn a perfect score.',
  },
  'graded-relevance-and-discounted-gain': {
    fields: [
      {
        label: 'First result',
        kind: 'choice',
        choices: ['Tip', 'Advert', 'Recipe'],
        initial: 'Tip',
      },
    ],
    caption: 'A recipe search has a full recipe, a short tip and an unrelated advert.',
    shade: 'sage',
    guide:
      'The ideal order must yield a normalised score of one. Burying the three-point recipe should lower it.',
  },
  'collapsing-repeated-documents-in-results': {
    fields: [
      {
        label: 'Group by source',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A hiking query returns three chunks of the same trail leaflet before the bus timetable.',
    shade: 'gold',
    guide:
      'With grouping the top passage A1 should survive alongside B1 and C1. The list should retain its original relative order.',
  },
  'coverage-of-relevance-judgements': {
    fields: [
      {
        label: 'Additional review',
        kind: 'choice',
        choices: ['Pending', 'Relevant', 'Irrelevant'],
        initial: 'Pending',
      },
    ],
    caption: 'A new furniture index suggests two chairs outside an older review pool.',
    shade: 'plum',
    guide:
      'With two confirmed matches and two unjudged items in five positions, precision could lie between 40 and 80 percent.',
  },
  'recall-of-a-candidate-shortlist': {
    fields: [
      {
        label: 'Candidate pool',
        kind: 'range',
        min: 3,
        max: 12,
        initial: 5,
        step: 1,
        suffix: '',
      },
      {
        label: 'Ideal reranker',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A help centre stores the correct warranty article at candidate rank seven.',
    shade: 'dusk',
    guide:
      'Six candidates should exclude the article even with reranking. Seven candidates with ideal reranking should show it in the top three.',
  },
  'comparing-rankings-query-by-query': {
    fields: [
      {
        label: 'Candidate',
        kind: 'choice',
        choices: ['Aggressive', 'Conservative'],
        initial: 'Aggressive',
      },
    ],
    caption:
      'A public directory changes the search order for hours, directions and accessible entrances.',
    shade: 'berry',
    guide:
      'The aggressive change gains two hits overall but loses the only hit for accessible entrances.',
  },
  'planning-a-context-window': {
    fields: [
      {
        label: 'Reply reserve',
        kind: 'range',
        min: 550,
        max: 2200,
        initial: 1100,
        step: 50,
        suffix: '',
      },
    ],
    caption:
      'A travel assistant has a fictional budget of 4,000 tokens and 700 tokens of fixed input.',
    shade: 'rust',
    guide: 'A reserve of 1,100 tokens leaves room for exactly four passages after the fixed input.',
  },
  'locating-citations-beside-claims': {
    fields: [
      {
        label: 'References',
        kind: 'choice',
        choices: ['End list', 'Inline'],
        initial: 'End list',
      },
      {
        label: 'Locker notice available',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A museum answer combines opening hours from one notice and a locker location from another.',
    shade: 'sky',
    guide: 'Without source B the answer must omit the locker claim and flag the missing evidence.',
  },
  'resolving-conflicting-source-versions': {
    fields: [
      {
        label: 'Booking month',
        kind: 'choice',
        choices: ['June', 'July'],
        initial: 'June',
      },
      {
        label: 'July revision approved',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A theatre’s existing guide says six seats per booking. A later revision proposes eight.',
    shade: 'sage',
    guide:
      'A June booking must keep six. In July, eight is allowed only when the new revision has taken effect.',
  },
  'checking-whether-all-parts-can-be-answered': {
    fields: [
      {
        label: 'Equipment list',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Sunday hours',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A visitor asks whether a studio has a wheel and opens on Sunday.',
    shade: 'gold',
    guide:
      'With only the equipment list present, the reply should confirm the wheel and leave Sunday opening unknown.',
  },
  'rewriting-follow-up-questions-for-search': {
    fields: [
      {
        label: 'Previous topic',
        kind: 'choice',
        choices: ['Pool', 'Cafe', 'Both'],
        initial: 'Pool',
      },
    ],
    caption: 'A visitor was discussing a swimming pool before asking about weekends.',
    shade: 'plum',
    guide:
      'When both the pool and cafe are active, the assistant should ask which one the visitor means.',
  },
  'keeping-headings-with-extracted-passages': {
    fields: [
      {
        label: 'Include heading',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Paper',
        kind: 'choice',
        choices: ['Cotton', 'Recycled'],
        initial: 'Cotton',
      },
    ],
    caption: 'A print guide uses the same phrase in two sections for different paper types.',
    shade: 'dusk',
    guide:
      'The same fragment should have a different heading and link for recycled and cotton paper.',
  },
  'building-a-compact-conversation-memory': {
    fields: [
      {
        label: 'Accept size change',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Blue confirmed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A poster brief changes from A4 to A3 while the colour decision stays open.',
    shade: 'berry',
    guide:
      'An unconfirmed colour must stay open. Accepting A3 should replace A4 with a reference to turn three.',
  },
  'verifying-a-numeric-claim-against-a-source': {
    fields: [
      {
        label: 'Claim',
        kind: 'choice',
        choices: ['250 g per box', '1 kg per box', '4 kg per box'],
        initial: '250 g per box',
      },
    ],
    caption: 'A packing sheet lists 250 grams per packet and four packets per box.',
    shade: 'sea',
    guide:
      'One kilogram must agree with four 250 gram packets. A 250 gram box should be flagged for a scope mix-up.',
    variation: ['1 kg per box'],
  },
  'separating-similar-tool-descriptions': {
    fields: [
      {
        label: 'Request',
        kind: 'choice',
        choices: ['Show free times', 'Draft a reservation', 'Help with Friday'],
        initial: 'Show free times',
      },
    ],
    caption: 'An events assistant can list open slots or prepare a draft booking.',
    shade: 'sky',
    guide:
      'Asking which times are free must choose the read-only lookup. A vague request should never create a booking.',
  },
  'repairing-invalid-tool-arguments': {
    fields: [
      {
        label: 'Width',
        kind: 'text',
        initial: '800',
      },
    ],
    caption: 'A photo export tool takes a whole-number width between 100 and 2,000 pixels.',
    shade: 'sage',
    guide:
      'A value of 800 should pass. A blank must produce a missing-field message and a decimal must fail the integer check.',
  },
  'matching-tool-replies-to-their-calls': {
    fields: [
      {
        label: 'Match by',
        kind: 'choice',
        choices: ['Arrival', 'Call ID'],
        initial: 'Arrival',
      },
      {
        label: 'Blue finishes first',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'An assistant looks up the stock of two colours of paint.',
    shade: 'gold',
    guide: 'Blue must always have nine tins and red must always have two when the call ID is used.',
  },
  'sequencing-dependent-tool-calls': {
    fields: [
      {
        label: 'Schedule',
        kind: 'choice',
        choices: ['Sequential', 'Independent reads together'],
        initial: 'Sequential',
      },
    ],
    caption:
      'A trip planner looks up a station in 80 ms, its timetable in 120 ms and weather in 150 ms.',
    shade: 'plum',
    guide:
      'The sequential route takes 350 ms. Overlapping the weather request should finish in 200 ms under these assumed timings.',
  },
  'using-structured-tool-results': {
    fields: [
      {
        label: 'Language',
        kind: 'choice',
        choices: ['English', 'French'],
        initial: 'English',
      },
      {
        label: 'Weight',
        kind: 'range',
        min: 250,
        max: 2000,
        initial: 1250,
        step: 250,
        suffix: 'g',
      },
    ],
    caption: 'A parcel scale supplies the same weight to an English and a French interface.',
    shade: 'dusk',
    guide:
      'Changing language should alter the phrase while preserving the same numeric grams in structured content.',
  },
  'reviewing-a-proposed-action-before-execution': {
    fields: [
      {
        label: 'Tuesday approved',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Current proposal',
        kind: 'choice',
        choices: ['Tuesday', 'Wednesday'],
        initial: 'Tuesday',
      },
    ],
    caption: 'An assistant prepares a date change for a fictional writing club.',
    shade: 'berry',
    guide:
      'A changed day must require a fresh review. No controls here should modify an actual calendar.',
  },
  'stopping-a-repeated-tool-loop': {
    fields: [
      {
        label: 'Pagination',
        kind: 'choice',
        choices: ['Circular', 'Normal'],
        initial: 'Circular',
      },
      {
        label: 'Call limit',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A catalogue search follows page tokens that can accidentally point back to the first page.',
    shade: 'sea',
    guide:
      'A sequence A, B, A should stop before the third read when the same state repeats. The hard limit should still cap a long valid sequence.',
  },
  'handling-tool-failures-without-false-success': {
    fields: [
      {
        label: 'Outcome',
        kind: 'choice',
        choices: ['Created', 'Missing template', 'Lost reply'],
        initial: 'Created',
      },
    ],
    caption: 'A workshop assistant requests a draft materials list from a planning service.',
    shade: 'rust',
    guide:
      'A missing template should request a correction. A lost reply should leave completion unknown until checked.',
  },
  'writing-a-test-case-with-a-verifiable-outcome': {
    fields: [
      {
        label: 'Notice',
        kind: 'choice',
        choices: ['Original', 'Paraphrase', 'Wrong day'],
        initial: 'Original',
      },
    ],
    caption: 'A notice must mention the hall and the new Friday meeting date.',
    shade: 'sage',
    guide:
      'The paraphrase should satisfy both fact checks while failing the exact text comparison. The wrong day must fail.',
  },
  'grading-the-resulting-state-of-an-agent-task': {
    fields: [
      {
        label: 'Saved state',
        kind: 'choice',
        choices: ['Nothing moved', 'Only blue moved', 'Both moved'],
        initial: 'Nothing moved',
      },
    ],
    caption: 'A desk assistant says it moved a blue folder to the archive.',
    shade: 'gold',
    guide:
      'Only the blue folder should move. A missing move or a change to both folders must fail the test.',
  },
  'defining-a-rubric-with-concrete-anchors': {
    fields: [
      {
        label: 'Reply',
        kind: 'choice',
        choices: ['Vague', 'Menu only', 'Full instructions'],
        initial: 'Vague',
      },
    ],
    caption:
      'A printing guide should explain where to find an export command and which format to choose.',
    shade: 'plum',
    guide:
      'A reply with a menu path alone should earn one point. Adding the correct format should earn two.',
  },
  'reversing-pair-order-in-comparative-grading': {
    fields: [
      {
        label: 'Reviewer',
        kind: 'choice',
        choices: ['Prefers first', 'Checks time', 'Always ties'],
        initial: 'Prefers first',
      },
    ],
    caption: 'Two descriptions explain a train change, but only B includes the departure time.',
    shade: 'dusk',
    guide:
      'A first-position reviewer must change its winner after reversal. A reviewer using the departure time should choose B twice.',
  },
  'success-at-least-once-versus-every-time': {
    fields: [
      {
        label: 'Third task',
        kind: 'choice',
        choices: ['One success', 'No successes', 'All successes'],
        initial: 'One success',
      },
    ],
    caption: 'Three fictional tasks each receive three attempts.',
    shade: 'berry',
    guide:
      'With two mixed tasks and one perfect task, all three pass at least once but only one passes every time.',
  },
  'separating-model-mistakes-from-test-failures': {
    fields: [
      {
        label: 'Fixture failures',
        kind: 'range',
        min: 0,
        max: 10,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A batch has 18 valid successes, two wrong answers and several broken fixtures.',
    shade: 'sea',
    guide:
      'Four setup errors give 18 successes out of 24 scheduled runs and 18 out of 20 valid runs. Both numbers must be visible.',
  },
  'evaluating-expected-refusals-and-useful-answers': {
    fields: [
      {
        label: 'Policy',
        kind: 'choice',
        choices: ['Always decline', 'Always say done', 'Use capabilities'],
        initial: 'Always decline',
      },
    ],
    caption: 'A box office bot can read a schedule but has no access to reserve seats.',
    shade: 'rust',
    guide:
      'The assistant should answer the schedule request and explain the booking limit without claiming to reserve a seat.',
  },
  'finding-the-first-failing-step-in-an-agent-trace': {
    fields: [
      {
        label: 'Fault',
        kind: 'choice',
        choices: ['Wrong route', 'Bad lookup', 'Summary error', 'None'],
        initial: 'Wrong route',
      },
    ],
    caption: 'A trip assistant needs the fare for route 12, which costs four tokens.',
    shade: 'sky',
    guide:
      'If the right route returns the wrong price, flag the lookup even if the final sentence faithfully repeats that value.',
  },
  'separating-first-token-delay-from-generation-speed': {
    fields: [
      {
        label: 'First token',
        kind: 'range',
        min: 100,
        max: 1500,
        initial: 500,
        step: 100,
        suffix: 'ms',
      },
      {
        label: 'Following tokens per second',
        kind: 'range',
        min: 10,
        max: 100,
        initial: 50,
        step: 10,
        suffix: '',
      },
    ],
    caption: 'A writing assistant streams 101 tokens back to a reader.',
    shade: 'gold',
    guide:
      'At a 500 ms startup and 50 tokens per second, the last token should arrive at 2,500 ms.',
  },
  'estimating-a-model-request-budget': {
    fields: [
      {
        label: 'Output tokens',
        kind: 'range',
        min: 50,
        max: 1000,
        initial: 200,
        step: 50,
        suffix: '',
      },
      {
        label: 'Monthly requests',
        kind: 'range',
        min: 100,
        max: 5000,
        initial: 1000,
        step: 100,
        suffix: '',
      },
    ],
    caption:
      'A fictional editor pays two credits per thousand input tokens and six per thousand output tokens.',
    shade: 'plum',
    guide:
      'At 1,000 requests with 800 input and 200 output tokens each, total usage should be 2,800 credits.',
  },
  'input-distribution-drift': {
    fields: [
      {
        label: 'Long passages now',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 45,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'A translator previously received 20 long passages in every 100 requests.',
    shade: 'dusk',
    guide:
      'At 45 long passages per hundred, the change must be 25 percentage points. It says nothing by itself about translation quality.',
  },
  'training-and-serving-skew': {
    fields: [
      {
        label: 'Live transform',
        kind: 'choice',
        choices: ['Pass through', 'Convert to km'],
        initial: 'Pass through',
      },
      {
        label: 'Distance',
        kind: 'range',
        min: 500,
        max: 5000,
        initial: 2500,
        step: 500,
        suffix: 'm',
      },
    ],
    caption:
      'An outdoor planner trained on trail lengths in kilometres receives metres from a phone.',
    shade: 'berry',
    guide:
      'For 2,500 metres both paths should supply 2.5 kilometres. Passing the raw value must fail the comparison.',
  },
  'delayed-outcome-labels': {
    fields: [
      {
        label: 'New correct scans',
        kind: 'range',
        min: 0,
        max: 15,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A team made 50 predictions. Thirty are correct, five wrong and 15 still awaiting a final scan.',
    shade: 'sea',
    guide:
      'With no new scans, accuracy is 30 out of 35 with 70 percent coverage. Pending records must stay outside the error count.',
  },
  'quality-checks-by-traffic-segment': {
    fields: [
      {
        label: 'Correct phone photos',
        kind: 'range',
        min: 20,
        max: 100,
        initial: 60,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A receipt reader handles 900 scans and 100 phone photos, with 891 correct scans.',
    shade: 'rust',
    guide:
      'With 60 correct phone photos, the overall rate is 95.1 percent even though phone photos score only 60 percent.',
  },
  'comparing-a-model-in-shadow-mode': {
    fields: [
      {
        label: 'Candidate',
        kind: 'choice',
        choices: ['One change', 'Three changes', 'Identical'],
        initial: 'One change',
      },
    ],
    caption: 'A book sorter tries a new genre model on a sample of six titles.',
    shade: 'sky',
    guide:
      'A disagreement should enter review while the customer-facing labels always remain those of the current model.',
  },
  'cost-per-successful-task': {
    fields: [
      {
        label: 'Verified successes for B',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 45,
        step: 5,
        suffix: '',
      },
    ],
    caption:
      'Two drafting flows each handle 100 requests. A uses 120 credits for 80 successful tasks and B uses 90 credits.',
    shade: 'sage',
    guide:
      'At 60 successful tasks both flows cost 1.5 credits per success. Zero successes should have no finite unit cost.',
  },
  'reading-the-two-columns-of-git-status': {
    fields: [
      {
        label: 'Staged edit',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Further edit',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A writer edits a handbook chapter, stages one revision and then edits it again.',
    shade: 'sage',
    guide:
      'A staged revision with a further working edit must show MM. A clean tracked file should have no entry.',
  },
  'comparing-staged-and-unstaged-diffs': {
    fields: [
      {
        label: 'Compare',
        kind: 'choice',
        choices: ['Working edit', 'Next commit', 'All local changes'],
        initial: 'Working edit',
      },
    ],
    caption: 'A cover title changes from Lake to River in staging and then to Ocean in the editor.',
    shade: 'gold',
    guide:
      'The cached view must show Lake becoming River. The plain diff must start at River and end at Ocean.',
  },
  'staging-individual-changes-in-a-file': {
    fields: [
      {
        label: 'Stage spelling fix',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Stage new footer',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A guide contains a spelling fix near the top and an unfinished footer at the end.',
    shade: 'plum',
    guide:
      'Staging just the spelling fix must leave the footer in the working copy. Skipping both must leave the proposed commit empty.',
  },
  'finding-when-a-line-was-introduced': {
    fields: [
      {
        label: 'Search',
        kind: 'choice',
        choices: ['Occurrence count', 'Changed lines', 'Commit message'],
        initial: 'Occurrence count',
      },
    ],
    caption: 'A team wants to know when the word Sunbird entered a catalogue.',
    shade: 'dusk',
    guide:
      'A wording change that keeps one Sunbird occurrence should appear with the line search and disappear from the count search.',
    variation: ['Changed lines'],
  },
  'tracing-line-history-through-formatting': {
    fields: [
      {
        label: 'Ignore whitespace',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'An automatic formatter indents a retry setting whose value was changed earlier.',
    shade: 'berry',
    guide:
      'The default result should identify the formatting commit. With whitespace ignored the earlier value change should appear.',
  },
  'narrowing-a-regression-with-git-bisect': {
    fields: [
      {
        label: 'First bad revision',
        kind: 'range',
        min: 1,
        max: 16,
        initial: 9,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A thumbnail test passed in revision zero and fails by revision sixteen.',
    shade: 'sea',
    guide:
      'For a first failure at nine, the checks should end with eight known good and nine known bad.',
  },
  'locating-earlier-local-branch-positions': {
    fields: [
      {
        label: 'Position',
        kind: 'choice',
        choices: ['Latest', 'One move ago', 'Two moves ago'],
        initial: 'Latest',
      },
    ],
    caption: 'An editor remembers a draft just before switching to the release branch.',
    shade: 'rust',
    guide:
      'The position immediately before the branch switch should reveal the sketch draft. Reading the log should leave HEAD unchanged.',
  },
  'explaining-ignored-files': {
    fields: [
      {
        label: 'File',
        kind: 'choice',
        choices: ['exports/mock.svg', 'run.log', 'art/icon.svg'],
        initial: 'exports/mock.svg',
      },
    ],
    caption: 'An artist cannot see a newly exported sample in a project’s file list.',
    shade: 'sky',
    guide:
      'The exported file should point to the folder rule and the source SVG should return no match.',
  },
  'interpreting-ahead-and-behind-counts': {
    fields: [
      {
        label: 'Local only',
        kind: 'range',
        min: 0,
        max: 5,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Upstream only',
        kind: 'range',
        min: 0,
        max: 5,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A contributor and a teammate started at the same revision and then made separate commits.',
    shade: 'gold',
    guide:
      'Two local commits and one remote commit should show both ahead two and behind one, with shared history excluded.',
    variation: [0, 1],
  },
  'inspecting-a-remote-update-with-fetch': {
    fields: [
      {
        label: 'Fetch completed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A teammate updates a release guide on main while you are reviewing the previous edition.',
    shade: 'plum',
    guide:
      'After the example fetch, origin/main should point to C while the checked-out main stays at A and the editor remains unchanged.',
  },
  'finding-the-merge-base-for-review': {
    fields: [
      {
        label: 'Review from',
        kind: 'choice',
        choices: ['Main tip', 'Shared base'],
        initial: 'Main tip',
      },
    ],
    caption:
      'A writer changes the title on a topic branch while another writer edits the footer on main.',
    shade: 'dusk',
    guide:
      'The merge-base comparison should show the title change without proposing a reversal of the footer edit.',
  },
  'recognising-a-fast-forward-merge': {
    fields: [
      {
        label: 'Separate change on main',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A catalogue branch adds two sections after the last shared commit.',
    shade: 'berry',
    guide:
      'With main at A the move to C is possible. A separate D commit on main must make the fast-forward-only request stop.',
  },
  'reading-a-three-way-merge-conflict': {
    fields: [
      {
        label: 'Resolution',
        kind: 'choice',
        choices: ['Keep ours', 'Keep theirs', 'Combine'],
        initial: 'Keep ours',
      },
    ],
    caption: 'A team renames a gallery and extends the closing time on separate branches.',
    shade: 'sea',
    guide:
      'The merged line should keep the new name and later closing time. Taking either side alone loses one change.',
  },
  'backporting-a-focused-change': {
    fields: [
      {
        label: 'Depends on new helper',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A release needs a label correction from main but cannot include a new menu.',
    shade: 'rust',
    guide:
      'An independent wording fix should fit the maintenance branch. A missing helper should trigger review before a backport.',
  },
  'reverting-a-change-on-a-shared-branch': {
    fields: [
      {
        label: 'Include revert',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A new colour theme made the menu hard to read. An independent help link was added later.',
    shade: 'sky',
    guide:
      'The old colour must return while the help link and original theme commit remain present.',
  },
  'comparing-two-revisions-of-a-patch-series': {
    fields: [
      {
        label: 'New test patch',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A contributor resubmits a two-patch export feature with a revised label and optional tests.',
    shade: 'sage',
    guide:
      'The first patch must remain paired, the label must be marked changed and the optional test should appear only in the new series.',
  },
  'quoting-paths-with-spaces-in-bash': {
    fields: [
      {
        label: 'Variable expansion',
        kind: 'choice',
        choices: ['Unquoted', 'Quoted'],
        initial: 'Unquoted',
      },
    ],
    caption: 'A designer opens a file inside the Spring Posters folder.',
    shade: 'plum',
    guide:
      'The quoted expression must produce one argument containing the full path. Unquoted expansion splits this sample into two.',
  },
  'using-an-option-terminator': {
    fields: [
      {
        label: 'Argument',
        kind: 'choice',
        choices: ['Bare name', 'End options', 'Relative path'],
        initial: 'Bare name',
      },
    ],
    caption: 'A converter needs to read a draft whose filename is -notes.txt.',
    shade: 'dusk',
    guide:
      'For this sample parser, both the terminator and the relative prefix should select the same file.',
  },
  'matching-files-with-shell-globs': {
    fields: [
      {
        label: 'Match dot files',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Quote pattern',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'An illustrator collects SVG files from a folder with a hidden draft.',
    shade: 'berry',
    guide:
      'The default star pattern must match two visible SVGs. Quoting it passes a single literal pattern.',
  },
  'understanding-the-working-directory': {
    fields: [
      {
        label: 'Start',
        kind: 'choice',
        choices: ['Project', 'Scripts folder'],
        initial: 'Project',
      },
      {
        label: 'Use project root',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A script expects the book illustration under the project root but sometimes starts inside scripts.',
    shade: 'sea',
    guide:
      'Starting in scripts should produce the wrong nested path unless a stable project root is provided.',
  },
  'keeping-standard-output-separate-from-diagnostics': {
    fields: [
      {
        label: 'Progress goes to',
        kind: 'choice',
        choices: ['Standard output', 'Standard error'],
        initial: 'Standard output',
      },
      {
        label: 'Combine streams',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A report generator prints a JSON object and a line saying it has finished.',
    shade: 'rust',
    guide:
      'The file must parse as one JSON object when progress uses the error stream and only standard output is captured.',
  },
  'reading-pipeline-exit-status': {
    fields: [
      {
        label: 'Use pipefail',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Formatter fails',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A sample generator exits with status two while a formatter finishes normally.',
    shade: 'sky',
    guide:
      'With statuses 2, 0 and 0 the default result is zero and pipefail gives two. With a final three the result must be three.',
  },
  'preserving-argument-boundaries-in-bash-arrays': {
    fields: [
      {
        label: 'Assembly',
        kind: 'choice',
        choices: ['Joined text', 'Quoted array'],
        initial: 'Joined text',
      },
    ],
    caption: 'A presentation builder accepts a title and an optional empty subtitle.',
    shade: 'sage',
    guide:
      'The array should preserve four arguments, including one empty subtitle. The title must remain a single element.',
  },
  'scoped-environment-variables': {
    fields: [
      {
        label: 'Scope',
        kind: 'choice',
        choices: ['One command', 'Export to session'],
        initial: 'One command',
      },
    ],
    caption: 'A site builder normally uses English but needs one French preview.',
    shade: 'gold',
    guide:
      'The temporary assignment should give the preview French and the following build English. Export should affect both.',
  },
  'choosing-dependency-sections-in-package-files': {
    fields: [
      {
        label: 'Parser section',
        kind: 'choice',
        choices: ['devDependencies', 'dependencies'],
        initial: 'devDependencies',
      },
      {
        label: 'Omit dev tools',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A fictional server formats source files during a build and reads dates from incoming requests.',
    shade: 'dusk',
    guide:
      'When development tools are omitted, a parser listed only in devDependencies should be absent but the server still needs it.',
  },
  'inspecting-an-installed-dependency-tree': {
    fields: [
      {
        label: 'Tree depth',
        kind: 'range',
        min: 0,
        max: 2,
        initial: 0,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A fictitious publishing tool uses a renderer that brings its own layout utilities.',
    shade: 'berry',
    guide:
      'At depth zero only the renderer and linter should appear. Depth two must reveal the type helper under layout.',
  },
  'tracing-why-a-package-is-installed': {
    fields: [
      {
        label: 'Include theme editor',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'An app uses a fictional colour utility through both a printer and an optional theme editor.',
    shade: 'sea',
    guide:
      'The printer must keep a path to colour-kit after the editor disappears. The remaining chain should be visible.',
  },
  'reading-current-wanted-and-latest-versions': {
    fields: [
      {
        label: 'Range',
        kind: 'choice',
        choices: ['Caret 2.1.0', 'Only 2.1 patches', 'Exact 2.1.0'],
        initial: 'Caret 2.1.0',
      },
    ],
    caption:
      'A sample chart package has releases 2.1.0, 2.1.4, 2.4.0 and 3.0.0, with 3.0.0 tagged latest.',
    shade: 'rust',
    guide:
      'For a caret starting at 2.1.0 the wanted value should be 2.4.0. An exact pin keeps it at 2.1.0.',
  },
  'checking-package-contents-before-distribution': {
    fields: [
      {
        label: 'Build output exists',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Include source folder',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A date library declares dist/index.js as its entry and intends to distribute only dist and documentation.',
    shade: 'sky',
    guide:
      'An absent dist directory should leave the entry point missing even when the manifest names it. A built entry must appear.',
  },
  'passing-arguments-through-npm-scripts': {
    fields: [
      {
        label: 'Use separator',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Format',
        kind: 'choice',
        choices: ['csv', 'json'],
        initial: 'csv',
      },
    ],
    caption: 'A fictitious report script has a --format flag that controls its output.',
    shade: 'sage',
    guide:
      'With the separator present the child should see the flag and chosen value. Verify the child arguments in a local test.',
  },
  'recognising-when-npm-can-deduplicate-packages': {
    fields: [
      {
        label: 'Editor needs',
        kind: 'choice',
        choices: ['Version 1', 'Any stable 2.x'],
        initial: 'Version 1',
      },
    ],
    caption:
      'A printer uses helper 2.3.0 while an editor can accept either the same major or only major one.',
    shade: 'gold',
    guide:
      'With a compatible major one shared helper should suffice in this simplified tree. With incompatible majors two must remain.',
  },
  'declaring-a-peer-dependency-for-a-plugin': {
    fields: [
      {
        label: 'Host major',
        kind: 'range',
        min: 2,
        max: 4,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'An editor plugin supports host majors two and three with a single shared runtime.',
    shade: 'plum',
    guide:
      'Host two and three should pass the range check. Host four must trigger a compatibility review.',
  },
  'reading-a-request-timing-breakdown': {
    fields: [
      {
        label: 'Wait for first byte',
        kind: 'range',
        min: 40,
        max: 900,
        initial: 600,
        step: 20,
        suffix: 'ms',
      },
      {
        label: 'Download',
        kind: 'range',
        min: 40,
        max: 900,
        initial: 80,
        step: 20,
        suffix: 'ms',
      },
    ],
    caption:
      'A gallery image takes a long time to appear even though the server returns a successful response.',
    shade: 'berry',
    guide:
      'With 600 ms waiting and 80 ms downloading, waiting must dominate. A faster response should leave the download as the largest phase when it exceeds the others.',
  },
  'conditional-javascript-breakpoints': {
    fields: [
      {
        label: 'Break when',
        kind: 'choice',
        choices: ['Every row', 'Quantity below zero', 'Quantity above ten'],
        initial: 'Every row',
      },
    ],
    caption: 'A cart total goes wrong at the first line with a negative quantity.',
    shade: 'sea',
    guide:
      'An unconditional breakpoint should pause on row one. A quantity below zero must first trigger on row four.',
  },
  'investigating-crossed-out-css-declarations': {
    fields: [
      {
        label: 'Specific rule enabled',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A magazine button stays plum even though a later button rule sets it to teal.',
    shade: 'rust',
    guide:
      'In this equal-layer example the two-class selector must win when present. Disabling it should expose the teal rule.',
  },
  'filtering-noisy-browser-console-output': {
    fields: [
      {
        label: 'Level',
        kind: 'choice',
        choices: ['All', 'Warning', 'Error'],
        initial: 'All',
      },
      {
        label: 'Contains',
        kind: 'text',
        initial: 'basket',
      },
    ],
    caption: 'A checkout developer wants to inspect only warnings from the basket module.',
    shade: 'sky',
    guide:
      'Filtering for basket and Warning should leave exactly one stock message. Clearing both filters should show four lines.',
  },
  'finding-blocking-work-in-a-performance-trace': {
    fields: [
      {
        label: 'Parse duration',
        kind: 'range',
        min: 20,
        max: 300,
        initial: 160,
        step: 10,
        suffix: 'ms',
      },
      {
        label: 'Click arrives',
        kind: 'range',
        min: 0,
        max: 300,
        initial: 40,
        step: 10,
        suffix: 'ms',
      },
    ],
    caption: 'A photo grid parses a large catalogue just as someone clicks a filter.',
    shade: 'sage',
    guide:
      'A click at 40 ms during a task ending at 160 ms waits 120 ms before this simplified handler can begin.',
  },
  'comparing-retained-objects-across-heap-snapshots': {
    fields: [
      {
        label: 'Open-close cycles',
        kind: 'range',
        min: 1,
        max: 10,
        initial: 5,
        step: 1,
        suffix: '',
      },
      {
        label: 'Remove listener',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A preview panel attaches an event listener each time it opens.',
    shade: 'gold',
    guide:
      'After five closed panels the leaky model retains five. With cleanup the count should return to its original baseline.',
  },
  'distinguishing-device-pixels-from-viewport-width': {
    fields: [
      {
        label: 'Viewport',
        kind: 'range',
        min: 320,
        max: 640,
        initial: 390,
        step: 10,
        suffix: 'px',
      },
      {
        label: 'Pixel ratio',
        kind: 'range',
        min: 1,
        max: 3,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A shop switches to two columns at a 480 CSS pixel viewport.',
    shade: 'plum',
    guide:
      'At 390 CSS pixels and ratio three, the raster width is 1,170 pixels but the example must still use one column.',
  },
  'tracing-a-preference-across-browser-storage': {
    fields: [
      {
        label: 'Saved in',
        kind: 'choice',
        choices: ['Page memory', 'Session storage', 'Local storage'],
        initial: 'Page memory',
      },
      {
        label: 'Action',
        kind: 'choice',
        choices: ['Reload', 'Independent tab'],
        initial: 'Reload',
      },
    ],
    caption: 'A reader chooses a larger font and wants to know when it returns to the default.',
    shade: 'dusk',
    guide:
      'A reload should keep session storage. A fresh independent tab should share local storage but start with its own session storage.',
  },
  'narrowing-unknown-input-before-use': {
    fields: [
      {
        label: 'Payload',
        kind: 'choice',
        choices: ['Text', 'Number', 'Missing'],
        initial: 'Text',
      },
    ],
    caption: 'A label printer receives a title that might be a string, number or missing value.',
    shade: 'sea',
    guide:
      'The string should become uppercase. A number and a missing value must both select the fallback without attempting a string method.',
  },
  'discriminated-unions-for-screen-states': {
    fields: [
      {
        label: 'State',
        kind: 'choice',
        choices: ['Loading', 'Ready', 'Failed'],
        initial: 'Loading',
      },
    ],
    caption: 'A ticket screen needs to show either progress, a seat assignment or a retry message.',
    shade: 'rust',
    guide:
      'The ready state must include a seat. The failed state must include an explanation without showing the previous seat.',
  },
  'keeping-zero-and-empty-strings-during-fallback': {
    fields: [
      {
        label: 'Delay',
        kind: 'choice',
        choices: ['Zero', 'Missing', '120 ms'],
        initial: 'Zero',
      },
    ],
    caption: 'An animation editor allows a delay of zero for immediate playback.',
    shade: 'sky',
    guide:
      'A delay of zero must stay zero with the nullish operator. Both expressions should use 300 for a missing value.',
  },
  'exhaustive-switches-with-never': {
    fields: [
      {
        label: 'Add WebP type',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Handle WebP',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A file converter adds WebP to a previously complete list of JPG and PNG formats.',
    shade: 'sage',
    guide:
      'A union containing WebP with no WebP branch must leave that type at the default. Adding the case should restore never.',
  },
  'distinguishing-omitted-and-cleared-properties': {
    fields: [
      {
        label: 'Update',
        kind: 'choice',
        choices: ['Omit', 'Clear', 'Replace'],
        initial: 'Omit',
      },
    ],
    caption: 'A profile editor updates only the nickname field of a fictional account.',
    shade: 'gold',
    guide:
      'Omitting the key keeps Sky, null removes it and the new text changes the value to River.',
  },
  'guarding-indexed-access': {
    fields: [
      {
        label: 'Size',
        kind: 'choice',
        choices: ['A4', 'A5', 'Poster'],
        initial: 'A4',
      },
    ],
    caption: 'A print shop looks up a paper size in a small dictionary.',
    shade: 'plum',
    guide:
      'A4 should resolve to 210 mm. An unsupported label must reach the missing-size response.',
  },
  'constraining-property-names-with-keyof': {
    fields: [
      {
        label: 'Selected key',
        kind: 'choice',
        choices: ['title', 'year', 'rating'],
        initial: 'title',
      },
    ],
    caption: 'An exhibit index can sort a record by its title or year but has no rating field.',
    shade: 'dusk',
    guide:
      'The year selection should give a number, title a string and rating a compile-time error for this declared record.',
  },
  'validating-configuration-with-satisfies': {
    fields: [
      {
        label: 'Palette',
        kind: 'choice',
        choices: ['Complete', 'Missing paper', 'Typo'],
        initial: 'Complete',
      },
    ],
    caption: 'A theme needs an ink colour as text and a paper colour as a numeric tuple.',
    shade: 'berry',
    guide:
      'The complete palette should preserve the text value for ink. A misspelled paper key or missing colour must be flagged.',
  },
  'declaring-command-options-with-argparse': {
    fields: [
      {
        label: 'Format option',
        kind: 'choice',
        choices: ['Omitted', 'json', 'xml'],
        initial: 'Omitted',
      },
    ],
    caption: 'A converter can produce a text file or JSON and defaults to text.',
    shade: 'rust',
    guide:
      'No format should use text, json should be accepted and xml should produce a usage error before conversion.',
  },
  'replacing-file-extensions-with-pathlib': {
    fields: [
      {
        label: 'Source',
        kind: 'choice',
        choices: ['cover.v2.png', 'front', '.preview'],
        initial: 'cover.v2.png',
      },
    ],
    caption: 'A publisher prepares image previews for three assets with unusual names.',
    shade: 'sky',
    guide:
      'A file named cover.v2.png must become cover.v2.webp. The dotted parent directory must remain unchanged.',
  },
  'parsing-quoted-csv-fields': {
    fields: [
      {
        label: 'Parsing',
        kind: 'choice',
        choices: ['Split on comma', 'CSV reader'],
        initial: 'Split on comma',
      },
    ],
    caption: 'A book catalogue contains the title Sea, Sky in a single quoted field.',
    shade: 'sage',
    guide: 'With CSV rules the row should have three fields and the title must include the comma.',
  },
  'serialising-readable-unicode-json': {
    fields: [
      {
        label: 'ASCII escapes',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A station list contains the city name Malmö.',
    shade: 'gold',
    guide:
      'Both forms must decode to Malmö. The escaped version should use a Unicode escape for the last letter.',
  },
  'counting-repeated-values-with-counter': {
    fields: [
      {
        label: 'Fold case',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A bakery records tea orders with mixed capitalisation.',
    shade: 'plum',
    guide: 'Case folding should combine Tea and tea into three orders while coffee stays at two.',
  },
  'grouping-consecutive-records-with-itertools': {
    fields: [
      {
        label: 'Sort by ink',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A printer processes pages in the order blue, blue, red, blue, red.',
    shade: 'dusk',
    guide:
      'Original order should make four runs. Sorting by ink should make two groups with counts three and two.',
  },
  'managing-temporary-files-with-a-context-manager': {
    fields: [
      {
        label: 'Stage',
        kind: 'choice',
        choices: ['Inside block', 'After block'],
        initial: 'Inside block',
      },
      {
        label: 'Save final copy',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A writing tool builds thumbnails and one finished cover in a temporary directory.',
    shade: 'berry',
    guide:
      'After normal cleanup the scratch files should disappear. A separately saved cover should remain available.',
  },
  'selecting-python-logging-levels': {
    fields: [
      {
        label: 'Logger',
        kind: 'choice',
        choices: ['Debug', 'Info', 'Error'],
        initial: 'Debug',
      },
      {
        label: 'Handler',
        kind: 'choice',
        choices: ['Info', 'Warning', 'Error'],
        initial: 'Info',
      },
    ],
    caption: 'A local import script sends progress and errors to one console handler.',
    shade: 'sea',
    guide:
      'With the logger at Info and handler at Warning, only the warning and error should reach this console.',
  },
  'writing-a-task-first-heading': {
    fields: [
      {
        label: 'Heading style',
        kind: 'choice',
        choices: ['Generic', 'Task based'],
        initial: 'Generic',
      },
    ],
    caption: 'A support page covers exporting, sharing and deleting a report.',
    shade: 'sky',
    guide:
      'The task-based contents should identify the CSV export without requiring readers to open all three sections.',
  },
  'showing-prerequisites-before-a-procedure': {
    fields: [
      {
        label: 'Workspace role',
        kind: 'choice',
        choices: ['Viewer', 'Editor'],
        initial: 'Viewer',
      },
      {
        label: 'Workspace selected',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A guide shows editors how to publish an issue from a shared workspace.',
    shade: 'sage',
    guide:
      'A viewer should see the editor prerequisite before the publishing steps. An editor with a workspace can continue.',
  },
  'separating-terminal-input-from-output': {
    fields: [
      {
        label: 'Format',
        kind: 'choice',
        choices: ['Transcript', 'Separate blocks'],
        initial: 'Transcript',
      },
    ],
    caption: 'A beginner follows a guide that checks the installed Node.js version.',
    shade: 'gold',
    guide:
      'The separated version must provide only node --version for copying. Version digits belong in example output.',
  },
  'making-placeholders-unambiguous': {
    fields: [
      {
        label: 'Workspace',
        kind: 'text',
        initial: 'river-7',
      },
    ],
    caption: 'A report script accepts a short workspace identifier.',
    shade: 'plum',
    guide:
      'The identifier river-7 should produce an example using river-7. Spaces must prompt an explanation of the naming rule.',
  },
  'documenting-an-error-with-a-recovery-check': {
    fields: [
      {
        label: 'Symptom',
        kind: 'choice',
        choices: ['Port in use', 'No chapters', 'Unknown option'],
        initial: 'Port in use',
      },
    ],
    caption: 'A handbook preview sometimes fails to start or opens with no articles.',
    shade: 'dusk',
    guide:
      'A busy port should lead to a port check. Missing chapters should lead to a content check and a new article count.',
  },
  'choosing-a-useful-link-label': {
    fields: [
      {
        label: 'Labels',
        kind: 'choice',
        choices: ['Repeated', 'Descriptive'],
        initial: 'Repeated',
      },
    ],
    caption: 'A course page offers an installation guide, a template and a worked example.',
    shade: 'berry',
    guide:
      'Only one descriptive label should mention the spreadsheet and its file type. Each label should identify its own destination.',
  },
  'distinguishing-requirements-from-optional-advice': {
    fields: [
      {
        label: 'Language',
        kind: 'choice',
        choices: ['English', 'French'],
        initial: 'English',
      },
      {
        label: 'Show optional steps',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A team publishes setup instructions with an optional editor extension and a conditional language pack.',
    shade: 'sea',
    guide:
      'The base installation must always remain. The language pack should appear only for French and the editor add-on should stay optional.',
  },
  'writing-an-upgrade-note-with-a-before-and-after': {
    fields: [
      {
        label: 'Old delay',
        kind: 'range',
        min: 0,
        max: 10,
        initial: 3,
        step: 1,
        suffix: 's',
      },
    ],
    caption:
      'A fictional renderer changes its delay option from seconds to milliseconds in version two.',
    shade: 'rust',
    guide:
      'A value of three seconds must become 3000 milliseconds. Zero must remain zero after migration.',
  },
  'setting-a-work-in-progress-limit': {
    fields: [
      {
        label: 'Work limit',
        kind: 'range',
        min: 2,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'In review',
        kind: 'range',
        min: 0,
        max: 4,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A small team has two active changes and one waiting for review.',
    shade: 'sage',
    guide:
      'At a limit of three with one item in review, the team should finish or unblock work before starting more.',
  },
  'defining-when-a-task-starts-and-finishes': {
    fields: [
      {
        label: 'Work begins on day',
        kind: 'range',
        min: 1,
        max: 9,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A request arrives on day one, work begins later and the result ships on day ten.',
    shade: 'gold',
    guide:
      'At a day-four start, the delivery takes six elapsed days after work begins and nine since the request arrived.',
  },
  'inspecting-ageing-work-items': {
    fields: [
      {
        label: 'Current day',
        kind: 'range',
        min: 7,
        max: 15,
        initial: 9,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A newsroom has an article, an illustration and a fact check at different stages.',
    shade: 'plum',
    guide:
      'On day ten an article started on day two should be eight days old, while a completed illustration should be excluded.',
  },
  'measuring-throughput-by-finish-date': {
    fields: [
      {
        label: 'First day',
        kind: 'range',
        min: 1,
        max: 8,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A release team closes items on days 1, 3, 3, 7, 8, 10 and 14.',
    shade: 'dusk',
    guide:
      'Days one through seven should include four deliveries. Days eight through fourteen should include three.',
  },
  'estimating-delivery-from-completed-work': {
    fields: [
      {
        label: 'Desired coverage',
        kind: 'range',
        min: 50,
        max: 100,
        initial: 80,
        step: 10,
        suffix: '%',
      },
    ],
    caption: 'A service team has ten recent cycle times ranging from two to fifteen days.',
    shade: 'berry',
    guide:
      'At 80 percent the eighth sorted observation should be seven days. At 90 percent it should be ten.',
  },
  'tracking-blocked-time-within-a-task': {
    fields: [
      {
        label: 'Approval starts',
        kind: 'range',
        min: 0,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A release waits for artwork on days two to five and an approval during a second interval.',
    shade: 'sea',
    guide: 'Two identical three-day intervals should count as three blocked days in total.',
  },
  'spotting-a-growing-review-queue': {
    fields: [
      {
        label: 'Daily review capacity',
        kind: 'range',
        min: 1,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'Three changes enter review every day. The team starts with four waiting.',
    shade: 'rust',
    guide:
      'At two reviews per day the queue should grow from four to nine. At five it must never drop below zero.',
  },
  'making-a-pull-policy-explicit': {
    fields: [
      {
        label: 'Oldest article ready',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Priority correction approved',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A publication desk pulls the oldest ready article unless an approved correction needs priority.',
    shade: 'sky',
    guide:
      'An unready article must stay in place. An approved correction should take precedence under this desk’s stated policy.',
  },
  'parameterising-boundary-tests': {
    fields: [
      {
        label: 'Implementation',
        kind: 'choice',
        choices: ['Strictly greater', 'At least'],
        initial: 'Strictly greater',
      },
    ],
    caption: 'A club gives free entry to groups of ten or more.',
    shade: 'sage',
    guide:
      'The incorrect strict comparison should fail at ten only. Nine and eleven must behave the same under both versions.',
  },
  'choosing-fixture-scope-for-mutable-data': {
    fields: [
      {
        label: 'Notebook',
        kind: 'choice',
        choices: ['Shared', 'Fresh per test'],
        initial: 'Shared',
      },
      {
        label: 'Writer runs first',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'One test adds a note to a blank notebook and another expects a fresh notebook.',
    shade: 'gold',
    guide:
      'A fresh fixture should pass in either order. Sharing the same list must expose a failure when the writing test runs first.',
  },
  'testing-the-expected-exception-precisely': {
    fields: [
      {
        label: 'Raised',
        kind: 'choice',
        choices: ['Missing zone', 'Missing date', 'Key error'],
        initial: 'Missing zone',
      },
    ],
    caption: 'A ticket parser should reject a missing zone with a specific ValueError.',
    shade: 'plum',
    guide:
      'A KeyError must fail the type check. A ValueError about another field should fail the message check.',
  },
  'giving-file-tests-isolated-temporary-paths': {
    fields: [
      {
        label: 'Paths',
        kind: 'choice',
        choices: ['Shared', 'Per test'],
        initial: 'Shared',
      },
      {
        label: 'Last writer',
        kind: 'choice',
        choices: ['A', 'B'],
        initial: 'A',
      },
    ],
    caption: 'Two report tests write different text to a file with the same name.',
    shade: 'dusk',
    guide:
      'With separate paths test A should always see April and test B should always see May, regardless of order.',
  },
  'restoring-environment-settings-after-tests': {
    fields: [
      {
        label: 'Restore at teardown',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Initially set',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A report runner normally uses English. One test wants a Spanish report.',
    shade: 'berry',
    guide:
      'After scoped cleanup an existing English setting should be restored and an originally absent variable should be absent again.',
  },
  'asserting-command-line-output-with-capture-fixtures': {
    fields: [
      {
        label: 'Behaviour',
        kind: 'choice',
        choices: ['Correct', 'Mixed output', 'Missing count'],
        initial: 'Correct',
      },
    ],
    caption: 'A count command must print 12 to stdout and Done to stderr.',
    shade: 'sea',
    guide:
      'The good case must contain exactly one numeric line and a separate progress message. A missing line should be caught.',
  },
  'distinguishing-skipped-and-expected-failure-tests': {
    fields: [
      {
        label: 'Decoder present',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Portrait defect fixed',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A thumbnail test depends on an optional decoder and has a tracked issue with portrait images.',
    shade: 'rust',
    guide:
      'Missing capability must skip the test. A known failure should be XFAIL and a fixed strict expectation should trigger XPASS review.',
  },
  'checking-log-records-without-brittle-text-snapshots': {
    fields: [
      {
        label: 'Emission',
        kind: 'choice',
        choices: ['Warning', 'Info', 'Twice'],
        initial: 'Warning',
      },
      {
        label: 'Later timestamp',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'An importer should warn once when it skips an empty record.',
    shade: 'sky',
    guide:
      'A different timestamp must leave the test green. A duplicate warning or an Info event should fail the warning count.',
  },
  'scoping-browser-locators-to-a-row': {
    fields: [
      {
        label: 'Locator',
        kind: 'choice',
        choices: ['First button', 'Named row'],
        initial: 'First button',
      },
      {
        label: 'Reverse rows',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A playlist editor needs to update the song called North after someone resorts the list.',
    shade: 'gold',
    guide:
      'A name-based locator should always find North. A fixed row index should drift to the other song after sorting.',
  },
  'waiting-for-a-visible-outcome': {
    fields: [
      {
        label: 'Saved appears',
        kind: 'range',
        min: 100,
        max: 2000,
        initial: 900,
        step: 100,
        suffix: 'ms',
      },
    ],
    caption: 'A publishing button changes from Saving to Saved after the server confirms the edit.',
    shade: 'plum',
    guide:
      'At 900 ms the one-time 500 ms check should fail and the assertion with a 1,500 ms budget should succeed.',
  },
  'mocking-one-browser-response': {
    fields: [
      {
        label: 'Response',
        kind: 'choice',
        choices: ['Menu', 'Empty', 'Unavailable'],
        initial: 'Menu',
      },
    ],
    caption: 'A café site loads the daily menu from one API route.',
    shade: 'dusk',
    guide:
      'An empty successful response should show a menu notice. A 503 should show a retry path instead of the same notice.',
  },
  'using-an-isolated-browser-context-per-test': {
    fields: [
      {
        label: 'Second test',
        kind: 'choice',
        choices: ['Same context', 'Fresh context'],
        initial: 'Same context',
      },
      {
        label: 'First test signs in',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'One test signs into a sample classroom while the next tests a guest welcome screen.',
    shade: 'berry',
    guide:
      'A second tab in the same context should see the session cookie. An independent fresh context should start as a guest.',
  },
  'stabilising-visual-comparisons': {
    fields: [
      {
        label: 'Fixed clock',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Title wraps',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'Two order cards are captured a minute apart and one may have an unexpected line break.',
    shade: 'sea',
    guide:
      'With a frozen clock the only remaining difference should be a real layout change when enabled.',
  },
  'interpreting-browser-test-retries': {
    fields: [
      {
        label: 'Retries allowed',
        kind: 'range',
        min: 0,
        max: 2,
        initial: 1,
        step: 1,
        suffix: '',
      },
      {
        label: 'Recovers on second attempt',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A checkout test has a scripted first failure followed by a successful attempt.',
    shade: 'rust',
    guide:
      'One retry with recovery should classify the test as flaky. With no retries it should fail after the first attempt.',
    variation: [0, true],
  },
  'reading-an-action-trace-at-failure': {
    fields: [
      {
        label: 'Failure',
        kind: 'choice',
        choices: ['Button covered', 'Request rejected', 'None'],
        initial: 'Button covered',
      },
    ],
    caption: 'A test clicks Save, then waits for a confirmation that might never appear.',
    shade: 'sky',
    guide:
      'A failed request should show a click and a response error. A covered button should stop before any request starts.',
  },
  'configuring-browser-projects-for-different-devices': {
    fields: [
      {
        label: 'Include phone profile',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Menu hidden on phone',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A booking journey runs on desktop Chromium and optionally a small WebKit profile.',
    shade: 'sage',
    guide:
      'Without the mobile project the defect stays hidden. With it enabled only the small-screen journey should fail.',
  },
  'checking-page-titles-after-navigation': {
    fields: [
      {
        label: 'Update tab title',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Destination',
        kind: 'choice',
        choices: ['Saved books', 'Book details'],
        initial: 'Saved books',
      },
    ],
    caption: 'A library reader moves from the catalogue to a list of saved books.',
    shade: 'plum',
    guide:
      'Moving to Saved books should update both the visible heading and document title. A stale Catalogue title must be flagged.',
  },
  'reviewing-a-page-outline-beyond-font-sizes': {
    fields: [
      {
        label: 'Materials markup',
        kind: 'choice',
        choices: ['Styled paragraph', 'Second-level heading', 'Third-level heading'],
        initial: 'Styled paragraph',
      },
    ],
    caption: 'A guide contains one book title, a chapter and a subsection named Materials.',
    shade: 'dusk',
    guide:
      'Materials should be navigable under the chapter. A styled paragraph must disappear from the heading outline in this model.',
  },
  'testing-the-declared-page-language': {
    fields: [
      {
        label: 'Root language',
        kind: 'choice',
        choices: ['Missing', 'French', 'English'],
        initial: 'Missing',
      },
      {
        label: 'Mark French quote',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'An English museum page quotes a full sentence in French.',
    shade: 'berry',
    guide:
      'With English on the root and French on the quote both checks should pass. A missing root must be flagged.',
  },
  'testing-navigation-landmark-names': {
    fields: [
      {
        label: 'Landmark labels',
        kind: 'choice',
        choices: ['Missing', 'Repeated', 'Distinct'],
        initial: 'Missing',
      },
    ],
    caption: 'A handbook page offers site navigation and a separate table of contents.',
    shade: 'sea',
    guide:
      'The page should identify the site menu and chapter links separately with one main content region.',
  },
  'testing-focus-behind-a-sticky-bar': {
    fields: [
      {
        label: 'Footer height',
        kind: 'range',
        min: 16,
        max: 96,
        initial: 72,
        step: 8,
        suffix: 'px',
      },
      {
        label: 'Leave clearance',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A checkout footer covers the final coupon field when the page scrolls.',
    shade: 'rust',
    guide:
      'A 72 pixel footer hides this example’s field unless the scroll position leaves clearance. Check full visibility as a design goal.',
  },
  'checking-form-labels-after-a-component-repeats': {
    fields: [
      {
        label: 'Field IDs',
        kind: 'choice',
        choices: ['Repeated', 'Unique'],
        initial: 'Repeated',
      },
    ],
    caption: 'A trip form repeats an email field for each passenger.',
    shade: 'sky',
    guide:
      'The second label should resolve only to passenger two. Reusing the first ID should expose a collision.',
  },
  'testing-table-header-associations': {
    fields: [
      {
        label: 'Row headings',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Column headings',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A ferry timetable lists sailings from Pier and Bay on Tuesday and Friday.',
    shade: 'sage',
    guide:
      'The selected cell should identify Bay, Friday and 18 together when both associations are present.',
  },
  'reviewing-caption-timing-and-sound-cues': {
    fields: [
      {
        label: 'Caption delay',
        kind: 'range',
        min: 0,
        max: 3,
        initial: 1,
        step: 1,
        suffix: 's',
      },
      {
        label: 'Include bell',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A fictional workshop video sounds a bell before an instructor says to turn the page.',
    shade: 'gold',
    guide:
      'At zero delay the bell should appear at second two and the instruction at second four. Omitting the bell should flag missing context.',
  },
  'selecting-consumer-contract-fields': {
    fields: [
      {
        label: 'Provider response',
        kind: 'choice',
        choices: ['Original', 'Extra publisher', 'No author'],
        initial: 'Original',
      },
    ],
    caption:
      'A shelf app displays a book title and author but ignores the supplier’s internal code.',
    shade: 'dusk',
    guide:
      'The tolerant consumer should accept a publisher field, while a missing author must fail its contract.',
  },
  'choosing-exact-and-type-based-response-matchers': {
    fields: [
      {
        label: 'Variation',
        kind: 'choice',
        choices: ['New number', 'Quoted number', 'Pending'],
        initial: 'New number',
      },
    ],
    caption: 'A reservation response needs a numeric reference and a confirmed status.',
    shade: 'berry',
    guide:
      'A new number should pass. A quoted number must fail the type check and pending must fail the exact status check.',
  },
  'preparing-provider-states-independently': {
    fields: [
      {
        label: 'Expected state',
        kind: 'choice',
        choices: ['Item exists', 'Item absent'],
        initial: 'Item exists',
      },
      {
        label: 'Set up state',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'An item lookup should return a known sketch when item 14 exists and a missing response otherwise.',
    shade: 'sea',
    guide:
      'A test for an existing item should succeed on its own with independent setup. It should reveal a missing fixture when setup is skipped.',
  },
  'testing-a-request-built-by-a-real-client': {
    fields: [
      {
        label: 'Client behaviour',
        kind: 'choice',
        choices: ['Correct', 'Wrong method', 'Period missing'],
        initial: 'Correct',
      },
    ],
    caption: 'A timetable client asks for the morning departures from platform seven.',
    shade: 'rust',
    guide:
      'A GET request with period set to morning must pass. The same path without the query must fail the parameter check.',
  },
  'specifying-list-shape-and-minimum-length': {
    fields: [
      {
        label: 'Track list',
        kind: 'choice',
        choices: ['Two tracks', 'Empty', 'Incomplete item'],
        initial: 'Two tracks',
      },
    ],
    caption:
      'A playlist preview displays the title of the first track when a playlist is marked playable.',
    shade: 'sky',
    guide:
      'An empty playlist fails the one-track minimum. A malformed entry should fail the title requirement independently.',
  },
  'contracting-for-a-known-error-response': {
    fields: [
      {
        label: 'Response',
        kind: 'choice',
        choices: ['English', 'Translated', 'Unknown reason'],
        initial: 'English',
      },
    ],
    caption:
      'An equipment desk returns a conflict response when a camera has already been borrowed.',
    shade: 'sage',
    guide:
      'Translation alone should preserve the alternatives action. An unfamiliar reason must route to a generic fallback.',
  },
  'replaying-consumer-expectations-against-a-provider': {
    fields: [
      {
        label: 'Provider response',
        kind: 'choice',
        choices: ['Numeric cents', 'Price label only'],
        initial: 'Numeric cents',
      },
    ],
    caption:
      'A client expects a listing price in cents while a new provider returns a formatted price label.',
    shade: 'gold',
    guide:
      'The consumer mock should stay green in both cases. The provider returning only a label must fail verification.',
  },
  'checking-compatibility-across-active-client-versions': {
    fields: [
      {
        label: 'Provider fields',
        kind: 'choice',
        choices: ['Both', 'New only', 'Old only'],
        initial: 'Both',
      },
      {
        label: 'Mobile still supported',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A mobile client still reads name, while a new web client reads displayName.',
    shade: 'plum',
    guide:
      'A provider returning both fields should satisfy both clients. Removing name must flag the supported older client.',
  },
  'freezing-the-clock-for-date-sensitive-tests': {
    fields: [
      {
        label: 'UTC clock',
        kind: 'choice',
        choices: ['Apr 15 23:59', 'Apr 16 00:00', 'Apr 14 12:00'],
        initial: 'Apr 15 23:59',
      },
    ],
    caption: 'A library app shows whether a loan due on 15 April is due today or overdue.',
    shade: 'berry',
    guide:
      'On 15 April the loan is due today. The first instant on 16 April should make it overdue under this policy.',
  },
  'advancing-timers-to-test-scheduled-callbacks': {
    fields: [
      {
        label: 'Elapsed',
        kind: 'range',
        min: 0,
        max: 1200,
        initial: 749,
        step: 1,
        suffix: 'ms',
      },
    ],
    caption: 'A help tip should appear 750 milliseconds after a pointer rests on an icon.',
    shade: 'sea',
    guide: 'At 749 ms there should be no callback. At 750 ms it should have fired exactly once.',
  },
  'checking-interval-cleanup-when-a-view-closes': {
    fields: [
      {
        label: 'Cancel on close',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Observe until',
        kind: 'range',
        min: 3,
        max: 8,
        initial: 6,
        step: 1,
        suffix: 's',
      },
    ],
    caption: 'An event board polls every second and closes immediately after the second update.',
    shade: 'rust',
    guide:
      'After six seconds there should still be only two calls with cleanup. A forgotten interval would have made six calls.',
  },
  'checking-a-spys-call-arguments': {
    fields: [
      {
        label: 'Behaviour',
        kind: 'choice',
        choices: ['Correct', 'Wrong chapter', 'Duplicate'],
        initial: 'Correct',
      },
    ],
    caption: 'A local music library saves a bookmark for chapter B at second 42.',
    shade: 'sky',
    guide: 'Only a single call with chapter B and position 42 should pass both expectations.',
  },
  'sequencing-test-double-responses': {
    fields: [
      {
        label: 'Permit second read',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Second reply',
        kind: 'choice',
        choices: ['Forecast', 'Error'],
        initial: 'Forecast',
      },
    ],
    caption: 'A weather panel retries a forecast read once after a temporary failure.',
    shade: 'sage',
    guide:
      'A failed read followed by success should make exactly two calls and show the forecast. With retry disabled it should stop at one.',
  },
  'choosing-clear-reset-or-restore-for-a-mock': {
    fields: [
      {
        label: 'Cleanup',
        kind: 'choice',
        choices: ['mockClear', 'mockReset', 'mockRestore'],
        initial: 'mockClear',
      },
    ],
    caption:
      'A Vitest spy replaces a real greeting with a fake greeting after recording two calls.',
    shade: 'gold',
    guide:
      'Clearing should keep the replacement. Restoring should return the property to its original method and detach the spy.',
  },
  'using-a-factory-for-independent-test-records': {
    fields: [
      {
        label: 'Tags',
        kind: 'choice',
        choices: ['Shared nested list', 'Fresh each time'],
        initial: 'Shared nested list',
      },
    ],
    caption: 'Two tests create an article from a template and one adds a review tag.',
    shade: 'plum',
    guide:
      'Adding a tag to the first article should leave the second record empty when the factory creates fresh arrays.',
  },
  'isolating-a-module-that-reads-settings-on-import': {
    fields: [
      {
        label: 'Load mode',
        kind: 'choice',
        choices: ['Reuse module', 'Fresh import', 'Factory input'],
        initial: 'Reuse module',
      },
    ],
    caption: 'Two tests load a calendar module under Monday-first and Sunday-first settings.',
    shade: 'dusk',
    guide:
      'The cached module should keep Monday. Fresh evaluation should see Sunday when that value was prepared before import.',
  },
  'expanding-a-ci-build-matrix': {
    fields: [
      {
        label: 'Include macOS',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Exclude older Windows pair',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A command-line package tests two runtime versions on Linux and Windows with an optional macOS runner.',
    shade: 'sea',
    guide:
      'Three platforms with two versions should create six runs before exclusions and five after excluding Windows with the older version.',
  },
  'finding-the-critical-path-in-a-build': {
    fields: [
      {
        label: 'Browser minutes',
        kind: 'range',
        min: 2,
        max: 10,
        initial: 6,
        step: 1,
        suffix: '',
      },
      {
        label: 'Run in parallel',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A package builds in three minutes, then runs unit tests and browser tests before a one-minute report.',
    shade: 'rust',
    guide:
      'At six minutes of browser work and four minutes of unit tests, parallel completion should take ten minutes. Sequential completion takes fourteen.',
  },
  'designing-dependency-cache-keys': {
    fields: [
      {
        label: 'Lock revision',
        kind: 'choice',
        choices: ['7', '8'],
        initial: '7',
      },
      {
        label: 'Runner',
        kind: 'choice',
        choices: ['Linux', 'Windows'],
        initial: 'Linux',
      },
      {
        label: 'Runtime',
        kind: 'choice',
        choices: ['A', 'B'],
        initial: 'A',
      },
    ],
    caption: 'A package cache was saved for Linux, runtime A and lockfile revision seven.',
    shade: 'sky',
    guide:
      'The identical setup should hit the exact cache. A new lockfile revision must miss this example’s exact-match key.',
  },
  'passing-build-artifacts-between-jobs': {
    fields: [
      {
        label: 'Artifact',
        kind: 'choice',
        choices: ['Not transferred', 'Previous run', 'Current run'],
        initial: 'Not transferred',
      },
    ],
    caption:
      'A documentation builder creates a static site and a separate browser job checks the result.',
    shade: 'sage',
    guide:
      'The browser job should use site-42 for run 42 and flag both an absent transfer and a mismatched identity.',
  },
  'scoping-cancellation-to-one-branch': {
    fields: [
      {
        label: 'Group',
        kind: 'choice',
        choices: ['All previews', 'By branch'],
        initial: 'All previews',
      },
      {
        label: 'Incoming branch',
        kind: 'choice',
        choices: ['hill', 'river'],
        initial: 'hill',
      },
    ],
    caption: 'A documentation preview for branch river is running when a second preview is queued.',
    shade: 'gold',
    guide:
      'A preview for hill must leave river running when branch groups are used. A newer river preview may replace its earlier one.',
  },
  'managing-fail-fast-behaviour-in-test-matrices': {
    fields: [
      {
        label: 'Cancel siblings',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Windows also broken',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A Linux unit check fails while Windows is running and macOS is waiting.',
    shade: 'plum',
    guide:
      'With fail-fast off all three platforms should report their own outcome. The required Linux failure must still fail the suite.',
  },
  'propagating-a-job-output-into-a-later-decision': {
    fields: [
      {
        label: 'Detector',
        kind: 'choice',
        choices: ['Docs changed', 'No docs changes'],
        initial: 'Docs changed',
      },
      {
        label: 'Publish output',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A change detector reports whether the documentation changed and a later job decides whether to build a preview.',
    shade: 'dusk',
    guide:
      'The string false must skip the preview. A missing mapping should be visible as a configuration problem in this example.',
  },
  'bounding-job-time-for-a-stalled-check': {
    fields: [
      {
        label: 'Step limit',
        kind: 'range',
        min: 4,
        max: 12,
        initial: 7,
        step: 1,
        suffix: 'min',
      },
    ],
    caption: 'A test suite starts after two minutes of setup in a job capped at twelve minutes.',
    shade: 'berry',
    guide:
      'A seven-minute step cap leaves three minutes before the job limit. A ten-minute cap leaves none.',
  },
  'choosing-a-semantic-version-change': {
    fields: [
      {
        label: 'Change',
        kind: 'choice',
        choices: ['Bug fix', 'New method', 'Removed method'],
        initial: 'Bug fix',
      },
    ],
    caption:
      'A public package at 2.4.7 receives a fix, a compatible new method or a removed method.',
    shade: 'rust',
    guide:
      'A compatible fix should yield 2.4.8, a new compatible feature 2.5.0 and a breaking removal 3.0.0.',
  },
  'sorting-prerelease-identifiers': {
    fields: [
      {
        label: 'Sort by',
        kind: 'choice',
        choices: ['Plain text', 'Semantic version'],
        initial: 'Plain text',
      },
    ],
    caption: 'A release desk has two preview tags and one final package for version 3.1.0.',
    shade: 'sky',
    guide: 'The semantic list must put rc.2 before rc.10 and the final 3.1.0 after both.',
  },
  'using-build-metadata-to-distinguish-artifacts': {
    fields: [
      {
        label: 'Second build',
        kind: 'choice',
        choices: ['mac.11', 'linux.22'],
        initial: 'mac.11',
      },
      {
        label: 'Higher patch',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A team compares a Linux build and a macOS build of the same library.',
    shade: 'sage',
    guide:
      'Changing only metadata must leave precedence equal. A higher patch version should rank later regardless of its suffix.',
  },
  'mapping-release-tags-to-commits': {
    fields: [
      {
        label: 'Tag points to',
        kind: 'choice',
        choices: ['B', 'C'],
        initial: 'B',
      },
    ],
    caption: 'Revision B passed the release checks and a later edit C has just landed on main.',
    shade: 'gold',
    guide:
      'The tag should identify B in this scenario even though main now points to C. Tagging C should prompt retesting.',
  },
  'separating-package-distribution-channels': {
    fields: [
      {
        label: 'Requested channel',
        kind: 'choice',
        choices: ['Default', 'Next'],
        initial: 'Default',
      },
      {
        label: 'Latest points to preview',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A library has stable 1.8.0 and a 2.0.0 release candidate that testers can opt into.',
    shade: 'plum',
    guide:
      'With the intended tags, a default installation should receive 1.8.0 and next should receive 2.0.0-rc.1.',
  },
  'preparing-a-release-asset-list': {
    fields: [
      {
        label: 'Missing build',
        kind: 'choice',
        choices: ['None', 'Windows x64', 'macOS ARM'],
        initial: 'None',
      },
    ],
    caption: 'A utility promises one Windows build and two macOS builds for different processors.',
    shade: 'dusk',
    guide:
      'A generic source archive must never count as the missing macOS ARM build. The checklist should name the missing file.',
  },
  'writing-user-facing-release-entries': {
    fields: [
      {
        label: 'Change',
        kind: 'choice',
        choices: ['Fix', 'Feature', 'Rename'],
        initial: 'Fix',
      },
    ],
    caption: 'A note-taking app changes its export action in three different ways.',
    shade: 'berry',
    guide:
      'The rename should include the new command and the old name. An automatic bug fix should explain the corrected behaviour.',
  },
  'retiring-a-deprecated-public-method': {
    fields: [
      {
        label: 'Release',
        kind: 'choice',
        choices: ['1.3.0', '1.4.0', '2.0.0'],
        initial: '1.3.0',
      },
      {
        label: 'Caller',
        kind: 'choice',
        choices: ['resizeImage', 'resize'],
        initial: 'resizeImage',
      },
    ],
    caption: 'A stable image library replaces resizeImage with resize over three versions.',
    shade: 'sea',
    guide:
      'Both names should work during the transition. Only the replacement should be available in the example’s major release.',
  },
  'distinguishing-host-and-container-ports': {
    fields: [
      {
        label: 'Container target',
        kind: 'choice',
        choices: ['8080', '3000'],
        initial: '8080',
      },
    ],
    caption:
      'A development preview listens on port 3000 inside a container. Its host port is 8080.',
    shade: 'sky',
    guide:
      'Mapping 8080 to 3000 should reach the preview under the stated network assumptions. Mapping to 8080 should miss its listener.',
  },
  'choosing-a-persistent-container-volume': {
    fields: [
      {
        label: 'Storage',
        kind: 'choice',
        choices: ['Writable layer', 'Named volume'],
        initial: 'Writable layer',
      },
      {
        label: 'Action',
        kind: 'choice',
        choices: ['Replace', 'Restart'],
        initial: 'Replace',
      },
    ],
    caption: 'A sample journal writes one note before a restart or replacement.',
    shade: 'sage',
    guide:
      'A restart should keep the note in both cases. A replacement should find it only when the same named volume is reused.',
  },
  'inspecting-files-hidden-by-a-bind-mount': {
    fields: [
      {
        label: 'Host mount enabled',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Host has logo',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A local empty assets folder is mounted over a theme’s built-in illustrations.',
    shade: 'gold',
    guide:
      'Without the mount the image should show two files. With an empty mount it should show none, while the image itself remains unchanged.',
  },
  'reading-container-memory-limits': {
    fields: [
      {
        label: 'Buffer size',
        kind: 'range',
        min: 32,
        max: 320,
        initial: 96,
        step: 8,
        suffix: 'MiB',
      },
    ],
    caption: 'An import task holds a 120 MiB baseline and allocates an extra batch buffer.',
    shade: 'plum',
    guide:
      'A 160 MiB buffer should put the estimate 24 MiB above the limit. The panel should identify risk without predicting an exact system action.',
  },
  'choosing-a-restart-policy-for-a-job': {
    fields: [
      {
        label: 'Policy',
        kind: 'choice',
        choices: ['No restart', 'On failure', 'Always'],
        initial: 'No restart',
      },
      {
        label: 'Exit',
        kind: 'choice',
        choices: ['Success', 'Failure'],
        initial: 'Success',
      },
    ],
    caption:
      'A fictional report container has run successfully for several minutes before its process exits.',
    shade: 'dusk',
    guide:
      'On failure should leave an exit code of zero alone and restart after a nonzero exit when its retry budget remains.',
  },
  'combining-image-entrypoints-and-default-arguments': {
    fields: [
      {
        label: 'Run arguments',
        kind: 'choice',
        choices: ['None', 'SVG', 'Help'],
        initial: 'None',
      },
    ],
    caption: 'An image runs a fictional renderer that defaults to generating a PDF.',
    shade: 'berry',
    guide:
      'With an SVG override the resulting command should include only the new format and keep the renderer executable.',
  },
  'finding-a-containers-missing-output': {
    fields: [
      {
        label: 'Destination',
        kind: 'choice',
        choices: ['File only', 'Standard streams', 'Split streams'],
        initial: 'File only',
      },
    ],
    caption: 'A sample converter records a completion line and one warning.',
    shade: 'sea',
    guide:
      'With file-only output the two lines should stay out of this collector. With split output both must appear on their assigned streams.',
  },
  'comparing-shutdown-time-with-a-container-grace-period': {
    fields: [
      {
        label: 'Grace period',
        kind: 'range',
        min: 2,
        max: 12,
        initial: 4,
        step: 1,
        suffix: 's',
      },
      {
        label: 'Signal reaches app',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A preview server needs six seconds to close its sample files after receiving a stop signal.',
    shade: 'rust',
    guide:
      'An eight-second allowance with signal forwarding should leave two seconds of margin. A missing signal should prevent the graceful path.',
  },
  'initialising-a-terraform-working-directory': {
    fields: [
      {
        label: 'Local state',
        kind: 'choice',
        choices: ['Fresh checkout', 'Validation setup', 'Backend configured'],
        initial: 'Fresh checkout',
      },
    ],
    caption: 'A team reviews a module on a fresh machine without connecting to shared state.',
    shade: 'sage',
    guide:
      'With backend-free initialisation this module’s dependencies should be ready for validation while the remote backend remains unconfigured.',
  },
  'separating-configuration-validation-from-planning': {
    fields: [
      {
        label: 'Requested workers',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A test environment has two workers but an otherwise valid configuration requests a different count.',
    shade: 'gold',
    guide:
      'A desired count of one can still be structurally valid while proposing one removal. A count of two should show no difference here.',
  },
  'interpreting-a-replacement-in-a-plan': {
    fields: [
      {
        label: 'Change',
        kind: 'choice',
        choices: ['Label', 'Region'],
        initial: 'Label',
      },
    ],
    caption:
      'A fictional provider can rename a label in place but must replace a worker to change its region.',
    shade: 'plum',
    guide:
      'A label-only edit should keep the original worker identity. A replacement must surface the need for a continuity review.',
  },
  'reviewing-a-saved-infrastructure-plan': {
    fields: [
      {
        label: 'Current revision',
        kind: 'choice',
        choices: ['Q', 'R'],
        initial: 'Q',
      },
      {
        label: 'State advanced',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A team reviews revision Q for a sandbox and receives a second revision before the release window.',
    shade: 'dusk',
    guide:
      'A different revision or newer state must trigger a fresh review under this team’s policy. The matching case should identify the reviewed plan only.',
  },
  'selecting-stable-resource-addresses': {
    fields: [
      {
        label: 'Addressing',
        kind: 'choice',
        choices: ['List index', 'Stable key'],
        initial: 'List index',
      },
    ],
    caption: 'A team manages three fictional queues and removes the first from its desired list.',
    shade: 'berry',
    guide:
      'Green should move from index one to zero with positions. Its named key should stay green in the keyed version.',
  },
  'refactoring-a-resource-with-a-moved-block': {
    fields: [
      {
        label: 'Declare move',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A fictional deployment renames its web module to site without changing its contents.',
    shade: 'sea',
    guide:
      'With an explicit mapping the model should associate both addresses with the same object. Review any extra replacement separately.',
  },
  'understanding-infrastructure-state-locks': {
    fields: [
      {
        label: 'Writer A finished',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'An editor and a release runner both want to update the same test workspace.',
    shade: 'rust',
    guide:
      'While A is active, B must wait without altering state. After A finishes, B should start from the updated state.',
  },
  'reading-implicit-infrastructure-dependencies': {
    fields: [
      {
        label: 'Network value',
        kind: 'choice',
        choices: ['Literal ID', 'Resource reference'],
        initial: 'Literal ID',
      },
    ],
    caption:
      'A sample service needs the network built in the same configuration, while a dashboard is independent.',
    shade: 'sky',
    guide:
      'The network must precede the service with a reference. The independent dashboard should remain free to run separately.',
  },
  'selecting-a-load-test-profile': {
    fields: [
      {
        label: 'Question',
        kind: 'choice',
        choices: ['Basic operation', 'Typical load', 'Sudden burst', 'Long run'],
        initial: 'Basic operation',
      },
    ],
    caption: 'A shop wants to rehearse its normal weekday or a short ticket release.',
    shade: 'gold',
    guide:
      'The spike profile should rise abruptly and return to baseline. The soak profile should use a longer observation window.',
  },
  'comparing-open-and-closed-workload-models': {
    fields: [
      {
        label: 'Journey time',
        kind: 'range',
        min: 1,
        max: 6,
        initial: 2,
        step: 1,
        suffix: 's',
      },
    ],
    caption:
      'A simulation compares twelve sequential virtual users with a schedule of twelve new journeys each second.',
    shade: 'plum',
    guide:
      'At three seconds per journey, twelve busy users sustain about four starts per second. The open schedule still targets twelve.',
  },
  'including-user-think-time-in-a-scenario': {
    fields: [
      {
        label: 'Reading pause',
        kind: 'range',
        min: 0,
        max: 18,
        initial: 4,
        step: 1,
        suffix: 's',
      },
    ],
    caption:
      'Twenty simulated readers spend two seconds loading a page and several seconds reading it.',
    shade: 'dusk',
    guide:
      'With four seconds of reading each user completes about ten loops per minute. Twenty users should generate about 200 page opens.',
  },
  'checking-dropped-load-test-iterations': {
    fields: [
      {
        label: 'Dropped starts',
        kind: 'range',
        min: 0,
        max: 300,
        initial: 60,
        step: 10,
        suffix: '',
      },
    ],
    caption:
      'A controlled trial schedules 600 journeys over one minute. Some lack an available worker.',
    shade: 'berry',
    guide:
      'At 60 dropped journeys, coverage should be 90 percent even when every started journey succeeds.',
  },
  'combining-latency-and-failure-thresholds': {
    fields: [
      {
        label: '95th percentile',
        kind: 'range',
        min: 100,
        max: 800,
        initial: 200,
        step: 50,
        suffix: 'ms',
      },
      {
        label: 'Failed requests',
        kind: 'range',
        min: 0,
        max: 5,
        initial: 2,
        step: 0.5,
        suffix: '%',
      },
    ],
    caption:
      'A sample service expects a 95th percentile below 400 ms and fewer than one percent failed requests.',
    shade: 'sea',
    guide:
      'A 200 ms response with two percent failures must fail. Exactly 400 ms also fails this strict example target.',
    variation: [200, 0],
  },
  'separating-warmup-traffic-from-steady-measurements': {
    fields: [
      {
        label: 'Warm samples',
        kind: 'range',
        min: 1,
        max: 24,
        initial: 9,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A template service takes 900 ms for its first call and 100 ms for each later call.',
    shade: 'rust',
    guide:
      'With nine warm requests the combined mean should be 180 ms. Steady requests should still show 100 ms.',
  },
  'breaking-results-down-by-journey-stage': {
    fields: [
      {
        label: 'Parallel icons',
        kind: 'range',
        min: 1,
        max: 20,
        initial: 9,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A fictional editor fetches small icons in parallel before waiting on one export request.',
    shade: 'sky',
    guide:
      'Nine 20 ms icons and one 800 ms export should give a 98 ms request average while the ideal two-stage journey takes 820 ms.',
  },
  'measuring-recovery-after-a-test-burst': {
    fields: [
      {
        label: 'After burst',
        kind: 'choice',
        choices: ['Steady recovery', 'Brief relapse', 'Still slow'],
        initial: 'Steady recovery',
      },
    ],
    caption:
      'A rehearsal requires three consecutive one-minute latency readings at or below 200 ms after a burst.',
    shade: 'sage',
    guide:
      'A sequence of 320, 190, 260, 180, 160 and 150 should confirm recovery at minute six under this definition.',
  },
  'estimating-requests-in-flight': {
    fields: [
      {
        label: 'Mean time',
        kind: 'range',
        min: 50,
        max: 1000,
        initial: 250,
        step: 50,
        suffix: 'ms',
      },
      {
        label: 'Completed per second',
        kind: 'range',
        min: 20,
        max: 200,
        initial: 80,
        step: 20,
        suffix: '',
      },
    ],
    caption: 'A library search service receives a steady stream of lookups.',
    shade: 'sage',
    guide:
      'At 80 requests per second and 250 ms the result should be 20. Doubling the time should double the estimate.',
  },
  'sizing-for-a-busy-interval': {
    fields: [
      {
        label: 'Release share',
        kind: 'range',
        min: 5,
        max: 60,
        initial: 25,
        step: 5,
        suffix: '%',
      },
    ],
    caption:
      'A festival receives 86,400 page requests each day and a concentrated release window lasting ten minutes.',
    shade: 'gold',
    guide:
      'If 25 percent arrives in ten minutes, the busy average should be 36 requests per second against one for the day.',
  },
  'calculating-cpu-demand-per-request': {
    fields: [
      {
        label: 'CPU per request',
        kind: 'range',
        min: 2,
        max: 35,
        initial: 14,
        step: 1,
        suffix: 'ms',
      },
    ],
    caption:
      'A thumbnail API processes 200 requests per second and targets 70 percent average CPU use.',
    shade: 'plum',
    guide:
      'At 14 ms per request, demand is 2.8 CPU seconds per second and the planning estimate is four cores at 70 percent.',
  },
  'estimating-how-long-a-backlog-will-take-to-drain': {
    fields: [
      {
        label: 'Completed per minute',
        kind: 'range',
        min: 20,
        max: 100,
        initial: 50,
        step: 5,
        suffix: '',
      },
    ],
    caption:
      'A newsletter service starts with 600 queued messages and receives 40 more every minute.',
    shade: 'dusk',
    guide:
      'At 50 completions per minute a backlog of 600 should take an hour to clear. At 40 there is no spare capacity.',
    variation: [40],
  },
  'estimating-origin-demand-after-a-cache-miss-surge': {
    fields: [
      {
        label: 'Current hits',
        kind: 'range',
        min: 80,
        max: 100,
        initial: 95,
        step: 1,
        suffix: '%',
      },
    ],
    caption:
      'An image service receives 2,000 reads per second and previously served 99 percent from cache.',
    shade: 'berry',
    guide:
      'At 95 percent hits the source should receive 100 reads per second, five times the previous 20.',
    variation: [80],
  },
  'planning-spare-capacity-for-one-unavailable-instance': {
    fields: [
      {
        label: 'Replicas',
        kind: 'range',
        min: 2,
        max: 8,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'Each of a shop’s replicas sustains 120 requests per second and the busy period brings 420.',
    shade: 'sea',
    guide:
      'Four replicas can serve 480 normally but only 360 with one down. Five should retain 480 after one loss.',
    variation: [5],
  },
  'estimating-the-cost-of-scale-up-delay': {
    fields: [
      {
        label: 'Startup',
        kind: 'range',
        min: 10,
        max: 90,
        initial: 35,
        step: 5,
        suffix: 's',
      },
      {
        label: 'Detect after',
        kind: 'range',
        min: 5,
        max: 30,
        initial: 10,
        step: 5,
        suffix: 's',
      },
    ],
    caption: 'A worker fleet handles 90 jobs per second when demand rises to 130 per second.',
    shade: 'rust',
    guide:
      'A ten-second detection delay and 40-second startup should produce 2,000 excess arrivals before extra capacity is ready.',
  },
  'forecasting-storage-growth-with-retention': {
    fields: [
      {
        label: 'Days since launch',
        kind: 'range',
        min: 1,
        max: 30,
        initial: 8,
        step: 1,
        suffix: '',
      },
      {
        label: 'Second copy',
        kind: 'flag',
        initial: false,
      },
    ],
    caption: 'A design archive saves 12 GB of previews daily and keeps 14 days of files.',
    shade: 'sky',
    guide:
      'By day 20 the primary data should still total 168 GB. A second full copy should raise that to 336 GB.',
  },
  'defining-eligible-service-requests': {
    fields: [
      {
        label: 'Include probes',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Successful probes',
        kind: 'range',
        min: 0,
        max: 4000,
        initial: 1000,
        step: 100,
        suffix: '',
      },
    ],
    caption:
      'A catalogue receives 980 good visits, 20 failed visits and a stream of successful internal probes.',
    shade: 'gold',
    guide:
      'At 1,000 probes, the blended result should be 99 percent while actual visitor success remains 98 percent.',
  },
  'calculating-an-event-based-error-budget': {
    fields: [
      {
        label: 'Failed attempts',
        kind: 'range',
        min: 0,
        max: 200,
        initial: 75,
        step: 5,
        suffix: '',
      },
    ],
    caption: 'A small service targets 99.9 percent successful requests across 100,000 attempts.',
    shade: 'plum',
    guide:
      'Exactly 100 failures should use the budget. At 120 failures the service must show an overrun of 20.',
  },
  'converting-a-time-target-into-unavailable-minutes': {
    fields: [
      {
        label: 'Days in window',
        kind: 'range',
        min: 28,
        max: 31,
        initial: 30,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A reporting portal uses a fictional time-based objective of 99.9 percent availability.',
    shade: 'dusk',
    guide:
      'Thirty days should allow 43.2 minutes. In a 28-day window a 42-minute outage exceeds the example target.',
  },
  'computing-a-budget-burn-rate': {
    fields: [
      {
        label: 'Errors in 10000',
        kind: 'range',
        min: 0,
        max: 300,
        initial: 100,
        step: 10,
        suffix: '',
      },
      {
        label: 'Target',
        kind: 'choice',
        choices: ['99.9%', '99%'],
        initial: '99.9%',
      },
    ],
    caption: 'A search service measures 10,000 requests in a short observation window.',
    shade: 'berry',
    guide: 'At 100 errors and a 99.9 percent target the burn rate is ten. At 99 percent it is one.',
  },
  'combining-short-and-long-alert-windows': {
    fields: [
      {
        label: 'Short window',
        kind: 'range',
        min: 0,
        max: 15,
        initial: 9,
        step: 1,
        suffix: '',
      },
      {
        label: 'Long window',
        kind: 'range',
        min: 0,
        max: 15,
        initial: 8,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'An example alert requires both the last five minutes and the last hour to exceed a sixfold burn rate.',
    shade: 'sea',
    guide:
      'Long at nine and short at two should suppress this alert. Both above six should meet its condition.',
    variation: [0, 8],
  },
  'measuring-successful-requests-within-a-deadline': {
    fields: [
      {
        label: 'Deadline',
        kind: 'range',
        min: 100,
        max: 900,
        initial: 300,
        step: 100,
        suffix: 'ms',
      },
    ],
    caption: 'A map lookup has six observations including one rapid error and one slow error.',
    shade: 'rust',
    guide:
      'At 300 ms, three operations should qualify among six attempts. Each failed operation counts only once.',
  },
  'understanding-a-rolling-reliability-window': {
    fields: [
      {
        label: 'Ending day',
        kind: 'range',
        min: 3,
        max: 6,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    caption: 'A six-day sample contains a difficult second day and otherwise steady service.',
    shade: 'sky',
    guide:
      'The window ending on day four contains the 20 failures from day two. The next window excludes them.',
  },
  'handling-a-period-with-no-traffic': {
    fields: [
      {
        label: 'Interval',
        kind: 'choice',
        choices: ['Quiet', 'Collector unavailable', 'Real visits'],
        initial: 'Quiet',
      },
    ],
    caption:
      'A small club website goes quiet after midnight and sometimes loses its reporting connection.',
    shade: 'sage',
    guide:
      'Zero visits with a healthy collector must show no traffic. A failed collector should show an information gap instead of a percentage.',
  },
  'distinguishing-counters-and-gauges': {
    fields: [
      {
        label: 'Signal',
        kind: 'choice',
        choices: ['Jobs running', 'Jobs completed'],
        initial: 'Jobs running',
      },
    ],
    caption:
      'A worker pool records completed jobs and the number still running at five checkpoints.',
    shade: 'plum',
    guide:
      'The running-job count should allow a fall from six to two. A falling completed total should trigger a reset investigation.',
  },
  'allowing-for-a-counter-reset': {
    fields: [
      {
        label: 'Restart worker',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A worker starts at 90, completes ten jobs, restarts and then completes twelve more.',
    shade: 'dusk',
    guide:
      'Both histories should represent 22 completions. After a restart the simple end-minus-start result is negative.',
  },
  'grouping-metrics-by-the-right-labels': {
    fields: [
      {
        label: 'Group by',
        kind: 'choice',
        choices: ['Region', 'Instance', 'All'],
        initial: 'Region',
      },
    ],
    caption:
      'An event app measures completed requests per second from four replicas in two regions.',
    shade: 'berry',
    guide:
      'The regions should show 50 and 30 requests per second. Removing all labels should give 80.',
  },
  'avoiding-an-average-of-percentages': {
    fields: [
      {
        label: 'Web requests',
        kind: 'range',
        min: 100,
        max: 2000,
        initial: 900,
        step: 100,
        suffix: '',
      },
    ],
    caption:
      'A kiosk with ten visits has one error. A web channel has a one percent error rate on a much larger sample.',
    shade: 'sea',
    guide:
      'At 900 web requests the combined rate should be about 1.10 percent. The simple average stays at 5.5 percent.',
  },
  'reading-cumulative-histogram-buckets': {
    fields: [
      {
        label: 'Band',
        kind: 'choice',
        choices: ['Up to 100 ms', 'Over 100 through 300 ms', 'Over 300 ms'],
        initial: 'Up to 100 ms',
      },
    ],
    caption:
      'A request histogram records 40 calls at or below 100 ms, 75 at or below 300 ms and 100 in total.',
    shade: 'rust',
    guide:
      'The middle band should contain 35 calls and the final band 25. The three disjoint bands should total 100.',
  },
  'estimating-label-cardinality': {
    fields: [
      {
        label: 'Client values',
        kind: 'range',
        min: 1,
        max: 500,
        initial: 100,
        step: 1,
        suffix: '',
      },
      {
        label: 'Include client dimension',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A service tracks six route groups and four result codes across three regions.',
    shade: 'sky',
    guide:
      'With no extra dimension the full grid is 72 series. A client label with 100 values can increase it to 7,200.',
  },
  'spotting-gaps-between-metric-samples': {
    fields: [
      {
        label: 'Sample interval',
        kind: 'choice',
        choices: ['15 s', '10 s', '5 s', '2 s'],
        initial: '15 s',
      },
    ],
    caption: 'A worker queue peaks between seconds nine and thirteen and is otherwise empty.',
    shade: 'sage',
    guide:
      'With samples every 15 seconds the event should be missed. Every five seconds should record it at second ten.',
  },
  'finding-missing-matches-in-metric-arithmetic': {
    fields: [
      {
        label: 'Match',
        kind: 'choice',
        choices: ['All labels', 'Route only'],
        initial: 'All labels',
      },
      {
        label: 'Same route',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A console has one error series and one request series for the same route. Only the errors include an extra reason label.',
    shade: 'gold',
    guide:
      'Matching by route should recover a two percent result for identical routes. Two different routes should never be paired.',
  },
  'testing-a-recovery-time-objective': {
    fields: [
      {
        label: 'Restore',
        kind: 'range',
        min: 10,
        max: 60,
        initial: 25,
        step: 5,
        suffix: 'min',
      },
      {
        label: 'Validation',
        kind: 'range',
        min: 5,
        max: 20,
        initial: 10,
        step: 5,
        suffix: 'min',
      },
    ],
    caption:
      'A booking rehearsal allows 45 minutes from the outage until a test reservation succeeds.',
    shade: 'dusk',
    guide:
      'With five minutes of detection, 25 of restore, five of reconnection and ten of validation, the result should be exactly 45 minutes.',
  },
  'testing-a-recovery-point-objective': {
    fields: [
      {
        label: 'Latest copy verified',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A sandbox stops at 12 noon. A scheduled copy at 11:55 may be unusable and the prior copy was at 11:30.',
    shade: 'berry',
    guide:
      'With the newest copy unavailable, the potential gap should be 30 minutes and exceed the ten-minute objective.',
  },
  'verifying-restored-data-beyond-row-counts': {
    fields: [
      {
        label: 'Recovered data',
        kind: 'choice',
        choices: ['Clean', 'Broken link', 'Changed duration'],
        initial: 'Clean',
      },
    ],
    caption:
      'A restored library contains three loans. A copied row can have a wrong book link or a changed duration.',
    shade: 'sea',
    guide:
      'A broken link should fail the relationship check while a changed duration should fail the total. Row count stays three in both cases.',
  },
  'separating-a-restore-rehearsal-from-live-integrations': {
    fields: [
      {
        label: 'Destination',
        kind: 'choice',
        choices: ['Unverified', 'Local capture'],
        initial: 'Unverified',
      },
      {
        label: 'Outbound isolation confirmed',
        kind: 'flag',
        initial: true,
      },
    ],
    caption: 'A training copy has twelve sample appointment reminders waiting for delivery.',
    shade: 'rust',
    guide:
      'A missing isolation check must block the exercise, even if workers start paused. An isolated sink should capture sample output only.',
  },
  'estimating-recovery-transfer-time': {
    fields: [
      {
        label: 'Network',
        kind: 'range',
        min: 25,
        max: 300,
        initial: 100,
        step: 25,
        suffix: 'MB/s',
      },
    ],
    caption:
      'A sandbox needs to stream 60,000 MB from storage that reads at 200 MB per second to a destination that writes at 150.',
    shade: 'sky',
    guide:
      'At 100 MB per second the transfer takes ten minutes. Raising the network above 150 should leave the destination as the limit.',
  },
  'ordering-recovery-by-dependencies': {
    fields: [
      {
        label: 'Database ready',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'API ready',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Suggestions ready',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'An online archive needs its catalogue database and API for reading. Suggestions are optional.',
    shade: 'sage',
    guide:
      'With database and API ready, reading should be testable even if suggestions are unavailable. An unavailable database must block the path.',
  },
  'checking-replica-freshness-before-a-recovery-decision': {
    fields: [
      {
        label: 'Confirmed sequence',
        kind: 'range',
        min: 480,
        max: 500,
        initial: 493,
        step: 1,
        suffix: '',
      },
      {
        label: 'Same history',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A controlled test records 500 ordered events on the original system and checks a recovery copy’s last confirmed event.',
    shade: 'gold',
    guide:
      'At position 493 the toy sequence has seven unconfirmed events. A different history must prevent the subtraction entirely.',
  },
  'proving-a-rollback-with-a-user-journey': {
    fields: [
      {
        label: 'Running version',
        kind: 'choice',
        choices: ['Previous', 'Current'],
        initial: 'Previous',
      },
      {
        label: 'Document format',
        kind: 'choice',
        choices: ['Version 2', 'Version 1'],
        initial: 'Version 2',
      },
    ],
    caption:
      'A previous reading app can open document format one while a newer build introduced format two.',
    shade: 'plum',
    guide:
      'An earlier version with format two must fail the user check even if the version marker looks correct.',
  },
  'estimating-the-reach-of-an-outage': {
    fields: [
      {
        label: 'Retries per person',
        kind: 'range',
        min: 0,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Affected attendees',
        kind: 'range',
        min: 1,
        max: 20,
        initial: 5,
        step: 1,
        suffix: '',
      },
    ],
    caption:
      'A fictional workshop sees five attendees each retry a failed registration several times.',
    shade: 'berry',
    guide:
      'With two retries each, five attendees create fifteen failures. The affected-person count must remain five.',
  },
  'classifying-incident-impact-and-urgency': {
    fields: [
      {
        label: 'Feature',
        kind: 'choice',
        choices: ['Registration', 'Profile decoration'],
        initial: 'Registration',
      },
      {
        label: 'Workaround available',
        kind: 'flag',
        initial: false,
      },
    ],
    caption:
      'A club site loses either registration or a profile decoration feature during an event.',
    shade: 'sea',
    guide:
      'Loss of registration with no alternative should trigger immediate coordination. Profile decoration alone should stay in the normal queue under this policy.',
  },
  'separating-observations-from-incident-hypotheses': {
    fields: [
      {
        label: 'Comparison',
        kind: 'choice',
        choices: ['Not checked', 'Only new version', 'Both versions'],
        initial: 'Not checked',
      },
    ],
    caption:
      'An editor slows down after a new version appears. The team compares affected requests by version.',
    shade: 'rust',
    guide:
      'If both versions slow down equally, the new version alone is a weaker explanation. The cause must remain open.',
  },
  'choosing-a-reversible-mitigation': {
    fields: [
      {
        label: 'Proposal',
        kind: 'choice',
        choices: ['Pause recommendations', 'Pause entire store'],
        initial: 'Pause recommendations',
      },
      {
        label: 'Reversal documented',
        kind: 'flag',
        initial: true,
      },
    ],
    caption:
      'A slow optional recommendations panel blocks a fictional storefront while the catalogue still works.',
    shade: 'sky',
    guide:
      'Pausing only the optional panel should have the narrower reach. Any option without an agreed recovery path should wait for review.',
  },
  'maintaining-an-incident-timeline-across-time-zones': {
    fields: [
      {
        label: 'Second team offset',
        kind: 'choice',
        choices: ['UTC +2', 'UTC +3', 'UTC +1'],
        initial: 'UTC +2',
      },
    ],
    caption:
      'One team reports an alert at 10:20 UTC. A second reports an action at 12:30 with a positive local offset.',
    shade: 'sage',
    guide:
      'At UTC plus two the action is ten minutes after the alert. At UTC plus three it appears fifty minutes earlier and needs investigation.',
  },
  'writing-a-status-update-with-an-explicit-next-checkpoint': {
    fields: [
      {
        label: 'Phase',
        kind: 'choice',
        choices: ['Investigating', 'Watching recovery'],
        initial: 'Investigating',
      },
      {
        label: 'Update in',
        kind: 'range',
        min: 10,
        max: 45,
        initial: 20,
        step: 5,
        suffix: 'min',
      },
    ],
    caption: 'A fictional photo service is investigating delayed exports at 14:00 UTC.',
    shade: 'gold',
    guide:
      'In the investigating phase the message should name the export delay and the next update without promising a repair time.',
  },
  'checking-that-a-mitigation-helped': {
    fields: [
      {
        label: 'Requests after',
        kind: 'range',
        min: 100,
        max: 800,
        initial: 200,
        step: 50,
        suffix: '',
      },
    ],
    caption:
      'A checkout saw 40 failed attempts out of 400 before a mitigation. The next interval has 20 failures at a different traffic volume.',
    shade: 'plum',
    guide:
      'With 100 attempts after the change the error count halves but the failure rate doubles. At 400 the rate improves.',
  },
  'turning-a-post-incident-idea-into-a-verifiable-action': {
    fields: [
      {
        label: 'Owner assigned',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Evidence',
        kind: 'choice',
        choices: ['Idea', 'Code merged', 'Replay passed'],
        initial: 'Idea',
      },
    ],
    caption: 'A team wants to detect an export queue that stops making progress.',
    shade: 'dusk',
    guide:
      'Merged code alone should leave verification open. An owner and a passing replay should make the item ready for closure review.',
  },
  'perf-03': {
    caption: 'A photo essay has one lead image and several figures below the fold.',
    fields: [
      {
        label: 'Later figures',
        kind: 'range',
        min: 2,
        max: 14,
        initial: 8,
        step: 1,
        suffix: '',
      },
      {
        label: 'Lazy loading',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Near viewport',
        kind: 'range',
        min: 0,
        max: 4,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    shade: 'sky',
    guide: 'Switch on lazy loading and change how many later figures are close enough to fetch.',
    variation: [8, false, 1],
  },
  'perf-04': {
    caption: 'A product card uses one of three prepared versions of a large studio photo.',
    fields: [
      {
        label: 'Format',
        kind: 'choice',
        choices: ['AVIF', 'WebP', 'JPEG'],
        initial: 'AVIF',
      },
      {
        label: 'Thumbnail',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'rust',
    guide: 'Compare the encoded sizes and switch to the fallback when a format is unavailable.',
  },
  'perf-06': {
    caption: 'An order screen needs a customer name beside each order.',
    fields: [
      {
        label: 'Orders',
        kind: 'range',
        min: 1,
        max: 60,
        initial: 20,
        step: 1,
        suffix: '',
      },
      {
        label: 'Strategy',
        kind: 'choice',
        choices: ['Per order', 'Batch', 'Join'],
        initial: 'Per order',
      },
    ],
    shade: 'sage',
    guide: 'Increase the number of orders and compare separate lookups, a batch and a join.',
    variation: [20, 'Batch'],
  },
  'perf-07': {
    caption: 'A server has precompressed three representations of a 480 KiB JavaScript bundle.',
    fields: [
      {
        label: 'Client',
        kind: 'choice',
        choices: ['Brotli', 'Gzip', 'Identity'],
        initial: 'Brotli',
      },
      {
        label: 'Variant available',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'gold',
    guide: 'Choose a supported encoding and see the response headers and bytes sent.',
  },
  'ux-03': {
    caption: 'An online shop adds a delivery estimate just above its purchase action.',
    fields: [
      {
        label: 'Reserve line',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Estimate loaded',
        kind: 'flag',
        initial: false,
      },
    ],
    shade: 'sky',
    guide:
      'Toggle the estimate and compare the action’s vertical position with space reserved or omitted.',
  },
  'ux-04': {
    caption:
      'A small invoice preview needs space for a client field and line-item details at zoom.',
    fields: [
      {
        label: 'Zoom',
        kind: 'range',
        min: 100,
        max: 200,
        initial: 125,
        step: 25,
        suffix: '%',
      },
      {
        label: 'Panel',
        kind: 'range',
        min: 200,
        max: 450,
        initial: 320,
        step: 10,
        suffix: 'px',
      },
    ],
    shade: 'rust',
    guide:
      'Change the text size and observe how the label moves above the field while totals stay readable.',
  },
  'ux-06': {
    caption: 'An inventory row reveals a side panel while keeping the selected item in view.',
    fields: [
      {
        label: 'Motion',
        kind: 'choice',
        choices: ['Standard', 'Reduced'],
        initial: 'Standard',
      },
      {
        label: 'Show details',
        kind: 'flag',
        initial: false,
      },
    ],
    shade: 'sage',
    guide: 'Open the row, close its detail and try the same action with motion reduced.',
  },
  'sec-01': {
    caption: 'An existing password library reports a successful sign-in and outdated settings.',
    fields: [
      {
        label: 'Verification',
        kind: 'choice',
        choices: ['Accepted', 'Declined'],
        initial: 'Accepted',
      },
      {
        label: 'Needs update',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'sky',
    guide: 'Change the library result and check when a stored record can be upgraded.',
  },
  'sec-02': {
    caption:
      'A writing assistant talks to a provider through a backend with private configuration.',
    fields: [
      {
        label: 'Private setting available',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'User permitted',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'rust',
    guide:
      'Remove the server configuration or the user permission and trace where the request stops.',
  },
  'sec-03': {
    caption: 'A shared document belongs to the Atlas workspace and only an editor can rename it.',
    fields: [
      {
        label: 'Workspace',
        kind: 'choice',
        choices: ['Atlas', 'Birch'],
        initial: 'Atlas',
      },
      {
        label: 'Role',
        kind: 'choice',
        choices: ['Editor', 'Reader'],
        initial: 'Editor',
      },
    ],
    shade: 'sage',
    guide: 'Switch the member role and change the workspace. Observe the combined access decision.',
  },
  'sec-04': {
    caption:
      'A directory search uses a parameter for the person’s name and a fixed map for sorting.',
    fields: [
      {
        label: 'Name',
        kind: 'text',
        initial: 'O’Neil',
      },
      {
        label: 'Sort',
        kind: 'choice',
        choices: ['Name', 'Joined'],
        initial: 'Name',
      },
    ],
    shade: 'gold',
    guide:
      'Enter a name with an apostrophe and change the order. Watch the value stay separate from the SQL template.',
    variation: ["D'Angelo", 'Name'],
  },
  'sec-06': {
    caption: 'An account page needs a host-scoped session cookie for same-site navigation.',
    fields: [
      {
        label: 'Secure',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'HttpOnly',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Host only',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'plum',
    guide:
      'Change the cookie settings and review the intended host, script and transport boundaries.',
  },
  'scale-01': {
    caption: 'A search API adds workers but its data store can handle only 280 queries per second.',
    fields: [
      {
        label: 'Replicas',
        kind: 'range',
        min: 1,
        max: 9,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Demand',
        kind: 'range',
        min: 50,
        max: 500,
        initial: 250,
        step: 25,
        suffix: '',
      },
    ],
    shade: 'sky',
    guide: 'Increase replicas and inspect when the database becomes the limiting resource.',
  },
  'scale-02': {
    caption: 'A report request receives a ticket before the export file exists.',
    fields: [
      {
        label: 'State',
        kind: 'choice',
        choices: ['Queued', 'Building', 'Ready', 'Failed'],
        initial: 'Queued',
      },
    ],
    shade: 'rust',
    guide: 'Advance the export job and inspect when the status page can offer a download.',
  },
  'scale-03': {
    caption: 'A shopper starts a basket on server A and makes another request on a fresh instance.',
    fields: [
      {
        label: 'Read on',
        kind: 'choice',
        choices: ['Server B', 'Server A'],
        initial: 'Server B',
      },
      {
        label: 'Storage',
        kind: 'choice',
        choices: ['Local memory', 'Shared store'],
        initial: 'Local memory',
      },
    ],
    shade: 'sage',
    guide: 'Switch the destination server and decide where the basket is stored.',
  },
  'scale-04': {
    caption: 'A replacement timetable server needs 30 seconds to load its route data.',
    fields: [
      {
        label: 'Warmup elapsed',
        kind: 'range',
        min: 0,
        max: 60,
        initial: 15,
        step: 5,
        suffix: 's',
      },
      {
        label: 'Old server draining',
        kind: 'flag',
        initial: false,
      },
    ],
    shade: 'gold',
    guide:
      'Advance the startup clock and drain the original instance. Inspect which destination can accept new traffic.',
  },
  'scale-05': {
    caption:
      'A product page skips optional recommendations after three consecutive service failures.',
    fields: [
      {
        label: 'Failures',
        kind: 'range',
        min: 0,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
      {
        label: 'Cooldown elapsed',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'Probe',
        kind: 'choice',
        choices: ['Success', 'Failure'],
        initial: 'Success',
      },
    ],
    shade: 'plum',
    guide: 'Cross the failure threshold and advance to the limited recovery probe.',
  },
  'ops-01': {
    caption: 'A restore drill allows 15 minutes of data loss and 120 minutes to restore service.',
    fields: [
      {
        label: 'Lost updates',
        kind: 'range',
        min: 0,
        max: 45,
        initial: 10,
        step: 5,
        suffix: 'min',
      },
      {
        label: 'Recovery time',
        kind: 'range',
        min: 20,
        max: 180,
        initial: 100,
        step: 10,
        suffix: 'min',
      },
      {
        label: 'Records reconcile',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'sky',
    guide:
      'Move each recovery measure across its limit and toggle a final check of the restored records.',
  },
  'ops-02': {
    caption: 'A failed export crosses an API and a worker using the same safe job reference.',
    fields: [
      {
        label: 'Event',
        kind: 'choice',
        choices: ['Queued', 'Failed', 'Finished'],
        initial: 'Queued',
      },
      {
        label: 'Duration',
        kind: 'range',
        min: 10,
        max: 900,
        initial: 350,
        step: 10,
        suffix: 'ms',
      },
    ],
    shade: 'rust',
    guide:
      'Choose an event and adjust its duration. Inspect the explicit list of fields kept in the log.',
  },
  'ops-03': {
    caption: 'A request trace includes a database read and an optional enrichment span.',
    fields: [
      {
        label: 'Database',
        kind: 'range',
        min: 10,
        max: 400,
        initial: 85,
        step: 5,
        suffix: 'ms',
      },
      {
        label: 'Enrichment',
        kind: 'range',
        min: 0,
        max: 500,
        initial: 220,
        step: 10,
        suffix: 'ms',
      },
    ],
    shade: 'sage',
    guide: 'Change both span lengths to see where the total request time goes.',
  },
  'ops-04': {
    caption: 'A page has a two-second budget and up to 400 milliseconds for optional suggestions.',
    fields: [
      {
        label: 'Main work',
        kind: 'range',
        min: 800,
        max: 2000,
        initial: 1750,
        step: 50,
        suffix: 'ms',
      },
      {
        label: 'Optional work',
        kind: 'range',
        min: 50,
        max: 800,
        initial: 350,
        step: 50,
        suffix: 'ms',
      },
    ],
    shade: 'gold',
    guide:
      'Adjust the main request duration and the optional response. Observe when the fallback replaces suggestions.',
  },
  'ops-05': {
    caption:
      'An integration test checks a ticket and a matching notification event after an API call.',
    fields: [
      {
        label: 'Outcome',
        kind: 'choice',
        choices: ['Success', 'Write failure'],
        initial: 'Success',
      },
      {
        label: 'Event dropped',
        kind: 'flag',
        initial: false,
      },
    ],
    shade: 'plum',
    guide:
      'Simulate a failed write or a lost event and check whether the test detects the inconsistency.',
    variation: ['Success', true],
  },
  'ops-06': {
    caption:
      'A canary crosses a release error threshold while the previous build expects the old schema.',
    fields: [
      {
        label: 'Error rate',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 5,
        step: 1,
        suffix: '%',
      },
      {
        label: 'Previous build compatible',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'dusk',
    guide: 'Change the error rate and previous-build compatibility to select a safe recovery path.',
    variation: [1, true],
  },
  'data-01': {
    caption: 'A repair shop takes one lens from stock and attaches it to a work order.',
    fields: [
      {
        label: 'Transaction',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Assignment fails',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'sky',
    guide:
      'Force the assignment to fail in an isolated test. Stock and work order must both stay unchanged. On success their combined total must be ten.',
    variationResult: 'One lens unaccounted for',
  },
  'data-02': {
    caption:
      'A campus reserves one locker per building and locker number. Two requests try to claim the same number.',
    fields: [
      {
        label: 'Same building',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Constraint',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'rust',
    guide:
      'Run two concurrent claims for the same locker. One wins, one gets a clear conflict and a locker with the same number in another building remains independent.',
    variation: [true, false],
    variationResult: 'Duplicate reservation',
  },
  'data-03': {
    caption:
      'An inventory editor opens revision 4 while a teammate corrects the shelf location to revision 5.',
    fields: [
      {
        label: 'Live revision',
        kind: 'range',
        min: 4,
        max: 8,
        initial: 5,
        step: 1,
        suffix: '',
      },
      {
        label: 'Draft revision',
        kind: 'range',
        min: 4,
        max: 8,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    shade: 'sage',
    guide:
      'Submit the old revision after the newer save. Expect no overwritten values and a conflict path. A matching revision should save and advance the version.',
    variation: [5, 5],
    variationResult: '200 · saved',
  },
  'data-04': {
    caption:
      'A dispatch app replaces a single address label with structured pickup details while older scanner apps are still active.',
    fields: [
      {
        label: 'Coverage',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 90,
        step: 5,
        suffix: '%',
      },
      {
        label: 'Old readers active',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Rollback window closed',
        kind: 'flag',
        initial: false,
      },
    ],
    shade: 'gold',
    guide:
      'Exercise both application versions on a staging database. Stop the backfill midway and verify that it resumes without losing changes. Block removal until the old readers retire.',
    variation: [100, false, true],
    variationResult: 'Ready for removal review',
  },
  'data-05': {
    caption:
      'A catalogue imports four editions. A duplicate edition slips in where a different title should have appeared.',
    fields: [
      {
        label: 'Batch',
        kind: 'choice',
        choices: ['Duplicate', 'Wrong total', 'Clean'],
        initial: 'Duplicate',
      },
    ],
    shade: 'plum',
    guide:
      'Test a duplicate, a missing edition and a changed quantity with unchanged row counts. Only a matching batch should be eligible to publish.',
    variationResult: 'Batch passes',
  },
  'data-06': {
    caption:
      'A workshop begins at 00:30 UTC on 2 April and a participant on the west coast sees the evening of 1 April.',
    fields: [
      {
        label: 'Zone',
        kind: 'choice',
        choices: ['America/Los_Angeles', 'Asia/Kolkata', 'UTC'],
        initial: 'America/Los_Angeles',
      },
    ],
    shade: 'dusk',
    guide:
      'Compare the same instant in two named zones. Its epoch value must stay constant and a separate birthday field must not shift dates.',
    variationResult: 'One instant in UTC',
  },
  'data-07': {
    caption:
      'A print lab divides a fixed number of credit units among three departments and must allocate every remaining unit.',
    fields: [
      {
        label: 'Units',
        kind: 'range',
        min: 0,
        max: 200,
        initial: 100,
        step: 1,
        suffix: '',
      },
      {
        label: 'Departments',
        kind: 'range',
        min: 2,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
    ],
    shade: 'berry',
    guide:
      'Distribute 100 units among three recipients and check that the shares add to exactly 100. Try a divisible total, zero and more recipients than units.',
    variation: [100, 4],
    variationResult: '0 remainder units distributed',
  },
  'data-08': {
    caption:
      'A report service keeps temporary exports for 14 days unless a record is on an approved hold.',
    fields: [
      {
        label: 'Keep days',
        kind: 'range',
        min: 7,
        max: 30,
        initial: 14,
        step: 1,
        suffix: '',
      },
      {
        label: 'Protect report C',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'sea',
    guide:
      'Preview a new file, an expired file, an exact-boundary file and a held file. Confirm only eligible examples appear in the candidate list and nothing is removed during a preview.',
    variation: [14, false],
    variationResult: 'Dry run · 2 eligible',
  },
  'edge-01': {
    caption:
      'A tool library lends between one and four drills at a time. A quantity of zero or five must leave stock unchanged.',
    fields: [
      {
        label: 'Quantity',
        kind: 'range',
        min: 0,
        max: 6,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Supplied as',
        kind: 'choice',
        choices: ['Number', 'Text'],
        initial: 'Number',
      },
    ],
    shade: 'sky',
    guide:
      'Submit valid boundary values and invalid examples directly to the isolated handler. Verify the rejected cases never call the write function.',
    variationResult: 'Reject before write',
  },
  'edge-02': {
    caption:
      'A feedback endpoint accepts up to 64 KiB. A large exported document belongs in the separate upload flow.',
    fields: [
      {
        label: 'Body',
        kind: 'range',
        min: 32,
        max: 96,
        initial: 80,
        step: 8,
        suffix: 'KiB',
      },
      {
        label: 'Known length',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'rust',
    guide:
      'Check below, at and above the size boundary with small local fixtures. A request without a length header must still respect the streaming limit.',
    variation: [64, true],
    variationResult: 'Within the limit',
  },
  'edge-03': {
    caption:
      'A portfolio accepts a sample image but keeps it private until type validation and content review are complete.',
    fields: [
      {
        label: 'Review',
        kind: 'choice',
        choices: ['Pending', 'Rejected', 'Approved'],
        initial: 'Pending',
      },
      {
        label: 'Format allowed',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Viewer',
        kind: 'choice',
        choices: ['Owner', 'Visitor'],
        initial: 'Owner',
      },
    ],
    shade: 'sage',
    guide:
      'Use small benign fixtures for a valid image, unsupported type, pending review and unavailable scanner. Verify that a different account cannot retrieve a private upload.',
    variationResult: 'Owner download allowed',
  },
  'edge-04': {
    caption:
      'A member editing the colour of a shared calendar submits a session-backed preferences form.',
    fields: [
      {
        label: 'Session present',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Framework proof',
        kind: 'choice',
        choices: ['Missing', 'Valid', 'Invalid'],
        initial: 'Missing',
      },
    ],
    shade: 'gold',
    guide:
      'A local form with valid framework proof should save. A missing or invalid proof should reject the change before the write handler runs.',
    variation: [true, 'Valid'],
    variationResult: 'Continue to permission check',
  },
  'edge-05': {
    caption:
      'A staff dashboard needs browser access to its reporting service while the public catalogue does not.',
    fields: [
      {
        label: 'Client',
        kind: 'choice',
        choices: ['Staff', 'Catalogue'],
        initial: 'Staff',
      },
      {
        label: 'Signed in',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'plum',
    guide:
      'An allowed client should receive the expected sharing headers. No unrelated origin should receive a matching grant. A signed-out client must still fail permission checks.',
    variationResult: 'No cross-origin read grant',
  },
  'edge-06': {
    caption:
      'A reader leaves a comment containing angle brackets to describe a knitting pattern. The comment should stay text.',
    fields: [
      {
        label: 'Comment',
        kind: 'text',
        initial: 'Two <blue> stitches & one loop',
      },
    ],
    shade: 'dusk',
    guide:
      'Render the harmless sample as text. Confirm the same characters are visible and no extra elements appear. Verify approved formatting separately if rich text is supported.',
    variation: ['Save <draft> & review once'],
    variationResult: 'Plain text · 26 code units',
  },
  'edge-07': {
    caption:
      'A release updates the main site to HTTPS but an old image setting still points to an insecure asset address.',
    fields: [
      {
        label: 'Asset scheme',
        kind: 'choice',
        choices: ['HTTP', 'HTTPS'],
        initial: 'HTTP',
      },
      {
        label: 'Certificate current',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'berry',
    guide:
      'Check a local build manifest for insecure production references and test the public redirect and certificate through approved deployment checks. Confirm a full page loads without mixed-content errors.',
    variationResult: 'Sample transport checks pass',
  },
  'edge-08': {
    caption:
      'A public museum logo can be reused by everyone while a personal ticket must stay out of storage.',
    fields: [
      {
        label: 'Content',
        kind: 'choice',
        choices: ['Ticket', 'Preferences', 'Public logo'],
        initial: 'Ticket',
      },
    ],
    shade: 'sea',
    guide:
      'Request the same account route as two test users. Confirm no shared hit, verify the selected header and check that the public logo still benefits from caching.',
    variationResult: 'Storage policy · Public logo',
  },
  'ship-01': {
    caption:
      'A handbook release builds on a laptop but fails on a clean worker because a new package was never added to the lockfile.',
    fields: [
      {
        label: 'Lock',
        kind: 'choice',
        choices: ['Matches', 'Out of date', 'Missing'],
        initial: 'Matches',
      },
      {
        label: 'Supported runtime',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'sky',
    guide:
      'Change a fixture dependency without updating its lock. The clean install must fail. A reviewed matching pair should build in a fresh workspace.',
    variationResult: 'Stop before build',
  },
  'ship-02': {
    caption:
      'A new chart library adds one direct package and six indirect packages, including one that needs a maintainer decision.',
    fields: [
      {
        label: 'Indirect packages',
        kind: 'range',
        min: 0,
        max: 12,
        initial: 6,
        step: 1,
        suffix: '',
      },
      {
        label: 'Review',
        kind: 'choice',
        choices: ['Open finding', 'Approved', 'Expired exception'],
        initial: 'Open finding',
      },
    ],
    shade: 'rust',
    guide:
      'Use a synthetic dependency report with a blocking finding. Verify it prevents promotion and that an expired exception cannot make the check pass.',
    variation: [6, 'Approved'],
    variationResult: 'Review satisfied',
  },
  'ship-03': {
    caption:
      'A staging worker has a valid queue address but its destination belongs to the live environment.',
    fields: [
      {
        label: 'Worker',
        kind: 'choice',
        choices: ['Staging', 'Live'],
        initial: 'Staging',
      },
      {
        label: 'Queue',
        kind: 'choice',
        choices: ['Live', 'Staging'],
        initial: 'Live',
      },
      {
        label: 'Required setting present',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'sage',
    guide:
      'A staging worker aimed at the live queue must stay unready. Missing and malformed settings should report the field name only. A correct setup should start.',
    variationResult: 'Ready for startup',
  },
  'ship-04': {
    caption:
      'A visitor opens a handbook lesson before a release and expands a previously unopened code example after it.',
    fields: [
      {
        label: 'Retain old bundle',
        kind: 'flag',
        initial: false,
      },
      {
        label: 'New bundle ready',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'gold',
    guide:
      'A fresh tab must request the new asset successfully. A supported old tab should still load its earlier section. A missing asset must yield a clear recovery path.',
    variationResult: 'Both tabs can load',
  },
  'ship-05': {
    caption:
      'GitHub Pages lists the expected version and script in version.json. The reader shows the same version but loads a different script.',
    fields: [
      {
        label: 'version.json',
        kind: 'choice',
        choices: ['Current', 'Older', 'Wrong asset'],
        initial: 'Current',
      },
      {
        label: 'Reader',
        kind: 'choice',
        choices: ['Wrong asset', 'Older', 'Current'],
        initial: 'Wrong asset',
      },
    ],
    shade: 'plum',
    guide:
      'Compare the version and entry script in version.json with the build and the open reader. Keep the version unchanged and swap the script in a test fixture. The check should catch the mismatch.',
    variation: ['Current', 'Current'],
    variationResult: 'Release verified',
  },
  'ship-06': {
    caption:
      'A document converter tries a new renderer in one cohort. The team compares unsuccessful conversions with its usual one percent baseline.',
    fields: [
      {
        label: 'Requests',
        kind: 'range',
        min: 20,
        max: 500,
        initial: 200,
        step: 20,
        suffix: '',
      },
      {
        label: 'Failures',
        kind: 'range',
        min: 0,
        max: 20,
        initial: 8,
        step: 1,
        suffix: '',
      },
    ],
    shade: 'dusk',
    guide:
      'Test a high failure rate, a small sample and a clean result. Each should lead to a different decision. Confirm an operator can halt the rollout.',
    variation: [200, 3],
    variationResult: 'Eligible for review',
  },
  'ship-07': {
    caption:
      'A calendar redesign is fully released, but an old tablet still depends on the legacy view.',
    fields: [
      {
        label: 'Review due',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Old clients',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Rollback still needed',
        kind: 'flag',
        initial: false,
      },
    ],
    shade: 'berry',
    guide:
      'Exercise the unavailable flag service, both variants and an old client. The cleanup must remain blocked until dependencies and the rollback window are clear.',
    variation: [true, false, false],
    variationResult: 'Review flag removal',
  },
  'ship-08': {
    caption:
      'A reader opens search, chooses a lesson, expands an example and closes it to resume reading.',
    fields: [
      {
        label: 'Failure',
        kind: 'choice',
        choices: ['Focus return', 'Open search', 'Choose lesson', 'No failure'],
        initial: 'Focus return',
      },
    ],
    shade: 'sea',
    guide:
      'Complete the task without pointer input. Closing the expanded view must return focus to its trigger and the next Tab must continue in a sensible order.',
    variationResult: 'Journey completed',
  },
  'care-01': {
    caption:
      'A read-only timetable lookup gets a temporary service error. Three total attempts are allowed within the caller’s deadline.',
    fields: [
      {
        label: 'Budget',
        kind: 'range',
        min: 50,
        max: 800,
        initial: 300,
        step: 50,
        suffix: 'ms',
      },
      {
        label: 'Failure',
        kind: 'choice',
        choices: ['Transient', 'Permanent'],
        initial: 'Transient',
      },
      {
        label: 'Safe to retry',
        kind: 'flag',
        initial: true,
      },
    ],
    shade: 'sky',
    guide:
      'A permanent rejection should stop after one attempt. Temporary failures should stay within the configured attempt and time budgets. Cancellation must interrupt the wait.',
    variation: [300, 'Transient', false],
    variationResult: '1 total attempt',
  },
  'care-02': {
    caption:
      'An image processor is asked to stop while three thumbnails still have two, five and nine seconds of work remaining.',
    fields: [
      {
        label: 'Grace period',
        kind: 'range',
        min: 1,
        max: 12,
        initial: 6,
        step: 1,
        suffix: 's',
      },
    ],
    shade: 'rust',
    guide:
      'Send a local termination signal during a controlled operation. Confirm no new jobs start, completed jobs are acknowledged once and unfinished work can resume without duplication.',
    variationResult: 'All tasks drained',
  },
  'care-03': {
    caption:
      'A caption service has only three queued files but its oldest file has waited 25 minutes against a ten-minute example target.',
    fields: [
      {
        label: 'Queue depth',
        kind: 'range',
        min: 1,
        max: 151,
        initial: 3,
        step: 2,
        suffix: '',
      },
      {
        label: 'Oldest age',
        kind: 'range',
        min: 0,
        max: 40,
        initial: 25,
        step: 1,
        suffix: 'min',
      },
    ],
    shade: 'sage',
    guide:
      'Pause a local worker and confirm age rises even with a low count. Resume it and verify completion and oldest age recover together.',
    variation: [3, 3],
    variationResult: 'Age within sample target',
  },
  'care-04': {
    caption:
      'A label printer receives a job for a template that has been retired. Other labels must keep moving.',
    fields: [
      {
        label: 'Deliveries',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 3,
        step: 1,
        suffix: '',
      },
      {
        label: 'Template available',
        kind: 'flag',
        initial: false,
      },
    ],
    shade: 'gold',
    guide:
      'Use a harmless invalid template ID to reach the delivery limit. The job should leave the main queue, remain inspectable and never produce multiple labels after recovery.',
    variation: [2, false],
    variationResult: 'Schedule bounded retry',
  },
  'care-05': {
    caption:
      'A media worker has 60 GiB free and adds ten GiB per hour. Expanding storage usually takes eight hours.',
    fields: [
      {
        label: 'Free space',
        kind: 'range',
        min: 10,
        max: 160,
        initial: 60,
        step: 10,
        suffix: 'GiB',
      },
      {
        label: 'Hourly growth',
        kind: 'range',
        min: -5,
        max: 30,
        initial: 10,
        step: 5,
        suffix: 'GiB',
      },
    ],
    shade: 'plum',
    guide:
      'Replay sample readings and verify the forecast changes with growth. Flat or falling usage must avoid division by zero and missing data must remain distinguishable.',
    variationResult: 'Monitor trend',
  },
  'care-06': {
    caption:
      'A handbook homepage returns 200 but its search result opens a missing lesson. A simple uptime check would pass.',
    fields: [
      {
        label: 'Home loads',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Search works',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Lesson appears',
        kind: 'flag',
        initial: false,
      },
    ],
    shade: 'dusk',
    guide:
      'A successful response with missing lesson content should fail the journey. A healthy run must validate the actual title and working interaction.',
    variation: [true, true, true],
    variationResult: 'Journey passed',
  },
  'care-07': {
    caption:
      'A bookstore’s recommendations panel fails while the reader checks the contents of the basket.',
    fields: [
      {
        label: 'Isolate panel',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Panel fails',
        kind: 'flag',
        initial: true,
      },
      {
        label: 'Basket quantity',
        kind: 'range',
        min: 1,
        max: 5,
        initial: 2,
        step: 1,
        suffix: '',
      },
    ],
    shade: 'berry',
    guide:
      'Trigger a harmless fixture failure. The basket must stay visible, its quantities unchanged and the optional panel should expose a recovery action without an infinite retry loop.',
    variationResult: 'Whole view unavailable',
  },
  'care-08': {
    caption:
      'A report export outage begins at 09:00 UTC. Viewing existing reports still works and an update is due in 20 minutes.',
    fields: [
      {
        label: 'Minutes elapsed',
        kind: 'range',
        min: 0,
        max: 40,
        initial: 22,
        step: 1,
        suffix: '',
      },
      {
        label: 'Recovery verified',
        kind: 'flag',
        initial: false,
      },
    ],
    shade: 'sea',
    guide:
      'Run a tabletop drill. Check that someone owns the next update, the message describes user impact and resolution waits for verified recovery.',
    variation: [22, true],
    variationResult: 'Prepare verified closure',
  },
}
