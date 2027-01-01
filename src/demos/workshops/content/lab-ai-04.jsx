// Regression and forecasting · One independent export per handbook lesson.
export const example1 = (x) => {
  const rows = [8, 10, x].map((a) => [10, a, Math.abs(10 - a)])
  return {
    title: 'Average miss · ' + ((2 + Math.abs(x - 10)) / 3).toFixed(2) + ' min',
    table: [['Estimate', 'Actual', 'Absolute error'], ...rows],
    note: 'Early and late arrivals both count toward this measure. The middle prediction was exact.',
  }
}

export const example2 = (n) => ({
  title: 'Squared contribution · ' + n * n + ' of ' + (4 + n * n),
  bars: {
    RMSE: Number(Math.sqrt((4 + n * n) / 5).toFixed(2)),
    MAE: Number(((4 + n) / 5).toFixed(2)),
  },
  unit: ' sheets',
  code: '√( (1 + 1 + 1 + 1 + ' + n + '²) / 5 )',
  note: 'These two averages respond differently to extreme errors even though both are measured in sheets.',
})

export const example3 = (n) => {
  const r = [53, 55, 58, 54].map((x) => x - (50 + n))
  return {
    title:
      n === 5
        ? 'No average bias'
        : n < 5
          ? 'Under by ' + (5 - n) + ' on average'
          : 'Over by ' + (n - 5) + ' on average',
    series: r,
    metrics: { 'Daily forecast': 50 + n, 'Mean residual': 5 - n },
    note: 'This chart uses actual minus forecast. A positive value means the lunch counter needed more sandwiches.',
  }
}

export const example4 = (kind) => {
  const p = kind === 'Close' ? [2, 4, 5] : kind === 'Mean' ? [4, 4, 4] : [8, 8, 8],
    sse = p.reduce((s, x, i) => s + (x - (2 + 2 * i)) ** 2, 0)
  return {
    title: 'R² = ' + (1 - sse / 8),
    tokens: p.map((x, i) => 'Day ' + (i + 1) + ' · ' + x),
    bars: { 'Model squared error': sse, 'Mean squared-error sum': 8 },
    note: 'The observed mean is a scoring reference. In this example it is only known after the three days have passed.',
  }
}

export const example5 = (n) => ({
  title: n ? 'Percentage miss · ' + (200 / n).toFixed(1) + '%' : 'No percentage at zero',
  metrics: { Actual: n, Forecast: n + 2, 'Absolute miss': 2 },
  code: n ? '100 × 2 / ' + n : '2 / 0 → no valid ratio',
  note: 'The unit error stays at two passengers. A library may use a very small denominator instead, which can produce a very large finite score.',
})

export const example6 = (n) => {
  const candidates = [
    ['Yesterday', 18],
    ['Last Saturday', 65],
    ['Model', 72],
  ]
    .map(([l, v]) => [l, v, Math.abs(n - v)])
    .sort((a, b) => a[2] - b[2])
  return {
    title:
      'Closest · ' +
      candidates
        .filter((r) => r[2] === candidates[0][2])
        .map((r) => r[0])
        .join(' and '),
    table: [['Method', 'Estimate', 'Miss'], ...candidates],
    note: 'One Saturday illustrates the comparison. A decision needs repeated out-of-sample dates covering different conditions.',
  }
}

export const example7 = (w) => {
  const jobs = [19, 28, 30, 35, 43],
    inside = (x) => Math.abs(x - 30) <= w,
    k = jobs.filter(inside).length
  return {
    title: k + ' of 5 in ' + (30 - w) + '–' + (30 + w) + ' minutes',
    tokens: jobs.map((n) => n + ' min · ' + (inside(n) ? 'inside' : 'outside')),
    metrics: { Coverage: 20 * k + '%', Width: 2 * w + ' min' },
    note: 'Coverage alone rewards very wide ranges. This tiny sample illustrates the arithmetic without establishing a confidence guarantee.',
  }
}

export const example8 = (n, p) => {
  const gap = 50 - n,
    q = p / 100
  return {
    title: 'Pinball loss · ' + (gap >= 0 ? gap * q : -gap * (1 - q)).toFixed(2),
    bars: { 'Underestimate weight': p, 'Overestimate weight': 100 - p },
    total: 100,
    unit: '%',
    metrics: { Seats: n, Guests: 50, Shortfall: Math.max(0, gap) },
    note: 'The loss is a scoring rule. Selecting a percentile is a decision about the relative consequences of either error.',
  }
}
