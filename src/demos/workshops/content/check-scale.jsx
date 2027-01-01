// Interactive checks for SCALE rules. All data is local.
export const example1 = (copies, demand) => {
  const compute = copies * 65,
    served = Math.min(compute, 280, demand)
  return {
    title: served + ' requests served per second',
    bars: { 'App capacity': compute, 'Database limit': 280, Requested: demand, Served: served },
    unit: '/s',
    note:
      served === demand
        ? 'This workload fits the sample capacity.'
        : compute > 280
          ? 'Extra replicas cannot raise the shared database limit.'
          : 'The application tier is limiting this example. Each replica handles up to 65 requests per second.',
  }
}

export const example2 = (stage) => ({
  title: 'Export 28 · ' + stage,
  trail: ['202 Accepted', '/exports/28', stage],
  metrics: { Download: stage === 'Ready' ? 'report.csv' : 'Unavailable' },
  note:
    stage === 'Failed'
      ? 'Report a safe failure and allow a deliberate retry.'
      : stage === 'Ready'
        ? 'Only completed jobs expose the authorised download.'
        : 'Acceptance confirms that work is scheduled. The report is still pending.',
})

export const example3 = (host, store) => {
  const seen = host === 'Server A' || store === 'Shared store'
  return {
    title: seen ? 'Basket survives' : 'Basket appears empty',
    trail: ['Write on A', store, 'Read on ' + host],
    metrics: { 'Items written': 3, 'Items read': seen ? 3 : 0 },
    note: 'The same basket ID travels with both requests. Local memory on A is unavailable to a separate instance.',
  }
}

export const example4 = (time, drain) => {
  const pool = [...(!drain ? ['A'] : []), ...(time >= 30 ? ['B'] : [])]
  return {
    title: pool.length ? 'Eligible · ' + pool.join(' + ') : 'No ready destination',
    table: [
      ['Server', 'State', 'New work'],
      ['A', drain ? 'Draining' : 'Ready', drain ? 'No' : 'Yes'],
      ['B', time < 30 ? 'Warming' : 'Ready', time >= 30 ? 'Yes' : 'No'],
    ],
    note: 'Keep enough ready capacity during replacement. Draining allows earlier requests to finish without taking new work.',
  }
}

export const example5 = (n, time, probe) => {
  const trip = n >= 3,
    tryOne = trip && time,
    healthy = tryOne && probe === 'Success'
  return {
    title:
      !trip || healthy
        ? 'Closed · normal calls'
        : tryOne
          ? 'Probe failed · reopen'
          : 'Open · skip calls',
    trail: [
      'Product details',
      trip ? 'Open circuit' : 'Normal route',
      ...(tryOne ? ['Single probe', probe] : []),
    ],
    note: 'Product details remain available. The sample allows a controlled probe only after the cooldown and closes on success.',
  }
}
