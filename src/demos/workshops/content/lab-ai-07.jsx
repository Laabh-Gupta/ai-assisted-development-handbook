// Context and grounded responses · One independent export per handbook lesson.
export const example1 = (n) => {
  const cap = 3300 - n,
    k = Math.floor(cap / 550)
  return {
    title: k + ' complete passages fit',
    slices: { Fixed: 700, Passages: 550 * k, Reply: n, Unused: cap - 550 * k },
    unit: ' tokens',
    note: 'This is a shared-window example. Confirm input, output and any additional reasoning limits for the model you use.',
  }
}

export const example2 = (m, b) => {
  const inline = m === 'Inline'
  return {
    title: b ? 'Two supported facts' : 'Locker location unconfirmed',
    quote:
      'Doors open at 10' +
      (inline ? ' [A]' : '') +
      '.' +
      (b ? ' Lockers are upstairs' + (inline ? ' [B]' : '') + '.' : '') +
      (inline ? '' : ' Sources [A]' + (b ? ' [B]' : '')),
    list: [
      '[A] Entrance notice · Open from 10',
      ...(b ? ['[B] Floor plan · Lockers on level 2'] : []),
    ],
    note: 'The mapping is written out here to illustrate the contract. Real claims still need a check against the source text.',
  }
}

export const example3 = (m, approved) => {
  const current = m === 'July' && approved
  return {
    title: current ? 'Use revision 2 · 8 seats' : 'Use revision 1 · 6 seats',
    table: [
      ['Document', 'Status', 'Eligible'],
      ['Rev 1', 'Approved', current ? 'Superseded' : 'Yes'],
      ['Rev 2', approved ? 'Effective July' : 'Draft', current ? 'Yes' : 'No'],
    ],
    note: 'This theatre keeps the previous approved policy active until an approved replacement takes effect.',
  }
}

export const example4 = (wheel, hours) => ({
  title: Number(wheel) + Number(hours) + ' of 2 questions supported',
  quote:
    (wheel ? 'A pottery wheel is listed.' : 'I could not confirm equipment.') +
    ' ' +
    (hours ? 'Sunday hours are 11–3.' : 'Sunday opening is unconfirmed.'),
  check: [
    ['Equipment evidence', wheel],
    ['Opening hours evidence', hours],
  ],
  note: 'The missing details can be sent back to the studio. An unconfirmed Sunday is different from a closed Sunday.',
})

export const example5 = (topic) => ({
  title: topic === 'Both' ? 'Clarify the subject' : 'Search with context',
  before: 'What about weekends?',
  after:
    topic === 'Both'
      ? 'Do you mean the pool or the cafe?'
      : topic + ' opening hours on Saturday and Sunday',
  tokens: topic === 'Both' ? ['Pool', 'Cafe', 'Weekend'] : [topic, 'Weekend'],
  note: 'The rewrite adds an established topic. It leaves the actual opening hours for the source to establish.',
})

export const example6 = (h, p) => ({
  title: h ? p + ' turnaround' : 'Unlabelled fragment',
  tree: (h ? 'Orders\n└─ ' + p + ' paper\n   └─ ' : '') + 'Allow five days.',
  code: '/guide/orders#' + p.toLowerCase(),
  note: 'The anchor records where the text came from. Including the heading in the retrieved text explains which item needs five days.',
})

export const example7 = (size, blue) => ({
  title: 'Current brief · ' + (size ? 'A3' : 'A4'),
  log: [
    '1 · Set A4',
    '2 · ' + (blue ? 'Use blue' : 'Maybe blue'),
    '3 · ' + (size ? 'Change to A3' : 'Could A3 work?'),
  ],
  table: [
    ['Field', 'Confirmed', 'Evidence'],
    ['Size', size ? 'A3' : 'A4', size ? 'Turn 3' : 'Turn 1'],
    ['Colour', blue ? 'Blue' : 'Open', blue ? 'Turn 2' : '—'],
  ],
  note: 'The compact brief records decisions. A suggestion can remain a question until someone confirms it.',
})

export const example8 = (claim) => {
  const grams = claim.startsWith('250') ? 250 : claim.startsWith('1') ? 1000 : 4000
  return {
    title: grams === 1000 ? 'Weight supported' : 'Check the box total',
    quote: claim,
    code: '4 packets × 250 g = 1000 g',
    metrics: { 'Claim in grams': grams, 'Expected grams': 1000 },
    note: 'This small example checks predefined claims for one product. Real documents also need item, date and scope checks.',
  }
}
