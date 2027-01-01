[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# Relational integrity

## Contents

[Choosing a stable primary key](#choosing-a-stable-primary-key) · [Composite keys for many-to-many relationships](#composite-keys-for-many-to-many-relationships) · [Foreign keys and missing parents](#foreign-keys-and-missing-parents) · [Delete behaviour for related rows](#delete-behaviour-for-related-rows) · [Cross-column check constraints](#cross-column-check-constraints) · [Nullable uniqueness in PostgreSQL](#nullable-uniqueness-in-postgresql) · [Deferring relationship checks until commit](#deferring-relationship-checks-until-commit) · [Exclusion constraints for overlapping reservations](#exclusion-constraints-for-overlapping-reservations)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Choosing a stable primary key

<!-- entry: choosing-a-stable-primary-key -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-a-stable-primary-key.mjs
```

**File** · `choosing-a-stable-primary-key.mjs`

```js
// Choosing a stable primary key
const preview = (mode, join) => {
  const name = mode === 'New name' ? 'Luna' : 'Lea',
    ok = join === 'ID' || name === 'Lea'
  return {
    title: ok ? 'Concert linked to ' + name : 'Booking no longer matches',
    table: [
      ['Record', 'ID', 'Name'],
      ['Performer', 71, name],
      ['Original booking', 71, 'Lea'],
    ],
    code: 'CREATE TABLE artist (id integer PRIMARY KEY, stage_name text NOT NULL)',
    note: 'The booking stores 71 in the stable design. A name-only match depends on the label never changing.',
  }
}

const result = preview(
  "New name", // Stage name · New name / Original
  "ID", // Join by · ID / Name
)
console.log(result)
```

**Apply** · Rename the performer and compare an old booking joined by name with one joined by ID. Use a durable unique primary key and store mutable display labels separately. Refer to the identifier from other tables and return it with edits.

[Lesson](../guides/lab-databases.md#choosing-a-stable-primary-key) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-stable-primary-key) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-stable-primary-key/SKILL.md) · [↑ Contents](#contents)

## Composite keys for many-to-many relationships

<!-- entry: composite-keys-for-many-to-many-relationships -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node composite-keys-for-many-to-many-relationships.mjs
```

**File** · `composite-keys-for-many-to-many-relationships.mjs`

```js
// Composite keys for many-to-many relationships
const preview = (id, course) => {
  const duplicate = id === 3 && course !== 'C'
  return {
    title: duplicate ? 'Pair already enrolled' : 'New enrolment allowed',
    code: 'PRIMARY KEY (learner_id, course_id)',
    table: [
      ['Learner', 'Course', 'State'],
      [3, 'A', 'Saved'],
      [3, 'B', 'Saved'],
      [id, course, duplicate ? 'Duplicate' : 'New'],
    ],
    note: 'The constraint applies to the combination. Each individual column can repeat in other rows.',
  }
}

const result = preview(
  3, // Learner · 3–6
  "A", // Course · A / B / C
)
console.log(result)
```

**Apply** · Change the proposed learner or course and inspect whether the pair already exists. Define a junction table with foreign keys to both parent tables and a primary key over both columns. Store relationship-specific fields on that row.

[Lesson](../guides/lab-databases.md#composite-keys-for-many-to-many-relationships) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/composite-keys-for-many-to-many-relationships) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/composite-keys-for-many-to-many-relationships/SKILL.md) · [↑ Contents](#contents)

## Foreign keys and missing parents

<!-- entry: foreign-keys-and-missing-parents -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node foreign-keys-and-missing-parents.mjs
```

**File** · `foreign-keys-and-missing-parents.mjs`

```js
// Foreign keys and missing parents
const preview = (room, open) => {
  const rooms = open ? [1, 2, 3] : [1, 3]
  return {
    title: rooms.includes(room) ? 'Room reference valid' : 'Missing room · reject',
    tokens: rooms.map((n) => 'Room ' + n),
    code: 'room_id integer NOT NULL REFERENCES room(id)',
    note:
      'The painting requests room ' +
      room +
      '. The database checks the referenced key at the configured constraint boundary.',
  }
}

const result = preview(
  2, // Room number · 1–5
  true, // Room two exists
)
console.log(result)
```

**Apply** · Select a room number and remove one of the available rooms. Inspect the proposed reference. Declare the reference against a primary or unique key. Add NOT NULL for mandatory relationships and index the child side when the workload requires it.

[Lesson](../guides/lab-databases.md#foreign-keys-and-missing-parents) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/foreign-keys-and-missing-parents) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/foreign-keys-and-missing-parents/SKILL.md) · [↑ Contents](#contents)

## Delete behaviour for related rows

<!-- entry: delete-behaviour-for-related-rows -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node delete-behaviour-for-related-rows.mjs
```

**File** · `delete-behaviour-for-related-rows.mjs`

```js
// Delete behaviour for related rows
const preview = (policy, n) => {
  const blocked = policy === 'RESTRICT' && n > 0
  return {
    title: blocked ? 'Removal blocked' : 'Simulated folder removed',
    code: 'folder_id integer REFERENCES folder(id) ON DELETE ' + policy,
    metrics: {
      Folders: Number(blocked),
      Notes: policy === 'CASCADE' ? 0 : n,
      'Linked notes': blocked ? n : 0,
    },
    note: 'This is a preview with nullable folder references. Choose the policy according to who owns the child records.',
  }
}

const result = preview(
  "RESTRICT", // Policy · RESTRICT / CASCADE / SET NULL
  3, // Notes · 0–6
)
console.log(result)
```

**Apply** · Change the foreign-key policy and compare how many folders, notes and links would remain. Choose RESTRICT, CASCADE or SET NULL based on ownership. Check nullable columns, review affected row counts and exercise changes only against disposable fixtures.

[Lesson](../guides/lab-databases.md#delete-behaviour-for-related-rows) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/delete-behaviour-for-related-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/delete-behaviour-for-related-rows/SKILL.md) · [↑ Contents](#contents)

## Cross-column check constraints

<!-- entry: cross-column-check-constraints -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node cross-column-check-constraints.mjs
```

**File** · `cross-column-check-constraints.mjs`

```js
// Cross-column check constraints
const preview = (a, b) => ({
  title: b > a ? 'Valid booking · ' + (b - a) + ' h' : 'Invalid same-day interval',
  code: 'CHECK (finish_hour > start_hour)',
  metrics: { Start: a + ':00', Finish: b + ':00' },
  note: 'Both columns are required in this schema. A separate constraint is needed to prevent overlap with other reservations.',
})

const result = preview(
  12, // Start · 8–18
  14, // Finish · 9–20
)
console.log(result)
```

**Apply** · Move either endpoint and try matching hours. Compare the potential duration. Put the relationship in a CHECK expression using columns from the same row. Add NOT NULL where unknown values would otherwise pass the check.

[Lesson](../guides/lab-databases.md#cross-column-check-constraints) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cross-column-check-constraints) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cross-column-check-constraints/SKILL.md) · [↑ Contents](#contents)

## Nullable uniqueness in PostgreSQL

<!-- entry: nullable-uniqueness-in-postgresql -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node nullable-uniqueness-in-postgresql.mjs
```

**File** · `nullable-uniqueness-in-postgresql.mjs`

```js
// Nullable uniqueness in PostgreSQL
const preview = (policy, locker) => {
  const fail = locker === 'Locker 12' || (locker === 'Missing' && policy === 'Not distinct')
  return {
    title: fail ? 'Unique constraint conflict' : 'Insert permitted',
    code: policy === 'Distinct' ? 'UNIQUE (locker_no)' : 'UNIQUE NULLS NOT DISTINCT (locker_no)',
    tokens: ['Saved · NULL', 'Saved · 12', 'New · ' + locker],
    note: 'This PostgreSQL example keeps the column optional. A NOT NULL requirement would forbid missing values altogether.',
  }
}

const result = preview(
  "Distinct", // Null treatment · Distinct / Not distinct
  "Missing", // New locker · Missing / Locker 12 / Locker 15
)
console.log(result)
```

**Apply** · Try another missing locker value and compare the two null policies. Define a policy for missing values. PostgreSQL supports UNIQUE NULLS NOT DISTINCT in modern releases when one missing value must count like a duplicate.

[Lesson](../guides/lab-databases.md#nullable-uniqueness-in-postgresql) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nullable-uniqueness-in-postgresql) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nullable-uniqueness-in-postgresql/SKILL.md) · [↑ Contents](#contents)

## Deferring relationship checks until commit

<!-- entry: deferring-relationship-checks-until-commit -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node deferring-relationship-checks-until-commit.mjs
```

**File** · `deferring-relationship-checks-until-commit.mjs`

```js
// Deferring relationship checks until commit
const preview = (mode, parent) => {
  const defer = mode === 'Deferred'
  return {
    title: defer && parent ? 'Transaction can commit' : 'Relationship check fails',
    trail: [
      'Insert page',
      ...(!defer
        ? ['Immediate failure']
        : [parent ? 'Insert volume' : 'Volume absent', parent ? 'Commit' : 'Reject at commit']),
    ],
    code: 'REFERENCES volume(id) ' + (defer ? 'DEFERRABLE INITIALLY DEFERRED' : 'NOT DEFERRABLE'),
    note: 'Only the timing changes. Every committed page must reference a real volume.',
  }
}

const result = preview(
  "Deferred", // Timing · Deferred / Immediate
  true, // Add parent later
)
console.log(result)
```

**Apply** · Compare immediate and deferred checking. Remove the later volume record and inspect the commit. Declare only the necessary constraints deferrable and choose the check point explicitly. Roll back if the relationship is still invalid at commit.

[Lesson](../guides/lab-databases.md#deferring-relationship-checks-until-commit) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deferring-relationship-checks-until-commit) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deferring-relationship-checks-until-commit/SKILL.md) · [↑ Contents](#contents)

## Exclusion constraints for overlapping reservations

<!-- entry: exclusion-constraints-for-overlapping-reservations -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node exclusion-constraints-for-overlapping-reservations.mjs
```

**File** · `exclusion-constraints-for-overlapping-reservations.mjs`

```js
// Exclusion constraints for overlapping reservations
const preview = (start, same) => {
  const clash = same && start < 12 && start + 2 > 10
  return {
    title: clash ? 'Room conflict' : 'Time available',
    table: [
      ['Room', 'From', 'Until'],
      ['A', 10, 12],
      [same ? 'A' : 'B', start, start + 2],
    ],
    code: 'EXCLUDE USING gist (room_id WITH =, slot WITH &&)',
    note: 'Both ranges include their start and exclude their end, so one booking can begin exactly as the previous booking finishes.',
  }
}

const result = preview(
  11, // New start · 8–15
  true, // Same room
)
console.log(result)
```

**Apply** · Move the second start across noon and change the room assignment. In PostgreSQL combine resource equality with range overlap in a GiST exclusion constraint. Check operator support such as btree_gist for integer keys and require nonempty intervals.

[Lesson](../guides/lab-databases.md#exclusion-constraints-for-overlapping-reservations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/exclusion-constraints-for-overlapping-reservations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/exclusion-constraints-for-overlapping-reservations/SKILL.md) · [↑ Contents](#contents)
