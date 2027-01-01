[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# GraphQL operations

## Contents

[GraphQL selection sets](#graphql-selection-sets) · [GraphQL operation variables](#graphql-operation-variables) · [GraphQL aliases for repeated fields](#graphql-aliases-for-repeated-fields) · [Shared GraphQL fragments](#shared-graphql-fragments) · [Conditional fields with GraphQL directives](#conditional-fields-with-graphql-directives) · [GraphQL unions with inline fragments](#graphql-unions-with-inline-fragments) · [GraphQL null propagation](#graphql-null-propagation) · [Batched GraphQL field resolvers](#batched-graphql-field-resolvers)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## GraphQL selection sets

<!-- entry: graphql-selection-sets -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node graphql-selection-sets.mjs
```

**File** · `graphql-selection-sets.mjs`

```js
// GraphQL selection sets
const preview = (p, d) => {
  const station = {
    name: 'Meadow',
    ...(p ? { platforms: 4 } : {}),
    ...(d ? { district: 'West' } : {}),
  }
  return {
    title: Object.keys(station).length + ' selected fields',
    code:
      'query Station { station { ' +
      Object.keys(station).join(' ') +
      ' } }\n\n' +
      JSON.stringify({ data: { station } }, null, 2),
    note: 'The selection controls the returned shape. The server still needs efficient field resolvers.',
  }
}

const result = preview(
  true, // Include platforms
  false, // Include district
)
console.log(result)
```

**Apply** · Add one field at a time and compare the query with the resulting object. Design a named operation with a valid selection set for each object field. Check the reported response shape and profile resolver work independently.

[Lesson](../guides/lab-backend.md#graphql-selection-sets) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-selection-sets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-selection-sets/SKILL.md) · [↑ Contents](#contents)

## GraphQL operation variables

<!-- entry: graphql-operation-variables -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node graphql-operation-variables.mjs
```

**File** · `graphql-operation-variables.mjs`

```js
// GraphQL operation variables
const preview = (raw) => {
  const id = raw.trim()
  return {
    title: id ? 'Look up ' + id : 'Required ID missing',
    code:
      'query Show($id: ID!) { show(id: $id) { title } }\n\nVariables\n' +
      JSON.stringify(id ? { id } : {}),
    note: 'This form omits a blank identifier. The non-null ID variable then fails validation. The operation text never changes.',
  }
}

const result = preview(
  "E12", // Event ID
)
console.log(result)
```

**Apply** · Type a different event ID, then omit it. Compare the operation and variables. Declare variable types on a named operation and pass values in the variables payload. Validate missing required variables before invoking the resolver.

[Lesson](../guides/lab-backend.md#graphql-operation-variables) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-operation-variables) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-operation-variables/SKILL.md) · [↑ Contents](#contents)

## GraphQL aliases for repeated fields

<!-- entry: graphql-aliases-for-repeated-fields -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node graphql-aliases-for-repeated-fields.mjs
```

**File** · `graphql-aliases-for-repeated-fields.mjs`

```js
// GraphQL aliases for repeated fields
const preview = (yes) => ({
  title: yes ? 'Both counts have names' : 'Conflicting response names',
  code:
    'query Attendance {\n  ' +
    (yes ? 'morning: ' : '') +
    'count(hour: 9)\n  ' +
    (yes ? 'evening: ' : '') +
    'count(hour: 18)\n}',
  quote: yes ? '{"morning":18,"evening":42}' : 'Both selections would write to count.',
  note: 'The server still resolves the count field twice. Aliases change the response keys.',
})

const result = preview(
  true, // Use aliases
)
console.log(result)
```

**Apply** · Switch the aliases on and off. Inspect the field names that would reach the client. Assign descriptive aliases to conflicting field selections. Keep the original schema field and arguments intact and read the result by alias.

[Lesson](../guides/lab-backend.md#graphql-aliases-for-repeated-fields) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-aliases-for-repeated-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-aliases-for-repeated-fields/SKILL.md) · [↑ Contents](#contents)

## Shared GraphQL fragments

<!-- entry: shared-graphql-fragments -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node shared-graphql-fragments.mjs
```

**File** · `shared-graphql-fragments.mjs`

```js
// Shared GraphQL fragments
const preview = (org) => {
  const fields = 'name' + (org ? ' organisation' : '')
  return {
    title: 'Person card · ' + (org ? 'extended' : 'compact'),
    code:
      'fragment Card on Person { ' +
      fields +
      ' }\nquery Talk { speaker { ...Card } host { ...Card } }',
    table: [
      ['Role', 'Selected fields'],
      ['Speaker', fields],
      ['Host', fields],
    ],
    note: 'Both positions must return a compatible type. Fragment reuse keeps the fields aligned.',
  }
}

const result = preview(
  false, // Include organisation
)
console.log(result)
```

**Apply** · Add an organisation to the fragment and inspect both resulting cards. Declare the fragment with a compatible type condition. Use it in each selection and include its definition in the submitted document.

[Lesson](../guides/lab-backend.md#shared-graphql-fragments) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/shared-graphql-fragments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/shared-graphql-fragments/SKILL.md) · [↑ Contents](#contents)

## Conditional fields with GraphQL directives

<!-- entry: conditional-fields-with-graphql-directives -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node conditional-fields-with-graphql-directives.mjs
```

**File** · `conditional-fields-with-graphql-directives.mjs`

```js
// Conditional fields with GraphQL directives
const preview = (open, has) => ({
  title: open ? 'Biography requested' : 'Biography omitted',
  code: 'query Author($open: Boolean!) { author { name bio @include(if: $open) } }',
  quote: JSON.stringify({
    author: { name: 'Nila', ...(open ? { bio: has ? 'Travel essayist.' : '' } : {}) },
  }),
  note:
    'The source ' +
    (has ? 'contains a biography.' : 'has no biography.') +
    ' The directive decides whether the key is present.',
})

const result = preview(
  false, // Open panel
  true, // Biography present
)
console.log(result)
```

**Apply** · Toggle the panel and choose an author with no biography. Compare absence with an empty value. Use include or skip directives with boolean variables. Handle an omitted field separately from a field returned with an empty value.

[Lesson](../guides/lab-backend.md#conditional-fields-with-graphql-directives) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-fields-with-graphql-directives) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-fields-with-graphql-directives/SKILL.md) · [↑ Contents](#contents)

## GraphQL unions with inline fragments

<!-- entry: graphql-unions-with-inline-fragments -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node graphql-unions-with-inline-fragments.mjs
```

**File** · `graphql-unions-with-inline-fragments.mjs`

```js
// GraphQL unions with inline fragments
const preview = (type) => {
  const x = {
    __typename: type,
    ...(type === 'Person' ? { name: 'Dara' } : type === 'Book' ? { title: 'First frost' } : {}),
  }
  return {
    title: x.name || x.title || 'Other library item',
    code: 'query Search { result { __typename ... on Person { name } ... on Book { title } } }',
    quote: JSON.stringify(x),
    note: 'The type name tells the client which card to use. Unknown types fall back to a general label.',
  }
}

const result = preview(
  "Person", // Match · Person / Book / Audio
)
console.log(result)
```

**Apply** · Choose a result type and inspect the fields selected by the same operation. Select __typename and add inline fragments for each supported type. Handle a future type in the client without assuming its fields match a known one.

[Lesson](../guides/lab-backend.md#graphql-unions-with-inline-fragments) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-unions-with-inline-fragments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-unions-with-inline-fragments/SKILL.md) · [↑ Contents](#contents)

## GraphQL null propagation

<!-- entry: graphql-null-propagation -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node graphql-null-propagation.mjs
```

**File** · `graphql-null-propagation.mjs`

```js
// GraphQL null propagation
const preview = (type, fail) => {
  const data = !fail
    ? { venue: { name: 'Vale', room: { capacity: 38 } } }
    : type === 'Room'
      ? { venue: { name: 'Vale', room: null } }
      : { venue: null }
  return {
    title: fail ? 'Failure reaches ' + (type === 'Room' ? 'room' : 'venue') : 'Complete venue',
    code:
      'venue: Venue\nroom: ' +
      type +
      '\ncapacity: Int!\n\n' +
      JSON.stringify(
        {
          data,
          ...(fail
            ? { errors: [{ message: 'Capacity unavailable', path: ['venue', 'room', 'capacity'] }] }
            : {}),
        },
        null,
        2,
      ),
    note: 'The error path identifies capacity even when propagation removes a larger part of the returned data.',
  }
}

const result = preview(
  "Room", // Room type · Room / Room!
  true, // Capacity fails
)
console.log(result)
```

**Apply** · Change the room’s nullability and compare how much of the venue remains visible. Choose non-null boundaries deliberately and inspect the errors path together with returned data. Test partial results and root-level failure.

[Lesson](../guides/lab-backend.md#graphql-null-propagation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-null-propagation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-null-propagation/SKILL.md) · [↑ Contents](#contents)

## Batched GraphQL field resolvers

<!-- entry: batched-graphql-field-resolvers -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node batched-graphql-field-resolvers.mjs
```

**File** · `batched-graphql-field-resolvers.mjs`

```js
// Batched GraphQL field resolvers
const preview = (n, shared) => {
  const ids = Array.from({ length: n }, (_, i) => (shared ? (i % 2) + 1 : i + 1))
  return {
    title: n + ' issues · ' + new Set(ids).size + ' artists',
    bars: { 'Per issue': n, 'Deduplicate only': new Set(ids).size, 'One batch': 1 },
    tokens: ids.map((k, i) => 'Issue ' + (i + 1) + ' → A' + k),
    note: 'Counts cover artist lookups only. The batch must map returned artists back to the requested keys.',
  }
}

const result = preview(
  6, // Issue count · 2–12
  true, // Shared artist
)
console.log(result)
```

**Apply** · Increase the issue count and compare per-issue, per-key and single-batch lookup counts. Create a loader per request and access scope. Batch compatible keys and return a result for each key in order, including a clear missing-value policy.

[Lesson](../guides/lab-backend.md#batched-graphql-field-resolvers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/batched-graphql-field-resolvers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/batched-graphql-field-resolvers/SKILL.md) · [↑ Contents](#contents)
