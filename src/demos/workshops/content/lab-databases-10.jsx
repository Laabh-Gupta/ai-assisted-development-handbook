// Embedded SQLite · One independent export per handbook lesson.
export const example1 = (mode, x) => {
  const type = x === 'three' ? 'text' : x === '12' ? 'integer' : 'real',
    ok = mode === 'Flexible' || type === 'integer'
  return {
    title: ok ? 'Stored as ' + type : 'Type constraint failed',
    code: 'CREATE TABLE load (bags INTEGER)' + (mode === 'Strict' ? ' STRICT' : '') + ';',
    metrics: { 'Bound text': x, Result: ok ? type : 'Rejected' },
    note: 'This model binds each sample as text. Integer affinity can convert a lossless integer representation.',
  }
}

export const example2 = (mode, gone) => {
  const next = mode === 'Ordinary' && gone ? 5 : 6
  return {
    title: 'Next automatic ID · ' + next,
    code: 'id INTEGER PRIMARY KEY' + (mode === 'Autoincrement' ? ' AUTOINCREMENT' : ''),
    tokens: [1, 2, 3, 4, ...(gone ? [] : [5])].map((x) => 'Saved ' + x),
    note: 'The historic maximum is five. AUTOINCREMENT adds bookkeeping and still permits gaps.',
  }
}

export const example3 = (a, b) => ({
  title: Number(a) + Number(b) + ' of 2 connections enforce the link',
  code: 'PRAGMA foreign_keys = ON;\nPRAGMA foreign_keys;',
  table: [
    ['Connection', 'Missing parent'],
    ['A', a ? 'Rejected' : 'May pass'],
    ['B', b ? 'Rejected' : 'May pass'],
  ],
  note: 'The simulated connections share a file but have separate settings. Configure each one before its first transaction.',
})

export const example4 = (rev, n) => {
  const win = rev > 4
  return {
    title: win ? 'Newer reading accepted' : 'Current reading kept',
    code: 'INSERT INTO meter(id, n, rev) VALUES (?, ?, ?)\nON CONFLICT(id) DO UPDATE SET n=excluded.n, rev=excluded.rev\nWHERE excluded.rev > meter.rev;',
    before: 'X · 90 · rev 4 · near gate',
    after: 'X · ' + (win ? n : 90) + ' · rev ' + (win ? rev : 4) + ' · near gate',
    note: 'The update changes only count and revision. The note remains attached to this row.',
  }
}

export const example5 = (commit, reopen) => ({
  title: commit ? 'Version 2 committed' : 'Writer A active',
  table: [
    ['Connection', 'Observation'],
    ['Reader', commit && reopen ? 'Version 2' : 'Version 1'],
    ['Writer A', commit ? 'Finished' : 'Writing'],
    ['Writer B', commit ? 'May begin' : 'Wait or busy'],
  ],
  note: 'This model uses independent connections and a read transaction started before the edit. WAL permits overlapping reads while serialising writes.',
})

export const example6 = (held, max) => ({
  title: held <= max ? 'Lock can clear in time' : 'Return busy to caller',
  bars: { 'Time until release': held, 'Allowed wait': max },
  unit: ' ms',
  code: 'PRAGMA busy_timeout = ' + max + ';',
  note: 'This is an idealised single conflict. Scheduling and busy-handler behaviour can change the observed result.',
})

export const example7 = (db, reader) => {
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

export const example8 = (style) => {
  const first = style === 'Padded' ? '2027-02-09' : '2027-2-09',
    rows = [first, '2027-10-01'].sort()
  return {
    title: 'First in text order · ' + rows[0],
    tokens: rows,
    code: 'SELECT due_date FROM loan ORDER BY due_date;',
    note: 'The example uses date-only values. Keep every part at a fixed width when relying on lexical order.',
  }
}
