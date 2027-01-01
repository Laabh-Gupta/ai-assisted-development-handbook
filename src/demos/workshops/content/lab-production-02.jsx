// Service health indicators · One independent export per handbook lesson.
export const example1 = (include, n) => {
  const add = include ? n : 0
  return {
    title: ((100 * (980 + add)) / (1000 + add)).toFixed(2) + '% reported success',
    metrics: { 'Visitor success': '98%', 'Eligible attempts': 1000 + add, 'Probes counted': add },
    code: 'good eligible visits / all eligible visits',
    note: 'The visitor-only target should exclude internal probes in this design. Keep probe health as a separate signal.',
  }
}

export const example2 = (n) => ({
  title: n <= 100 ? 100 - n + ' failures of margin' : n - 100 + ' failures over budget',
  bars: { Allowed: 100, Observed: n },
  metrics: { 'Success rate': ((100000 - n) / 1000).toFixed(3) + '%', 'Budget used': n + '%' },
  note: 'This example counts requests, so each eligible attempt weighs the same. Time-based budgets use a different denominator.',
})

export const example3 = (days) => {
  const allowed = (days * 1440) / 1000
  return {
    title: allowed.toFixed(2) + ' minutes allowed',
    bars: { Allowable: allowed, Outage: 42 },
    unit: ' min',
    check: [['42 minutes within allowance', allowed >= 42]],
    note: 'The example uses continuous time and one full outage. It assumes no scheduled exclusions or rounding to whole minutes.',
  }
}

export const example4 = (n, t) => {
  const allowance = t === '99.9%' ? 10 : 100
  return {
    title: (n / allowance).toFixed(1) + '× burn rate',
    code: n + ' errors / ' + allowance + ' allowed at target pace',
    metrics: { 'Observed errors': (n / 100).toFixed(2) + '%', 'Target success': t },
    note: 'One means the current error fraction matches the long-term allowance. A brief burst and a sustained trend need different responses.',
  }
}

export const example5 = (short, long) => ({
  title: short > 6 && long > 6 ? 'Both windows elevated' : 'Paired condition inactive',
  bars: { '5 minutes': short, '1 hour': long, Threshold: 6 },
  unit: '×',
  check: [
    ['Short window above six', short > 6],
    ['Long window above six', long > 6],
  ],
  note: 'The numbers are illustrative. An inactive condition here does not rule out another issue or replace investigation of the long-window impact.',
})

export const example6 = (ms) => {
  const rows = [
      [80, true],
      [110, true],
      [150, false],
      [280, true],
      [520, true],
      [830, false],
    ],
    good = rows.filter(([n, ok]) => ok && n <= ms).length
  return {
    title: good + ' of 6 meet both conditions',
    slices: { Good: good, 'Late success': 4 - good, Failed: 2 },
    table: [
      ['Time', 'Outcome', 'Counts as good'],
      ...rows.map(([t, k]) => [t + ' ms', k ? 'Success' : 'Failure', k && t <= ms ? 'Yes' : 'No']),
    ],
    note: 'Only successful and timely operations enter the numerator. The slow error remains in the failure category.',
  }
}

export const example7 = (end) => {
  const f = [0, 20, 1, 1, 1, 1].slice(end - 3, end),
    bad = f.reduce((a, b) => a + b, 0)
  return {
    title:
      'Days ' + (end - 2) + '–' + end + ' · ' + ((100 * (300 - bad)) / 300).toFixed(2) + '% good',
    bars: f.map((n, i) => ['Day ' + (end - 2 + i) + ' failures', n]),
    metrics: { Attempts: 300, Failures: bad },
    note: 'There are exactly 100 events per day in this demonstration. The trend reflects which events remain in scope.',
  }
}

export const example8 = (state) => {
  const ok = state === 'Real visits',
    gap = state === 'Collector unavailable'
  return {
    title: gap ? 'Evidence missing' : ok ? '95% success' : 'No eligible traffic',
    table: [
      ['Signal', 'Observed'],
      ['Collector', gap ? 'No heartbeat' : 'Healthy'],
      ['Known visits', gap ? 'Unknown' : ok ? 20 : 0],
      ['Successful', gap ? 'Unknown' : ok ? 19 : 0],
    ],
    note: 'An independent liveness signal can help distinguish a quiet service from broken reporting. Avoid inventing a perfect score for either case.',
  }
}
