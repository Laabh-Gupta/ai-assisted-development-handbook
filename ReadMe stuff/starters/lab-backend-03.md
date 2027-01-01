[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# Validating request bodies

## Contents

[Required fields and explicit empty values](#required-fields-and-explicit-empty-values) · [Exactly one request shape](#exactly-one-request-shape) · [Dependent request properties](#dependent-request-properties) · [Rejecting unknown write fields](#rejecting-unknown-write-fields) · [Array limits and distinct entries](#array-limits-and-distinct-entries) · [Validating a discriminated request](#validating-a-discriminated-request) · [Defaults without overwriting false values](#defaults-without-overwriting-false-values) · [Validation errors with precise field paths](#validation-errors-with-precise-field-paths)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Required fields and explicit empty values

<!-- entry: required-fields-and-explicit-empty-values -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node required-fields-and-explicit-empty-values.mjs
```

**File** · `required-fields-and-explicit-empty-values.mjs`

```js
// Required fields and explicit empty values
const preview = (mode) => {
  const exists = mode !== 'Omitted',
    str = ['Blank', 'Present'].includes(mode),
    ok = mode === 'Present'
  return {
    title: ok ? 'Credit accepted' : 'Credit incomplete',
    code: JSON.stringify(exists ? { credit: str ? (ok ? 'Ola' : '') : null } : {}),
    check: [
      ['Key present', exists],
      ['String value', str],
      ['Nonblank credit', ok],
    ],
    note: 'Presence, type and meaningful content are separate decisions. This contract needs all three.',
  }
}

const result = preview(
  "Omitted", // Credit · Omitted / Null / Blank / Present
)
console.log(result)
```

**Apply** · Send a missing key, an explicit null, an empty string and a real credit. Compare the checks. Combine required properties with an explicit type, length constraints and a policy for whitespace. Decide separately whether an explicit null value is allowed.

[Lesson](../guides/lab-backend.md#required-fields-and-explicit-empty-values) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/required-fields-and-explicit-empty-values) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/required-fields-and-explicit-empty-values/SKILL.md) · [↑ Contents](#contents)

## Exactly one request shape

<!-- entry: exactly-one-request-shape -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node exactly-one-request-shape.mjs
```

**File** · `exactly-one-request-shape.mjs`

```js
// Exactly one request shape
const preview = (locker, street) => {
  const matches = Number(locker) + Number(street)
  return {
    title:
      matches === 1 ? 'One route selected' : matches ? 'Ambiguous delivery' : 'Missing destination',
    table: [
      ['Schema', 'Match'],
      ['Locker', locker ? 'Yes' : 'No'],
      ['Street', street ? 'Yes' : 'No'],
    ],
    metrics: { 'Matching branches': matches },
    note: 'oneOf requires exactly one successful branch. An inclusive anyOf would accept both.',
  }
}

const result = preview(
  true, // Locker code
  true, // Street address
)
console.log(result)
```

**Apply** · Enable each address type separately and then both together. Use oneOf for mutually exclusive schema branches. Require each branch’s distinguishing fields and test overlap, absence and valid options.

[Lesson](../guides/lab-backend.md#exactly-one-request-shape) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/exactly-one-request-shape) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/exactly-one-request-shape/SKILL.md) · [↑ Contents](#contents)

## Dependent request properties

<!-- entry: dependent-request-properties -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node dependent-request-properties.mjs
```

**File** · `dependent-request-properties.mjs`

```js
// Dependent request properties
const preview = (reading, unit) => {
  const value = reading === 'Zero' ? 0 : 18,
    present = reading !== 'Absent'
  return {
    title: present && !unit ? 'Unit required' : 'Dependency satisfied',
    code: JSON.stringify({
      note: 'Harbour',
      ...(present ? { speed: value } : {}),
      ...(unit ? { unit: 'km/h' } : {}),
    }),
    note: 'The condition tests the presence of speed. Testing its truthiness would miss a valid zero.',
  }
}

const result = preview(
  "Zero", // Reading · Zero / Positive / Absent
  false, // Unit supplied
)
console.log(result)
```

**Apply** · Send a speed of zero and omit its unit. Compare that with leaving the speed out entirely. Declare a dependentRequired relationship or use the validator’s equivalent. Add the reverse dependency separately if it is part of the contract.

[Lesson](../guides/lab-backend.md#dependent-request-properties) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/dependent-request-properties) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/dependent-request-properties/SKILL.md) · [↑ Contents](#contents)

## Rejecting unknown write fields

<!-- entry: rejecting-unknown-write-fields -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node rejecting-unknown-write-fields.mjs
```

**File** · `rejecting-unknown-write-fields.mjs`

```js
// Rejecting unknown write fields
const preview = (field, strict) => {
  const extra = field !== 'nickname',
    reject = extra && strict
  return {
    title: reject ? 'Unknown field · ' + field : 'Update accepted',
    code: JSON.stringify({ [field]: 'Sam', colour: 'teal' }),
    before: 'Lin · navy',
    after: reject ? 'Lin · navy' : (extra ? 'Lin' : 'Sam') + ' · teal',
    note: extra
      ? 'A permissive handler may silently ignore the misspelling. Explicit field mapping is still required.'
      : 'Both supplied names are part of the writable contract.',
  }
}

const result = preview(
  "nicknme", // Nickname key · nicknme / nickname
  true, // Strict
)
console.log(result)
```

**Apply** · Compare the strict and permissive policies, then correct the misspelling. Declare allowed writable properties and choose an explicit policy for unknown keys. Consider version compatibility before tightening an existing public endpoint.

[Lesson](../guides/lab-backend.md#rejecting-unknown-write-fields) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rejecting-unknown-write-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rejecting-unknown-write-fields/SKILL.md) · [↑ Contents](#contents)

## Array limits and distinct entries

<!-- entry: array-limits-and-distinct-entries -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node array-limits-and-distinct-entries.mjs
```

**File** · `array-limits-and-distinct-entries.mjs`

```js
// Array limits and distinct entries
const preview = (choice) => {
  const a = {
      Repeated: ['B', 'C', 'B'],
      Distinct: ['A', 'B', 'C'],
      Empty: [],
      'Too many': ['A', 'B', 'C', 'D'],
    }[choice],
    unique = new Set(a).size === a.length
  return {
    title: a.length >= 1 && a.length <= 3 && unique ? 'Sessions accepted' : 'Check session codes',
    tokens: a.length ? a : ['Empty array'],
    check: [
      ['At least one', a.length >= 1],
      ['No more than three', a.length <= 3],
      ['Each code unique', unique],
    ],
    note: 'This model compares exact codes. Case-insensitive matching would need a documented normalisation step.',
  }
}

const result = preview(
  "Repeated", // Codes · Repeated / Distinct / Empty / Too many
)
console.log(result)
```

**Apply** · Try a repeated code, no codes and an oversized request. Inspect each condition. Use minItems, maxItems and uniqueItems for scalar entries. Define normalisation and an explicit identity rule for objects when equality means more than exact value.

[Lesson](../guides/lab-backend.md#array-limits-and-distinct-entries) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/array-limits-and-distinct-entries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/array-limits-and-distinct-entries/SKILL.md) · [↑ Contents](#contents)

## Validating a discriminated request

<!-- entry: validating-a-discriminated-request -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node validating-a-discriminated-request.mjs
```

**File** · `validating-a-discriminated-request.mjs`

```js
// Validating a discriminated request
const preview = (kind, detail) => {
  const need = { Booklet: 'Pages', Poster: 'Dimensions' }[kind]
  return {
    title: !need
      ? 'Unknown print type'
      : detail === need
        ? 'Valid ' + kind.toLowerCase()
        : 'Expected ' + need.toLowerCase(),
    trail: ['Read kind', kind, need ? 'Validate ' + need : 'Reject'],
    code: JSON.stringify({
      kind,
      ...(detail === 'Dimensions' ? { width: 40, height: 60 } : { pages: 24 }),
    }),
    note: 'The kind chooses a branch before its fields are checked. Extra field values cannot change the requested format.',
  }
}

const result = preview(
  "Booklet", // Kind · Booklet / Poster / Unknown
  "Dimensions", // Detail · Dimensions / Pages
)
console.log(result)
```

**Apply** · Choose the format and switch the supplied detail. Follow the validation path. Use a required discriminating property with a fixed value in each schema branch. Validate branch-specific requirements and report unsupported kinds directly.

[Lesson](../guides/lab-backend.md#validating-a-discriminated-request) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/validating-a-discriminated-request) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/validating-a-discriminated-request/SKILL.md) · [↑ Contents](#contents)

## Defaults without overwriting false values

<!-- entry: defaults-without-overwriting-false-values -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node defaults-without-overwriting-false-values.mjs
```

**File** · `defaults-without-overwriting-false-values.mjs`

```js
// Defaults without overwriting false values
const preview = (mode) => {
  const obj = mode === 'Omitted' ? {} : { reminders: mode === 'Zero' ? 0 : 3 }
  return {
    title: 'Reminder preference · ' + mode,
    code: JSON.stringify(obj),
    table: [
      ['Fallback', 'Emails'],
      ['value || 2', obj.reminders || 2],
      ['value ?? 2', obj.reminders ?? 2],
    ],
    note: 'A nullish fallback preserves zero. Decide separately whether an explicit empty value should be rejected.',
  }
}

const result = preview(
  "Zero", // Input · Zero / Omitted / Three
)
console.log(result)
```

**Apply** · Choose zero or omit the field. Compare a truthiness fallback with a missing-only fallback. Check property presence or use a nullish fallback when appropriate. Remember that a JSON Schema default is an annotation unless the tool applies it explicitly.

[Lesson](../guides/lab-backend.md#defaults-without-overwriting-false-values) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/defaults-without-overwriting-false-values) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/defaults-without-overwriting-false-values/SKILL.md) · [↑ Contents](#contents)

## Validation errors with precise field paths

<!-- entry: validation-errors-with-precise-field-paths -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node validation-errors-with-precise-field-paths.mjs
```

**File** · `validation-errors-with-precise-field-paths.mjs`

```js
// Validation errors with precise field paths
const preview = (row, field) => ({
  title: 'Stop ' + row + ' · enter ' + field,
  code: JSON.stringify({ code: 'required', pointer: '/stops/' + (row - 1) + '/' + field }, null, 2),
  trail: ['stops', 'Index ' + (row - 1), field],
  note: 'The client converts a zero-based index to a readable row label. It can focus that input without parsing the error text.',
})

const result = preview(
  2, // Stop · 1–3
  "postcode", // Field · postcode / town
)
console.log(result)
```

**Apply** · Move the invalid field between stops. Compare the machine path with the human row number. Return structured error objects with a stable code and a path such as a JSON Pointer. Escape property names correctly and avoid returning sensitive input values.

[Lesson](../guides/lab-backend.md#validation-errors-with-precise-field-paths) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/validation-errors-with-precise-field-paths) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/validation-errors-with-precise-field-paths/SKILL.md) · [↑ Contents](#contents)
