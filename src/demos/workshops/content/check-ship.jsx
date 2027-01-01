// Interactive checks for SHIP rules. All data is local.
export const example1 = (lock, runtime) => ({
  title: lock === 'Matches' && runtime ? 'Proceed with clean install' : 'Stop before build',
  trail: [
    'Checkout',
    runtime ? 'Runtime ready' : 'Wrong runtime',
    lock === 'Matches' ? 'Lock agrees' : 'Check lockfile',
  ],
  code: 'npm ci\nnpm test\nnpm run build',
  note: 'This example shows the npm path. CI should stop on the first failure. A lockfile does not pin the operating system or runtime.',
})

export const example2 = (n, result) => ({
  title: result === 'Approved' ? 'Review satisfied' : 'Hold candidate',
  slices: { Direct: 1, Indirect: n },
  metrics: { 'New packages': 1 + n, Review: result },
  note: 'The number of packages describes review scope. The unresolved finding or expired exception determines this sample policy decision.',
})

export const example3 = (worker, queue, present) => ({
  title: present && worker === queue ? 'Ready for startup' : 'Do not accept traffic',
  check: [
    ['Required setting present', present],
    ['Queue belongs to this environment', worker === queue],
  ],
  metrics: { Worker: worker, Destination: queue },
  note: 'These labels stand in for validated configuration. Error messages should name the setting without printing credentials.',
})

export const example4 = (old, next) => ({
  title: old && next ? 'Both tabs can load' : 'Release gap detected',
  table: [
    ['Tab', 'Requested asset', 'Result'],
    ['Already open', 'notes-a.js', old ? '200' : 'Missing'],
    ['Fresh', 'notes-b.js', next ? '200' : 'Missing'],
  ],
  note: 'New HTML points at the new bundle. An earlier open tab may still import the previous file on demand.',
})

export const example5 = (metadata, reader) => {
  const row = (source, state) => [
    source,
    state === 'Older' ? '1.0.0' : '1.0.3',
    state === 'Current' ? 'app-b.js' : state === 'Older' ? 'app-a.js' : 'app-c.js',
  ]
  const expected = row('Build', 'Current')
  const observed = [row('version.json', metadata), row('Reader', reader)]
  const matches = observed.every(
    ([, version, script]) => version === expected[1] && script === expected[2],
  )
  return {
    title: matches ? 'Release verified' : 'Build mismatch',
    table: [['Source', 'Version', 'Script'], expected, ...observed],
    note: 'These sample filenames stand in for hashed entry scripts. Two builds can share a version and still serve different files.',
  }
}

export const example6 = (n, f) => {
  const pct = (f / n) * 100
  return {
    title: pct > 3 ? 'Stop expansion' : n < 100 ? 'Wait for more evidence' : 'Eligible for review',
    bars: { Baseline: 1, Candidate: +pct.toFixed(2), 'Illustrative stop line': 3 },
    unit: '%',
    metrics: { Attempts: n, Failures: f },
    note: 'This toy gate stops above 3% and waits below 100 attempts. Real limits need an appropriate time window and uncertainty analysis.',
  }
}

export const example7 = (due, clients, rollback) => ({
  title: !due
    ? 'Keep scheduled review'
    : clients || rollback
      ? 'Retain both paths'
      : 'Review flag removal',
  check: [
    ['Review date reached', due],
    ['Dependent clients retired', !clients],
    ['Fallback no longer required', !rollback],
  ],
  note: 'A due date prompts a review. It never deletes the flag automatically.',
})

export const example8 = (broken) => {
  const all = ['Open search', 'Choose lesson', 'Read example', 'Focus return'],
    i = all.indexOf(broken)
  return {
    title: i < 0 ? 'Journey completed' : 'Blocked at ' + broken,
    log: all.slice(0, i < 0 ? 4 : i + 1).map((s, j) => s + (j === i ? ' · failed' : ' · passed')),
    note:
      i < 0
        ? 'Also check visual focus and assistive technology manually.'
        : 'The journey stops at the first failed action. Test the whole sequence again after repair.',
  }
}
