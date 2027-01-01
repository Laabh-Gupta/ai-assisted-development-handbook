// Recovery exercises · One independent export per handbook lesson.
export const example1 = (r, v) => {
  const elapsed = 10 + r + v
  return {
    title: elapsed + ' min · ' + (elapsed <= 45 ? 'within target' : 'target exceeded'),
    slices: { Detection: 5, Restore: r, Reconnect: 5, Validation: v },
    unit: ' min',
    metrics: { Target: '45 min', 'Time margin': 45 - elapsed + ' min' },
    note: 'This rehearsal uses sequential phases and a service-level end condition. Database restore time alone would miss the surrounding work.',
  }
}

export const example2 = (latest) => ({
  title: (latest ? 5 : 30) + ' minute recovery gap',
  trail: [latest ? '11:55 verified' : '11:30 verified', '12:00 interruption'],
  check: [['Within ten-minute objective', latest]],
  note: 'The rehearsal assumes no log replay. A time window describes potential exposure, while the actual number of missing records depends on writes in that period.',
})

export const example3 = (v) => {
  const loans = [
      ['A', 7],
      ['B', 14],
      [v === 'Broken link' ? 'Z' : 'C', v === 'Changed duration' ? 9 : 7],
    ],
    total = loans.reduce((s, x) => s + x[1], 0)
  return {
    title: v === 'Clean' ? 'Fixture checks agree' : 'Restore needs review',
    table: [['Book ID', 'Days'], ...loans],
    check: [
      ['Three loan records', loans.length === 3],
      ['All books exist', loans.every(([x]) => ['A', 'B', 'C'].includes(x))],
      ['Expected 28 days', total === 28],
    ],
    note: 'The fixture has only books A, B and C. In a real drill, include checks that exercise the application’s own read path.',
  }
}

export const example4 = (d, blocked) => {
  const ok = d === 'Local capture' && blocked
  return {
    title: ok ? 'Ready for sandbox rehearsal' : 'Keep rehearsal paused',
    check: [
      ['Local capture selected', d === 'Local capture'],
      ['Live destinations blocked', blocked],
    ],
    trail: ['12 synthetic reminders', ok ? 'Isolated capture' : 'No execution'],
    note: 'The preview never sends messages. Verify all external integrations, including callbacks and scheduled jobs, before a real drill.',
  }
}

export const example5 = (net) => {
  const rate = Math.min(200, net, 150)
  return {
    title: (1000 / rate).toFixed(1) + ' min minimum transfer time',
    bars: { Read: 200, Network: net, Write: 150 },
    unit: ' MB/s',
    code: '60,000 MB / ' + rate + ' MB/s = ' + (60000 / rate).toFixed(1) + ' s',
    note: 'The model assumes overlapping pipeline stages and decimal megabytes. Decompression, startup and integrity checks take additional time.',
  }
}

export const example6 = (db, api, opt) => ({
  title: !db
    ? 'Restore the catalogue first'
    : !api
      ? 'Restore the API next'
      : 'Verify a complete book lookup',
  trail: [
    'Catalogue ' + (db ? 'ready' : 'down'),
    'API ' + (api ? 'ready' : 'down'),
    db && api ? 'Read book' : 'Blocked',
  ],
  metrics: { Suggestions: opt ? 'Available' : 'Degraded' },
  note: 'This archive has an independent suggestions panel. Recovery still needs a successful representative lookup through the full required path.',
})

export const example7 = (n, same) => ({
  title: !same
    ? 'Positions cannot be compared'
    : n === 500
      ? 'Marker 500 confirmed'
      : 500 - n + ' events unconfirmed',
  table: [
    ['Stream', 'Last known marker'],
    ['Original', 500],
    ['Recovery copy', n],
  ],
  check: [
    ['Comparable history', same],
    ['Expected marker present', same && n === 500],
  ],
  note: 'Only this gap-free event sequence supports subtraction as a count. Database log positions often measure something else, and a marker alone never authorises promotion.',
})

export const example8 = (version, format) => {
  const prev = version === 'Previous',
    opens = !prev || format === 'Version 1'
  return {
    title:
      prev && opens
        ? 'Rollback verified on this fixture'
        : !prev
          ? 'Earlier version not running'
          : 'Reader cannot open the document',
    check: [
      ['Expected release active', prev],
      ['Book opens', opens],
    ],
    trail: [version + ' reader', format, opens ? 'Text visible' : 'Unsupported format'],
    note: 'This example never rewrites stored data. Incompatibility calls for the reviewed recovery plan, which may require a forward fix.',
  }
}
