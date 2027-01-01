// Transactions and concurrency · One independent export per handbook lesson.
export const example1 = (point, valid) => ({
  title: valid
    ? 'Both records committed'
    : point
      ? 'Programme committed alone'
      : 'Entire import rolled back',
  log: [
    'Begin',
    'Insert programme',
    ...(point ? ['Savepoint poster'] : []),
    valid ? 'Insert description' : 'Description failed',
    ...(!valid && point ? ['Rollback to poster'] : []),
    valid || point ? 'Commit' : 'Rollback',
  ],
  code: 'SAVEPOINT poster;\n-- On recoverable failure\nROLLBACK TO SAVEPOINT poster;',
  note: 'A savepoint belongs to the current transaction. Required companion writes still need all-or-nothing handling.',
})

export const example2 = (stock, want) => {
  const first = stock >= want ? want : 0,
    second = stock - first >= 2 ? 2 : 0
  return {
    title: stock - first - second + ' remaining after both picks',
    code: 'SELECT available FROM stock WHERE sku = $1 FOR UPDATE',
    log: [
      'A locks ' + stock,
      'A takes ' + first + ' and commits',
      'B reads ' + (stock - first) + ' after waiting',
      'B takes ' + second,
    ],
    note: 'B asks for two. Each request takes its full quantity or none. The lock protects the decision until commit.',
  }
}

export const example3 = (skip, n) => ({
  title: !skip ? 'Wait for ticket 101' : n === 4 ? 'No free ticket' : 'Claim ticket ' + (101 + n),
  tokens: [101, 102, 103, 104].map((id, i) => id + (i < n ? ' · locked' : ' · ready')),
  code:
    'SELECT id FROM jobs WHERE ready ORDER BY id LIMIT 1 FOR UPDATE' + (skip ? ' SKIP LOCKED' : ''),
  note: 'This queue can process later tickets first. Update the chosen row before committing the claim.',
})

export const example4 = (iso, n) => ({
  title: iso + ' · two reads',
  log: [
    'A sees 12 parcels',
    'B commits ' + n + ' new parcels',
    'A sees ' + (iso === 'Read committed' ? 12 + n : 12) + ' parcels',
  ],
  code: 'BEGIN ISOLATION LEVEL ' + iso.toUpperCase() + ';',
  note: 'This read-only PostgreSQL example begins with a completed first query in A. The second session commits before A reads again.',
})

export const example5 = (order) => {
  const cycle = order === '2 then 1'
  return {
    title: cycle ? 'Circular wait possible' : 'One queue for room 1',
    log: cycle
      ? ['A locks room 1', 'B locks room 2', 'A waits for B', 'B waits for A']
      : ['A locks room 1', 'B waits for room 1', 'A locks room 2 and commits', 'B can proceed'],
    note: 'Both editors need the two rooms. Consistent ordering removes this two-row cycle. Other sources of contention still need handling.',
  }
}

export const example6 = (a, b) => ({
  title: 'Expected visitors · ' + (50 + a + b),
  table: [
    ['Strategy', 'After A', 'After B'],
    ['Both read 50', 50 + a, 50 + b],
    ['Relative updates', 50 + a, 50 + a + b],
  ],
  code: 'UPDATE hall SET visitors = visitors + $1 WHERE id = $2 RETURNING visitors',
  note:
    'Both stale callers read 50 before either writes. The final replacement loses door A’s ' +
    a +
    ' visitors.',
})

export const example7 = (n, check) => {
  const now = n - 1,
    allow = !check || now > 1
  return {
    title: allow ? 'Second release proceeds' : 'Keep final staff member',
    log: [
      'Initial count ' + n,
      'First release commits',
      'Second transaction retries',
      check ? 'Read current count ' + now : 'Reuse old approval',
    ],
    metrics: { Remaining: now - Number(allow) },
    note: 'This models a serialisation failure returned to the second caller. Fresh reads are part of the recovery.',
  }
}

export const example8 = (wait, run) => ({
  title:
    wait > 200
      ? 'Lock wait timed out'
      : wait + run > 600
        ? 'Statement timed out'
        : 'Update completed',
  bars: {
    'Requested lock wait': wait,
    'Requested execution': run,
    'Combined duration': wait + run,
  },
  unit: ' ms',
  code: "SET LOCAL lock_timeout = '200ms';\nSET LOCAL statement_timeout = '600ms';",
  note: 'These bars show the requested times before limits apply. The statement deadline includes waiting as well as execution.',
})
