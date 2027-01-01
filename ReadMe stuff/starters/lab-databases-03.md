[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# SQL aggregates

## Contents

[Counting rows versus known values](#counting-rows-versus-known-values) · [Counting distinct visitors](#counting-distinct-visitors) · [Weighted averages across groups](#weighted-averages-across-groups) · [Conditional totals in one query](#conditional-totals-in-one-query) · [Filtering groups with HAVING](#filtering-groups-with-having) · [Predictable order inside a grouped list](#predictable-order-inside-a-grouped-list) · [Safe ratios when a group has no observations](#safe-ratios-when-a-group-has-no-observations) · [Subtotals with grouping sets](#subtotals-with-grouping-sets)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Counting rows versus known values

<!-- entry: counting-rows-versus-known-values -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node counting-rows-versus-known-values.mjs
```

**File** · `counting-rows-versus-known-values.mjs`

```js
// Counting rows versus known values
const preview = (blank) => ({
  title: 10 - blank + ' recorded scores from 10 forms',
  code: 'SELECT COUNT(*) AS forms, COUNT(score) AS rated,\nCOUNT(*)-COUNT(score) AS blank FROM feedback',
  slices: { Positive: 9 - blank, Zero: 1, Blank: blank },
  note: 'COUNT(score) ignores only missing values. The zero rating is still a response.',
})

const result = preview(
  3, // Blank scores · 0–9
)
console.log(result)
```

**Apply** · Raise the blank count and inspect both measures. Watch whether zero still counts. Use COUNT(*) for rows and COUNT(column) for non-null values. Subtract the second from the first to obtain a missing-value count.

[Lesson](../guides/lab-databases.md#counting-rows-versus-known-values) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/counting-rows-versus-known-values) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/counting-rows-versus-known-values/SKILL.md) · [↑ Contents](#contents)

## Counting distinct visitors

<!-- entry: counting-distinct-visitors -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node counting-distinct-visitors.mjs
```

**File** · `counting-distinct-visitors.mjs`

```js
// Counting distinct visitors
const preview = (repeat, guest) => {
  const ids = ['A', 'B', 'C', ...Array(repeat).fill('A'), ...(guest ? ['Guest'] : [])]
  return {
    title: ids.length + ' visits · 3 known members',
    code: 'SELECT COUNT(*), COUNT(DISTINCT member_id) FROM visits',
    tokens: ids,
    metrics: { Anonymous: Number(guest) },
    note: 'Guest represents a missing member ID. Several accounts can belong to one person, so this is a count of known accounts.',
  }
}

const result = preview(
  3, // Return visits · 0–6
  true, // Guest visit
)
console.log(result)
```

**Apply** · Increase return visits or add an anonymous entry. Compare total visits with unique known IDs. Use COUNT(DISTINCT visitor_id) over the same time filter as the event count. Document how anonymous or missing identities affect the answer.

[Lesson](../guides/lab-databases.md#counting-distinct-visitors) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/counting-distinct-visitors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/counting-distinct-visitors/SKILL.md) · [↑ Contents](#contents)

## Weighted averages across groups

<!-- entry: weighted-averages-across-groups -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node weighted-averages-across-groups.mjs
```

**File** · `weighted-averages-across-groups.mjs`

```js
// Weighted averages across groups
const preview = (b, a) => ({
  title: ((4 * a + 10 * b) / (a + b)).toFixed(2) + ' minutes per stop',
  code: 'SUM(mean_time * stops)::numeric / NULLIF(SUM(stops), 0)',
  table: [
    ['Tour', 'Mean', 'Stops'],
    ['Garden', 4, a],
    ['Canal', 10, b],
  ],
  metrics: { 'Unweighted mean': '7 min' },
  note: 'All stops have equal weight. The tour with more stops contributes more observations.',
})

const result = preview(
  8, // Second tour stops · 1–12
  2, // First tour stops · 1–12
)
console.log(result)
```

**Apply** · Increase the second tour’s stops and compare both overall averages. Sum each average multiplied by its count, then divide by total count with decimal arithmetic and a zero-denominator guard. Prefer original sums when available.

[Lesson](../guides/lab-databases.md#weighted-averages-across-groups) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/weighted-averages-across-groups) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/weighted-averages-across-groups/SKILL.md) · [↑ Contents](#contents)

## Conditional totals in one query

<!-- entry: conditional-totals-in-one-query -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node conditional-totals-in-one-query.mjs
```

**File** · `conditional-totals-in-one-query.mjs`

```js
// Conditional totals in one query
const preview = (repair, reject) => ({
  title: 'Firing 37 · 20 pots',
  slices: { Accepted: 20 - repair - reject, Repaired: repair, Rejected: reject },
  code: "SELECT COUNT(*) FILTER (WHERE state='accepted'),\n COUNT(*) FILTER (WHERE state='repaired'),\n COUNT(*) FILTER (WHERE state='rejected') FROM firing",
  note: 'Each pot has one final state in this example. A row is tested against each aggregate’s own condition.',
})

const result = preview(
  4, // Repaired · 0–8
  2, // Rejected · 0–8
)
console.log(result)
```

**Apply** · Change the number repaired or rejected and inspect the remaining accepted count. Use a FILTER clause on each aggregate in supporting databases or an equivalent conditional expression. Distinguish a count of rows from the sum of their amounts.

[Lesson](../guides/lab-databases.md#conditional-totals-in-one-query) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-totals-in-one-query) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-totals-in-one-query/SKILL.md) · [↑ Contents](#contents)

## Filtering groups with HAVING

<!-- entry: filtering-groups-with-having -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node filtering-groups-with-having.mjs
```

**File** · `filtering-groups-with-having.mjs`

```js
// Filtering groups with HAVING
const preview = (min) => {
  const shows = [
      ['Cloud', [4, 6]],
      ['Ripple', [9, 7]],
      ['Bell', [2, 3]],
    ],
    sum = (xs) => xs.reduce((a, b) => a + b, 0)
  return {
    title: shows.filter(([, a]) => sum(a) >= min).length + ' qualifying shows',
    table: [
      ['Show', 'Orders', 'Seats', 'Kept'],
      ...shows.map(([s, a]) => [s, a.join(' + '), sum(a), sum(a) >= min ? 'Yes' : 'No']),
    ],
    code: 'SELECT show_id, SUM(seats) FROM orders\nGROUP BY show_id HAVING SUM(seats) >= ' + min,
    note: 'Grouping comes before the threshold check. A small order can contribute to a qualifying show.',
  }
}

const result = preview(
  10, // Minimum seats · 3–18
)
console.log(result)
```

**Apply** · Raise the minimum and compare qualifying shows with their individual order sizes. Place row-level conditions in WHERE, group by the intended key and put aggregate conditions in HAVING. Test exact threshold equality.

[Lesson](../guides/lab-databases.md#filtering-groups-with-having) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filtering-groups-with-having) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/filtering-groups-with-having/SKILL.md) · [↑ Contents](#contents)

## Predictable order inside a grouped list

<!-- entry: predictable-order-inside-a-grouped-list -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node predictable-order-inside-a-grouped-list.mjs
```

**File** · `predictable-order-inside-a-grouped-list.mjs`

```js
// Predictable order inside a grouped list
const preview = (order) => {
  const input = [
      [2, 'Bea'],
      [1, 'Zuri'],
      [3, 'Ada'],
    ],
    list = [...input].sort((a, b) => (order === 'Credits' ? a[0] - b[0] : a[1].localeCompare(b[1])))
  return {
    title: 'Catalogue credit line',
    quote: list.map((r) => r[1]).join(' · '),
    table: [['Position', 'Name'], ...input],
    code:
      "string_agg(name, ' · ' ORDER BY " + (order === 'Credits' ? 'position' : 'name') + ', id)',
    note: 'The ordering clause belongs to the aggregation. The final query can still sort separate gallery rows independently.',
  }
}

const result = preview(
  "Credits", // Order · Credits / Alphabetical
)
console.log(result)
```

**Apply** · Switch ordering and compare the single credit line with the numbered input rows. Place the sort expression and a stable tie-breaker in string_agg or the equivalent aggregate. Decide how to handle missing entries and separators in values.

[Lesson](../guides/lab-databases.md#predictable-order-inside-a-grouped-list) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/predictable-order-inside-a-grouped-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/predictable-order-inside-a-grouped-list/SKILL.md) · [↑ Contents](#contents)

## Safe ratios when a group has no observations

<!-- entry: safe-ratios-when-a-group-has-no-observations -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node safe-ratios-when-a-group-has-no-observations.mjs
```

**File** · `safe-ratios-when-a-group-has-no-observations.mjs`

```js
// Safe ratios when a group has no observations
const preview = (ok, bad) => {
  const n = ok + bad
  return {
    title: n ? ((100 * ok) / n).toFixed(1) + '% successful' : 'No attempts recorded',
    metrics: { Completed: ok, Failed: bad, Attempts: n },
    code: '100.0 * completed / NULLIF(completed + failed, 0)',
    note: n
      ? 'The denominator includes both completed and failed jobs.'
      : 'The database expression returns an unknown value that the app labels explicitly.',
  }
}

const result = preview(
  4, // Completed · 0–12
  1, // Failed · 0–12
)
console.log(result)
```

**Apply** · Set both counters to zero, then record only failures. Compare the two labels. Use NULLIF on a potentially zero denominator, cast for fractional division and render an explanatory label for an unknown rate.

[Lesson](../guides/lab-databases.md#safe-ratios-when-a-group-has-no-observations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/safe-ratios-when-a-group-has-no-observations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/safe-ratios-when-a-group-has-no-observations/SKILL.md) · [↑ Contents](#contents)

## Subtotals with grouping sets

<!-- entry: subtotals-with-grouping-sets -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node subtotals-with-grouping-sets.mjs
```

**File** · `subtotals-with-grouping-sets.mjs`

```js
// Subtotals with grouping sets
const preview = (n, sub) => ({
  title: 'All outlets · ' + (n + 34) + ' seats',
  table: [
    ['Region', 'Outlet', 'Seats'],
    ['West', 'Pier', n],
    ['West', 'Hill', 14],
    ...(sub ? [['West', 'Subtotal', n + 14]] : []),
    ['East', 'Park', 20],
    ...(sub ? [['East', 'Subtotal', 20]] : []),
    ['All', 'Total', n + 34],
  ],
  code: 'GROUP BY GROUPING SETS ((region, outlet), ' + (sub ? '(region), ' : '') + '())',
  note: 'Each grouping uses original ticket records. The empty grouping set produces the overall total.',
})

const result = preview(
  18, // West pier · 1–40
  true, // Show subtotals
)
console.log(result)
```

**Apply** · Change the West ticket counts and toggle regional totals. Compare them with the overall total. Specify the required grouping sets and use GROUPING to distinguish subtotal placeholders from actual missing dimension values. Label each level before rendering.

[Lesson](../guides/lab-databases.md#subtotals-with-grouping-sets) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/subtotals-with-grouping-sets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/subtotals-with-grouping-sets/SKILL.md) · [↑ Contents](#contents)
