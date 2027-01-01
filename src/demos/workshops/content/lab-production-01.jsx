// Capacity planning · One independent export per handbook lesson.
export const example1 = (ms, q) => ({
  title: ((ms * q) / 1000).toFixed(1) + ' requests on average',
  code: q + ' per second × ' + (ms / 1000).toFixed(2) + ' seconds',
  metrics: { Throughput: q + ' /s', 'Mean time': ms + ' ms' },
  note: 'This steady-state average includes any queue time inside the measured boundary. It cannot tell you the peak concurrency or pool size on its own.',
})

export const example2 = (p) => ({
  title: Number((1.44 * p).toFixed(2)) + '× the daily average',
  bars: { 'Full day': 1, 'Release window': Number((1.44 * p).toFixed(1)) },
  unit: ' /s',
  code: 864 * p + ' requests / 600 seconds',
  note: 'The example counts requests. A single visitor can make several. Measure requests per visit and the shape of shorter peaks when estimating a real launch.',
})

export const example3 = (ms) => ({
  title: 'Estimated cores needed · ' + Math.ceil((ms * 200) / 700),
  metrics: {
    'CPU demand': (ms * 0.2).toFixed(1) + ' cores',
    'Planning target': '70%',
    'Request rate': '200 /s',
  },
  code: 'ceil(200 × ' + ms + ' / 700)',
  note: 'The example assumes parallelisable work and a chosen target of 70 percent. Test for single-thread limits and other bottlenecks separately.',
})

export const example4 = (rate) => {
  const spare = rate - 40
  return {
    title:
      spare > 0
        ? (600 / spare).toFixed(1) + ' minutes to catch up'
        : spare === 0
          ? 'Backlog stays level'
          : 'Backlog keeps growing',
    series: Array.from({ length: 7 }, (_, i) => Math.max(0, 600 - i * 10 * spare)),
    metrics: { Arrivals: '40 /min', 'Spare throughput': spare + ' /min' },
    note: 'Each point is ten minutes apart. The model treats every message as equal work and rates as constant.',
  }
}

export const example5 = (h) => {
  const miss = 20 * (100 - h)
  return {
    title: miss + ' source reads per second',
    bars: { Previously: 20, Now: miss },
    metrics: { 'Traffic multiplier': (miss / 20).toFixed(1) + '×', 'Cached reads': 2000 - miss },
    note: 'This model sends one source read per miss. The real ratio changes when requests are combined or results are refreshed early.',
  }
}

export const example6 = (n) => ({
  title: (n - 1) * 120 >= 420 ? 'One-loss target met' : 'Insufficient spare capacity',
  bars: { 'Full fleet': 120 * n, 'One unavailable': 120 * (n - 1), Demand: 420 },
  unit: ' /s',
  note: 'The model assumes equally capable replicas, even routing and no shared bottleneck. Validate the assumption in a controlled maintenance rehearsal.',
})

export const example7 = (boot, detect) => {
  const n = 40 * (boot + detect)
  return {
    title: n + ' excess arrivals',
    trail: [detect + 's detection', boot + 's startup', 'Ready'],
    slices: { Buffered: Math.min(n, 2000), 'Beyond buffer': Math.max(0, n - 2000) },
    note: 'The excess rate is 40 jobs per second here. Work beyond the buffer needs a defined overload response, and queued work still has deadlines.',
  }
}

export const example8 = (days, copy) => {
  const daily = copy ? 24 : 12
  return {
    title: Math.min(days, 14) * daily + ' GB stored',
    series: Array.from({ length: days }, (_, i) => Math.min(i + 1, 14) * daily),
    metrics: { 'Days retained': Math.min(days, 14), 'Steady total': daily * 14 + ' GB' },
    note: 'This assumes exactly timed expiry and equal-size batches. Real storage may include version history, delayed deletion and capacity overhead.',
  }
}
