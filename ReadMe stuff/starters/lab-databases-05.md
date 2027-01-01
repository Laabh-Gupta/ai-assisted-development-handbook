[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# Transactions and concurrency

## Contents

[Partial rollback with savepoints](#partial-rollback-with-savepoints) · [Row locks for scarce inventory](#row-locks-for-scarce-inventory) · [Skipping locked jobs in a work queue](#skipping-locked-jobs-in-a-work-queue) · [Statement snapshots and repeatable reads](#statement-snapshots-and-repeatable-reads) · [Consistent lock acquisition order](#consistent-lock-acquisition-order) · [Atomic increments under concurrency](#atomic-increments-under-concurrency) · [Retrying a serialisation failure](#retrying-a-serialisation-failure) · [Lock waits versus statement timeouts](#lock-waits-versus-statement-timeouts)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Partial rollback with savepoints

<!-- entry: partial-rollback-with-savepoints -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node partial-rollback-with-savepoints.mjs
```

**File** · `partial-rollback-with-savepoints.mjs`

```js
// Partial rollback with savepoints
const preview = (point, valid) => ({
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

const result = preview(
  true, // Savepoint
  false, // Description valid
)
console.log(result)
```

**Apply** · Simulate a bad description and compare a savepoint recovery with a full rollback. Create the savepoint before optional work, roll back to it after a recoverable failure and release it when no longer needed. The outer commit still decides durability.

[Lesson](../guides/lab-databases.md#partial-rollback-with-savepoints) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/partial-rollback-with-savepoints) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/partial-rollback-with-savepoints/SKILL.md) · [↑ Contents](#contents)

## Row locks for scarce inventory

<!-- entry: row-locks-for-scarce-inventory -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node row-locks-for-scarce-inventory.mjs
```

**File** · `row-locks-for-scarce-inventory.mjs`

```js
// Row locks for scarce inventory
const preview = (stock, want) => {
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

const result = preview(
  3, // In stock · 1–8
  2, // First picker wants · 1–5
)
console.log(result)
```

**Apply** · Change the quantity on the shelf and the first request. See what the second picker receives. Use SELECT FOR UPDATE inside a short transaction, recheck the available quantity after waiting and commit promptly. Consider a conditional update for a simple decrement.

[Lesson](../guides/lab-databases.md#row-locks-for-scarce-inventory) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/row-locks-for-scarce-inventory) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/row-locks-for-scarce-inventory/SKILL.md) · [↑ Contents](#contents)

## Skipping locked jobs in a work queue

<!-- entry: skipping-locked-jobs-in-a-work-queue -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node skipping-locked-jobs-in-a-work-queue.mjs
```

**File** · `skipping-locked-jobs-in-a-work-queue.mjs`

```js
// Skipping locked jobs in a work queue
const preview = (skip, n) => ({
  title: !skip ? 'Wait for ticket 101' : n === 4 ? 'No free ticket' : 'Claim ticket ' + (101 + n),
  tokens: [101, 102, 103, 104].map((id, i) => id + (i < n ? ' · locked' : ' · ready')),
  code:
    'SELECT id FROM jobs WHERE ready ORDER BY id LIMIT 1 FOR UPDATE' + (skip ? ' SKIP LOCKED' : ''),
  note: 'This queue can process later tickets first. Update the chosen row before committing the claim.',
})

const result = preview(
  true, // Skip locked
  2, // Busy tickets · 1–4
)
console.log(result)
```

**Apply** · Switch the lock policy and increase the number of occupied tickets. Select and claim work within one transaction using a stable order and FOR UPDATE SKIP LOCKED. Track skipped or abandoned work and avoid using this view for complete reports.

[Lesson](../guides/lab-databases.md#skipping-locked-jobs-in-a-work-queue) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/skipping-locked-jobs-in-a-work-queue) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/skipping-locked-jobs-in-a-work-queue/SKILL.md) · [↑ Contents](#contents)

## Statement snapshots and repeatable reads

<!-- entry: statement-snapshots-and-repeatable-reads -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node statement-snapshots-and-repeatable-reads.mjs
```

**File** · `statement-snapshots-and-repeatable-reads.mjs`

```js
// Statement snapshots and repeatable reads
const preview = (iso, n) => ({
  title: iso + ' · two reads',
  log: [
    'A sees 12 parcels',
    'B commits ' + n + ' new parcels',
    'A sees ' + (iso === 'Read committed' ? 12 + n : 12) + ' parcels',
  ],
  code: 'BEGIN ISOLATION LEVEL ' + iso.toUpperCase() + ';',
  note: 'This read-only PostgreSQL example begins with a completed first query in A. The second session commits before A reads again.',
})

const result = preview(
  "Read committed", // Isolation · Read committed / Repeatable read
  5, // Committed rows · 1–12
)
console.log(result)
```

**Apply** · Switch the isolation level and vary how many rows another session commits. Choose the isolation level before the first query. Keep snapshot-based reports bounded in time and handle any required retries for conflicting writes.

[Lesson](../guides/lab-databases.md#statement-snapshots-and-repeatable-reads) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/statement-snapshots-and-repeatable-reads) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/statement-snapshots-and-repeatable-reads/SKILL.md) · [↑ Contents](#contents)

## Consistent lock acquisition order

<!-- entry: consistent-lock-acquisition-order -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node consistent-lock-acquisition-order.mjs
```

**File** · `consistent-lock-acquisition-order.mjs`

```js
// Consistent lock acquisition order
const preview = (order) => {
  const cycle = order === '2 then 1'
  return {
    title: cycle ? 'Circular wait possible' : 'One queue for room 1',
    log: cycle
      ? ['A locks room 1', 'B locks room 2', 'A waits for B', 'B waits for A']
      : ['A locks room 1', 'B waits for room 1', 'A locks room 2 and commits', 'B can proceed'],
    note: 'Both editors need the two rooms. Consistent ordering removes this two-row cycle. Other sources of contention still need handling.',
  }
}

const result = preview(
  "2 then 1", // Editor B order · 2 then 1 / 1 then 2
)
console.log(result)
```

**Apply** · Switch the second editor’s lock order and inspect who waits for whom. Sort the relevant keys before acquiring locks in every write path. Keep transactions short and handle a database-selected deadlock victim with a bounded full retry where safe.

[Lesson](../guides/lab-databases.md#consistent-lock-acquisition-order) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/consistent-lock-acquisition-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/consistent-lock-acquisition-order/SKILL.md) · [↑ Contents](#contents)

## Atomic increments under concurrency

<!-- entry: atomic-increments-under-concurrency -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node atomic-increments-under-concurrency.mjs
```

**File** · `atomic-increments-under-concurrency.mjs`

```js
// Atomic increments under concurrency
const preview = (a, b) => ({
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

const result = preview(
  3, // Door A · 1–9
  5, // Door B · 1–9
)
console.log(result)
```

**Apply** · Change the arrivals at each door and compare stale replacement with a database increment. Use a single UPDATE setting the column to its current value plus a bound delta. Account for retry semantics when processing the same operation twice.

[Lesson](../guides/lab-databases.md#atomic-increments-under-concurrency) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/atomic-increments-under-concurrency) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/atomic-increments-under-concurrency/SKILL.md) · [↑ Contents](#contents)

## Retrying a serialisation failure

<!-- entry: retrying-a-serialisation-failure -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node retrying-a-serialisation-failure.mjs
```

**File** · `retrying-a-serialisation-failure.mjs`

```js
// Retrying a serialisation failure
const preview = (n, check) => {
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

const result = preview(
  2, // On duty · 2–6
  true, // Recheck on retry
)
console.log(result)
```

**Apply** · Change the on-duty count and compare a fresh decision with reusing the prior approval. Retry the complete transaction for recognised transient serialisation errors using bounded attempts. Re-read current state and keep irreversible external actions outside the retry loop.

[Lesson](../guides/lab-databases.md#retrying-a-serialisation-failure) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/retrying-a-serialisation-failure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/retrying-a-serialisation-failure/SKILL.md) · [↑ Contents](#contents)

## Lock waits versus statement timeouts

<!-- entry: lock-waits-versus-statement-timeouts -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node lock-waits-versus-statement-timeouts.mjs
```

**File** · `lock-waits-versus-statement-timeouts.mjs`

```js
// Lock waits versus statement timeouts
const preview = (wait, run) => ({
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

const result = preview(
  125, // Wait · 25–425ms
  525, // Execution · 25–725ms
)
console.log(result)
```

**Apply** · Change the waiting time and work time to trigger each timeout or a successful update. Use transaction-local settings when supported and keep the lock limit shorter than the overall deadline where useful. Handle the resulting failed transaction correctly.

[Lesson](../guides/lab-databases.md#lock-waits-versus-statement-timeouts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/lock-waits-versus-statement-timeouts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/lock-waits-versus-statement-timeouts/SKILL.md) · [↑ Contents](#contents)
