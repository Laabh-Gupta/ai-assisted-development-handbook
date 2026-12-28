[All starters](README.md) · [Guide](../guides/field-databases.md)

# Databases & Data · New examples

## Contents

[PostgreSQL table design](#postgresql-table-design) · [Postgres connection planning](#postgres-connection-planning) · [SQL query plan review](#sql-query-plan-review) · [PostgreSQL change review](#postgresql-change-review) · [Supabase row policies](#supabase-row-policies) · [Upstash Redis over HTTP](#upstash-redis-over-http) · [SQL dependency analysis](#sql-dependency-analysis) · [Database migration planning](#database-migration-planning) · [Airflow task dependencies](#airflow-task-dependencies) · [dbt data transformations](#dbt-data-transformations) · [Data quality checks](#data-quality-checks) · [Spark partition tuning](#spark-partition-tuning) · [Choosing a Redis data type](#choosing-a-redis-data-type) · [Redis connection reuse and pipelining](#redis-connection-reuse-and-pipelining) · [Redis Cluster key placement](#redis-cluster-key-placement) · [Redis Search field types](#redis-search-field-types) · [Monitoring Redis health](#monitoring-redis-health) · [Neon database branches](#neon-database-branches) · [Branched object storage](#branched-object-storage) · [Live SQL query updates](#live-sql-query-updates) · [Setting up Prisma ORM](#setting-up-prisma-orm) · [Connecting to Prisma Postgres](#connecting-to-prisma-postgres) · [Prisma CLI workflow](#prisma-cli-workflow) · [Filtering with Prisma Client](#filtering-with-prisma-client) · [Modelling Cloud Firestore documents](#modelling-cloud-firestore-documents) · [Cloud Firestore access rules](#cloud-firestore-access-rules) · [Firebase SQL Connect operations](#firebase-sql-connect-operations)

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

## Choosing a Redis data type

<!-- entry: choosing-a-redis-data-type -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use redis-core with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node choosing-a-redis-data-type.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/redis/agent-skills/tree/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-core
```

**File** · `choosing-a-redis-data-type.mjs`

```js
// Choosing a Redis data type · local teaching model
// Record two visits and choose a third. A later score replaces that runner’s previous score on the leaderboard.
const preview = (kind, name, score) => {
  const visits = [
    ['Ari', 8],
    ['Cam', 10],
    [name, score],
  ]
  const board = Object.entries(Object.fromEntries(visits)).sort((a, b) => b[1] - a[1])
  const entries =
    kind === 'Arrival list'
      ? visits.map((x) => x[0])
      : kind === 'Unique members'
        ? [...new Set(visits.map((x) => x[0]))]
        : board.map(([runner, n]) => runner + ' ' + n)
  return {
    Latest: name + ' · ' + score,
    Entries: entries.length,
    Stored: entries.join(' → '),
  }
}

const result = preview(
  'Unique members', // Collection (Unique members / Arrival list / Leaderboard)
  'Ari', // Last visitor (Ari / Bo)
  12, // Last score (1–20)
)
console.table(result)
```

**Apply** · Record two visits and choose a third. A later score replaces that runner’s previous score on the leaderboard. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#choosing-a-redis-data-type) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-redis-data-type) · [↑ Contents](#contents)

## Redis connection reuse and pipelining

<!-- entry: redis-connection-reuse-and-pipelining -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use redis-connections with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node redis-connection-reuse-and-pipelining.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/redis/agent-skills/tree/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-connections
```

**File** · `redis-connection-reuse-and-pipelining.mjs`

```js
// Redis connection reuse and pipelining · local teaching model
// Batch 24 independent reads on a reused connection. This estimate counts network waits only.
const preview = (size, rtt) => {
  const waits = Math.ceil(24 / size)
  return {
    'Network waits': waits,
    Serial: 24 * rtt + ' ms',
    Batched: waits * rtt + ' ms',
    Saved: (24 - waits) * rtt + ' ms',
  }
}

const result = preview(
  8, // Commands per batch (1–24)
  5, // Round trip (1–30 ms)
)
console.table(result)
```

**Apply** · Batch 24 independent reads on a reused connection. This estimate counts network waits only. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#redis-connection-reuse-and-pipelining) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/redis-connection-reuse-and-pipelining) · [↑ Contents](#contents)

## Redis Cluster key placement

<!-- entry: redis-cluster-key-placement -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use redis-clustering with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node redis-cluster-key-placement.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/redis/agent-skills/tree/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-clustering
```

**File** · `redis-cluster-key-placement.mjs`

```js
// Redis Cluster key placement · local teaching model
// Design two basket keys. The exercise shows whether a shared tag guarantees placement without calculating the actual cluster slots.
const preview = (scope, other) => {
  const id = other === 'Same basket' ? 7 : 8
  const tag = (n) =>
    scope === 'Basket'
      ? '{basket-' + n + '}'
      : scope === 'Store'
        ? '{shop}:basket-' + n
        : 'basket-' + n
  return {
    Items: tag(7) + ':items',
    Coupon: tag(id) + ':coupon',
    Placement:
      scope === 'Store'
        ? 'All store traffic in one slot'
        : scope === 'Basket' && id === 7
          ? 'Same slot guaranteed'
          : 'Check actual slots',
  }
}

const result = preview(
  'Basket', // Tag scope (Basket / Store / No tag)
  'Same basket', // Second basket (Same basket / Other basket)
)
console.table(result)
```

**Apply** · Design two basket keys. The exercise shows whether a shared tag guarantees placement without calculating the actual cluster slots. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#redis-cluster-key-placement) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/redis-cluster-key-placement) · [↑ Contents](#contents)

## Redis Search field types

<!-- entry: redis-search-field-types -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use redis-search with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node redis-search-field-types.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/redis/agent-skills/tree/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-search
```

**File** · `redis-search-field-types.mjs`

```js
// Redis Search field types · local teaching model
// Search three sample products with a material word, a category tag and a maximum price. This simplified example uses an exact word match.
const preview = (word, category, price) => {
  const items = [
    ['Linen shirt', 'Shirts', 35],
    ['Cotton shirt', 'Shirts', 22],
    ['Linen bag', 'Bags', 45],
  ]
  const found = items.filter(
    ([name, tag, value]) =>
      name.split(' ').includes(word) &&
      (category === 'All' || category === tag) &&
      value <= price,
  )
  return {
    Filter: word + ' · ' + category + ' · ≤ ' + price,
    Matches: found.length,
    Products: found.map(([name]) => name).join(' · ') || 'No product meets all filters',
  }
}

const result = preview(
  'Linen', // Material (Linen / Cotton)
  'All', // Category (All / Shirts / Bags)
  40, // Maximum price (10–60)
)
console.table(result)
```

**Apply** · Search three sample products with a material word, a category tag and a maximum price. This simplified example uses an exact word match. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#redis-search-field-types) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/redis-search-field-types) · [↑ Contents](#contents)

## Monitoring Redis health

<!-- entry: monitoring-redis-health -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use redis-observability with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node monitoring-redis-health.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/redis/agent-skills/tree/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-observability
```

**File** · `monitoring-redis-health.mjs`

```js
// Monitoring Redis health · local teaching model
// Inspect a minute with 1,000 lookups. Change successful reads and keys removed under memory pressure independently.
const preview = (hits, removed) => ({
  'Hit rate': (hits / 10).toFixed(1) + '%',
  Misses: 1000 - hits,
  Evictions: removed,
  Next: removed
    ? 'Check memory and eviction policy'
    : hits < 700
      ? 'Inspect frequent misses'
      : 'Compare latency with baseline',
})

const result = preview(
  880, // Hits (0–1000)
  20, // Evictions (0–150)
)
console.table(result)
```

**Apply** · Inspect a minute with 1,000 lookups. Change successful reads and keys removed under memory pressure independently. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#monitoring-redis-health) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/monitoring-redis-health) · [↑ Contents](#contents)

## Neon database branches

<!-- entry: neon-database-branches -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use neon-postgres with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node neon-database-branches.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/neondatabase/agent-skills/tree/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-postgres
```

**File** · `neon-database-branches.mjs`

```js
// Neon database branches · local teaching model
// A fixed parent contains 30 sample orders. Insert records into the preview and choose whether to restore its starting state.
const preview = (count, action) => ({
  Parent: 30,
  'Before reset': 30 + count,
  'Preview now': action === 'Keep edits' ? 30 + count : 30,
  'Preview edits retained': action === 'Keep edits' ? count : 0,
})

const result = preview(
  6, // Test orders (0–25)
  'Keep edits', // Preview action (Keep edits / Reset preview)
)
console.table(result)
```

**Apply** · A fixed parent contains 30 sample orders. Insert records into the preview and choose whether to restore its starting state. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#neon-database-branches) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/neon-database-branches) · [↑ Contents](#contents)

## Branched object storage

<!-- entry: branched-object-storage -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use neon-object-storage with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node branched-object-storage.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/neondatabase/agent-skills/tree/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-object-storage
```

**File** · `branched-object-storage.mjs`

```js
// Branched object storage · local teaching model
// Compare the intended image with the selected storage branch. The catalogue row points to the same path in both branches.
const preview = (catalogue, storage, colour) => {
  const image = (branch) => (branch === 'Preview' ? colour : 'Blue')
  return {
    Expected: image(catalogue),
    Shown: image(storage),
    'Preview file': colour,
    Check: catalogue === storage ? 'Correct branch' : 'Storage mismatch',
  }
}

const result = preview(
  'Preview', // Catalogue (Preview / Parent)
  'Parent', // Storage (Parent / Preview)
  'Green', // Preview upload (Green / Orange)
)
console.table(result)
```

**Apply** · Compare the intended image with the selected storage branch. The catalogue row points to the same path in both branches. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#branched-object-storage) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/branched-object-storage) · [↑ Contents](#contents)

## Live SQL query updates

<!-- entry: live-sql-query-updates -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use neon-realtime with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node live-sql-query-updates.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/neondatabase/agent-skills/tree/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-realtime
```

**File** · `live-sql-query-updates.mjs`

```js
// Live SQL query updates · local teaching model
// Choose an event affecting an open-task list. Disconnect the reader or refresh it after a gap.
const preview = (change, link) => {
  const now = 4 + (change === 'Complete task' ? -1 : change === 'Add task' ? 1 : 0)
  return {
    'Open in database': now,
    'On screen': link === 'Offline' ? 4 : now,
    Source:
      link === 'Offline'
        ? 'Last known value'
        : link === 'Reconnected'
          ? 'Fresh snapshot'
          : 'Live result',
  }
}

const result = preview(
  'Complete task', // Change (Complete task / Edit comment / Add task)
  'Connected', // Subscription (Connected / Offline / Reconnected)
)
console.table(result)
```

**Apply** · Choose an event affecting an open-task list. Disconnect the reader or refresh it after a gap. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#live-sql-query-updates) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/live-sql-query-updates) · [↑ Contents](#contents)

## Setting up Prisma ORM

<!-- entry: setting-up-prisma-orm -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use prisma-orm-setup with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node setting-up-prisma-orm.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/prisma/skills/tree/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/prisma-orm-setup
```

**File** · `setting-up-prisma-orm.mjs`

```js
// Setting up Prisma ORM · local teaching model
// Check three links in the path from database to application. A generated client needs the current model to read a venue.
const preview = (connected, schema, client) => ({
  Connection: connected ? 'Test database' : 'Unavailable',
  Schema: schema ? 'Venue present' : 'Venue missing',
  Client: client ? 'Current' : 'Stale',
  Next: !connected
    ? 'Check configuration'
    : !schema
      ? 'Review the existing table'
      : !client
        ? 'Regenerate the client'
        : 'Try one read',
})

const result = preview(
  true, // Test database connected
  true, // Venue in schema
  false, // Client up to date
)
console.table(result)
```

**Apply** · Check three links in the path from database to application. A generated client needs the current model to read a venue. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#setting-up-prisma-orm) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/setting-up-prisma-orm) · [↑ Contents](#contents)

## Connecting to Prisma Postgres

<!-- entry: connecting-to-prisma-postgres -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use prisma-postgres-setup with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node connecting-to-prisma-postgres.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/prisma/skills/tree/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/prisma-postgres-setup
```

**File** · `connecting-to-prisma-postgres.mjs`

```js
// Connecting to Prisma Postgres · local teaching model
// Choose what is available and where the current settings point. Only a known development target is suitable for the sample read.
const preview = (db, setting) => ({
  Database: db,
  Connection: setting,
  Next:
    setting === 'Production'
      ? 'Stop and select development'
      : db === 'Not provisioned'
        ? 'Confirm provisioning requirements'
        : setting === 'Unset'
          ? 'Configure a development connection'
          : 'Verify a read-only query',
})

const result = preview(
  'Existing', // Available database (Existing / Not provisioned)
  'Unset', // Setting (Unset / Development / Production)
)
console.table(result)
```

**Apply** · Choose what is available and where the current settings point. Only a known development target is suitable for the sample read. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#connecting-to-prisma-postgres) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/connecting-to-prisma-postgres) · [↑ Contents](#contents)

## Prisma CLI workflow

<!-- entry: prisma-cli-workflow -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use prisma-cli with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node prisma-cli-workflow.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/prisma/skills/tree/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/prisma-cli
```

**File** · `prisma-cli-workflow.mjs`

```js
// Prisma CLI workflow · local teaching model
// Choose a job in a Prisma 7 project. The result describes the command and its effect without running it.
const preview = (goal, env) => {
  const migrate = goal === 'Apply migrations'
  return {
    Context: env,
    Command:
      goal === 'Check schema'
        ? 'prisma validate'
        : goal === 'Refresh client'
          ? 'prisma generate'
          : env === 'Release'
            ? 'prisma migrate deploy'
            : 'prisma migrate dev',
    'Database changes': migrate ? 'Possible · review first' : 'None expected',
    Review: migrate ? 'Check migrations and target' : 'Check local schema location',
  }
}

const result = preview(
  'Check schema', // Goal (Check schema / Refresh client / Apply migrations)
  'Development', // Environment (Development / Release)
)
console.table(result)
```

**Apply** · Choose a job in a Prisma 7 project. The result describes the command and its effect without running it. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#prisma-cli-workflow) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prisma-cli-workflow) · [↑ Contents](#contents)

## Filtering with Prisma Client

<!-- entry: filtering-with-prisma-client -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use prisma-client-api with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node filtering-with-prisma-client.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/prisma/skills/tree/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a/prisma-client-api
```

**File** · `filtering-with-prisma-client.mjs`

```js
// Filtering with Prisma Client · local teaching model
// Filter a sample author’s three posts. The post IDs stand in for dates, with a higher number indicating a later post.
const preview = (filter, sort, limit) => {
  const posts = [
    [1, 'Mist', true],
    [2, 'Bridge', false],
    [3, 'River', true],
  ]
  const rows = posts
    .filter(([, , live]) => filter === 'All my posts' || live === (filter === 'Published'))
    .sort(([a], [b]) => (sort === 'Newest' ? b - a : a - b))
  return {
    Matched: rows.length,
    Order: sort,
    Limit: limit,
    Titles: rows
      .slice(0, limit)
      .map((r) => r[1])
      .join(' · '),
  }
}

const result = preview(
  'Published', // Visibility (Published / My drafts / All my posts)
  'Newest', // Sort (Newest / Oldest)
  2, // Limit (1–3)
)
console.table(result)
```

**Apply** · Filter a sample author’s three posts. The post IDs stand in for dates, with a higher number indicating a later post. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#filtering-with-prisma-client) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filtering-with-prisma-client) · [↑ Contents](#contents)

## Modelling Cloud Firestore documents

<!-- entry: modelling-cloud-firestore-documents -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firebase-firestore with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node modelling-cloud-firestore-documents.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-firestore
```

**File** · `modelling-cloud-firestore-documents.mjs`

```js
// Modelling Cloud Firestore documents · local teaching model
// Compare an embedded list with a separate comments collection. Count comment bodies transferred for a summary or first page.
const preview = (count, storage, view) => {
  const loaded = storage === 'Embedded' ? count : view === 'Summary' ? 0 : 10
  return {
    'Total comments': count,
    View: view,
    'Bodies transferred': loaded,
    Deferred: count - loaded,
  }
}

const result = preview(
  120, // Comments (10–500)
  'Embedded', // Storage (Embedded / Subcollection)
  'Summary', // View (Summary / First ten)
)
console.table(result)
```

**Apply** · Compare an embedded list with a separate comments collection. Count comment bodies transferred for a summary or first page. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#modelling-cloud-firestore-documents) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/modelling-cloud-firestore-documents) · [↑ Contents](#contents)

## Cloud Firestore access rules

<!-- entry: cloud-firestore-access-rules -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firestore-rules-creation with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node cloud-firestore-access-rules.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firestore-rules-creation
```

**File** · `cloud-firestore-access-rules.mjs`

```js
// Cloud Firestore access rules · local teaching model
// A private note belongs to Ana. Try reading or editing it as different callers under this example owner-only policy.
const preview = (user, op, owner) => {
  const read = op === 'Read'
  const allowed = user === 'Ana' && (read || owner === 'Ana')
  return {
    Caller: user,
    Operation: op,
    Decision: allowed ? 'Allow' : 'Deny',
    Reason:
      user !== 'Ana'
        ? 'Caller is not the owner'
        : read
          ? 'Read own note'
          : owner === 'Ana'
            ? 'Ownership preserved'
            : 'Owner change blocked',
  }
}

const result = preview(
  'Ana', // Caller (Ana / Mo / Signed out)
  'Update', // Operation (Update / Read)
  'Mo', // Proposed owner (Mo / Ana)
)
console.table(result)
```

**Apply** · A private note belongs to Ana. Try reading or editing it as different callers under this example owner-only policy. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#cloud-firestore-access-rules) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cloud-firestore-access-rules) · [↑ Contents](#contents)

## Firebase SQL Connect operations

<!-- entry: firebase-sql-connect-operations -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firebase-data-connect with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node firebase-sql-connect-operations.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-data-connect-basics
```

**File** · `firebase-sql-connect-operations.mjs`

```js
// Firebase SQL Connect operations · local teaching model
// Try two public course operations against a sample with limited seats. A real reservation also needs a transactional capacity check.
const preview = (op, auth, seats) => {
  const write = op === 'Enroll',
    accept = write && auth && seats > 0
  return {
    Kind: write ? 'Mutation' : 'Query',
    Result: !write
      ? 'List courses'
      : !auth
        ? 'Sign in first'
        : !seats
          ? 'Full'
          : 'Enrolled',
    'Seats left': seats - Number(accept),
  }
}

const result = preview(
  'Enroll', // Operation (Enroll / Browse)
  true, // Signed in
  2, // Seats (0–5)
)
console.table(result)
```

**Apply** · Try two public course operations against a sample with limited seats. A real reservation also needs a transactional capacity check. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-databases.md#firebase-sql-connect-operations) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/firebase-sql-connect-operations) · [↑ Contents](#contents)
