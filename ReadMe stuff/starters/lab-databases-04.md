[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# SQL window functions

## Contents

[Row numbers within each group](#row-numbers-within-each-group) · [Ranking tied scores with and without gaps](#ranking-tied-scores-with-and-without-gaps) · [Running totals with an explicit row frame](#running-totals-with-an-explicit-row-frame) · [Previous-row changes with LAG](#previous-row-changes-with-lag) · [Intervals to the next event with LEAD](#intervals-to-the-next-event-with-lead) · [Trailing moving averages](#trailing-moving-averages) · [Latest row per entity](#latest-row-per-entity) · [Window shares of a group total](#window-shares-of-a-group-total)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Row numbers within each group

<!-- entry: row-numbers-within-each-group -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node row-numbers-within-each-group.mjs
```

**File** · `row-numbers-within-each-group.mjs`

```js
// Row numbers within each group
const preview = (part, n) => ({
  title: part ? 'Each van starts at one' : 'One depot sequence',
  code: 'ROW_NUMBER() OVER (' + (part ? 'PARTITION BY van ' : '') + 'ORDER BY van, parcel_id)',
  table: [
    ['Van', 'Parcel', 'Number'],
    ...Array.from({ length: n + 2 }, (_, i) => [
      i < n ? 'A' : 'B',
      501 + i,
      part && i >= n ? i - n + 1 : i + 1,
    ]),
  ],
  note: 'A window adds a number to every parcel. It leaves all original records visible.',
})

const result = preview(
  true, // Partition by van
  3, // Van A parcels · 1–5
)
console.log(result)
```

**Apply** · Switch between one sequence and numbering per van. Watch the first number for van B. Use ROW_NUMBER over the partition key and a deterministic ordering with a unique tie-breaker. Specify the final display order separately.

[Lesson](../guides/lab-databases.md#row-numbers-within-each-group) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/row-numbers-within-each-group) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/row-numbers-within-each-group/SKILL.md) · [↑ Contents](#contents)

## Ranking tied scores with and without gaps

<!-- entry: ranking-tied-scores-with-and-without-gaps -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node ranking-tied-scores-with-and-without-gaps.mjs
```

**File** · `ranking-tied-scores-with-and-without-gaps.mjs`

```js
// Ranking tied scores with and without gaps
const preview = (n) => {
  const players = [
      ['Anya', 100],
      ['Ben', n],
      ['Cam', 85],
      ['Dax', 70],
    ].sort((a, b) => b[1] - a[1]),
    scores = players.map((p) => p[1])
  return {
    title: 'League standings · ' + new Set(scores).size + ' score levels',
    table: [
      ['Name', 'Pts', 'Rank', 'Dense'],
      ...players.map(([name, s]) => [
        name,
        s,
        scores.indexOf(s) + 1,
        [...new Set(scores)].indexOf(s) + 1,
      ]),
    ],
    code: 'RANK() OVER (ORDER BY points DESC)\nDENSE_RANK() OVER (ORDER BY points DESC)',
    note: 'Rank counts earlier rows. Dense rank counts earlier distinct score levels.',
  }
}

const result = preview(
  100, // Ben score · 80–100
)
console.log(result)
```

**Apply** · Change the second score and compare both rankings for the next competitor. Use RANK for skipped positions and DENSE_RANK for consecutive ranks. Keep the unique display tie-breaker outside the rank calculation when ties must remain equal.

[Lesson](../guides/lab-databases.md#ranking-tied-scores-with-and-without-gaps) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ranking-tied-scores-with-and-without-gaps) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ranking-tied-scores-with-and-without-gaps/SKILL.md) · [↑ Contents](#contents)

## Running totals with an explicit row frame

<!-- entry: running-totals-with-an-explicit-row-frame -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node running-totals-with-an-explicit-row-frame.mjs
```

**File** · `running-totals-with-an-explicit-row-frame.mjs`

```js
// Running totals with an explicit row frame
const preview = (n, mode) => ({
  title: 'Final stock · ' + (10 + n - 4),
  table: [
    ['Entry', 'Change', 'Running'],
    ['Mon 1', '+10', mode === 'Rows' ? 10 : 10 + n],
    ['Mon 2', '+' + n, 10 + n],
    ['Tue 3', '−4', 10 + n - 4],
  ],
  code:
    'SUM(delta) OVER (ORDER BY day' +
    (mode === 'Rows' ? ', sequence ROWS UNBOUNDED PRECEDING' : ' RANGE UNBOUNDED PRECEDING') +
    ')',
  note: 'Date peers share their group total. Ordering individual rows by sequence reveals the intermediate stock.',
})

const result = preview(
  6, // Second delivery · 1–12
  "Rows", // Frame · Rows / Date peers
)
console.log(result)
```

**Apply** · Change the second delivery size and compare the daily peer total with individual movement totals. Use SUM with ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW and a unique ordering column for a row-by-row balance.

[Lesson](../guides/lab-databases.md#running-totals-with-an-explicit-row-frame) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/running-totals-with-an-explicit-row-frame) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/running-totals-with-an-explicit-row-frame/SKILL.md) · [↑ Contents](#contents)

## Previous-row changes with LAG

<!-- entry: previous-row-changes-with-lag -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node previous-row-changes-with-lag.mjs
```

**File** · `previous-row-changes-with-lag.mjs`

```js
// Previous-row changes with LAG
const preview = (n) => {
  const data = [150, 154, n, 169]
  return {
    title: 'Depth changes in cm',
    series: data,
    table: [
      ['Reading', 'Depth', 'Change'],
      ...data.map((x, i) => [i + 1, x, i ? x - data[i - 1] : '—']),
    ],
    code: 'cm - LAG(cm) OVER (PARTITION BY probe ORDER BY observed_at, id)',
    note: 'Each change uses the previous recorded observation. Irregular spacing requires a separate time adjustment for rates.',
  }
}

const result = preview(
  166, // Third depth · 140–190cm
)
console.log(result)
```

**Apply** · Change the third reading and inspect its difference and the difference on the following row. Partition by device and order by timestamp plus a stable reading ID. Keep the first difference missing unless a meaningful baseline is known.

[Lesson](../guides/lab-databases.md#previous-row-changes-with-lag) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/previous-row-changes-with-lag) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/previous-row-changes-with-lag/SKILL.md) · [↑ Contents](#contents)

## Intervals to the next event with LEAD

<!-- entry: intervals-to-the-next-event-with-lead -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node intervals-to-the-next-event-with-lead.mjs
```

**File** · `intervals-to-the-next-event-with-lead.mjs`

```js
// Intervals to the next event with LEAD
const preview = (t, now) => ({
  title: 'Shift minute 50',
  code: 'LEAD(at_time) OVER (PARTITION BY parcel_id ORDER BY at_time, event_id)',
  table: [
    ['Stage', 'Start', 'Minutes'],
    ['Intake', 0, t],
    ['Sort', t, 30 - t],
    ['Dispatch', 30, now ? 20 : 'Open'],
  ],
  note: now
    ? 'This snapshot treats minute 50 as the end of the current observation.'
    : 'No next event exists for Dispatch. Its final duration is still unknown.',
})

const result = preview(
  15, // Sorting starts · 5–25min
  false, // Use current time
)
console.log(result)
```

**Apply** · Change the sorting start and decide whether the last open stage should be measured up to now. Use LEAD on a stable event order per entity and subtract the current timestamp. Handle the last open interval explicitly with a documented observation time.

[Lesson](../guides/lab-databases.md#intervals-to-the-next-event-with-lead) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/intervals-to-the-next-event-with-lead) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/intervals-to-the-next-event-with-lead/SKILL.md) · [↑ Contents](#contents)

## Trailing moving averages

<!-- entry: trailing-moving-averages -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node trailing-moving-averages.mjs
```

**File** · `trailing-moving-averages.mjs`

```js
// Trailing moving averages
const preview = (w, max) => {
  const data = [8, 12, max, 11, 9, 10],
    means = data.map((_, i) => {
      const part = data.slice(Math.max(0, i - w + 1), i + 1)
      return +(part.reduce((a, b) => a + b) / part.length).toFixed(1)
    })
  return {
    title: w + ' slot rolling mean',
    series: means,
    table: [
      ['Series', 'Six intervals'],
      ['Scans', data.join(', ')],
      ['Mean', means.join(', ')],
    ],
    code: 'AVG(scans) OVER (ORDER BY slot ROWS BETWEEN ' + (w - 1) + ' PRECEDING AND CURRENT ROW)',
    note: 'The early windows use all available records up to the chosen width. Slots are equally spaced.',
  }
}

const result = preview(
  3, // Window · 1–5
  45, // Peak scans · 15–60
)
console.log(result)
```

**Apply** · Change the window size and see how a large spike spreads across later averages. Use an explicit preceding row frame. Decide whether partial windows at the beginning should be displayed and distinguish row counts from calendar intervals.

[Lesson](../guides/lab-databases.md#trailing-moving-averages) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/trailing-moving-averages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/trailing-moving-averages/SKILL.md) · [↑ Contents](#contents)

## Latest row per entity

<!-- entry: latest-row-per-entity -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node latest-row-per-entity.mjs
```

**File** · `latest-row-per-entity.mjs`

```js
// Latest row per entity
const preview = (dir, same) => {
  const rows = [
      ['Pier', 7, 10, 'West'],
      ['Pier', 9, same ? 10 : 9, dir],
      ['Hill', 6, 8, 'South'],
    ],
    out = ['Pier', 'Hill'].map(
      (place) => rows.filter((r) => r[0] === place).sort((a, b) => b[2] - a[2] || b[1] - a[1])[0],
    )
  return {
    title: 'Latest direction per station',
    table: [['Station', 'ID', 'Hour', 'Direction'], ...out],
    log: rows.map((r) => r.join(' · ')),
    code: 'SELECT * FROM (SELECT r.*, ROW_NUMBER() OVER (PARTITION BY station ORDER BY hour DESC, id DESC) AS rn FROM reading r) ranked WHERE rn=1',
    note: 'The display uses hours from one day. A real history needs the full observation timestamp.',
  }
}

const result = preview(
  "North", // New direction · North / East
  true, // Same timestamp
)
console.log(result)
```

**Apply** · Give the most recent records the same timestamp and see which reading wins by ID. Assign row numbers partitioned by the entity and order by timestamp descending plus an explicit tie-breaker. Filter to the first row in an outer query.

[Lesson](../guides/lab-databases.md#latest-row-per-entity) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/latest-row-per-entity) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/latest-row-per-entity/SKILL.md) · [↑ Contents](#contents)

## Window shares of a group total

<!-- entry: window-shares-of-a-group-total -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node window-shares-of-a-group-total.mjs
```

**File** · `window-shares-of-a-group-total.mjs`

```js
// Window shares of a group total
const preview = (drums, mode) => {
  const a = [
    ['A', 'Drums', drums],
    ['A', 'Keys', 4],
    ['B', 'Choir', 6],
    ['B', 'Dance', 2],
  ]
  return {
    title: 'Share of ' + mode.toLowerCase() + ' hours',
    table: [
      ['Room', 'Use', 'Hours', 'Share'],
      ...a.map(([r, k, h]) => [
        r,
        k,
        h,
        (
          (100 * h) /
          a.filter((x) => mode === 'Centre' || x[0] === r).reduce((s, x) => s + x[2], 0)
        ).toFixed(1) + '%',
      ]),
    ],
    code:
      '100.0 * hours / NULLIF(SUM(hours) OVER (' +
      (mode === 'Room' ? 'PARTITION BY room' : '') +
      '), 0)',
    note: 'Rounding can make displayed shares differ slightly from 100 percent.',
  }
}

const result = preview(
  6, // Drums · 1–12
  "Room", // Share of · Room / Centre
)
console.log(result)
```

**Apply** · Change the drum hours and compare shares of the room with shares of the whole centre. Use decimal division and protect a zero group total with NULLIF. Omit an ordering clause when every row needs the full partition total.

[Lesson](../guides/lab-databases.md#window-shares-of-a-group-total) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/window-shares-of-a-group-total) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/window-shares-of-a-group-total/SKILL.md) · [↑ Contents](#contents)
