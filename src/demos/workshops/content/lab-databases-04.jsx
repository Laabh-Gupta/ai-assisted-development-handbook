// SQL window functions · One independent export per handbook lesson.
export const example1 = (part, n) => ({
  title: part ? 'Each van starts at one' : 'One depot sequence',
  code: 'ROW_NUMBER() OVER (' + (part ? 'PARTITION BY van ' : '') + 'ORDER BY van, parcel_id)',
  table: [
    ['Van', 'Parcel', 'Number'],
    ...Array.from({ length: n + 2 }, (_, i) => [
      i < n ? 'A' : 'B',
      501 + i,
      part && i >= n ? i - n + 1 : i + 1,
    ]),
  ],
  note: 'A window adds a number to every parcel. It leaves all original records visible.',
})

export const example2 = (n) => {
  const players = [
      ['Anya', 100],
      ['Ben', n],
      ['Cam', 85],
      ['Dax', 70],
    ].sort((a, b) => b[1] - a[1]),
    scores = players.map((p) => p[1])
  return {
    title: 'League standings · ' + new Set(scores).size + ' score levels',
    table: [
      ['Name', 'Pts', 'Rank', 'Dense'],
      ...players.map(([name, s]) => [
        name,
        s,
        scores.indexOf(s) + 1,
        [...new Set(scores)].indexOf(s) + 1,
      ]),
    ],
    code: 'RANK() OVER (ORDER BY points DESC)\nDENSE_RANK() OVER (ORDER BY points DESC)',
    note: 'Rank counts earlier rows. Dense rank counts earlier distinct score levels.',
  }
}

export const example3 = (n, mode) => ({
  title: 'Final stock · ' + (10 + n - 4),
  table: [
    ['Entry', 'Change', 'Running'],
    ['Mon 1', '+10', mode === 'Rows' ? 10 : 10 + n],
    ['Mon 2', '+' + n, 10 + n],
    ['Tue 3', '−4', 10 + n - 4],
  ],
  code:
    'SUM(delta) OVER (ORDER BY day' +
    (mode === 'Rows' ? ', sequence ROWS UNBOUNDED PRECEDING' : ' RANGE UNBOUNDED PRECEDING') +
    ')',
  note: 'Date peers share their group total. Ordering individual rows by sequence reveals the intermediate stock.',
})

export const example4 = (n) => {
  const data = [150, 154, n, 169]
  return {
    title: 'Depth changes in cm',
    series: data,
    table: [
      ['Reading', 'Depth', 'Change'],
      ...data.map((x, i) => [i + 1, x, i ? x - data[i - 1] : '—']),
    ],
    code: 'cm - LAG(cm) OVER (PARTITION BY probe ORDER BY observed_at, id)',
    note: 'Each change uses the previous recorded observation. Irregular spacing requires a separate time adjustment for rates.',
  }
}

export const example5 = (t, now) => ({
  title: 'Shift minute 50',
  code: 'LEAD(at_time) OVER (PARTITION BY parcel_id ORDER BY at_time, event_id)',
  table: [
    ['Stage', 'Start', 'Minutes'],
    ['Intake', 0, t],
    ['Sort', t, 30 - t],
    ['Dispatch', 30, now ? 20 : 'Open'],
  ],
  note: now
    ? 'This snapshot treats minute 50 as the end of the current observation.'
    : 'No next event exists for Dispatch. Its final duration is still unknown.',
})

export const example6 = (w, max) => {
  const data = [8, 12, max, 11, 9, 10],
    means = data.map((_, i) => {
      const part = data.slice(Math.max(0, i - w + 1), i + 1)
      return +(part.reduce((a, b) => a + b) / part.length).toFixed(1)
    })
  return {
    title: w + ' slot rolling mean',
    series: means,
    table: [
      ['Series', 'Six intervals'],
      ['Scans', data.join(', ')],
      ['Mean', means.join(', ')],
    ],
    code: 'AVG(scans) OVER (ORDER BY slot ROWS BETWEEN ' + (w - 1) + ' PRECEDING AND CURRENT ROW)',
    note: 'The early windows use all available records up to the chosen width. Slots are equally spaced.',
  }
}

export const example7 = (dir, same) => {
  const rows = [
      ['Pier', 7, 10, 'West'],
      ['Pier', 9, same ? 10 : 9, dir],
      ['Hill', 6, 8, 'South'],
    ],
    out = ['Pier', 'Hill'].map(
      (place) => rows.filter((r) => r[0] === place).sort((a, b) => b[2] - a[2] || b[1] - a[1])[0],
    )
  return {
    title: 'Latest direction per station',
    table: [['Station', 'ID', 'Hour', 'Direction'], ...out],
    log: rows.map((r) => r.join(' · ')),
    code: 'SELECT * FROM (SELECT r.*, ROW_NUMBER() OVER (PARTITION BY station ORDER BY hour DESC, id DESC) AS rn FROM reading r) ranked WHERE rn=1',
    note: 'The display uses hours from one day. A real history needs the full observation timestamp.',
  }
}

export const example8 = (drums, mode) => {
  const a = [
    ['A', 'Drums', drums],
    ['A', 'Keys', 4],
    ['B', 'Choir', 6],
    ['B', 'Dance', 2],
  ]
  return {
    title: 'Share of ' + mode.toLowerCase() + ' hours',
    table: [
      ['Room', 'Use', 'Hours', 'Share'],
      ...a.map(([r, k, h]) => [
        r,
        k,
        h,
        (
          (100 * h) /
          a.filter((x) => mode === 'Centre' || x[0] === r).reduce((s, x) => s + x[2], 0)
        ).toFixed(1) + '%',
      ]),
    ],
    code:
      '100.0 * hours / NULLIF(SUM(hours) OVER (' +
      (mode === 'Room' ? 'PARTITION BY room' : '') +
      '), 0)',
    note: 'Rounding can make displayed shares differ slightly from 100 percent.',
  }
}
