[All starters](README.md) · [Guide](../guides/field-databases.md)

# Databases & Data · New examples

## Contents

[PostgreSQL table design](#postgresql-table-design) · [Postgres connection planning](#postgres-connection-planning) · [SQL query plan review](#sql-query-plan-review) · [PostgreSQL change review](#postgresql-change-review) · [Supabase row policies](#supabase-row-policies) · [Upstash Redis over HTTP](#upstash-redis-over-http) · [SQL dependency analysis](#sql-dependency-analysis) · [Database migration planning](#database-migration-planning) · [Airflow task dependencies](#airflow-task-dependencies) · [dbt data transformations](#dbt-data-transformations) · [Data quality checks](#data-quality-checks) · [Spark partition tuning](#spark-partition-tuning)

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## PostgreSQL table design

<!-- entry: postgresql-table-design -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use postgresql-table-design with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node postgresql-table-design.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/database-design/skills/postgresql-table-design
```

**File** · `postgresql-table-design.mjs`

```js
// PostgreSQL table design · local teaching model
// Choose a student and course. Student Sam is already in the Design course.
const preview = (student, course) => ({
  Decision:
    student === 'Unknown'
      ? 'Foreign key missing'
      : student === 'Sam' && course === 'Design'
        ? 'Duplicate enrolment'
        : 'Accept enrolment',
  Key: student + ' / ' + course,
  Constraint: 'UNIQUE (student_id, course_id)',
})

const result = preview(
  'Sam', // Student (Sam / Tara / Unknown)
  'Design', // Course (Design / Writing)
)
console.table(result)
```

**Apply** · Choose a student and course. Student Sam is already in the Design course. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#postgresql-table-design) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/postgresql-table-design) · [↑ Contents](#contents)

## Postgres connection planning

<!-- entry: postgres-connection-planning -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use supabase-postgres-best-practices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node postgres-connection-planning.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/supabase/agent-skills/tree/c9be0e931b7930f7d02126d04774d904c381e7d7/skills/supabase-postgres-best-practices
```

**File** · `postgres-connection-planning.mjs`

```js
// Postgres connection planning · local teaching model
// Change replicas and pool size. The sample leaves 85 connections available to the app.
const preview = (replicas, pool) => ({
  Requested: replicas * pool,
  Headroom: 85 - replicas * pool,
  'Maximum per replica': Math.floor(85 / replicas),
})

const result = preview(
  8, // Replicas (1–20)
  12, // Pool per replica (1–20)
)
console.table(result)
```

**Apply** · Change replicas and pool size. The sample leaves 85 connections available to the app. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#postgres-connection-planning) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/postgres-connection-planning) · [↑ Contents](#contents)

## SQL query plan review

<!-- entry: sql-query-plan-review -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use sql-optimization-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node sql-query-plan-review.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/sql-optimization-patterns
```

**File** · `sql-query-plan-review.mjs`

```js
// SQL query plan review · local teaching model
// Set the table size and switch between two simplified plans that both return 25 records.
const preview = (rows, plan) => {
  const read = plan === 'Full scan' ? rows : 30
  return { Visited: read, Returned: 25, Discarded: read - 25, Plan: plan }
}

const result = preview(
  5000, // Table rows (100–10000)
  'Full scan', // Plan (Full scan / Selective lookup)
)
console.table(result)
```

**Apply** · Set the table size and switch between two simplified plans that both return 25 records. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#sql-query-plan-review) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sql-query-plan-review) · [↑ Contents](#contents)

## PostgreSQL change review

<!-- entry: postgresql-change-review -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use postgresql-code-review with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node postgresql-change-review.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/postgresql-code-review
```

**File** · `postgresql-change-review.mjs`

```js
// PostgreSQL change review · local teaching model
// Change the project filter and the activity check. The example only lists matching IDs.
const preview = (scoped, inactive) => {
  const rows = [
    ['A1', true],
    ['A2', false],
    ['B1', false],
  ]
  const ids = rows
    .filter(([id, active]) => (!scoped || id.startsWith('A')) && (!inactive || !active))
    .map((r) => r[0])
  return {
    Matches: ids.join(', '),
    Expected: 'A2',
    Review: ids.length === 1 ? 'Correct scope' : 'Extra rows included',
  }
}

const result = preview(
  true, // Restrict to project A
  false, // Only inactive
)
console.table(result)
```

**Apply** · Change the project filter and the activity check. The example only lists matching IDs. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#postgresql-change-review) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/postgresql-change-review) · [↑ Contents](#contents)

## Supabase row policies

<!-- entry: supabase-row-policies -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use supabase-rls-policies with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node supabase-row-policies.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/supabase-rls-policies
```

**File** · `supabase-row-policies.mjs`

```js
// Supabase row policies · local teaching model
// Choose an account and a draft owner. This model requires a signed-in owner for both actions.
const preview = (session, owner, transfer) => ({
  Read: session === owner ? 'Visible' : 'Hidden',
  Edit: session === owner && !transfer ? 'Permitted' : 'Denied',
  Owner: owner,
})

const result = preview(
  'Ada', // Session (Ada / Jo / Visitor)
  'Ada', // Draft owner (Ada / Jo)
  false, // Change owner
)
console.table(result)
```

**Apply** · Choose an account and a draft owner. This model requires a signed-in owner for both actions. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#supabase-row-policies) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/supabase-row-policies) · [↑ Contents](#contents)

## Upstash Redis over HTTP

<!-- entry: upstash-redis-over-http -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use upstash-redis with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node upstash-redis-over-http.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/upstash-redis
```

**File** · `upstash-redis-over-http.mjs`

```js
// Upstash Redis over HTTP · local teaching model
// Age the sample key or take the cache offline. The source remains available.
const preview = (age, available) => ({
  Read: available && age < 60 ? 'Cached events' : 'Original service',
  State: !available ? 'Unavailable' : age >= 60 ? 'Expired' : 'Fresh',
  'Seconds left': available ? Math.max(0, 60 - age) : 0,
})

const result = preview(
  35, // Key age (0–120 s)
  true, // Cache reachable
)
console.table(result)
```

**Apply** · Age the sample key or take the cache offline. The source remains available. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#upstash-redis-over-http) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/upstash-redis-over-http) · [↑ Contents](#contents)

## SQL dependency analysis

<!-- entry: sql-dependency-analysis -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use sql-object-impact-analysis with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node sql-dependency-analysis.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/sql-object-impact-analysis
```

**File** · `sql-dependency-analysis.mjs`

```js
// SQL dependency analysis · local teaching model
// Choose a changed field and decide whether the check follows indirect dependencies.
const preview = (field, deep) => {
  const affected = {
    region_id: ['Sales view', 'Weekly report', 'Export'],
    amount: ['Totals view', 'Finance export'],
    notes: ['Order editor'],
  }[field]
  return {
    Affected: affected.slice(0, deep ? affected.length : 1).join(' → '),
    Unexamined: deep ? 0 : affected.length - 1,
    Field: field,
  }
}

const result = preview(
  'region_id', // Field (region_id / amount / notes)
  true, // Follow indirect links
)
console.table(result)
```

**Apply** · Choose a changed field and decide whether the check follows indirect dependencies. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#sql-dependency-analysis) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sql-dependency-analysis) · [↑ Contents](#contents)

## Database migration planning

<!-- entry: database-migration-planning -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use database-migration with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node database-migration-planning.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/framework-migration/skills/database-migration
```

**File** · `database-migration-planning.mjs`

```js
// Database migration planning · local teaching model
// Advance the backfill and reduce the remaining legacy readers to see the next safe step.
const preview = (percent, old, checked) => ({
  Next:
    percent < 100
      ? 'Finish backfill'
      : !checked
        ? 'Compare values'
        : old
          ? 'Wait for older readers'
          : 'Review cleanup and rollback',
  Remaining: 100 - percent + '%',
  Readers: old,
  Parity: checked ? 'Checked' : 'Pending',
})

const result = preview(
  80, // Rows migrated (0–100 %)
  2, // Old readers (0–5)
  false, // Values checked
)
console.table(result)
```

**Apply** · Advance the backfill and reduce the remaining legacy readers to see the next safe step. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#database-migration-planning) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/database-migration-planning) · [↑ Contents](#contents)

## Airflow task dependencies

<!-- entry: airflow-task-dependencies -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use airflow-dag-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node airflow-task-dependencies.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/airflow-dag-patterns
```

**File** · `airflow-task-dependencies.mjs`

```js
// Airflow task dependencies · local teaching model
// Mark each input ready and check whether the join can begin.
const preview = (sales, rates, same) => ({
  Join: sales && rates && same ? 'Ready' : 'Waiting',
  Missing:
    [!sales && 'Sales', !rates && 'Rates', !same && 'Matching dates']
      .filter(Boolean)
      .join(', ') || 'None',
})

const result = preview(
  true, // Sales loaded
  false, // Rates loaded
  true, // Same date
)
console.table(result)
```

**Apply** · Mark each input ready and check whether the join can begin. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#airflow-task-dependencies) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/airflow-task-dependencies) · [↑ Contents](#contents)

## dbt data transformations

<!-- entry: dbt-data-transformations -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use dbt-transformation-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node dbt-data-transformations.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/dbt-transformation-patterns
```

**File** · `dbt-data-transformations.mjs`

```js
// dbt data transformations · local teaching model
// Change the number of line items and switch the reporting grain.
const preview = (orders, lines, grain) => ({
  Reported: grain === 'Orders' ? orders : orders * lines,
  'Joined rows': orders * lines,
  Unit: grain === 'Orders' ? 'Distinct order IDs' : 'Individual items',
})

const result = preview(
  4, // Orders (1–12)
  3, // Lines per order (1–6)
  'Orders', // Count (Orders / Lines)
)
console.table(result)
```

**Apply** · Change the number of line items and switch the reporting grain. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#dbt-data-transformations) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/dbt-data-transformations) · [↑ Contents](#contents)

## Data quality checks

<!-- entry: data-quality-checks -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use data-quality-frameworks with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node data-quality-checks.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/data-quality-frameworks
```

**File** · `data-quality-checks.mjs`

```js
// Data quality checks · local teaching model
// Introduce two kinds of errors into a 100-row delivery file and choose a handling policy.
const preview = (blank, repeat, policy) => {
  const bad = blank + repeat
  return {
    Published: bad && policy === 'Block batch' ? 0 : 100 - bad,
    Review: bad,
    Reason: blank + ' blank, ' + repeat + ' duplicate',
  }
}

const result = preview(
  3, // Blank IDs (0–15)
  2, // Repeated IDs (0–15)
  'Quarantine', // Policy (Quarantine / Block batch)
)
console.table(result)
```

**Apply** · Introduce two kinds of errors into a 100-row delivery file and choose a handling policy. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#data-quality-checks) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/data-quality-checks) · [↑ Contents](#contents)

## Spark partition tuning

<!-- entry: spark-partition-tuning -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use spark-optimization with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node spark-partition-tuning.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/spark-optimization
```

**File** · `spark-partition-tuning.mjs`

```js
// Spark partition tuning · local teaching model
// Move a heavy account across the batch and split its load among more partitions.
const preview = (share, parts) => {
  const peak = (100 - share) / 8 + share / parts
  return {
    'Largest slice': peak.toFixed(1) + '%',
    Average: '12.5%',
    Skew: (peak / 12.5).toFixed(1) + '× average',
  }
}

const result = preview(
  65, // Hot account share (10–90 %)
  1, // Hot partitions (1–8)
)
console.table(result)
```

**Apply** · Move a heavy account across the batch and split its load among more partitions. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#spark-partition-tuning) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/spark-partition-tuning) · [↑ Contents](#contents)
