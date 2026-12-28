// Deterministic local examples. The standalone samples use the same inputs and functions.
export const uxdesign = {
  'accessible-form-controls': {
    title: 'Accessible form controls',
    group: 'Accessibility in practice',
    fields: [
      { label: 'Visible label', kind: 'flag', initial: true },
      { label: 'Link error to field', kind: 'flag', initial: false },
    ],
    run: (label, link) => ({
      Name: label ? 'Delivery postcode' : 'Missing accessible name',
      Description: link ? 'Enter the postcode for this address.' : 'Error is visually separate',
      Review: label && link ? 'Ready for a screen reader check' : 'Repair the field relationships',
    }),
  },
  'screen-reader-testing': {
    title: 'Screen reader testing',
    group: 'Accessibility in practice',
    fields: [
      {
        label: 'Product',
        kind: 'choice',
        choices: ['Desk lamp', 'Wall clock'],
        initial: 'Desk lamp',
      },
      { label: 'Include product name', kind: 'flag', initial: false },
      { label: 'Announce change', kind: 'flag', initial: true },
    ],
    run: (product, named, announce) => ({
      Button: named ? 'Remove ' + product : 'Remove',
      Feedback: announce ? product + ' removed' : 'No status announcement',
      Next: 'Check the next item or the empty basket',
    }),
  },
  'wcag-audit-planning': {
    title: 'WCAG audit planning',
    group: 'Accessibility in practice',
    fields: [
      { label: 'Scan issues', kind: 'range', min: 0, max: 8, initial: 0, step: 1, suffix: '' },
      {
        label: 'Keyboard',
        kind: 'choice',
        choices: ['Untested', 'Blocked', 'Passed'],
        initial: 'Untested',
      },
      {
        label: 'Zoom',
        kind: 'choice',
        choices: ['Untested', 'Clipped', 'Passed'],
        initial: 'Untested',
      },
    ],
    run: (count, keys, zoom) => ({
      Review:
        count || keys === 'Blocked' || zoom === 'Clipped'
          ? 'Record and reproduce findings'
          : keys === 'Passed' && zoom === 'Passed'
            ? 'Sample checked'
            : 'Manual work remains',
      Findings: count + Number(keys === 'Blocked') + Number(zoom === 'Clipped'),
      Pending: [keys, zoom].filter((v) => v === 'Untested').length,
    }),
  },
  'ios-accessibility-and-localisation': {
    title: 'iOS accessibility and localisation',
    group: 'Accessibility in practice',
    fields: [
      {
        label: 'Language',
        kind: 'choice',
        choices: ['English', 'German', 'Arabic'],
        initial: 'German',
      },
      {
        label: 'Text scale',
        kind: 'range',
        min: 100,
        max: 220,
        initial: 150,
        step: 10,
        suffix: '%',
      },
    ],
    run: (language, scale) => {
      const label = { English: 'Book now', German: 'Jetzt reservieren', Arabic: 'احجز الآن' }[
        language
      ]
      return {
        Action: label,
        Direction: language === 'Arabic' ? 'Right to left' : 'Left to right',
        Layout: (label.length * 8 * scale) / 100 > 160 ? 'Try a stacked row' : 'Try a single row',
      }
    },
  },
  'web-interface-review': {
    title: 'Web interface review',
    group: 'Interface reviews and feedback',
    fields: [
      {
        label: 'Request',
        kind: 'choice',
        choices: ['Ready', 'Working', 'Finished'],
        initial: 'Working',
      },
      { label: 'Show keyboard focus', kind: 'flag', initial: true },
      { label: 'Show progress', kind: 'flag', initial: false },
    ],
    run: (phase, focus, busy) => ({
      Button:
        phase === 'Finished'
          ? 'Open report'
          : phase === 'Working' && busy
            ? 'Preparing report…'
            : 'Create report',
      Focus: focus ? 'Visible ring' : 'Missing indicator',
      Action: phase === 'Working' ? 'Ignore repeat submission' : 'Available',
    }),
  },
  'microinteraction-design': {
    title: 'Microinteraction design',
    group: 'Interface reviews and feedback',
    fields: [
      {
        label: 'Save state',
        kind: 'choice',
        choices: ['Saving', 'Saved', 'Failed'],
        initial: 'Saving',
      },
      { label: 'Reduce motion', kind: 'flag', initial: false },
    ],
    run: (state, reduced) => ({
      Label: state === 'Failed' ? 'Retry save' : state,
      Icon: state === 'Failed' ? 'Alert' : state === 'Saved' ? 'Filled bookmark' : 'Clock',
      Motion: reduced ? 'None' : state === 'Saved' ? 'Short scale in' : 'Gentle fade',
    }),
  },
  'plain-language-editing': {
    title: 'Plain language editing',
    group: 'Interface reviews and feedback',
    fields: [
      { label: 'Column', kind: 'choice', choices: ['Date', 'Amount', 'Region'], initial: 'Date' },
      { label: 'Show next step', kind: 'flag', initial: true },
    ],
    run: (column, next) => ({
      Original: 'The import could not be processed.',
      Revision:
        'The ' +
        column +
        ' column is missing.' +
        (next ? ' Add it to the first row and upload the file again.' : ''),
      Action: next ? 'Included' : 'Missing',
    }),
  },
  'prototype-a-risky-interaction': {
    title: 'Prototype a risky interaction',
    group: 'Interface reviews and feedback',
    fields: [
      {
        label: 'Drawer completions',
        kind: 'range',
        min: 0,
        max: 10,
        initial: 7,
        step: 1,
        suffix: '',
      },
      {
        label: 'Page completions',
        kind: 'range',
        min: 0,
        max: 10,
        initial: 9,
        step: 1,
        suffix: '',
      },
    ],
    run: (drawer, page) => ({
      Observed:
        drawer === page
          ? 'Tie'
          : drawer > page
            ? 'More completed in the drawer'
            : 'More completed on the page',
      Gap: Math.abs(drawer - page) + ' out of 10',
      Next: 'Review where people stopped before deciding.',
    }),
  },
}
