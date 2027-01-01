[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# Collection APIs

## Contents

[Deterministic ordering for ties](#deterministic-ordering-for-ties) · [Cursor boundaries on a changing list](#cursor-boundaries-on-a-changing-list) · [Rejecting mismatched page tokens](#rejecting-mismatched-page-tokens) · [Bounded response sizes](#bounded-response-sizes) · [Repeated filters in a query string](#repeated-filters-in-a-query-string) · [Field selection for compact responses](#field-selection-for-compact-responses) · [Batch lookups in caller order](#batch-lookups-in-caller-order) · [Per-item outcomes in a bulk operation](#per-item-outcomes-in-a-bulk-operation)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Deterministic ordering for ties

<!-- entry: deterministic-ordering-for-ties -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node deterministic-ordering-for-ties.mjs
```

**File** · `deterministic-ordering-for-ties.mjs`

```js
// Deterministic ordering for ties
const preview = (tie, reverse) => {
  const rows = [
    ['C', 70],
    ['A', 70],
    ['B', 70],
    ['D', 81],
  ]
  if (reverse) rows.reverse()
  rows.sort((a, b) => b[1] - a[1] || (tie ? a[0].localeCompare(b[0]) : 0))
  return {
    title: 'Order · ' + rows.map((x) => x[0]).join(' → '),
    table: [['Player', 'Points'], ...rows],
    code: 'ORDER BY points DESC' + (tie ? ', player_id ASC' : ''),
    note: 'The identifier breaks display ties consistently. Equal scores can still share a competition rank.',
  }
}

const result = preview(
  true, // Use ID tie-breaker
  false, // Input reversed
)
console.log(result)
```

**Apply** · Change the incoming order and compare the ranking with and without an ID tie-breaker. Append a stable unique field to the requested sort. Use the same direction and tie-breaker in pagination queries and supporting indexes.

[Lesson](../guides/lab-backend.md#deterministic-ordering-for-ties) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deterministic-ordering-for-ties) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deterministic-ordering-for-ties/SKILL.md) · [↑ Contents](#contents)

## Cursor boundaries on a changing list

<!-- entry: cursor-boundaries-on-a-changing-list -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node cursor-boundaries-on-a-changing-list.mjs
```

**File** · `cursor-boundaries-on-a-changing-list.mjs`

```js
// Cursor boundaries on a changing list
const preview = (n) => {
  const all = Array.from({ length: 8 + n }, (_, i) => 8 + n - i)
  return {
    title: n + ' new issues above page one',
    table: [
      ['Method', 'Issue numbers'],
      ['Already seen', '8, 7, 6'],
      ['Skip first 3', all.slice(3, 6).join(', ')],
      [
        'After ID 6',
        all
          .filter((x) => x < 6)
          .slice(0, 3)
          .join(', '),
      ],
    ],
    note: 'The boundary uses the last issue number already seen. Newer issues land before that boundary.',
  }
}

const result = preview(
  1, // New arrivals · 0–3
)
console.log(result)
```

**Apply** · Add one or more newer issues and compare offset-based and key-based continuation. Use a stable unique ordering key for the continuation position. Compare strictly past the last key and define how updates to sort values affect consistency.

[Lesson](../guides/lab-backend.md#cursor-boundaries-on-a-changing-list) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cursor-boundaries-on-a-changing-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cursor-boundaries-on-a-changing-list/SKILL.md) · [↑ Contents](#contents)

## Rejecting mismatched page tokens

<!-- entry: rejecting-mismatched-page-tokens -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node rejecting-mismatched-page-tokens.mjs
```

**File** · `rejecting-mismatched-page-tokens.mjs`

```js
// Rejecting mismatched page tokens
const preview = (medium, sort) => {
  const ok = medium === 'Oils' && sort === 'Title'
  return {
    title: ok ? 'Continue from saved position' : 'Restart the collection',
    table: [
      ['Request', 'Medium', 'Order'],
      ['Token context', 'Oils', 'Title'],
      ['Now', medium, sort],
    ],
    note: 'This shows the server’s associated context. The browser treats the continuation itself as an opaque value.',
  }
}

const result = preview(
  "Oils", // Medium · Oils / Watercolours
  "Title", // Sort · Title / Year
)
console.log(result)
```

**Apply** · Change either the medium or the sort and watch whether the sample token remains usable. Bind each opaque continuation to the allowed query context, order and scope. Validate expiry and scope server-side and return a clear restart instruction.

[Lesson](../guides/lab-backend.md#rejecting-mismatched-page-tokens) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rejecting-mismatched-page-tokens) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rejecting-mismatched-page-tokens/SKILL.md) · [↑ Contents](#contents)

## Bounded response sizes

<!-- entry: bounded-response-sizes -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node bounded-response-sizes.mjs
```

**File** · `bounded-response-sizes.mjs`

```js
// Bounded response sizes
const preview = (size, n) => {
  const bad = size < 0,
    limit = bad ? 0 : Math.min(size || 10, 25),
    count = Math.min(limit, n)
  return {
    title: bad ? 'Invalid page size' : count + ' studios returned',
    metrics: {
      Requested: size,
      Applied: bad ? 'Rejected' : limit,
      Continuation: !bad && count < n ? 'Yes' : 'No',
    },
    note: 'Default 10, maximum 25. Actual results may be fewer if the collection ends.',
  }
}

const result = preview(
  15, // Requested size · -5–50
  61, // Directory size · 1–81
)
console.log(result)
```

**Apply** · Change the requested size, including zero and a negative value. Check the returned count and continuation. Parse an integer, document omission and zero behaviour and cap or reject excessive values consistently. Return a continuation when more records exist.

[Lesson](../guides/lab-backend.md#bounded-response-sizes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bounded-response-sizes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bounded-response-sizes/SKILL.md) · [↑ Contents](#contents)

## Repeated filters in a query string

<!-- entry: repeated-filters-in-a-query-string -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node repeated-filters-in-a-query-string.mjs
```

**File** · `repeated-filters-in-a-query-string.mjs`

```js
// Repeated filters in a query string
const preview = (mode, veg) => {
  const tags = veg ? ['quick', 'veggie'] : ['quick'],
    items = [
      ['Soup', 'quick', 'veggie'],
      ['Stew', 'veggie'],
      ['Toast', 'quick'],
    ],
    hits = items.filter((row) =>
      mode === 'Any' ? tags.some((t) => row.includes(t)) : tags.every((t) => row.includes(t)),
    )
  return {
    title: hits.length + ' recipe matches',
    code: 'GET /recipes?' + tags.map((t) => 'tag=' + t).join('&') + '&mode=' + mode.toLowerCase(),
    list: hits.map((r) => r[0] + ' · ' + r.slice(1).join(' + ')),
    note: 'Every selected tag travels as a separate parameter. The server keeps the collection of values intact.',
  }
}

const result = preview(
  "Any", // Mode · Any / All
  true, // Include veggie
)
console.log(result)
```

**Apply** · Switch between matching either tag and requiring both. Remove the second term and inspect the URL. Read repeated values with a multi-value parser. Validate each term and document the combination rule within and across fields.

[Lesson](../guides/lab-backend.md#repeated-filters-in-a-query-string) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/repeated-filters-in-a-query-string) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/repeated-filters-in-a-query-string/SKILL.md) · [↑ Contents](#contents)

## Field selection for compact responses

<!-- entry: field-selection-for-compact-responses -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node field-selection-for-compact-responses.mjs
```

**File** · `field-selection-for-compact-responses.mjs`

```js
// Field selection for compact responses
const preview = (times, summary) => {
  const obj = {
    id: 'c18',
    name: 'Willow',
    ...(times ? { hours: '08–16' } : {}),
    ...(summary ? { summary: 'Small courtyard, six tables and takeaway service.' } : {}),
  }
  return {
    title: Object.keys(obj).length + ' selected fields',
    code:
      'GET /cafes/c18?fields=' + Object.keys(obj).join(',') + '\n' + JSON.stringify(obj, null, 2),
    metrics: { 'Summary builds': Number(summary) },
    note: 'A field mask controls representation size. Access policy still determines which fields may be requested.',
  }
}

const result = preview(
  false, // Include hours
  false, // Include summary
)
console.log(result)
```

**Apply** · Add hours and a summary to the field list. Compare the body with the compact response. Define a documented selection syntax and allowlist. Validate nested fields, enforce access independently and avoid expensive work for unselected fields.

[Lesson](../guides/lab-backend.md#field-selection-for-compact-responses) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/field-selection-for-compact-responses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/field-selection-for-compact-responses/SKILL.md) · [↑ Contents](#contents)

## Batch lookups in caller order

<!-- entry: batch-lookups-in-caller-order -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node batch-lookups-in-caller-order.mjs
```

**File** · `batch-lookups-in-caller-order.mjs`

```js
// Batch lookups in caller order
const preview = (mode) => {
  const by = { A: 'Azure', B: 'Brick', C: 'Coral' },
    ids = { Missing: ['C', 'Z', 'A'], Repeated: ['A', 'C', 'A'], Reversed: ['C', 'B', 'A'] }[mode]
  return {
    title: 'Request · ' + ids.join(' / '),
    tokens: Object.keys(by)
      .filter((k) => ids.includes(k))
      .map((k) => 'Store · ' + k),
    table: [
      ['Position', 'Code', 'Result'],
      ...ids.map((k, i) => [i + 1, k, by[k] || 'Unavailable']),
    ],
    note: 'Returning one outcome per requested position is part of this batch contract. The storage order can differ.',
  }
}

const result = preview(
  "Missing", // Pattern · Missing / Repeated / Reversed
)
console.log(result)
```

**Apply** · Change the request pattern and compare store order with the rebuilt sequence. Index retrieved rows by stable ID and reconstruct the requested sequence. Define a policy for missing, repeated and inaccessible resources without leaking private records.

[Lesson](../guides/lab-backend.md#batch-lookups-in-caller-order) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/batch-lookups-in-caller-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/batch-lookups-in-caller-order/SKILL.md) · [↑ Contents](#contents)

## Per-item outcomes in a bulk operation

<!-- entry: per-item-outcomes-in-a-bulk-operation -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node per-item-outcomes-in-a-bulk-operation.mjs
```

**File** · `per-item-outcomes-in-a-bulk-operation.mjs`

```js
// Per-item outcomes in a bulk operation
const preview = (mode) => {
  const results = [
    'Saved',
    mode === 'Complete' ? 'Saved' : 'Busy',
    mode === 'Mixed' ? 'Missing label' : 'Saved',
  ]
  return {
    title: results.filter((x) => x === 'Saved').length + ' of 3 saved',
    table: [
      ['Shelf', 'Result', 'Next action'],
      ...results.map((x, i) => [
        'S' + (8 + i),
        x,
        x === 'Busy' ? 'Retry later' : x === 'Saved' ? 'None' : 'Edit label',
      ]),
    ],
    note: 'This contract allows independent success. A single transaction would need a different failure response.',
  }
}

const result = preview(
  "Mixed", // Outcome · Mixed / Busy / Complete
)
console.log(result)
```

**Apply** · Switch between a complete batch, a busy shelf and a mixed failure. Inspect the next action for each item. Declare whether the operation is atomic or supports partial success. Keep stable item identifiers and distinguish retryable errors from records needing correction.

[Lesson](../guides/lab-backend.md#per-item-outcomes-in-a-bulk-operation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/per-item-outcomes-in-a-bulk-operation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/per-item-outcomes-in-a-bulk-operation/SKILL.md) · [↑ Contents](#contents)
