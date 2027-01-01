// Warehouse design · One independent export per handbook lesson.
export const example1 = (n) => ({
  title: 'One shipment · ' + n + ' order lines',
  bars: { 'Repeated fee': 6 * n, 'Once per order': 6 },
  table: [
    ['Line', 'Order', 'Repeated fee'],
    ...Array.from({ length: n }, (_, i) => [i + 1, 'B411', 6]),
  ],
  note:
    n === 1
      ? 'Both sums agree on this single line. Try adding a second part.'
      : 'The extra ' + 6 * (n - 1) + ' credits come from duplicating the order amount.',
})

export const example2 = (role) => ({
  title: role === 'Booked' ? '2 sold in March' : '3 visits in April',
  bars: { March: role === 'Booked' ? 2 : 0, April: role === 'Booked' ? 1 : 3 },
  table: [
    ['Ticket', 'Booked', 'Visited'],
    ['T1', 'Mar 12', 'Apr 9'],
    ['T2', 'Mar 30', 'Apr 9'],
    ['T3', 'Apr 2', 'Apr 16'],
  ],
  code: 'JOIN calendar AS d ON d.day_id = tickets.' + role.toLowerCase() + '_day_id',
  note: 'The tickets are unchanged. Only the date used to group them changes.',
})

export const example3 = (policy) => {
  const keep = policy !== 'Overwrite'
  return {
    title: keep ? 'Two district versions' : 'One current district',
    table: [
      ['Sale', 'Shop version', 'District'],
      ['Jun 30', keep ? 40 : 41, keep ? 'Pier' : 'Hill'],
      ['Jul 1', 41, 'Hill'],
    ],
    code: keep
      ? 'valid_from <= sale_day AND sale_day < valid_to'
      : 'shop.business_id = sales.shop_id',
    note: keep
      ? 'The old version ends when the new one starts. Here the current end date is set far into the future.'
      : 'An overwrite is useful for a spelling fix. Here it loses the old district.',
  }
}

export const example4 = (by) => {
  const qualified = by !== 'Number only'
  return {
    title: qualified ? '2 distinct records' : 'Collision on number 101',
    table: [
      ['Source', 'Local ID', 'Warehouse key'],
      ['Cinema', 101, 500],
      ['Museum', 101, qualified ? 501 : 500],
    ],
    check: [
      ['Separate memberships', qualified],
      ['Stable cinema lookup on replay', true],
    ],
    note: 'A generated number is meaningful only with a persistent mapping. Names alone cannot prove identity.',
  }
}

export const example5 = (policy, ready) => {
  const held = !ready && policy === 'Unknown bucket' ? 4 : 0
  return {
    title: 20 + (ready ? 4 : held) + ' of 24 parcels shown',
    slices: { North: 20, West: ready ? 4 : 0, Unknown: held },
    metrics: { 'Unmatched input': ready ? 0 : 4, Omitted: ready ? 0 : 4 - held },
    note: ready
      ? 'The four matching events can be reassigned to West. Preserve the original parcel IDs.'
      : 'A missing route tells us nothing about whether the parcel was delivered.',
  }
}

export const example6 = (basis, replay) => {
  const found = basis === 'Arrival time'
  return {
    title: found ? 'Monday corrected to 31' : 'Monday stays at 30',
    log: [
      'Mon · scan Q2 stored offline',
      'Tue · last completed load',
      'Wed · Q2 arrives ' + (found ? 'and is merged' : 'but is skipped'),
      ...(replay ? ['Wed · replay ' + (found ? 'matches the same ID' : 'still misses Q2')] : []),
    ],
    code: 'WHERE ' + (found ? 'ingest_seq > :last_seq' : 'scanned_at > :last_scan'),
    note: 'This model assumes a strictly ordered ingestion sequence. Scan time still determines which report changes.',
  }
}

export const example7 = (m) => {
  const flow = m === 'Delivered'
  return {
    title: flow ? '7 bags arrived' : '9 bags remained',
    series: flow ? [2, 1, 4] : [6, 5, 9],
    table: [
      ['Day', 'Delivered', 'Closing'],
      ['Mon', 2, 6],
      ['Tue', 1, 5],
      ['Wed', 4, 9],
    ],
    code: flow ? 'SUM(delivery_bags)' : 'ORDER BY stock_day DESC LIMIT 1',
    note: flow
      ? 'Each bag arrives once, so the changes add up.'
      : 'These are snapshots for one bakery. Adding them would produce a misleading 20.',
  }
}

export const example8 = (pct) => ({
  title: '80 hours accounted for',
  slices: { Sound: (80 * pct) / 100, Lighting: (80 * (100 - pct)) / 100 },
  metrics: { 'Full credit to both': 160, 'Weighted total': 80 },
  code: 'SUM(project.hours * project_team.weight)',
  note:
    'The two shares are ' +
    pct +
    '% and ' +
    (100 - pct) +
    '%. Full credit per team answers a different question about participation.',
})
