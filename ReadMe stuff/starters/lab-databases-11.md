[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# Warehouse design

## Contents

[Declaring the grain of a fact table](#declaring-the-grain-of-a-fact-table) · [Role-playing calendar dimensions](#role-playing-calendar-dimensions) · [Tracking changes in a dimension](#tracking-changes-in-a-dimension) · [Surrogate keys for combined sources](#surrogate-keys-for-combined-sources) · [Unknown dimension members](#unknown-dimension-members) · [Late events in an incremental load](#late-events-in-an-incremental-load) · [Snapshot and flow measures](#snapshot-and-flow-measures) · [Weighted many-to-many bridges](#weighted-many-to-many-bridges)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Declaring the grain of a fact table

<!-- entry: declaring-the-grain-of-a-fact-table -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node declaring-the-grain-of-a-fact-table.mjs
```

**File** · `declaring-the-grain-of-a-fact-table.mjs`

```js
// Declaring the grain of a fact table
const preview = (n) => ({
  title: 'One shipment · ' + n + ' order lines',
  bars: { 'Repeated fee': 6 * n, 'Once per order': 6 },
  table: [
    ['Line', 'Order', 'Repeated fee'],
    ...Array.from({ length: n }, (_, i) => [i + 1, 'B411', 6]),
  ],
  note:
    n === 1
      ? 'Both sums agree on this single line. Try adding a second part.'
      : 'The extra ' + 6 * (n - 1) + ' credits come from duplicating the order amount.',
})

const result = preview(
  3, // Order lines · 1–8
)
console.log(result)
```

**Apply** · Change how many lines the order contains and compare the two delivery totals. Define one row per order for delivery totals. Keep a separate line table for item quantities and join after aggregation at the same grain.

[Lesson](../guides/lab-databases.md#declaring-the-grain-of-a-fact-table) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/declaring-the-grain-of-a-fact-table) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/declaring-the-grain-of-a-fact-table/SKILL.md) · [↑ Contents](#contents)

## Role-playing calendar dimensions

<!-- entry: role-playing-calendar-dimensions -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node role-playing-calendar-dimensions.mjs
```

**File** · `role-playing-calendar-dimensions.mjs`

```js
// Role-playing calendar dimensions
const preview = (role) => ({
  title: role === 'Booked' ? '2 sold in March' : '3 visits in April',
  bars: { March: role === 'Booked' ? 2 : 0, April: role === 'Booked' ? 1 : 3 },
  table: [
    ['Ticket', 'Booked', 'Visited'],
    ['T1', 'Mar 12', 'Apr 9'],
    ['T2', 'Mar 30', 'Apr 9'],
    ['T3', 'Apr 2', 'Apr 16'],
  ],
  code: 'JOIN calendar AS d ON d.day_id = tickets.' + role.toLowerCase() + '_day_id',
  note: 'The tickets are unchanged. Only the date used to group them changes.',
})

const result = preview(
  "Booked", // Group by · Booked / Visited
)
console.log(result)
```

**Apply** · Switch the calendar role to move bookings between the monthly columns. Join the calendar with explicit role aliases such as booked and visited. Give each exposed filter a name that tells readers which date it uses.

[Lesson](../guides/lab-databases.md#role-playing-calendar-dimensions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/role-playing-calendar-dimensions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/role-playing-calendar-dimensions/SKILL.md) · [↑ Contents](#contents)

## Tracking changes in a dimension

<!-- entry: tracking-changes-in-a-dimension -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node tracking-changes-in-a-dimension.mjs
```

**File** · `tracking-changes-in-a-dimension.mjs`

```js
// Tracking changes in a dimension
const preview = (policy) => {
  const keep = policy !== 'Overwrite'
  return {
    title: keep ? 'Two district versions' : 'One current district',
    table: [
      ['Sale', 'Shop version', 'District'],
      ['Jun 30', keep ? 40 : 41, keep ? 'Pier' : 'Hill'],
      ['Jul 1', 41, 'Hill'],
    ],
    code: keep
      ? 'valid_from <= sale_day AND sale_day < valid_to'
      : 'shop.business_id = sales.shop_id',
    note: keep
      ? 'The old version ends when the new one starts. Here the current end date is set far into the future.'
      : 'An overwrite is useful for a spelling fix. Here it loses the old district.',
  }
}

const result = preview(
  "Overwrite", // Change policy · Overwrite / Keep dated versions
)
console.log(result)
```

**Apply** · Switch between an overwrite and a dated history. Look at the June sale. Use a Type 1 overwrite to correct errors. For Type 2 history, close the old interval, add a new key and assign each event by its effective date.

[Lesson](../guides/lab-databases.md#tracking-changes-in-a-dimension) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-changes-in-a-dimension) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-changes-in-a-dimension/SKILL.md) · [↑ Contents](#contents)

## Surrogate keys for combined sources

<!-- entry: surrogate-keys-for-combined-sources -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node surrogate-keys-for-combined-sources.mjs
```

**File** · `surrogate-keys-for-combined-sources.mjs`

```js
// Surrogate keys for combined sources
const preview = (by) => {
  const qualified = by !== 'Number only'
  return {
    title: qualified ? '2 distinct records' : 'Collision on number 101',
    table: [
      ['Source', 'Local ID', 'Warehouse key'],
      ['Cinema', 101, 500],
      ['Museum', 101, qualified ? 501 : 500],
    ],
    check: [
      ['Separate memberships', qualified],
      ['Stable cinema lookup on replay', true],
    ],
    note: 'A generated number is meaningful only with a persistent mapping. Names alone cannot prove identity.',
  }
}

const result = preview(
  "Number only", // Lookup · Number only / Source and number
)
console.log(result)
```

**Apply** · Add the source name to the lookup and inspect which members now share a key. Persist a mapping with a unique constraint on source and local ID. Look up the stored key on every load and define a separate process for matching people across systems.

[Lesson](../guides/lab-databases.md#surrogate-keys-for-combined-sources) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/surrogate-keys-for-combined-sources) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/surrogate-keys-for-combined-sources/SKILL.md) · [↑ Contents](#contents)

## Unknown dimension members

<!-- entry: unknown-dimension-members -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node unknown-dimension-members.mjs
```

**File** · `unknown-dimension-members.mjs`

```js
// Unknown dimension members
const preview = (policy, ready) => {
  const held = !ready && policy === 'Unknown bucket' ? 4 : 0
  return {
    title: 20 + (ready ? 4 : held) + ' of 24 parcels shown',
    slices: { North: 20, West: ready ? 4 : 0, Unknown: held },
    metrics: { 'Unmatched input': ready ? 0 : 4, Omitted: ready ? 0 : 4 - held },
    note: ready
      ? 'The four matching events can be reassigned to West. Preserve the original parcel IDs.'
      : 'A missing route tells us nothing about whether the parcel was delivered.',
  }
}

const result = preview(
  "Skip unmatched", // Policy · Skip unmatched / Unknown bucket
  false, // Route file ready
)
console.log(result)
```

**Apply** · Choose a join policy, then let the route file arrive and watch the totals. Reserve a dimension key for unknown items. Retain the original route reference for a later match and track the unmatched count separately.

[Lesson](../guides/lab-databases.md#unknown-dimension-members) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unknown-dimension-members) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unknown-dimension-members/SKILL.md) · [↑ Contents](#contents)

## Late events in an incremental load

<!-- entry: late-events-in-an-incremental-load -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node late-events-in-an-incremental-load.mjs
```

**File** · `late-events-in-an-incremental-load.mjs`

```js
// Late events in an incremental load
const preview = (basis, replay) => {
  const found = basis === 'Arrival time'
  return {
    title: found ? 'Monday corrected to 31' : 'Monday stays at 30',
    log: [
      'Mon · scan Q2 stored offline',
      'Tue · last completed load',
      'Wed · Q2 arrives ' + (found ? 'and is merged' : 'but is skipped'),
      ...(replay ? ['Wed · replay ' + (found ? 'matches the same ID' : 'still misses Q2')] : []),
    ],
    code: 'WHERE ' + (found ? 'ingest_seq > :last_seq' : 'scanned_at > :last_scan'),
    note: 'This model assumes a strictly ordered ingestion sequence. Scan time still determines which report changes.',
  }
}

const result = preview(
  "Scan time", // Read by · Scan time / Arrival time
  false, // Replay file
)
console.log(result)
```

**Apply** · Switch the cursor from scan time to arrival time. Check the day that gains a ticket. Advance a durable ingestion cursor only after a successful merge. Use a stable event ID to handle repeats and recalculate the affected event-day partition.

[Lesson](../guides/lab-databases.md#late-events-in-an-incremental-load) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/late-events-in-an-incremental-load) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/late-events-in-an-incremental-load/SKILL.md) · [↑ Contents](#contents)

## Snapshot and flow measures

<!-- entry: snapshot-and-flow-measures -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node snapshot-and-flow-measures.mjs
```

**File** · `snapshot-and-flow-measures.mjs`

```js
// Snapshot and flow measures
const preview = (m) => {
  const flow = m === 'Delivered'
  return {
    title: flow ? '7 bags arrived' : '9 bags remained',
    series: flow ? [2, 1, 4] : [6, 5, 9],
    table: [
      ['Day', 'Delivered', 'Closing'],
      ['Mon', 2, 6],
      ['Tue', 1, 5],
      ['Wed', 4, 9],
    ],
    code: flow ? 'SUM(delivery_bags)' : 'ORDER BY stock_day DESC LIMIT 1',
    note: flow
      ? 'Each bag arrives once, so the changes add up.'
      : 'These are snapshots for one bakery. Adding them would produce a misleading 20.',
  }
}

const result = preview(
  "Delivered", // Measure · Delivered / Closing stock
)
console.log(result)
```

**Apply** · Select a measure to see how the weekly calculation changes. Mark which measures can be added over time. Use the final valid snapshot for a closing balance and document how to handle a missing day.

[Lesson](../guides/lab-databases.md#snapshot-and-flow-measures) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/snapshot-and-flow-measures) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/snapshot-and-flow-measures/SKILL.md) · [↑ Contents](#contents)

## Weighted many-to-many bridges

<!-- entry: weighted-many-to-many-bridges -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node weighted-many-to-many-bridges.mjs
```

**File** · `weighted-many-to-many-bridges.mjs`

```js
// Weighted many-to-many bridges
const preview = (pct) => ({
  title: '80 hours accounted for',
  slices: { Sound: (80 * pct) / 100, Lighting: (80 * (100 - pct)) / 100 },
  metrics: { 'Full credit to both': 160, 'Weighted total': 80 },
  code: 'SUM(project.hours * project_team.weight)',
  note:
    'The two shares are ' +
    pct +
    '% and ' +
    (100 - pct) +
    '%. Full credit per team answers a different question about participation.',
})

const result = preview(
  40, // Sound share · 0–100%
)
console.log(result)
```

**Apply** · Adjust the sound share and compare allocated hours with full credit for both teams. Store one bridge row per pair and validate that weights sum to one per project. Define how rounding remainders are assigned when allocating whole units.

[Lesson](../guides/lab-databases.md#weighted-many-to-many-bridges) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/weighted-many-to-many-bridges) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/weighted-many-to-many-bridges/SKILL.md) · [↑ Contents](#contents)
