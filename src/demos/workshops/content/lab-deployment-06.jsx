// CI job design · One independent export per handbook lesson.
export const example1 = (mac, skip) => {
  const rows = ['Linux', 'Windows', ...(mac ? ['macOS'] : [])]
    .flatMap((os) => ['Previous', 'Current'].map((v) => [os, v]))
    .filter(([os, v]) => !(skip && os === 'Windows' && v === 'Previous'))
  return {
    title: rows.length + ' test jobs',
    table: [['Platform', 'Runtime'], ...rows],
    note: 'The runtime versions are illustrative support lines. Coverage changes whenever a combination is excluded.',
  }
}

export const example2 = (b, p) => ({
  title: 4 + (p ? Math.max(4, b) : 4 + b) + ' minutes to report',
  table: [
    ['Job', 'Start', 'End'],
    ['Build', 0, 3],
    ['Unit', 3, 7],
    ['Browser', p ? 3 : 7, (p ? 3 : 7) + b],
    ['Report', 3 + (p ? Math.max(4, b) : 4 + b), 4 + (p ? Math.max(4, b) : 4 + b)],
  ],
  metrics: { 'Runner minutes': 8 + b },
  note: 'The two suites are independent after the build. This ideal schedule assumes enough runners and no queue time.',
})

export const example3 = (r, os, v) => {
  const key = os + '-' + v + '-lock' + r
  return {
    title: key === 'Linux-A-lock7' ? 'Exact cache hit' : 'Exact key missed',
    before: 'Linux-A-lock7',
    after: key,
    steps: [
      key === 'Linux-A-lock7' ? 'Restore package data' : 'Start with empty data',
      'Run the locked installation',
      'Verify the build',
    ],
    note: 'This illustration omits fallback keys. A restored cache should only make rebuilding faster.',
  }
}

export const example4 = (a) => ({
  title:
    a === 'Current run'
      ? 'Ready to test run 42'
      : a === 'Previous run'
        ? 'Wrong build identity'
        : 'No build in test workspace',
  trail: [
    'Build site-42',
    a === 'Not transferred' ? 'No upload' : 'Artifact store',
    a === 'Current run' ? 'Fetch site-42' : a === 'Previous run' ? 'Fetch site-41' : 'Empty runner',
  ],
  check: [
    ['Build present', a !== 'Not transferred'],
    ['Matches expected run', a === 'Current run'],
  ],
  note: 'An artifact identifies an output to reuse. Rebuilding inside the test job could produce a different result.',
})

export const example5 = (scope, b) => {
  const group = (x) => (scope === 'All previews' ? 'preview' : 'preview-' + x),
    replace = group('river') === group(b)
  return {
    title: replace ? 'Earlier river preview cancelled' : 'Independent previews',
    table: [
      ['Run', 'Concurrency group'],
      ['Existing', group('river')],
      ['Incoming', group(b)],
    ],
    note: 'The sample enables cancellation for disposable previews. Shared deployments and data changes need their own completion policy.',
  }
}

export const example6 = (fast, bug) => ({
  title: fast
    ? 'One failure observed'
    : bug
      ? 'Two failures observed'
      : 'One failure after full run',
  table: [
    ['Platform', 'Outcome'],
    ['Linux', 'Failed'],
    ['Windows', fast ? 'Cancelled' : bug ? 'Failed' : 'Passed'],
    ['macOS', fast ? 'Cancelled' : 'Passed'],
  ],
  note: 'The example assumes cancellation reaches both other jobs before completion. Actual timing can leave some siblings already finished.',
})

export const example7 = (d, pub) => {
  const x = pub ? String(d === 'Docs changed') : ''
  return {
    title: !pub ? 'Missing output mapping' : x === 'true' ? 'Build preview' : 'Skip preview',
    code: "needs.detect.outputs.docs == 'true'",
    trail: ['Detect changes', pub ? 'Output “' + x + '”' : 'No output', 'Explicit comparison'],
    note: 'A separate validation step in this design flags an absent output. Both true and false arrive as strings.',
  }
}

export const example8 = (n) => {
  const time = Math.min(n, 10),
    remaining = 10 - time
  return {
    title: remaining + ' minutes remain for diagnostics',
    slices: { Setup: 2, Test: time, Remaining: remaining },
    unit: ' min',
    check: [['Room for two-minute log collection', remaining >= 2]],
    note: 'This assumes immediate cancellation and a diagnostic step that is allowed to run after failure. A hard job timeout can still prevent collection.',
  }
}
