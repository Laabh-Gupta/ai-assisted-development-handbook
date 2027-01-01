// Relational queries · One independent export per handbook lesson.
export const example1 = (n) => ({
  title: n + 1 + ' matching recordings',
  code: 'SELECT a.name, t.title FROM artist a\nJOIN track t ON t.artist_id = a.id',
  table: [
    ['Artist', 'Track'],
    ['Rae', 'Birdsong'],
    ...Array.from({ length: n }, (_, i) => ['Juno', 'Study ' + (i + 1)]),
  ],
  note: 'The source has two artists. The result describes recordings, so Juno appears once per matching track.',
})

export const example2 = (where, n) => {
  const on = where === 'ON'
  return {
    title: on ? 'Both branches retained' : 'West disappears',
    code:
      'SELECT b.name, COUNT(l.id) FROM branch b\nLEFT JOIN loan l ON l.branch_id=b.id\n' +
      (on ? 'AND' : 'WHERE') +
      ' l.is_open\nGROUP BY b.id, b.name',
    table: [['Branch', 'Open loans'], ['East', n], ...(on ? [['West', 0]] : [])],
    note: 'West has no open loan. The ON condition limits matching children, while WHERE removes nonmatching rows from the final result.',
  }
}

export const example3 = (count, other) => {
  const valid = [count && 'Sami', other && 'Bea'].filter(Boolean)
  return {
    title: valid.length + (valid.length === 1 ? ' eligible member' : ' eligible members'),
    code: 'SELECT m.name FROM member m WHERE EXISTS\n(SELECT 1 FROM visit v WHERE v.member_id = m.id)',
    bars: { 'Joined rows': count + Number(other), 'EXISTS rows': valid.length },
    tokens: valid.length ? valid : ['No members'],
    note: 'The subquery asks whether a visit exists for each member. The outer result keeps one row per member.',
  }
}

export const example4 = (missing, third) => {
  const free = third ? '2' : '2, 3'
  return {
    title: 'Available cameras · ' + free,
    code: 'SELECT id FROM camera c WHERE NOT EXISTS\n(SELECT 1 FROM loan l WHERE l.camera_id = c.id)',
    table: [
      ['Predicate', 'Returned IDs'],
      ['NOT IN', missing ? 'No rows' : free],
      ['NOT EXISTS', free],
    ],
    note: 'The camera IDs are non-null. An unknown loan ID cannot equal them, but it can make NOT IN evaluate to unknown.',
  }
}

export const example5 = (boss, keep) => ({
  title: 'Crew directory · ' + (keep ? 3 : 2) + ' rows',
  code:
    'SELECT e.name, m.name AS lead\nFROM crew e ' +
    (keep ? 'LEFT JOIN' : 'JOIN') +
    ' crew m ON e.lead_id = m.id',
  table: [['Member', 'Lead'], ...(keep ? [['Uma', '—']] : []), ['Ri', 'Uma'], ['Kai', boss]],
  note: 'The aliases describe two roles in one table. A top-level employee has no matching manager row.',
})

export const example6 = (rooms, days) => ({
  title: rooms * days + ' room-day pairs',
  code: 'SELECT d.day, r.name FROM days d CROSS JOIN rooms r',
  tokens: Array.from({ length: days }, (_, d) =>
    Array.from({ length: rooms }, (_, r) => 'D' + (d + 1) + ' / R' + (r + 1)),
  ).flat(),
  note: 'The output size is the product of both inputs. A large accidental cross join can grow quickly.',
})

export const example7 = (b, d) => {
  const rows = [
    ['A', 'Matched'],
    ['B', b ? 'Matched' : 'Missing scan'],
    ['C', 'Matched'],
    ...(d ? [['D', 'Unexpected box']] : []),
  ]
  return {
    title: rows.filter((x) => x[1] !== 'Matched').length + ' discrepancies',
    code: 'SELECT COALESCE(m.id,s.id) AS box, m.id, s.id\nFROM manifest m FULL JOIN scan s ON s.id=m.id',
    table: [['Box', 'Reconciliation'], ...rows],
    note: 'The manifest lists A, B and C. Preserving records from either input reveals extras as well as omissions.',
  }
}

export const example8 = (start, depth) => {
  const kids = { Edition: ['Features', 'Ads'], Features: ['Travel', 'Music'], Ads: ['Back cover'] }
  const show = (k, n) => [
      '  '.repeat(n) + k,
      ...(n < depth ? (kids[k] || []).flatMap((x) => show(x, n + 1)) : []),
    ],
    tree = show(start, 0)
  return {
    title: tree.length + ' nodes including root',
    tree: tree.join('\n'),
    code: 'WITH RECURSIVE sub AS (\n  SELECT id, 0 AS depth FROM folder WHERE id=$1\n  UNION ALL\n  SELECT f.id, sub.depth+1 FROM folder f JOIN sub ON f.parent_id=sub.id WHERE sub.depth<$2\n) SELECT * FROM sub',
    note: 'The sample is an acyclic tree. Bind the starting ID and maximum depth. Add explicit ordering for a production tree view.',
  }
}
