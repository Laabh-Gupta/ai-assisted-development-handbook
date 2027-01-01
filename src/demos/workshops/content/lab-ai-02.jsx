// Validation and data splits · One independent export per handbook lesson.
export const example1 = (p, source) => ({
  title: source === 'Test' ? 'Test cards influenced the choice' : 'Final test remains untouched',
  slices: { Training: 450 - 5 * p, Validation: 50, Test: 5 * p },
  note:
    'Keep ' +
    5 * p +
    ' cards sealed until evaluation. If they repeatedly influence decisions, arrange a fresh independent assessment.',
})

export const example2 = (policy, n) => {
  const w = policy === 'Stratified' ? n / 10 : 0
  return {
    title: w + ' test whistles',
    table: [
      ['Split', 'Whistles', 'Other'],
      ['Train', 10 - w, 90 - n + w],
      ['Test', w, n - w],
    ],
    note: w
      ? 'Both groups keep the original one-in-ten proportion.'
      : 'This is one possible random draw. With no whistles, the test cannot tell you how many whistles would be missed.',
  }
}

export const example3 = (by) => {
  const grouped = by === 'Mug'
  return {
    title: grouped ? 'No shared mugs' : 'Two mugs appear on both sides',
    table: [
      ['Mug', 'Train', 'Test'],
      ['Blue', grouped ? 'Both views' : 'Front', grouped ? '—' : 'Back'],
      ['Sand', grouped ? '—' : 'Front', grouped ? 'Both views' : 'Back'],
    ],
    code: 'assert set(train.mug_id).isdisjoint(test.mug_id)',
    note: 'The right unit for splitting is the object you need to recognise for the first time.',
  }
}

export const example4 = (w, g) => {
  const t = w + (g ? 2 : 1)
  return {
    title: 'Forecast weeks ' + t + ' and ' + (t + 1),
    trail: ['Train 1–' + w, ...(g ? ['Wait ' + (w + 1)] : []), 'Test ' + t + '–' + (t + 1)],
    tokens: Array.from(
      { length: 12 },
      (_, i) =>
        'W' + (i + 1) + ' · ' + (i < w ? 'fit' : i < t - 1 ? 'gap' : i <= t ? 'test' : 'later'),
    ),
    note: 'The later weeks stay out of this round. Moving forward extends the training history.',
  }
}

export const example5 = (which, x) => {
  const mean = which === 'All rows' ? (12 + x) / 4 : 4
  return {
    title: 'Centred training value · ' + (4 - mean),
    metrics: { 'Fitted average': mean, 'Test input': x },
    before: '2, 4, 6',
    after: [2, 4, 6].map((y) => y - mean).join(', '),
    note:
      which === 'All rows'
        ? 'The held-out value is changing the training inputs.'
        : 'The fitting step is isolated. A new measurement can be transformed using this same mean.',
  }
}

export const example6 = (name) => {
  const xs = name === 'Steady' ? [78, 80, 80, 82] : [60, 70, 90, 100]
  return {
    title: 'Mean 80% · ' + (Math.max(...xs) - Math.min(...xs)) + ' point range',
    bars: xs.map((v, i) => ['Fold ' + (i + 1), v]),
    total: 100,
    unit: '%',
    note:
      'The weakest fold scored ' +
      Math.min(...xs) +
      '%. Inspect its handwriting styles and label quality before blaming the model.',
  }
}

export const example7 = (mode) => {
  const good = mode === 'Closing gap',
    train = good ? [99, 97, 96, 94] : [62, 62, 61, 61],
    valid = good ? [62, 72, 81, 89] : [58, 59, 59, 60]
  return {
    title: good ? 'Validation gained 27 points' : 'Validation gained 2 points',
    table: [
      ['Photos', 'Train %', 'Validation %'],
      ...[100, 200, 400, 800].map((n, i) => [n, train[i], valid[i]]),
    ],
    series: valid,
    note: good
      ? 'More examples are helping in these trials. Run another measured batch before committing to a large collection.'
      : 'More of the same may offer little. Review features, labels and model capacity first.',
  }
}

export const example8 = (m, kind) => {
  const left = 'Warm soup',
    right = kind === 'Same words' ? '  WARM   soup ' : 'Cold soup',
    norm = (s) => (m === 'Exact' ? s : s.trim().replace(/\s+/g, ' ').toLowerCase()),
    match = norm(left) === norm(right)
  return {
    title: match ? 'Review this possible duplicate' : 'No match under this rule',
    before: JSON.stringify(left) + ' ↔ ' + JSON.stringify(right),
    after: JSON.stringify(norm(left)) + ' ↔ ' + JSON.stringify(norm(right)),
    note: 'Keep the original strings. A formatting match is a reason to inspect a pair, especially when case carries meaning.',
  }
}
