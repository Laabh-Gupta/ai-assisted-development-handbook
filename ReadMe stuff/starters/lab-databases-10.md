[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# Embedded SQLite

## Contents

[SQLite type affinity and strict tables](#sqlite-type-affinity-and-strict-tables) · [SQLite row IDs and automatic numbering](#sqlite-row-ids-and-automatic-numbering) · [Enabling SQLite foreign-key checks per connection](#enabling-sqlite-foreign-key-checks-per-connection) · [Targeted SQLite upserts](#targeted-sqlite-upserts) · [SQLite WAL readers and writers](#sqlite-wal-readers-and-writers) · [SQLite busy timeouts](#sqlite-busy-timeouts) · [Scope of an in-memory SQLite database](#scope-of-an-in-memory-sqlite-database) · [SQLite date storage conventions](#sqlite-date-storage-conventions)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## SQLite type affinity and strict tables

<!-- entry: sqlite-type-affinity-and-strict-tables -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sqlite-type-affinity-and-strict-tables.mjs
```

**File** · `sqlite-type-affinity-and-strict-tables.mjs`

```js
// SQLite type affinity and strict tables
const preview = (mode, x) => {
  const type = x === 'three' ? 'text' : x === '12' ? 'integer' : 'real',
    ok = mode === 'Flexible' || type === 'integer'
  return {
    title: ok ? 'Stored as ' + type : 'Type constraint failed',
    code: 'CREATE TABLE load (bags INTEGER)' + (mode === 'Strict' ? ' STRICT' : '') + ';',
    metrics: { 'Bound text': x, Result: ok ? type : 'Rejected' },
    note: 'This model binds each sample as text. Integer affinity can convert a lossless integer representation.',
  }
}

const result = preview(
  "Flexible", // Mode · Flexible / Strict
  "three", // Input · three / 12 / 2.5
)
console.log(result)
```

**Apply** · Try a numeric string, a fractional number and a word in both table modes. Choose STRICT tables when the runtime supports them and the application needs stronger type checks. Inspect typeof on representative imported values and validate business limits separately.

[Lesson](../guides/lab-databases.md#sqlite-type-affinity-and-strict-tables) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-type-affinity-and-strict-tables) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-type-affinity-and-strict-tables/SKILL.md) · [↑ Contents](#contents)

## SQLite row IDs and automatic numbering

<!-- entry: sqlite-row-ids-and-automatic-numbering -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sqlite-row-ids-and-automatic-numbering.mjs
```

**File** · `sqlite-row-ids-and-automatic-numbering.mjs`

```js
// SQLite row IDs and automatic numbering
const preview = (mode, gone) => {
  const next = mode === 'Ordinary' && gone ? 5 : 6
  return {
    title: 'Next automatic ID · ' + next,
    code: 'id INTEGER PRIMARY KEY' + (mode === 'Autoincrement' ? ' AUTOINCREMENT' : ''),
    tokens: [1, 2, 3, 4, ...(gone ? [] : [5])].map((x) => 'Saved ' + x),
    note: 'The historic maximum is five. AUTOINCREMENT adds bookkeeping and still permits gaps.',
  }
}

const result = preview(
  "Ordinary", // Allocation · Ordinary / Autoincrement
  true, // Highest row removed
)
console.log(result)
```

**Apply** · Compare ordinary allocation with AUTOINCREMENT and restore the highest row. Use AUTOINCREMENT only if previously committed row IDs must never be reused under automatic allocation. Do not rely on either approach for gap-free numbering.

[Lesson](../guides/lab-databases.md#sqlite-row-ids-and-automatic-numbering) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-row-ids-and-automatic-numbering) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-row-ids-and-automatic-numbering/SKILL.md) · [↑ Contents](#contents)

## Enabling SQLite foreign-key checks per connection

<!-- entry: enabling-sqlite-foreign-key-checks-per-connection -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node enabling-sqlite-foreign-key-checks-per-connection.mjs
```

**File** · `enabling-sqlite-foreign-key-checks-per-connection.mjs`

```js
// Enabling SQLite foreign-key checks per connection
const preview = (a, b) => ({
  title: Number(a) + Number(b) + ' of 2 connections enforce the link',
  code: 'PRAGMA foreign_keys = ON;\nPRAGMA foreign_keys;',
  table: [
    ['Connection', 'Missing parent'],
    ['A', a ? 'Rejected' : 'May pass'],
    ['B', b ? 'Rejected' : 'May pass'],
  ],
  note: 'The simulated connections share a file but have separate settings. Configure each one before its first transaction.',
})

const result = preview(
  true, // Window A
  false, // Window B
)
console.log(result)
```

**Apply** · Change enforcement in each window and compare what happens to the same invalid reference. Enable foreign_keys immediately after opening each supported connection and read the setting back before starting a transaction. Check existing data separately with foreign_key_check.

[Lesson](../guides/lab-databases.md#enabling-sqlite-foreign-key-checks-per-connection) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/enabling-sqlite-foreign-key-checks-per-connection) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/enabling-sqlite-foreign-key-checks-per-connection/SKILL.md) · [↑ Contents](#contents)

## Targeted SQLite upserts

<!-- entry: targeted-sqlite-upserts -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node targeted-sqlite-upserts.mjs
```

**File** · `targeted-sqlite-upserts.mjs`

```js
// Targeted SQLite upserts
const preview = (rev, n) => {
  const win = rev > 4
  return {
    title: win ? 'Newer reading accepted' : 'Current reading kept',
    code: 'INSERT INTO meter(id, n, rev) VALUES (?, ?, ?)\nON CONFLICT(id) DO UPDATE SET n=excluded.n, rev=excluded.rev\nWHERE excluded.rev > meter.rev;',
    before: 'X · 90 · rev 4 · near gate',
    after: 'X · ' + (win ? n : 90) + ' · rev ' + (win ? rev : 4) + ' · near gate',
    note: 'The update changes only count and revision. The note remains attached to this row.',
  }
}

const result = preview(
  5, // Incoming revision · 2–8
  110, // Incoming count · 60–140
)
console.log(result)
```

**Apply** · Change the incoming revision and inspect whether the existing total is updated. Specify the conflict target and assign only intended fields from excluded. Include a version condition when old updates must not replace newer values.

[Lesson](../guides/lab-databases.md#targeted-sqlite-upserts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/targeted-sqlite-upserts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/targeted-sqlite-upserts/SKILL.md) · [↑ Contents](#contents)

## SQLite WAL readers and writers

<!-- entry: sqlite-wal-readers-and-writers -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sqlite-wal-readers-and-writers.mjs
```

**File** · `sqlite-wal-readers-and-writers.mjs`

```js
// SQLite WAL readers and writers
const preview = (commit, reopen) => ({
  title: commit ? 'Version 2 committed' : 'Writer A active',
  table: [
    ['Connection', 'Observation'],
    ['Reader', commit && reopen ? 'Version 2' : 'Version 1'],
    ['Writer A', commit ? 'Finished' : 'Writing'],
    ['Writer B', commit ? 'May begin' : 'Wait or busy'],
  ],
  note: 'This model uses independent connections and a read transaction started before the edit. WAL permits overlapping reads while serialising writes.',
})

const result = preview(
  false, // First write committed
  false, // Reopen reader
)
console.log(result)
```

**Apply** · Finish the first write and reopen the reader to see when new data becomes visible. Enable WAL only on suitable storage. Keep write transactions short and monitor checkpoint progress when a long-lived reader retains old pages.

[Lesson](../guides/lab-databases.md#sqlite-wal-readers-and-writers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-wal-readers-and-writers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-wal-readers-and-writers/SKILL.md) · [↑ Contents](#contents)

## SQLite busy timeouts

<!-- entry: sqlite-busy-timeouts -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sqlite-busy-timeouts.mjs
```

**File** · `sqlite-busy-timeouts.mjs`

```js
// SQLite busy timeouts
const preview = (held, max) => ({
  title: held <= max ? 'Lock can clear in time' : 'Return busy to caller',
  bars: { 'Time until release': held, 'Allowed wait': max },
  unit: ' ms',
  code: 'PRAGMA busy_timeout = ' + max + ';',
  note: 'This is an idealised single conflict. Scheduling and busy-handler behaviour can change the observed result.',
})

const result = preview(
  350, // Lock held · 0–800ms
  200, // Wait budget · 0–900ms
)
console.log(result)
```

**Apply** · Change the remaining lock time and the allowed wait. Compare the simplified outcome. Set a busy timeout per connection that fits the caller’s deadline. Handle SQLITE_BUSY explicitly and keep transactions short. A busy handler may be bypassed in some conflicts.

[Lesson](../guides/lab-databases.md#sqlite-busy-timeouts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-busy-timeouts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-busy-timeouts/SKILL.md) · [↑ Contents](#contents)

## Scope of an in-memory SQLite database

<!-- entry: scope-of-an-in-memory-sqlite-database -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node scope-of-an-in-memory-sqlite-database.mjs
```

**File** · `scope-of-an-in-memory-sqlite-database.mjs`

```js
// Scope of an in-memory SQLite database
const preview = (db, reader) => {
  const found = db === 'Test file' || reader === 'Same connection'
  return {
    title: found ? 'Product table visible' : 'No such table',
    trail: [
      db === 'Memory' ? ':memory:' : 'fixture.db',
      'Create and commit',
      reader,
      found ? 'Read product' : 'Empty database',
    ],
    note: 'This compares plain :memory: with two connections to one temporary test file. Named shared-memory configurations have different rules.',
  }
}

const result = preview(
  "Memory", // Database · Memory / Test file
  "New connection", // Reader · New connection / Same connection
)
console.log(result)
```

**Apply** · Switch the reader between the original connection and a fresh one. Compare an in-memory database with a shared test file. Reuse the same in-memory connection for one isolated test or create a dedicated temporary database file for tests requiring several connections. Close resources deliberately.

[Lesson](../guides/lab-databases.md#scope-of-an-in-memory-sqlite-database) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scope-of-an-in-memory-sqlite-database) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scope-of-an-in-memory-sqlite-database/SKILL.md) · [↑ Contents](#contents)

## SQLite date storage conventions

<!-- entry: sqlite-date-storage-conventions -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sqlite-date-storage-conventions.mjs
```

**File** · `sqlite-date-storage-conventions.mjs`

```js
// SQLite date storage conventions
const preview = (style) => {
  const first = style === 'Padded' ? '2027-02-09' : '2027-2-09',
    rows = [first, '2027-10-01'].sort()
  return {
    title: 'First in text order · ' + rows[0],
    tokens: rows,
    code: 'SELECT due_date FROM loan ORDER BY due_date;',
    note: 'The example uses date-only values. Keep every part at a fixed width when relying on lexical order.',
  }
}

const result = preview(
  "Unpadded", // Month format · Unpadded / Padded
)
console.log(result)
```

**Apply** · Switch between padded and unpadded text and inspect which date sorts first. Choose fixed-width UTC strings or a documented integer epoch unit for a column. Use the corresponding date functions and test chronological ordering across months.

[Lesson](../guides/lab-databases.md#sqlite-date-storage-conventions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-date-storage-conventions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-date-storage-conventions/SKILL.md) · [↑ Contents](#contents)
