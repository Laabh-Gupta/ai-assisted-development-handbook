// SQL aggregates · One independent export per handbook lesson.
export const example1 = (blank) => ({
  title: 10 - blank + ' recorded scores from 10 forms',
  code: 'SELECT COUNT(*) AS forms, COUNT(score) AS rated,\nCOUNT(*)-COUNT(score) AS blank FROM feedback',
  slices: { Positive: 9 - blank, Zero: 1, Blank: blank },
  note: 'COUNT(score) ignores only missing values. The zero rating is still a response.',
})

export const example2 = (repeat, guest) => {
  const ids = ['A', 'B', 'C', ...Array(repeat).fill('A'), ...(guest ? ['Guest'] : [])]
  return {
    title: ids.length + ' visits · 3 known members',
    code: 'SELECT COUNT(*), COUNT(DISTINCT member_id) FROM visits',
    tokens: ids,
    metrics: { Anonymous: Number(guest) },
    note: 'Guest represents a missing member ID. Several accounts can belong to one person, so this is a count of known accounts.',
  }
}

export const example3 = (b, a) => ({
  title: ((4 * a + 10 * b) / (a + b)).toFixed(2) + ' minutes per stop',
  code: 'SUM(mean_time * stops)::numeric / NULLIF(SUM(stops), 0)',
  table: [
    ['Tour', 'Mean', 'Stops'],
    ['Garden', 4, a],
    ['Canal', 10, b],
  ],
  metrics: { 'Unweighted mean': '7 min' },
  note: 'All stops have equal weight. The tour with more stops contributes more observations.',
})

export const example4 = (repair, reject) => ({
  title: 'Firing 37 · 20 pots',
  slices: { Accepted: 20 - repair - reject, Repaired: repair, Rejected: reject },
  code: "SELECT COUNT(*) FILTER (WHERE state='accepted'),\n COUNT(*) FILTER (WHERE state='repaired'),\n COUNT(*) FILTER (WHERE state='rejected') FROM firing",
  note: 'Each pot has one final state in this example. A row is tested against each aggregate’s own condition.',
})

export const example5 = (min) => {
  const shows = [
      ['Cloud', [4, 6]],
      ['Ripple', [9, 7]],
      ['Bell', [2, 3]],
    ],
    sum = (xs) => xs.reduce((a, b) => a + b, 0)
  return {
    title: shows.filter(([, a]) => sum(a) >= min).length + ' qualifying shows',
    table: [
      ['Show', 'Orders', 'Seats', 'Kept'],
      ...shows.map(([s, a]) => [s, a.join(' + '), sum(a), sum(a) >= min ? 'Yes' : 'No']),
    ],
    code: 'SELECT show_id, SUM(seats) FROM orders\nGROUP BY show_id HAVING SUM(seats) >= ' + min,
    note: 'Grouping comes before the threshold check. A small order can contribute to a qualifying show.',
  }
}

export const example6 = (order) => {
  const input = [
      [2, 'Bea'],
      [1, 'Zuri'],
      [3, 'Ada'],
    ],
    list = [...input].sort((a, b) => (order === 'Credits' ? a[0] - b[0] : a[1].localeCompare(b[1])))
  return {
    title: 'Catalogue credit line',
    quote: list.map((r) => r[1]).join(' · '),
    table: [['Position', 'Name'], ...input],
    code:
      "string_agg(name, ' · ' ORDER BY " + (order === 'Credits' ? 'position' : 'name') + ', id)',
    note: 'The ordering clause belongs to the aggregation. The final query can still sort separate gallery rows independently.',
  }
}

export const example7 = (ok, bad) => {
  const n = ok + bad
  return {
    title: n ? ((100 * ok) / n).toFixed(1) + '% successful' : 'No attempts recorded',
    metrics: { Completed: ok, Failed: bad, Attempts: n },
    code: '100.0 * completed / NULLIF(completed + failed, 0)',
    note: n
      ? 'The denominator includes both completed and failed jobs.'
      : 'The database expression returns an unknown value that the app labels explicitly.',
  }
}

export const example8 = (n, sub) => ({
  title: 'All outlets · ' + (n + 34) + ' seats',
  table: [
    ['Region', 'Outlet', 'Seats'],
    ['West', 'Pier', n],
    ['West', 'Hill', 14],
    ...(sub ? [['West', 'Subtotal', n + 14]] : []),
    ['East', 'Park', 20],
    ...(sub ? [['East', 'Subtotal', 20]] : []),
    ['All', 'Total', n + 34],
  ],
  code: 'GROUP BY GROUPING SETS ((region, outlet), ' + (sub ? '(region), ' : '') + '())',
  note: 'Each grouping uses original ticket records. The empty grouping set produces the overall total.',
})
