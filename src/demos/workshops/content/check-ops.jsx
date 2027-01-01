// Interactive checks for OPS rules. All data is local.
export const example1 = (loss, time, valid) => ({
  title:
    loss <= 15 && time <= 120 && valid ? 'Drill meets sample objectives' : 'Recovery gaps remain',
  check: [
    ['Lost time ' + loss + ' min within 15', loss <= 15],
    ['Recovery ' + time + ' min within 120', time <= 120],
    ['Restored records verified', valid],
  ],
  note: 'A timely restore still needs evidence that the right data and permissions were recovered.',
})

export const example2 = (event, ms) => ({
  title: 'Allowed event fields · ' + event,
  code: JSON.stringify(
    {
      event: 'export.' + event.toLowerCase(),
      job_id: 'sample-704',
      duration_ms: ms,
      ...(event === 'Failed' ? { category: 'file_unavailable' } : {}),
    },
    null,
    2,
  ),
  note: 'Only approved metadata enters this example. Request bodies, private file contents and credentials are omitted.',
})

export const example3 = (db, extra) => ({
  title: 'API span · ' + (db + extra + 20) + ' ms',
  slices: { Handler: 20, Database: db, Enrichment: extra },
  unit: ' ms',
  tree: 'search\n├─ query · ' + db + ' ms\n└─ enrich · ' + extra + ' ms',
  note: 'These child spans are sequential. Overlapping spans would need a timeline before adding durations.',
})

export const example4 = (main, opt) => {
  const budget = Math.min(400, 2000 - main)
  return {
    title:
      main === 2000
        ? 'No remaining budget'
        : opt <= budget
          ? 'Suggestions included'
          : 'Cancel optional work',
    bars: { 'Remaining allowance': budget, 'Suggested work': opt },
    unit: ' ms',
    metrics: { 'Total time': main + Math.min(opt, budget) + ' ms' },
    note: 'The optional deadline is the smaller of 400 ms and the remaining page budget. Real handlers also need time to return the response.',
  }
}

export const example5 = (status, dropped) => {
  const expected = Number(status === 'Success'),
    events = dropped ? 0 : expected
  return {
    title: expected === events ? 'Assertions agree' : 'Missing notification event',
    table: [
      ['Observable', 'Expected', 'Seen'],
      ['API status', expected ? 201 : 500, expected ? 201 : 500],
      ['Ticket rows', expected, expected],
      ['Events', expected, events],
    ],
    note: 'The failure case expects neither a persisted ticket nor an event. A response code alone would miss a lost notification.',
  }
}

export const example6 = (rate, ok) => ({
  title:
    rate <= 2
      ? 'Continue observing'
      : ok
        ? 'Pause and restore prior build'
        : 'Pause for data recovery review',
  bars: { Errors: rate, 'Approved limit': 2 },
  unit: '%',
  check: [['Earlier build supports current data', ok]],
  note: 'In this example a breach pauses promotion. Verify compatibility before routing traffic to an earlier version.',
})
