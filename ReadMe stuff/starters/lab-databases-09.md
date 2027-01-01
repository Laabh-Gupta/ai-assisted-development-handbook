[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# Data cleaning and reshaping

## Contents

[Preserving leading zeroes during import](#preserving-leading-zeroes-during-import) · [Recognising missing-value markers](#recognising-missing-value-markers) · [Keeping the right duplicate record](#keeping-the-right-duplicate-record) · [Validating merge cardinality](#validating-merge-cardinality) · [Unpivoting wide spreadsheets](#unpivoting-wide-spreadsheets) · [Pivot tables with duplicate coordinates](#pivot-tables-with-duplicate-coordinates) · [Filling short gaps within groups](#filling-short-gaps-within-groups) · [Safe numeric conversion with rejected rows](#safe-numeric-conversion-with-rejected-rows)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Preserving leading zeroes during import

<!-- entry: preserving-leading-zeroes-during-import -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node preserving-leading-zeroes-during-import.mjs
```

**File** · `preserving-leading-zeroes-during-import.mjs`

```js
// Preserving leading zeroes during import
const preview = (kind) => {
  const raw = ['007', '7', '012'],
    ids = raw.map((x) => (kind === 'Text' ? x : String(Number(x))))
  return {
    title: new Set(ids).size + ' distinct branches after import',
    table: [['Raw', 'Imported'], ...raw.map((x, i) => [x, ids[i]])],
    code: 'pd.read_csv("branches.csv", dtype={"store_id": "string"})',
    note: 'Choose the identifier type while reading the original file. Once the zeroes are lost, guessing their width can be unsafe.',
  }
}

const result = preview(
  "Numbers", // Read as · Numbers / Text
)
console.log(result)
```

**Apply** · Switch the import type and compare how many unique identifiers are left. Set string types for identifier columns at ingestion and specify the missing-value policy. Check length, round trips and duplicate keys before joining datasets.

[Lesson](../guides/lab-databases.md#preserving-leading-zeroes-during-import) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-leading-zeroes-during-import) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-leading-zeroes-during-import/SKILL.md) · [↑ Contents](#contents)

## Recognising missing-value markers

<!-- entry: recognising-missing-value-markers -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node recognising-missing-value-markers.mjs
```

**File** · `recognising-missing-value-markers.mjs`

```js
// Recognising missing-value markers
const preview = (policy) => {
  const custom = policy === 'Explicit markers',
    values = ['NA', 'EU', '-', '']
  return {
    title: custom ? 'Region code retained' : 'NA interpreted as missing',
    table: [
      ['Source', 'Read as'],
      ...values.map((v) => [
        v || '(blank)',
        !v || (custom ? v === '-' : v === 'NA') ? 'Missing' : v,
      ]),
    ],
    code: 'pd.read_csv("areas.csv", keep_default_na=False, na_values={"region": ["-", ""]})',
    note: 'The sample policy applies to one known supplier. Verify the meaning of special markers for each incoming column.',
  }
}

const result = preview(
  "Default example", // Policy · Default example / Explicit markers
)
console.log(result)
```

**Apply** · Compare the default marker list with an explicit dash and blank policy. Set explicit per-column missing markers and review the reader’s default missing-value rules. Compare missing and distinct counts with the source owner.

[Lesson](../guides/lab-databases.md#recognising-missing-value-markers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recognising-missing-value-markers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recognising-missing-value-markers/SKILL.md) · [↑ Contents](#contents)

## Keeping the right duplicate record

<!-- entry: keeping-the-right-duplicate-record -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node keeping-the-right-duplicate-record.mjs
```

**File** · `keeping-the-right-duplicate-record.mjs`

```js
// Keeping the right duplicate record
const preview = (mode, first) => {
  const rows = first
      ? [
          [3, 14],
          [2, 12],
        ]
      : [
          [2, 12],
          [3, 14],
        ],
    winner = mode === 'Last arrival' ? rows[1] : rows.find((r) => r[0] === 3)
  return {
    title: 'Kept revision ' + winner[0] + ' · ' + winner[1] + ' credits',
    table: [['Version', 'Price'], ...rows],
    code: 'df.sort_values(["revision", "row_id"]).drop_duplicates("sku", keep="last")',
    note: 'The authoritative revision is 3. File order is an unreliable proxy for the time of a change.',
  }
}

const result = preview(
  "Last arrival", // Method · Last arrival / Latest revision
  true, // Newest first
)
console.log(result)
```

**Apply** · Reorder the incoming rows and compare keeping the last arrival with keeping the highest revision. Define a business key, sort by the authoritative timestamp and a deterministic tie-breaker, then select the winning row. Retain rejected versions for audit where appropriate.

[Lesson](../guides/lab-databases.md#keeping-the-right-duplicate-record) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-the-right-duplicate-record) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-the-right-duplicate-record/SKILL.md) · [↑ Contents](#contents)

## Validating merge cardinality

<!-- entry: validating-merge-cardinality -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node validating-merge-cardinality.mjs
```

**File** · `validating-merge-cardinality.mjs`

```js
// Validating merge cardinality
const preview = (copies, n) => ({
  title: copies === 1 ? 'Many-to-one check passes' : 'Duplicate venue key',
  bars: { Orders: n, 'Unchecked merge rows': n * copies },
  metrics: { 'Original total': 10 * n, 'Unchecked total': 10 * n * copies },
  code: 'orders.merge(venues, on="venue_id", validate="many_to_one")',
  note: 'Each order is worth ten credits. A validation error should stop this report before the inflated result is used.',
})

const result = preview(
  2, // Directory copies · 1–4
  3, // Orders · 1–8
)
console.log(result)
```

**Apply** · Increase the directory copies and watch the potential output rows and total value. Declare the expected relationship with the merge validation option. Check unmatched keys separately and resolve dimension duplicates at their source.

[Lesson](../guides/lab-databases.md#validating-merge-cardinality) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/validating-merge-cardinality) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/validating-merge-cardinality/SKILL.md) · [↑ Contents](#contents)

## Unpivoting wide spreadsheets

<!-- entry: unpivoting-wide-spreadsheets -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node unpivoting-wide-spreadsheets.mjs
```

**File** · `unpivoting-wide-spreadsheets.mjs`

```js
// Unpivoting wide spreadsheets
const preview = (n) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr'].slice(0, n),
    rows = months.flatMap((m, i) => [
      ['Asha', m, 8 + i],
      ['Bela', m, 14 - i],
    ])
  return {
    title: rows.length + ' monthly measurements',
    code: 'df.melt(id_vars="grower", var_name="month", value_name="crates")',
    table: [['Grower', 'Month', 'Crates'], ...rows],
    note: 'Each month label becomes a value and each original delivery remains associated with one grower.',
  }
}

const result = preview(
  2, // Months · 1–4
)
console.log(result)
```

**Apply** · Add month columns and inspect how the output grows for each grower. Use melt with stable ID columns, a controlled set of measure columns and clear output names. Verify the expected number of rows, including missing observations.

[Lesson](../guides/lab-databases.md#unpivoting-wide-spreadsheets) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unpivoting-wide-spreadsheets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unpivoting-wide-spreadsheets/SKILL.md) · [↑ Contents](#contents)

## Pivot tables with duplicate coordinates

<!-- entry: pivot-tables-with-duplicate-coordinates -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node pivot-tables-with-duplicate-coordinates.mjs
```

**File** · `pivot-tables-with-duplicate-coordinates.mjs`

```js
// Pivot tables with duplicate coordinates
const preview = (fn, second) => ({
  title: 'Till report · ' + fn,
  table: [
    ['Till', 'Mon', 'Tue'],
    ['North', fn === 'sum' ? 10 + second : (10 + second) / 2, 8],
  ],
  tokens: ['Mon · 10', 'Mon · ' + second, 'Tue · 8'],
  code: 'df.pivot_table(index="till", columns="day", values="sales", aggfunc="' + fn + '")',
  note: 'The business question determines whether shifts add together or contribute to an average.',
})

const result = preview(
  "sum", // Aggregate · sum / mean
  14, // Second shift · 2–20
)
console.log(result)
```

**Apply** · Choose sum or mean and vary the second Monday shift. Check the combined Monday value. Use pivot_table with an explicit aggregation function or reject duplicate coordinates if they are invalid. Check the calculation on one repeated pair by hand.

[Lesson](../guides/lab-databases.md#pivot-tables-with-duplicate-coordinates) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pivot-tables-with-duplicate-coordinates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pivot-tables-with-duplicate-coordinates/SKILL.md) · [↑ Contents](#contents)

## Filling short gaps within groups

<!-- entry: filling-short-gaps-within-groups -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node filling-short-gaps-within-groups.mjs
```

**File** · `filling-short-gaps-within-groups.mjs`

```js
// Filling short gaps within groups
const preview = (limit, group) => {
  let last,
    age = 0
  const rows = [
    ['A', 70],
    ['A', null],
    ['A', null],
    ['B', null],
    ['B', 42],
  ].map(([id, x], i) => {
    if (group && i === 3) {
      last = null
      age = 0
    }
    if (x !== null) {
      last = x
      age = 0
    } else age++
    return [id, x ?? '—', age <= limit ? (last ?? '—') : '—']
  })
  return {
    title: group ? 'Isolated panel histories' : 'One shared history',
    table: [['Panel', 'Seen', 'Filled'], ...rows],
    code: 'df.groupby("panel")["brightness"].ffill(limit=' + limit + ')',
    note: 'Rows are already time ordered. A limit counts consecutive missing rows. It does not measure elapsed minutes for irregular input.',
  }
}

const result = preview(
  2, // Carry limit · 1–4
  true, // Group by panel
)
console.log(result)
```

**Apply** · Change the carry limit and turn grouping off to expose cross-device leakage. Sort by entity and time, group by entity and apply a bounded forward fill. Record imputed values separately and consider elapsed time for irregular sampling.

[Lesson](../guides/lab-databases.md#filling-short-gaps-within-groups) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filling-short-gaps-within-groups) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/filling-short-gaps-within-groups/SKILL.md) · [↑ Contents](#contents)

## Safe numeric conversion with rejected rows

<!-- entry: safe-numeric-conversion-with-rejected-rows -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node safe-numeric-conversion-with-rejected-rows.mjs
```

**File** · `safe-numeric-conversion-with-rejected-rows.mjs`

```js
// Safe numeric conversion with rejected rows
const preview = (item) => {
  const rows = ['4', '12', item === 'Blank' ? '' : item].map((x) => [
    x || '(blank)',
    x === '' ? 'Missing' : Number.isFinite(Number(x)) ? Number(x) : 'Review',
  ])
  return {
    title: rows.filter((r) => r[1] === 'Review').length + ' entries to review',
    table: [['Source', 'Parsed'], ...rows],
    code: 'parsed = pd.to_numeric(raw, errors="coerce")\ninvalid = raw.notna() & raw.ne("") & parsed.isna()',
    note: 'Conversion creates a missing value for invalid text. Comparing to the original separates a typo from a genuine blank.',
  }
}

const result = preview(
  "8 kg", // Sample · 8 kg / 8 / 0 / Blank
)
console.log(result)
```

**Apply** · Choose the third sample and inspect the classification beside the numeric values. Preserve the raw column and parse to a separate numeric column. Flag newly missing values after conversion, then review valid ranges before reporting aggregates.

[Lesson](../guides/lab-databases.md#safe-numeric-conversion-with-rejected-rows) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/safe-numeric-conversion-with-rejected-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/safe-numeric-conversion-with-rejected-rows/SKILL.md) · [↑ Contents](#contents)
