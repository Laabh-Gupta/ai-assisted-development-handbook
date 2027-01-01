[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# Working with JSON data

## Contents

[Extracting JSON values as text or JSON](#extracting-json-values-as-text-or-json) · [Distinguishing a missing JSON key from JSON null](#distinguishing-a-missing-json-key-from-json-null) · [Querying nested JSON paths](#querying-nested-json-paths) · [Expanding a JSON array into rows](#expanding-a-json-array-into-rows) · [JSON containment for nested filters](#json-containment-for-nested-filters) · [Updating one nested JSON value](#updating-one-nested-json-value) · [Building nested JSON from related rows](#building-nested-json-from-related-rows) · [Sorting JSON numbers by value](#sorting-json-numbers-by-value)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Extracting JSON values as text or JSON

<!-- entry: extracting-json-values-as-text-or-json -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node extracting-json-values-as-text-or-json.mjs
```

**File** · `extracting-json-values-as-text-or-json.mjs`

```js
// Extracting JSON values as text or JSON
const preview = (mode, key) => {
  const value = { station: 'Hill', temperature: 18 }[key]
  return {
    title: mode + ' extraction · ' + key,
    code: 'SELECT payload ' + (mode === 'JSON' ? '->' : '->>') + " '" + key + "' FROM weather",
    metrics: {
      Value: mode === 'JSON' ? JSON.stringify(value) : String(value),
      'SQL type': mode === 'JSON' ? 'jsonb' : 'text',
    },
    note: 'The source column is jsonb. A visible number can travel as text after extraction.',
  }
}

const result = preview(
  "JSON", // Operator · JSON / Text
  "station", // Field · station / temperature
)
console.log(result)
```

**Apply** · Select a property and the extraction operator. Compare the returned type and visible quotes. In PostgreSQL use the arrow operator for JSON values and the double-arrow form for text. Cast validated strings explicitly for numeric operations.

[Lesson](../guides/lab-databases.md#extracting-json-values-as-text-or-json) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/extracting-json-values-as-text-or-json) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/extracting-json-values-as-text-or-json/SKILL.md) · [↑ Contents](#contents)

## Distinguishing a missing JSON key from JSON null

<!-- entry: distinguishing-a-missing-json-key-from-json-null -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distinguishing-a-missing-json-key-from-json-null.mjs
```

**File** · `distinguishing-a-missing-json-key-from-json-null.mjs`

```js
// Distinguishing a missing JSON key from JSON null
const preview = (mode) => {
  const present = mode !== 'Missing',
    doc = present ? { lens: mode === 'Named' ? 'Macro' : null } : {}
  return {
    title: 'Profile · ' + mode,
    code: JSON.stringify(doc),
    table: [
      ['Expression', 'Result'],
      ["doc ? 'lens'", String(present)],
      [
        "jsonb_typeof(doc -> 'lens')",
        present ? (mode === 'Named' ? 'string' : 'null') : 'SQL NULL',
      ],
      ["doc ->> 'lens'", mode === 'Named' ? 'Macro' : 'SQL NULL'],
    ],
    note: 'Checking presence first keeps the distinction available for later decisions.',
  }
}

const result = preview(
  "Missing", // Lens · Missing / Unknown / Named
)
console.log(result)
```

**Apply** · Choose all three document forms and compare existence, type and text output. Check top-level key existence with the jsonb question-mark operator and inspect jsonb_typeof on the JSON value before collapsing to text.

[Lesson](../guides/lab-databases.md#distinguishing-a-missing-json-key-from-json-null) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-a-missing-json-key-from-json-null) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-a-missing-json-key-from-json-null/SKILL.md) · [↑ Contents](#contents)

## Querying nested JSON paths

<!-- entry: querying-nested-json-paths -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node querying-nested-json-paths.mjs
```

**File** · `querying-nested-json-paths.mjs`

```js
// Querying nested JSON paths
const preview = (i) => {
  const stops = [{ address: { city: 'Pune' } }, { address: { city: 'Kochi' } }]
  return {
    title: stops[i]?.address.city || 'No stop at index ' + i,
    code: "SELECT plan #>> '{stops," + i + ",address,city}' FROM route",
    trail: ['stops', 'Index ' + i, 'address', 'city'],
    note: 'The array is zero-based and contains only Pune and Kochi. A missing path gives SQL NULL.',
  }
}

const result = preview(
  1, // Index · 0–3
)
console.log(result)
```

**Apply** · Change the stop index and inspect the path, including an index beyond the list. Use a bound path with jsonb_extract_path_text or the path extraction operator. Handle absent keys and unexpected shapes in a deliberate way.

[Lesson](../guides/lab-databases.md#querying-nested-json-paths) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/querying-nested-json-paths) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/querying-nested-json-paths/SKILL.md) · [↑ Contents](#contents)

## Expanding a JSON array into rows

<!-- entry: expanding-a-json-array-into-rows -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node expanding-a-json-array-into-rows.mjs
```

**File** · `expanding-a-json-array-into-rows.mjs`

```js
// Expanding a JSON array into rows
const preview = (n) => {
  const items = ['Bun', 'Roll', 'Tart', 'Twist'].slice(0, n)
  return {
    title: n + ' expanded rows',
    code: "SELECT pos, item FROM receipt\nCROSS JOIN LATERAL jsonb_array_elements(body->'items') WITH ORDINALITY AS x(item,pos)",
    quote: JSON.stringify({ items }),
    table: [['Position', 'Pastry'], ...items.map((x, i) => [i + 1, x])],
    note: 'Ordinality begins at one, while JSON array indexes start at zero. A cross join has no child row for an empty list.',
  }
}

const result = preview(
  3, // Items · 0–4
)
console.log(result)
```

**Apply** · Change how many items are stored. Compare the array with the numbered rows. Use jsonb_array_elements with a lateral join and WITH ORDINALITY when original positions matter. Decide whether receipts with an empty array should survive.

[Lesson](../guides/lab-databases.md#expanding-a-json-array-into-rows) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expanding-a-json-array-into-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/expanding-a-json-array-into-rows/SKILL.md) · [↑ Contents](#contents)

## JSON containment for nested filters

<!-- entry: json-containment-for-nested-filters -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node json-containment-for-nested-filters.mjs
```

**File** · `json-containment-for-nested-filters.mjs`

```js
// JSON containment for nested filters
const preview = (size, colour) => {
  const bikes = [
      [
        'Comet',
        [
          ['Green', 'S'],
          ['Blue', 'M'],
        ],
      ],
      ['Nova', [['Green', 'M']]],
    ],
    ok = (v) => v.some(([c, s]) => c === colour && s === size)
  return {
    title: colour + ' · ' + size,
    code: "variants @> '" + JSON.stringify([{ colour, size }]) + "'::jsonb",
    table: [
      ['Frame', 'Variants', 'Same pair'],
      ...bikes.map(([name, v]) => [
        name,
        v.map((x) => x.join(' ')).join(', '),
        ok(v) ? 'Yes' : 'No',
      ]),
    ],
    note: 'Each candidate object contains both requirements. The SQL shows fixed example values. Bind dynamic input.',
  }
}

const result = preview(
  "M", // Size · M / S
  "Green", // Colour · Green / Blue
)
console.log(result)
```

**Apply** · Change the requested size and compare a bike with separate green and medium variants to one with both together. Use jsonb containment with a structured candidate built from bound values. Check whether multiple conditions must match the same array element.

[Lesson](../guides/lab-databases.md#json-containment-for-nested-filters) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/json-containment-for-nested-filters) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/json-containment-for-nested-filters/SKILL.md) · [↑ Contents](#contents)

## Updating one nested JSON value

<!-- entry: updating-one-nested-json-value -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node updating-one-nested-json-value.mjs
```

**File** · `updating-one-nested-json-value.mjs`

```js
// Updating one nested JSON value
const preview = (size, exists) => {
  const doc = exists ? { theme: { size: 16, contrast: 'high' }, saved: 2 } : { saved: 2 },
    next = exists ? { ...doc, theme: { ...doc.theme, size } } : doc
  return {
    title: exists ? 'Theme size · ' + size : 'Theme object missing',
    before: JSON.stringify(doc),
    after: JSON.stringify(next),
    code: "jsonb_set(prefs, '{theme,size}', to_jsonb(" + size + '), true)',
    note: 'The last argument allows a new final key. Earlier path components must already exist for this operation.',
  }
}

const result = preview(
  18, // Size · 12–24px
  true, // Theme exists
)
console.log(result)
```

**Apply** · Change the font size and remove the parent object. Inspect whether the update path exists. Use jsonb_set with the intended path and a correctly typed replacement. Validate intermediate containers and handle missing parents explicitly.

[Lesson](../guides/lab-databases.md#updating-one-nested-json-value) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/updating-one-nested-json-value) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/updating-one-nested-json-value/SKILL.md) · [↑ Contents](#contents)

## Building nested JSON from related rows

<!-- entry: building-nested-json-from-related-rows -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node building-nested-json-from-related-rows.mjs
```

**File** · `building-nested-json-from-related-rows.mjs`

```js
// Building nested JSON from related rows
const preview = (n) => ({
  title: 'One chapter · ' + n + ' exercises',
  code: "COALESCE(jsonb_agg(jsonb_build_object('id', e.id) ORDER BY e.id) FILTER (WHERE e.id IS NOT NULL), '[]'::jsonb)",
  quote: JSON.stringify({
    chapter: 'Ink',
    exercises: Array.from({ length: n }, (_, i) => ({ id: i + 7 })),
  }),
  note: 'Order the children explicitly and remove the empty row introduced by a left join.',
})

const result = preview(
  2, // Exercises · 0–4
)
console.log(result)
```

**Apply** · Change the number of exercises, including zero. Check the nested payload. Construct child objects with jsonb_build_object, order inside jsonb_agg and exclude null placeholders from a left join. Coalesce an empty group to an empty array.

[Lesson](../guides/lab-databases.md#building-nested-json-from-related-rows) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/building-nested-json-from-related-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/building-nested-json-from-related-rows/SKILL.md) · [↑ Contents](#contents)

## Sorting JSON numbers by value

<!-- entry: sorting-json-numbers-by-value -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sorting-json-numbers-by-value.mjs
```

**File** · `sorting-json-numbers-by-value.mjs`

```js
// Sorting JSON numbers by value
const preview = (kind, missing) => {
  const values = ['100', '20', '3'].sort(
    kind === 'Text' ? undefined : (a, b) => Number(a) - Number(b),
  )
  return {
    title: kind + ' ordering',
    tokens: [...values.map((x) => x + 'g'), ...(missing ? ['Unknown'] : [])],
    code:
      "ORDER BY (attributes->>'grams')" + (kind === 'Numeric' ? '::numeric' : '') + ' NULLS LAST',
    note: 'The sample has validated numeric values and an optional missing key. Free-form text would need a validation step before casting.',
  }
}

const result = preview(
  "Text", // Ordering · Text / Numeric
  true, // Unknown weight
)
console.log(result)
```

**Apply** · Switch the sort between text and numeric. Add a missing reading and inspect its placement. Validate the JSON type before casting and define an explicit position for missing or invalid entries. Use a typed column for frequently filtered measures.

[Lesson](../guides/lab-databases.md#sorting-json-numbers-by-value) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sorting-json-numbers-by-value) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sorting-json-numbers-by-value/SKILL.md) · [↑ Contents](#contents)
