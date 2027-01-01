[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# Indexes and access paths

## Contents

[Ordering columns in a composite index](#ordering-columns-in-a-composite-index) · [Partial indexes for active records](#partial-indexes-for-active-records) · [Indexes on calculated expressions](#indexes-on-calculated-expressions) · [Covering indexes and heap visits](#covering-indexes-and-heap-visits) · [Indexes for sorted first-page queries](#indexes-for-sorted-first-page-queries) · [Estimating index selectivity](#estimating-index-selectivity) · [Balancing index benefits against writes](#balancing-index-benefits-against-writes) · [Block range indexes for ordered data](#block-range-indexes-for-ordered-data)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Ordering columns in a composite index

<!-- entry: ordering-columns-in-a-composite-index -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node ordering-columns-in-a-composite-index.mjs
```

**File** · `ordering-columns-in-a-composite-index.mjs`

```js
// Ordering columns in a composite index
const preview = (key, d) => ({
  title: 'First key · ' + key,
  bars: { 'Matching bookings': d * 5, 'Simple interval scan': d * 5 * (key === 'Day' ? 10 : 1) },
  code:
    'CREATE INDEX booking_lookup ON booking (' +
    (key === 'Day' ? 'day, studio_id' : 'studio_id, day') +
    ')',
  note: 'This teaching model assumes five rows per studio per day and scans full date groups when day comes first. Real query plans can use other strategies.',
})

const result = preview(
  "Workshop", // Leading key · Workshop / Day
  7, // Days · 1–30
)
console.log(result)
```

**Apply** · Change index order and widen the date range. Compare the simple contiguous intervals. Compare candidate column orders with representative plans. Account for sorting, selectivity and planner features such as skip scans before keeping an index.

[Lesson](../guides/lab-databases.md#ordering-columns-in-a-composite-index) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ordering-columns-in-a-composite-index) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ordering-columns-in-a-composite-index/SKILL.md) · [↑ Contents](#contents)

## Partial indexes for active records

<!-- entry: partial-indexes-for-active-records -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node partial-indexes-for-active-records.mjs
```

**File** · `partial-indexes-for-active-records.mjs`

```js
// Partial indexes for active records
const preview = (p, view) => ({
  title: p * 100 + ' entries in the partial index',
  bars: { 'All tickets': 10000, 'Open tickets': p * 100 },
  code: "CREATE INDEX open_tickets ON ticket(created_at) WHERE state = 'open'",
  note:
    view === 'Open queue'
      ? 'The queue condition matches the index predicate. The planner still chooses the plan.'
      : 'The index excludes closed tickets. A complete listing needs another access path.',
})

const result = preview(
  5, // Open percentage · 1–50%
  "Open queue", // View · Open queue / All rows
)
console.log(result)
```

**Apply** · Change the active percentage and switch between the open queue and all tickets. Choose a stable predicate matching a real query. Confirm with EXPLAIN that the planner can establish the condition, including for prepared statements.

[Lesson](../guides/lab-databases.md#partial-indexes-for-active-records) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/partial-indexes-for-active-records) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/partial-indexes-for-active-records/SKILL.md) · [↑ Contents](#contents)

## Indexes on calculated expressions

<!-- entry: indexes-on-calculated-expressions -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node indexes-on-calculated-expressions.mjs
```

**File** · `indexes-on-calculated-expressions.mjs`

```js
// Indexes on calculated expressions
const preview = (idx, query) => {
  const expr = (x) => (x === 'Raw' ? 'album_code' : 'lower(album_code)')
  return {
    title: idx === query ? 'Expressions match' : 'Different expressions',
    code:
      'CREATE INDEX album_lookup ON album (' +
      expr(idx) +
      ');\nSELECT id FROM album WHERE ' +
      expr(query) +
      ' = $1;',
    note: 'Matching the expression makes this index a candidate. Check the actual plan and bind a suitably prepared search value.',
  }
}

const result = preview(
  "Raw", // Index · Raw / Lowercase
  "Lowercase", // Query · Lowercase / Raw
)
console.log(result)
```

**Apply** · Change the index and search expression. Compare which combinations line up. Choose a stable indexable expression supported by the database and match it in the query. Review locale behaviour and measure extra write cost.

[Lesson](../guides/lab-databases.md#indexes-on-calculated-expressions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/indexes-on-calculated-expressions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/indexes-on-calculated-expressions/SKILL.md) · [↑ Contents](#contents)

## Covering indexes and heap visits

<!-- entry: covering-indexes-and-heap-visits -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node covering-indexes-and-heap-visits.mjs
```

**File** · `covering-indexes-and-heap-visits.mjs`

```js
// Covering indexes and heap visits
const preview = (include, visible) => ({
  title: (include ? 40 - visible : 40) + ' modelled heap visits',
  code: 'CREATE INDEX shipment_code ON shipment(tracking)' + (include ? ' INCLUDE (status)' : ''),
  slices: { 'Index alone': include ? visible : 0, 'Needs table': include ? 40 - visible : 40 },
  note: 'The visibility map tracks pages. The slider counts matching rows on pages already marked all-visible. The planner decides the real scan.',
})

const result = preview(
  true, // Status included
  30, // Visible rows · 0–40
)
console.log(result)
```

**Apply** · Include the status in the index and vary how many matching rows lie on all-visible pages. Use INCLUDE only for suitable payload columns. Inspect index-only scans and heap fetches in a measured plan and account for write amplification.

[Lesson](../guides/lab-databases.md#covering-indexes-and-heap-visits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/covering-indexes-and-heap-visits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/covering-indexes-and-heap-visits/SKILL.md) · [↑ Contents](#contents)

## Indexes for sorted first-page queries

<!-- entry: indexes-for-sorted-first-page-queries -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node indexes-for-sorted-first-page-queries.mjs
```

**File** · `indexes-for-sorted-first-page-queries.mjs`

```js
// Indexes for sorted first-page queries
const preview = (order, n) => ({
  title: order === 'Mixed' ? 'Ordered scan is possible' : 'Tie order differs',
  code:
    'CREATE INDEX top_offers ON offer (price ' +
    (order === 'Mixed' ? 'DESC' : 'ASC') +
    ', offered_at ASC, id ASC);\nSELECT * FROM offer ORDER BY price DESC, offered_at ASC, id ASC LIMIT ' +
    n,
  metrics: { 'First page': n },
  note: 'A backwards scan reverses every key. It cannot turn an all-ascending index directly into this mixed ordering.',
})

const result = preview(
  "Mixed", // Index order · Mixed / Both ascending
  10, // Limit · 5–50
)
console.log(result)
```

**Apply** · Switch between the two candidate orders and change the requested result size. Compare the complete ORDER BY, null placement and tie-breaker with available index order and its reverse. Verify the actual plan with a realistic LIMIT.

[Lesson](../guides/lab-databases.md#indexes-for-sorted-first-page-queries) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/indexes-for-sorted-first-page-queries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/indexes-for-sorted-first-page-queries/SKILL.md) · [↑ Contents](#contents)

## Estimating index selectivity

<!-- entry: estimating-index-selectivity -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-index-selectivity.mjs
```

**File** · `estimating-index-selectivity.mjs`

```js
// Estimating index selectivity
const preview = (p) => ({
  title: p * 200 + ' qualifying records',
  slices: { Matched: p * 200, Skipped: (100 - p) * 200 },
  code: 'EXPLAIN SELECT title FROM work WHERE collection_id = $1',
  note: 'Selectivity is one factor in the cost model. Compare real page reads, row estimates and execution times for representative values.',
})

const result = preview(
  6, // Rows matching · 1–99%
)
console.log(result)
```

**Apply** · Change the matching percentage and inspect the selected portion of the catalogue. Measure the fraction of qualifying rows and compare estimated and observed counts with distribution statistics. Check page access and the projection as well.

[Lesson](../guides/lab-databases.md#estimating-index-selectivity) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-index-selectivity) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-index-selectivity/SKILL.md) · [↑ Contents](#contents)

## Balancing index benefits against writes

<!-- entry: balancing-index-benefits-against-writes -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node balancing-index-benefits-against-writes.mjs
```

**File** · `balancing-index-benefits-against-writes.mjs`

```js
// Balancing index benefits against writes
const preview = (n, rate) => ({
  title: (n + 1) * rate + ' index entries per second',
  bars: { 'Primary index': rate, 'Secondary indexes': n * rate, 'Table rows': rate },
  note: 'The model assumes a primary index and full secondary indexes with one entry per row. Entry counts are not a latency estimate.',
})

const result = preview(
  3, // Secondary indexes · 0–8
  200, // Inserts per second · 50–500
)
console.log(result)
```

**Apply** · Increase the number of indexes and write rate. Compare the estimated new index entries per second. Inventory index usage across a representative period. Review constraints and uncommon critical queries before considering a change. Benchmark inserts and updates separately.

[Lesson](../guides/lab-databases.md#balancing-index-benefits-against-writes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/balancing-index-benefits-against-writes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/balancing-index-benefits-against-writes/SKILL.md) · [↑ Contents](#contents)

## Block range indexes for ordered data

<!-- entry: block-range-indexes-for-ordered-data -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node block-range-indexes-for-ordered-data.mjs
```

**File** · `block-range-indexes-for-ordered-data.mjs`

```js
// Block range indexes for ordered data
const preview = (mode, day) => {
  const groups =
      mode === 'Chronological'
        ? [
            [1, 5],
            [6, 10],
            [11, 15],
            [16, 20],
          ]
        : [
            [1, 19],
            [2, 18],
            [3, 20],
            [4, 17],
          ],
    hit = ([a, b]) => a <= day && day <= b
  return {
    title: groups.filter(hit).length + ' candidate ranges',
    table: [
      ['Range', 'Days', 'Decision'],
      ...groups.map((g, i) => [i + 1, g.join('–'), hit(g) ? 'Recheck' : 'Skip']),
    ],
    code: 'CREATE INDEX reading_day ON reading USING brin(day)',
    note:
      'For day ' +
      day +
      ' a matching range may still contain unrelated rows. Recheck actual records after the range filter.',
  }
}

const result = preview(
  "Chronological", // Storage · Chronological / Shuffled
  8, // Day · 1–20
)
console.log(result)
```

**Apply** · Switch between chronological and shuffled storage and move the requested day. Inspect correlation and representative range summaries before choosing BRIN and pages_per_range. Measure lossy rechecks and the number of pages actually visited.

[Lesson](../guides/lab-databases.md#block-range-indexes-for-ordered-data) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/block-range-indexes-for-ordered-data) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/block-range-indexes-for-ordered-data/SKILL.md) · [↑ Contents](#contents)
