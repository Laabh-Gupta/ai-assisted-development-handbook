// Indexes and access paths · One independent export per handbook lesson.
export const example1 = (key, d) => ({
  title: 'First key · ' + key,
  bars: { 'Matching bookings': d * 5, 'Simple interval scan': d * 5 * (key === 'Day' ? 10 : 1) },
  code:
    'CREATE INDEX booking_lookup ON booking (' +
    (key === 'Day' ? 'day, studio_id' : 'studio_id, day') +
    ')',
  note: 'This teaching model assumes five rows per studio per day and scans full date groups when day comes first. Real query plans can use other strategies.',
})

export const example2 = (p, view) => ({
  title: p * 100 + ' entries in the partial index',
  bars: { 'All tickets': 10000, 'Open tickets': p * 100 },
  code: "CREATE INDEX open_tickets ON ticket(created_at) WHERE state = 'open'",
  note:
    view === 'Open queue'
      ? 'The queue condition matches the index predicate. The planner still chooses the plan.'
      : 'The index excludes closed tickets. A complete listing needs another access path.',
})

export const example3 = (idx, query) => {
  const expr = (x) => (x === 'Raw' ? 'album_code' : 'lower(album_code)')
  return {
    title: idx === query ? 'Expressions match' : 'Different expressions',
    code:
      'CREATE INDEX album_lookup ON album (' +
      expr(idx) +
      ');\nSELECT id FROM album WHERE ' +
      expr(query) +
      ' = $1;',
    note: 'Matching the expression makes this index a candidate. Check the actual plan and bind a suitably prepared search value.',
  }
}

export const example4 = (include, visible) => ({
  title: (include ? 40 - visible : 40) + ' modelled heap visits',
  code: 'CREATE INDEX shipment_code ON shipment(tracking)' + (include ? ' INCLUDE (status)' : ''),
  slices: { 'Index alone': include ? visible : 0, 'Needs table': include ? 40 - visible : 40 },
  note: 'The visibility map tracks pages. The slider counts matching rows on pages already marked all-visible. The planner decides the real scan.',
})

export const example5 = (order, n) => ({
  title: order === 'Mixed' ? 'Ordered scan is possible' : 'Tie order differs',
  code:
    'CREATE INDEX top_offers ON offer (price ' +
    (order === 'Mixed' ? 'DESC' : 'ASC') +
    ', offered_at ASC, id ASC);\nSELECT * FROM offer ORDER BY price DESC, offered_at ASC, id ASC LIMIT ' +
    n,
  metrics: { 'First page': n },
  note: 'A backwards scan reverses every key. It cannot turn an all-ascending index directly into this mixed ordering.',
})

export const example6 = (p) => ({
  title: p * 200 + ' qualifying records',
  slices: { Matched: p * 200, Skipped: (100 - p) * 200 },
  code: 'EXPLAIN SELECT title FROM work WHERE collection_id = $1',
  note: 'Selectivity is one factor in the cost model. Compare real page reads, row estimates and execution times for representative values.',
})

export const example7 = (n, rate) => ({
  title: (n + 1) * rate + ' index entries per second',
  bars: { 'Primary index': rate, 'Secondary indexes': n * rate, 'Table rows': rate },
  note: 'The model assumes a primary index and full secondary indexes with one entry per row. Entry counts are not a latency estimate.',
})

export const example8 = (mode, day) => {
  const groups =
      mode === 'Chronological'
        ? [
            [1, 5],
            [6, 10],
            [11, 15],
            [16, 20],
          ]
        : [
            [1, 19],
            [2, 18],
            [3, 20],
            [4, 17],
          ],
    hit = ([a, b]) => a <= day && day <= b
  return {
    title: groups.filter(hit).length + ' candidate ranges',
    table: [
      ['Range', 'Days', 'Decision'],
      ...groups.map((g, i) => [i + 1, g.join('–'), hit(g) ? 'Recheck' : 'Skip']),
    ],
    code: 'CREATE INDEX reading_day ON reading USING brin(day)',
    note:
      'For day ' +
      day +
      ' a matching range may still contain unrelated rows. Recheck actual records after the range filter.',
  }
}
