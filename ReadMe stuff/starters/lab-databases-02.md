[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# Relational queries

## Contents

[Matching rows with an inner join](#matching-rows-with-an-inner-join) · [Preserving rows in a filtered outer join](#preserving-rows-in-a-filtered-outer-join) · [Membership checks with EXISTS](#membership-checks-with-exists) · [Finding absent relationships with NOT EXISTS](#finding-absent-relationships-with-not-exists) · [Self joins for reporting lines](#self-joins-for-reporting-lines) · [Cross joins for a complete planning grid](#cross-joins-for-a-complete-planning-grid) · [Full joins for two-sided reconciliation](#full-joins-for-two-sided-reconciliation) · [Recursive queries for folder descendants](#recursive-queries-for-folder-descendants)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Matching rows with an inner join

<!-- entry: matching-rows-with-an-inner-join -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node matching-rows-with-an-inner-join.mjs
```

**File** · `matching-rows-with-an-inner-join.mjs`

```js
// Matching rows with an inner join
const preview = (n) => ({
  title: n + 1 + ' matching recordings',
  code: 'SELECT a.name, t.title FROM artist a\nJOIN track t ON t.artist_id = a.id',
  table: [
    ['Artist', 'Track'],
    ['Rae', 'Birdsong'],
    ...Array.from({ length: n }, (_, i) => ['Juno', 'Study ' + (i + 1)]),
  ],
  note: 'The source has two artists. The result describes recordings, so Juno appears once per matching track.',
})

const result = preview(
  2, // Juno tracks · 0–4
)
console.log(result)
```

**Apply** · Add or remove a track for Juno and compare the returned rows with the performer count. Join on the intended keys and check the cardinality on both sides. State what a result row represents before counting or summing anything.

[Lesson](../guides/lab-databases.md#matching-rows-with-an-inner-join) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-rows-with-an-inner-join) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-rows-with-an-inner-join/SKILL.md) · [↑ Contents](#contents)

## Preserving rows in a filtered outer join

<!-- entry: preserving-rows-in-a-filtered-outer-join -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node preserving-rows-in-a-filtered-outer-join.mjs
```

**File** · `preserving-rows-in-a-filtered-outer-join.mjs`

```js
// Preserving rows in a filtered outer join
const preview = (where, n) => {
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

const result = preview(
  "ON", // Filter in · ON / WHERE
  2, // East open · 1–6
)
console.log(result)
```

**Apply** · Move the condition between ON and WHERE. Inspect what happens to West. Apply optional-child predicates in the join condition. Count a non-null child identifier when a parent with no matching children should report zero.

[Lesson](../guides/lab-databases.md#preserving-rows-in-a-filtered-outer-join) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-rows-in-a-filtered-outer-join) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-rows-in-a-filtered-outer-join/SKILL.md) · [↑ Contents](#contents)

## Membership checks with EXISTS

<!-- entry: membership-checks-with-exists -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node membership-checks-with-exists.mjs
```

**File** · `membership-checks-with-exists.mjs`

```js
// Membership checks with EXISTS
const preview = (count, other) => {
  const valid = [count && 'Sami', other && 'Bea'].filter(Boolean)
  return {
    title: valid.length + (valid.length === 1 ? ' eligible member' : ' eligible members'),
    code: 'SELECT m.name FROM member m WHERE EXISTS\n(SELECT 1 FROM visit v WHERE v.member_id = m.id)',
    bars: { 'Joined rows': count + Number(other), 'EXISTS rows': valid.length },
    tokens: valid.length ? valid : ['No members'],
    note: 'The subquery asks whether a visit exists for each member. The outer result keeps one row per member.',
  }
}

const result = preview(
  3, // Sami visits · 0–6
  true, // Bea visited
)
console.log(result)
```

**Apply** · Increase the number of visits by one member and compare join rows with qualifying members. Use a correlated EXISTS subquery on the parent key. Ensure the subquery matches that parent and includes all conditions required by the business question.

[Lesson](../guides/lab-databases.md#membership-checks-with-exists) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/membership-checks-with-exists) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/membership-checks-with-exists/SKILL.md) · [↑ Contents](#contents)

## Finding absent relationships with NOT EXISTS

<!-- entry: finding-absent-relationships-with-not-exists -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node finding-absent-relationships-with-not-exists.mjs
```

**File** · `finding-absent-relationships-with-not-exists.mjs`

```js
// Finding absent relationships with NOT EXISTS
const preview = (missing, third) => {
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

const result = preview(
  true, // Unassigned loan
  false, // Camera three borrowed
)
console.log(result)
```

**Apply** · Toggle the unassigned loan and compare the two predicates. Use a correlated NOT EXISTS predicate for missing relationships. Include a fixture with an unassigned child and a nonmatching parent to confirm the intended treatment.

[Lesson](../guides/lab-databases.md#finding-absent-relationships-with-not-exists) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-absent-relationships-with-not-exists) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-absent-relationships-with-not-exists/SKILL.md) · [↑ Contents](#contents)

## Self joins for reporting lines

<!-- entry: self-joins-for-reporting-lines -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node self-joins-for-reporting-lines.mjs
```

**File** · `self-joins-for-reporting-lines.mjs`

```js
// Self joins for reporting lines
const preview = (boss, keep) => ({
  title: 'Crew directory · ' + (keep ? 3 : 2) + ' rows',
  code:
    'SELECT e.name, m.name AS lead\nFROM crew e ' +
    (keep ? 'LEFT JOIN' : 'JOIN') +
    ' crew m ON e.lead_id = m.id',
  table: [['Member', 'Lead'], ...(keep ? [['Uma', '—']] : []), ['Ri', 'Uma'], ['Kai', boss]],
  note: 'The aliases describe two roles in one table. A top-level employee has no matching manager row.',
})

const result = preview(
  "Ri", // Stagehand reports to · Ri / Uma
  true, // Keep top lead
)
console.log(result)
```

**Apply** · Move a stagehand between leads and include or exclude the person at the top. Alias the table according to each role. Use a left join when top-level members with no manager should still appear.

[Lesson](../guides/lab-databases.md#self-joins-for-reporting-lines) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/self-joins-for-reporting-lines) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/self-joins-for-reporting-lines/SKILL.md) · [↑ Contents](#contents)

## Cross joins for a complete planning grid

<!-- entry: cross-joins-for-a-complete-planning-grid -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node cross-joins-for-a-complete-planning-grid.mjs
```

**File** · `cross-joins-for-a-complete-planning-grid.mjs`

```js
// Cross joins for a complete planning grid
const preview = (rooms, days) => ({
  title: rooms * days + ' room-day pairs',
  code: 'SELECT d.day, r.name FROM days d CROSS JOIN rooms r',
  tokens: Array.from({ length: days }, (_, d) =>
    Array.from({ length: rooms }, (_, r) => 'D' + (d + 1) + ' / R' + (r + 1)),
  ).flat(),
  note: 'The output size is the product of both inputs. A large accidental cross join can grow quickly.',
})

const result = preview(
  3, // Rooms · 1–4
  2, // Days · 1–4
)
console.log(result)
```

**Apply** · Increase the rooms or days and compare the expected row count with the displayed pairs. Use CROSS JOIN for a deliberate Cartesian product and left join actual activity by both keys. Check the product size before using large input sets.

[Lesson](../guides/lab-databases.md#cross-joins-for-a-complete-planning-grid) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cross-joins-for-a-complete-planning-grid) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cross-joins-for-a-complete-planning-grid/SKILL.md) · [↑ Contents](#contents)

## Full joins for two-sided reconciliation

<!-- entry: full-joins-for-two-sided-reconciliation -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node full-joins-for-two-sided-reconciliation.mjs
```

**File** · `full-joins-for-two-sided-reconciliation.mjs`

```js
// Full joins for two-sided reconciliation
const preview = (b, d) => {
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

const result = preview(
  false, // Box B scanned
  true, // Extra box D
)
console.log(result)
```

**Apply** · Change the scan for box B and add an unexpected box. Inspect the unmatched sides. Match on a validated unique key. Use COALESCE for the displayed identifier and classify missing sides separately from differing values.

[Lesson](../guides/lab-databases.md#full-joins-for-two-sided-reconciliation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/full-joins-for-two-sided-reconciliation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/full-joins-for-two-sided-reconciliation/SKILL.md) · [↑ Contents](#contents)

## Recursive queries for folder descendants

<!-- entry: recursive-queries-for-folder-descendants -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node recursive-queries-for-folder-descendants.mjs
```

**File** · `recursive-queries-for-folder-descendants.mjs`

```js
// Recursive queries for folder descendants
const preview = (start, depth) => {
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

const result = preview(
  "Edition", // Start · Edition / Features / Ads
  2, // Depth · 0–2
)
console.log(result)
```

**Apply** · Select a starting folder and adjust how many levels the example follows. Use a recursive common table expression with a clear starting row and a child join. Guard against cycles and include a deliberate depth policy for untrusted hierarchies.

[Lesson](../guides/lab-databases.md#recursive-queries-for-folder-descendants) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recursive-queries-for-folder-descendants) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recursive-queries-for-folder-descendants/SKILL.md) · [↑ Contents](#contents)
