// Load testing · One independent export per handbook lesson.
export const example1 = (q) => {
  const i = ['Basic operation', 'Typical load', 'Sudden burst', 'Long run'].indexOf(q)
  return {
    title: ['Smoke test', 'Average-load test', 'Spike test', 'Soak test'][i],
    series: [
      [1, 1, 1, 1],
      [1, 3, 5, 5, 5, 3, 1],
      [1, 1, 9, 9, 1, 1],
      [1, 3, 3, 3, 3, 3, 3, 3, 3, 1],
    ][i],
    metrics: {
      Window: ['Brief', 'Representative', 'Short burst', 'Extended'][i],
      Watch: ['Basic errors', 'Stable timing', 'Recovery', 'Gradual growth'][i],
    },
    note: 'The chart uses relative demand at sample intervals. These shapes are for planning an isolated exercise and send no traffic.',
  }
}

export const example2 = (s) => ({
  title: 'Closed model · ' + (12 / s).toFixed(1) + ' starts per second',
  bars: { 'Fixed users': Number((12 / s).toFixed(1)), 'Target arrivals': 12 },
  metrics: { 'Concurrent journeys needed at target': 12 * s },
  note: 'The simple steady-state estimate assumes no extra think time. An open workload requires enough capacity in the generator to maintain its target.',
})

export const example3 = (s) => ({
  title: Math.round(1200 / (2 + s)) + ' page opens per minute',
  slices: { Loading: 2, Reading: s },
  unit: ' s',
  metrics: { 'Seconds per loop': s + 2, Readers: 20 },
  note: 'The model assumes one page per cycle and evenly paced users. Random variation and additional requests can change the actual traffic.',
})

export const example4 = (d) => ({
  title: ((100 * (600 - d)) / 600).toFixed(1) + '% of schedule started',
  slices: { Started: 600 - d, Dropped: d },
  metrics: { 'Started success': '100%', 'Planned journeys': 600 },
  note: 'A skipped start sends no request. Determine whether long iterations, generator limits or another constraint consumed the workers.',
})

export const example5 = (ms, f) => ({
  title: ms < 400 && f < 1 ? 'Both test targets met' : 'Test threshold missed',
  check: [
    ['p95 below 400 ms', ms < 400],
    ['Failures below 1%', f < 1],
  ],
  code: "http_req_duration: ['p(95)<400'],\nhttp_req_failed: ['rate<0.01']",
  note: 'These are fictional targets for this service. Base real thresholds on user needs and representative traffic.',
})

export const example6 = (n) => ({
  title: 'Mixed mean · ' + ((900 + 100 * n) / (n + 1)).toFixed(1) + ' ms',
  series: [900, ...Array(n).fill(100)],
  metrics: { 'First request': '900 ms', 'Steady mean': '100 ms' },
  note: 'This model has one cold start. Real systems can have repeated starts across instances, so report the cold experience as well.',
})

export const example7 = (n) => ({
  title: 'Request average · ' + ((20 * n + 800) / (n + 1)).toFixed(1) + ' ms',
  bars: { Icon: 20, Export: 800 },
  unit: ' ms',
  trail: [n + ' parallel icons', 'One export', '820 ms total'],
  note: 'The model assumes all icons finish together before export starts. Group timing by operation and also measure the real journey as people experience it.',
})

export const example8 = (pattern) => {
  const points =
    pattern === 'Steady recovery'
      ? [320, 190, 170, 165, 160, 150]
      : pattern === 'Brief relapse'
        ? [320, 190, 260, 180, 160, 150]
        : [320, 190, 260, 240, 220, 210]
  let count = 0,
    minute = 0
  points.forEach((p, i) => {
    count = p <= 200 ? count + 1 : 0
    if (count === 3 && !minute) minute = i + 1
  })
  return {
    title: minute ? 'Confirmed at minute ' + minute : 'Recovery still unconfirmed',
    series: points,
    metrics: { Target: '≤ 200 ms', 'Required streak': 3 },
    note: 'The line starts one minute after the burst. The timer stops when the third consecutive healthy observation is available.',
  }
}
