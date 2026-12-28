// Deterministic local examples. The standalone samples use the same inputs and functions.
export const uidesign = {
  'typography-and-visual-hierarchy': {
    title: 'Typography and visual hierarchy',
    group: 'Visual systems',
    fields: [
      { label: 'Body size', kind: 'range', min: 14, max: 22, initial: 16, step: 1, suffix: 'px' },
      { label: 'Ratio', kind: 'range', min: 110, max: 150, initial: 125, step: 5, suffix: '%' },
    ],
    run: (size, ratio) => ({
      Title: Math.round(size * (ratio / 100) ** 3) + 'px',
      Body: size + 'px',
      'Line height': Math.ceil(size * 1.5) + 'px',
    }),
  },
  'design-tokens': {
    title: 'Design tokens',
    group: 'Visual systems',
    fields: [
      {
        label: 'Palette',
        kind: 'choice',
        choices: ['Indigo', 'Forest', 'Clay'],
        initial: 'Indigo',
      },
      { label: 'Roomy spacing', kind: 'flag', initial: true },
    ],
    run: (palette, roomy) => ({
      Accent: { Indigo: '#4338ca', Forest: '#116049', Clay: '#99391e' }[palette],
      Padding: roomy ? '24px' : '12px',
      Gap: roomy ? '14px' : '8px',
    }),
  },
  'tailwind-theme-variables': {
    title: 'Tailwind theme variables',
    group: 'Visual systems',
    fields: [
      {
        label: 'Corner radius',
        kind: 'range',
        min: 0,
        max: 24,
        initial: 10,
        step: 2,
        suffix: 'px',
      },
      { label: 'Brand', kind: 'choice', choices: ['Ink', 'Ocean', 'Plum'], initial: 'Ink' },
    ],
    run: (radius, brand) => ({
      Theme:
        '@theme { --radius-control: ' +
        radius +
        'px; --color-action: ' +
        { Ink: '#202631', Ocean: '#075985', Plum: '#701a75' }[brand] +
        '; }',
      Classes: 'rounded-control bg-action text-white',
    }),
  },
  'shadcn-ui-components': {
    title: 'shadcn UI components',
    group: 'Visual systems',
    fields: [
      {
        label: 'Action',
        kind: 'choice',
        choices: ['Archive project', 'Preview project'],
        initial: 'Archive project',
      },
      { label: 'Allow cancellation', kind: 'flag', initial: true },
    ],
    run: (action, cancel) => ({
      Component: action.startsWith('Archive') ? 'AlertDialog' : 'Dialog',
      Heading: action + '?',
      Focus: cancel
        ? 'Cancel'
        : action.startsWith('Archive')
          ? 'Add a safe way out'
          : 'Close preview',
    }),
  },
  'kpi-dashboard-design': {
    title: 'KPI dashboard design',
    group: 'Visual systems',
    fields: [
      { label: 'This week', kind: 'range', min: 0, max: 120, initial: 60, step: 5, suffix: '' },
      { label: 'Last week', kind: 'range', min: 0, max: 120, initial: 50, step: 5, suffix: '' },
    ],
    run: (now, prior) => ({
      Resolved: now,
      Previous: prior,
      Difference: now - prior,
      Change: prior ? (((now - prior) * 100) / prior).toFixed(1) + '%' : 'No baseline',
    }),
  },
  'data-storytelling': {
    title: 'Data storytelling',
    group: 'Visual systems',
    fields: [
      { label: 'Last month', kind: 'range', min: 0, max: 100, initial: 45, step: 5, suffix: '%' },
      { label: 'This month', kind: 'range', min: 0, max: 100, initial: 60, step: 5, suffix: '%' },
    ],
    run: (before, after) => ({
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
    }),
  },
  'ui-prompt-refinement': {
    title: 'UI prompt refinement',
    group: 'Design briefs and handoff',
    fields: [
      { label: 'Device', kind: 'choice', choices: ['Phone', 'Desktop'], initial: 'Phone' },
      { label: 'No trains', kind: 'flag', initial: false },
    ],
    run: (device, empty) => ({
      Brief:
        'Design a ' +
        device.toLowerCase() +
        ' rail search with ' +
        (device === 'Phone' ? 'stacked journey cards.' : 'a sortable departure table.'),
      Priority: empty
        ? 'Suggest the next day. Keep both stations.'
        : 'Put the departure and total fare first.',
      Action: empty ? 'Change date' : 'Select journey',
    }),
  },
  'site-planning-with-sitemd': {
    title: 'Site planning with SITE.md',
    group: 'Design briefs and handoff',
    fields: [
      {
        label: 'Offer',
        kind: 'choice',
        choices: ['Public classes', 'Private events'],
        initial: 'Public classes',
      },
      { label: 'Show instructor profiles', kind: 'flag', initial: false },
    ],
    run: (offer, profiles) => ({
      Path: [
        'Home',
        offer,
        ...(profiles ? ['Meet the teachers'] : []),
        offer === 'Public classes' ? 'Select a slot' : 'Tell us about your event',
      ].join(' → '),
      Action: offer === 'Public classes' ? 'Book class' : 'Request a quote',
    }),
  },
  'stitch-design-handoff': {
    title: 'Stitch design handoff',
    group: 'Design briefs and handoff',
    fields: [
      {
        label: 'Direction',
        kind: 'choice',
        choices: ['Editorial', 'Utility'],
        initial: 'Editorial',
      },
      { label: 'Surfaces', kind: 'choice', choices: ['Flat', 'Raised'], initial: 'Flat' },
    ],
    run: (mode, surface) => ({
      Heading: mode === 'Editorial' ? 'Serif, generous leading' : 'Sans serif, compact rows',
      Frame: surface === 'Flat' ? 'One fine dividing line' : 'Soft shadow on cards',
      Measure: mode === 'Editorial' ? '60 characters' : '80 characters',
    }),
  },
  'extract-a-design-system-from-code': {
    title: 'Extract a design system from code',
    group: 'Design briefs and handoff',
    fields: [
      { label: 'Menu gap', kind: 'range', min: 4, max: 20, initial: 8, step: 4, suffix: 'px' },
      { label: 'Cards', kind: 'range', min: 1, max: 12, initial: 8, step: 1, suffix: '' },
    ],
    run: (gap, cards) => ({
      Values: gap === 12 ? '12px × ' + (cards + 2) : '12px × ' + cards + ', ' + gap + 'px × 2',
      Roles: 'Card spacing and menu density',
      Review: gap === 12 ? 'Same value, check both uses' : 'Keep the menu exception visible',
    }),
  },
  'stitch-to-react': {
    title: 'Stitch to React',
    group: 'Design briefs and handoff',
    fields: [
      { label: 'Products', kind: 'range', min: 0, max: 10, initial: 4, step: 1, suffix: '' },
      { label: 'Layout', kind: 'choice', choices: ['Grid', 'List'], initial: 'Grid' },
    ],
    run: (n, layout) => ({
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
    }),
  },
}
