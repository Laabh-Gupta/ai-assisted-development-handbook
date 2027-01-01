// Reading monitoring data · One independent export per handbook lesson.
export const example1 = (s) => {
  const gauge = s === 'Jobs running'
  return {
    title: gauge ? 'Gauge · current work' : 'Counter · completed work',
    series: gauge ? [2, 5, 6, 2, 3] : [10, 15, 18, 22, 27],
    code: gauge ? 'jobs_running' : 'rate(jobs_completed_total[5m])',
    note: gauge
      ? 'Two jobs are active at the fourth checkpoint. That drop is normal for a gauge.'
      : 'The raw cumulative series is shown above. The query converts its growth into a per-second completion rate.',
  }
}

export const example2 = (reset) => {
  const xs = reset ? [90, 100, 0, 12] : [90, 100, 100, 112],
    n = xs.slice(1).reduce((s, x, i) => s + (x < xs[i] ? x : x - xs[i]), 0)
  return {
    title: n + ' observed completions',
    series: xs,
    metrics: { 'Last minus first': xs.at(-1) - 90, 'Reset-aware sum': n },
    code: 'sum(increase(jobs_completed_total[10m]))',
    note: 'This hand calculation uses exact samples at the reset. Prometheus can extrapolate to window boundaries, so an actual increase may be fractional.',
  }
}

export const example3 = (by) => {
  const data =
    by === 'Region'
      ? { West: 50, East: 30 }
      : by === 'Instance'
        ? { W1: 35, W2: 15, E1: 18, E2: 12 }
        : { Fleet: 80 }
  return {
    title: Object.keys(data).length + ' series · 80 total',
    bars: data,
    unit: ' /s',
    code:
      'sum' +
      (by === 'All' ? '' : ' by (' + by.toLowerCase() + ')') +
      ' (rate(requests_total[5m]))',
    note: 'The example rates have already been calculated per instance. Grouping changes the detail, while the total work stays the same.',
  }
}

export const example4 = (n) => {
  const rate = (100 * (1 + n / 100)) / (10 + n)
  return {
    title: rate.toFixed(2) + '% of visits failed',
    table: [
      ['Channel', 'Errors', 'Visits'],
      ['Kiosk', 1, 10],
      ['Web', n / 100, n],
    ],
    bars: { 'Unweighted mean': 5.5, 'Combined rate': Number(rate.toFixed(2)) },
    unit: '%',
    note: 'The two local rates are 10 and 1 percent. Combining counts weights each visit equally.',
  }
}

export const example5 = (b) => {
  const i = b.startsWith('Up') ? 0 : b.includes('through') ? 1 : 2,
    counts = [0, 40, 75, 100]
  return {
    title: counts[i + 1] - counts[i] + ' requests in this band',
    code: counts[i + 1] + ' − ' + counts[i],
    table: [
      ['Cumulative limit', 'Count'],
      ['100 ms', 40],
      ['300 ms', 75],
      ['All', 100],
    ],
    note: 'Upper bounds are inclusive. A 100 ms observation belongs to the first band only after subtraction.',
  }
}

export const example6 = (n, on) => ({
  title: (72 * (on ? n : 1)).toLocaleString('en-US') + ' possible series',
  code: '6 routes × 4 results × 3 regions' + (on ? ' × ' + n + ' clients' : ''),
  bars: { Base: 72, Proposed: 72 * (on ? n : 1) },
  note: 'The full product is an upper bound for this one metric. Actual series depend on which combinations occur and how long labels remain active.',
})

export const example7 = (s) => {
  const every = parseInt(s, 10),
    points = Array.from({ length: Math.floor(30 / every) + 1 }, (_, i) => i * every),
    values = points.map((x) => (x >= 9 && x < 13 ? 20 : 0))
  return {
    title: values.includes(20) ? 'Peak sampled' : 'Peak missed',
    series: values,
    tokens: points.map((x) => x + 's'),
    note: 'The actual queue holds 20 jobs from second nine until just before thirteen. Only the marked times are observed.',
  }
}

export const example8 = (mode, same) => {
  const hit = mode === 'Route only' && same
  return {
    title: hit ? 'Matched ratio · 2%' : 'No matching series',
    table: [
      ['Series', 'Route', 'Reason', 'Value'],
      ['Errors', '/list', 'timeout', 2],
      ['Requests', same ? '/list' : '/save', '—', 100],
    ],
    code: 'error_rate / ' + (mode === 'Route only' ? 'on(route) ' : '') + 'request_rate',
    note: 'This toy query has one series on each side. With multiple reason values per route, aggregate or explicitly design the many-to-one comparison.',
  }
}
