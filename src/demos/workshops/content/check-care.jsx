// Interactive checks for CARE rules. All data is local.
export const example1 = (budget, kind, safe) => {
  const events = [0]
  if (safe && kind === 'Transient') for (const t of [120, 430]) if (t < budget) events.push(t)
  return {
    title: events.length + (events.length === 1 ? ' total attempt' : ' total attempts'),
    log: events.map((t, i) => 'Attempt ' + (i + 1) + ' at ' + t + ' ms'),
    metrics: { Deadline: budget + ' ms' },
    note: 'Fixed sample start times stand in for jittered delays. No attempt may start after the budget or on an unsafe replay.',
  }
}

export const example2 = (grace) => {
  const left = [2, 5, 9],
    late = left.filter((n) => n > grace).length
  return {
    title: late
      ? late + (late === 1 ? ' task needs handoff' : ' tasks need handoff')
      : 'All tasks drained',
    table: [
      ['Job', 'Remaining', 'At deadline'],
      ...left.map((n, i) => ['Thumb ' + (i + 1), n + 's', n <= grace ? 'Complete' : 'Handoff']),
    ],
    note: 'No new jobs enter this worker. Plan a smaller drain budget than the platform’s hard termination limit.',
  }
}

export const example3 = (n, age) => ({
  title: age > 10 ? 'Waiting time exceeds target' : 'Age within sample target',
  bars: { Oldest: age, Target: 10 },
  unit: ' min',
  metrics: { Waiting: n },
  note: 'This example tracks eligible work. A single old job can warrant investigation even when depth is low.',
})

export const example4 = (count, valid) => {
  const decision = valid
    ? 'Acknowledge once'
    : count >= 3
      ? 'Quarantine job'
      : 'Schedule bounded retry'
  return {
    title: decision,
    trail: ['Read label', valid ? 'Template found' : 'Template missing', decision],
    metrics: { Deliveries: count, 'Example limit': 3 },
    note: valid
      ? 'A successful handler records completion before acknowledging.'
      : 'Repeated failures move aside after the third unsuccessful delivery. An owner reviews the cause.',
  }
}

export const example5 = (free, growth) => {
  const hours = growth > 0 ? free / growth : 0
  return {
    title: free <= 10 || (growth > 0 && hours <= 8) ? 'Review capacity now' : 'Monitor trend',
    metrics: {
      Free: free + ' GiB',
      Forecast: growth > 0 ? hours.toFixed(1) + ' hours' : 'No positive growth',
      'Expansion lead': '8 hours',
    },
    note: 'The sample also alerts at 10 GiB free. A straight-line forecast assumes growth stays similar.',
  }
}

export const example6 = (home, search, lesson) => {
  const ok = home && search && lesson
  return {
    title: ok ? 'Journey passed' : 'Journey failed',
    table: [
      ['Check', 'Result'],
      ['Home page', home ? '200' : 'Unavailable'],
      ['Search', !home ? 'Skipped' : search ? 'Found' : 'Failed'],
      ['Lesson title', !home || !search ? 'Skipped' : lesson ? 'Matches' : 'Missing'],
    ],
    note:
      home && !ok
        ? 'An HTTP-only homepage check would pass despite the broken path.'
        : 'This is a local outcome model. No external probe runs.',
  }
}

export const example7 = (local, fail, n) => ({
  title: fail && !local ? 'Whole view unavailable' : 'Basket remains usable',
  table: [
    ['Section', 'Visible state'],
    ['Basket', fail && !local ? 'Hidden' : n + ' books'],
    ['Suggestions', fail ? (local ? 'Local retry' : 'Page failure') : 'Ready'],
  ],
  note: 'A render boundary limits damage to its subtree. Handle failed requests and event handlers explicitly as well.',
})

export const example8 = (m, recovered) => ({
  title: recovered
    ? 'Prepare verified closure'
    : m >= 20
      ? 'Update due now'
      : 'Next update at 09:20 UTC',
  quote: recovered
    ? 'New and existing exports have passed the recovery checks.'
    : 'New report exports are delayed. Existing reports are available.',
  log: [
    '09:00 UTC · impact recorded',
    '09:' +
      String(m).padStart(2, '0') +
      ' UTC · ' +
      (recovered ? 'recovery checked' : 'coordinator reviewing'),
  ],
  note: 'Practice message only. Keep statements factual, assign the next update and use the approved channel.',
})
