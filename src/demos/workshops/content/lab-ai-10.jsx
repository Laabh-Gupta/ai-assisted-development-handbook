// Model monitoring and cost · One independent export per handbook lesson.
export const example1 = (t, n) => ({
  title: 'Complete in ' + (t + Math.round(100000 / n)) + ' ms',
  slices: { Startup: t, Streaming: Math.round(100000 / n) },
  unit: ' ms',
  trail: ['Request', 'First word', '100 more tokens'],
  note: 'The example assumes evenly spaced output. Measure actual token timing separately from how often the interface refreshes.',
})

export const example2 = (n, v) => {
  const a = 1.6 * v,
    b = (6 * n * v) / 1000
  return {
    title: Math.round(a + b) + ' example credits monthly',
    bars: { '800 input tokens each': Math.round(a), 'Generated replies': b },
    code: v + ' × (800 × 2 + ' + n + ' × 6) / 1000',
    note: 'All rates are fictional. Replace them with the applicable rate card and actual usage counters for your project.',
  }
}

export const example3 = (n) => ({
  title: Math.abs(n - 20) + ' percentage points of change',
  table: [
    ['Window', 'Short', 'Long'],
    ['Reference', 80, 20],
    ['Current', 100 - n, n],
  ],
  bars: { 'Reference long': 20, 'Current long': n },
  unit: '%',
  total: 100,
  note: 'Each window has 100 requests. Check representative long passages and outcomes before concluding the model has deteriorated.',
})

export const example4 = (m, x) => {
  const fit = x / 1000,
    live = m === 'Pass through' ? x : fit
  return {
    title: fit === live ? 'Feature values match' : 'Mismatch before inference',
    before: 'Training · ' + fit + ' km',
    after: 'Serving feature · ' + live + ' km',
    check: [
      ['Same input record', true],
      ['Same numeric feature', fit === live],
    ],
    note: 'A paired replay isolates preprocessing differences. The model itself has not changed.',
  }
}

export const example5 = (n) => ({
  title: 35 + n + ' of 50 outcomes known',
  slices: { Correct: 30 + n, Incorrect: 5, Pending: 15 - n },
  metrics: {
    'Known accuracy': ((100 * (30 + n)) / (35 + n)).toFixed(1) + '%',
    'Label coverage': 70 + 2 * n + '%',
  },
  note: 'The arriving scans here are all correct for illustration. The still-pending group could have a very different outcome mix.',
})

export const example6 = (n) => ({
  title: 'All receipts · ' + ((891 + n) / 10).toFixed(1) + '%',
  bars: { Scanner: 99, Phone: n },
  total: 100,
  unit: '%',
  metrics: { 'Scanned pages': 900, 'Phone photos': 100 },
  note: 'The scanner supplies nine out of ten inputs. Review phone quality separately, including lighting and cropping.',
})

export const example7 = (m) => {
  const live = ['Art', 'Art', 'Travel', 'Poetry', 'Travel', 'Art'],
    changes = m === 'One change' ? [2] : m === 'Three changes' ? [0, 2, 4] : []
  return {
    title: changes.length + ' disagreements for review',
    table: [
      ['Book', 'Shown', 'Shadow'],
      ...live.map((x, i) => ['B' + (i + 1), x, changes.includes(i) ? 'History' : x]),
    ],
    note: 'Disagreement identifies cases to inspect. It cannot tell which model is correct without a reference answer.',
  }
}

export const example8 = (n) => ({
  title:
    n === 0
      ? 'B has no verified successes'
      : n === 60
        ? 'Equal cost per success'
        : n < 60
          ? 'A costs less per success'
          : 'B costs less per success',
  table: [
    ['Flow', 'Usage', 'Successes', 'Per success'],
    ['A', 120, 80, '1.50'],
    ['B', 90, n, n ? (90 / n).toFixed(2) : 'No ratio'],
  ],
  note: 'These fictional totals include all attempts. Both workflows must use the same success criteria for this comparison.',
})
