[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# Evolving API contracts

## Contents

[Problem details for API errors](#problem-details-for-api-errors) · [JSON Merge Patch for small edits](#json-merge-patch-for-small-edits) · [Ordered JSON Patch operations](#ordered-json-patch-operations) · [Introducing optional response fields](#introducing-optional-response-fields) · [Unknown enum values in older clients](#unknown-enum-values-in-older-clients) · [Deprecation notices for API clients](#deprecation-notices-for-api-clients) · [Lossless large identifiers in JSON](#lossless-large-identifiers-in-json) · [Migrating a renamed API property](#migrating-a-renamed-api-property)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Problem details for API errors

<!-- entry: problem-details-for-api-errors -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node problem-details-for-api-errors.mjs
```

**File** · `problem-details-for-api-errors.mjs`

```js
// Problem details for API errors
const preview = (p) => {
  const full = p === 'Class full',
    code = full ? 409 : 422
  return {
    title: 'HTTP ' + code + ' · ' + p,
    code: JSON.stringify(
      {
        type: 'https://example.org/problems/' + (full ? 'capacity' : 'deadline'),
        title: p,
        status: code,
        detail: full ? 'All 12 places are taken.' : 'Registration closed on 10 June.',
      },
      null,
      2,
    ),
    note: 'Use application/problem+json. This service distinguishes a capacity conflict from a failed date requirement.',
  }
}

const result = preview(
  "Class full", // Problem · Class full / Deadline passed
)
console.log(result)
```

**Apply** · Choose a failure and compare the stable category with the displayed explanation. Return application/problem+json with a stable type URI, concise title and matching HTTP status. Use safe details and keep internal debugging data separate.

[Lesson](../guides/lab-backend.md#problem-details-for-api-errors) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/problem-details-for-api-errors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/problem-details-for-api-errors/SKILL.md) · [↑ Contents](#contents)

## JSON Merge Patch for small edits

<!-- entry: json-merge-patch-for-small-edits -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node json-merge-patch-for-small-edits.mjs
```

**File** · `json-merge-patch-for-small-edits.mjs`

```js
// JSON Merge Patch for small edits
const preview = (op) => {
  const old = { name: 'Vale', phone: 'desk 4' },
    patch = op === 'Omit' ? {} : { phone: op === 'Remove' ? null : 'desk 7' },
    next = { ...old, ...patch }
  if (patch.phone === null) delete next.phone
  return {
    title: 'Merge patch · ' + op,
    code: JSON.stringify(patch),
    before: JSON.stringify(old),
    after: JSON.stringify(next),
    note: 'Omit means leave the current value alone. Removal drops the property from the resulting object.',
  }
}

const result = preview(
  "Replace", // Edit · Replace / Omit / Remove
)
console.log(result)
```

**Apply** · Leave the phone field out, replace it or remove it. Compare the card with the patch. Use application/merge-patch+json, validate the result and remember that arrays are replaced as a whole. Choose a different contract if storing a literal null is essential.

[Lesson](../guides/lab-backend.md#json-merge-patch-for-small-edits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/json-merge-patch-for-small-edits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/json-merge-patch-for-small-edits/SKILL.md) · [↑ Contents](#contents)

## Ordered JSON Patch operations

<!-- entry: ordered-json-patch-operations -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node ordered-json-patch-operations.mjs
```

**File** · `ordered-json-patch-operations.mjs`

```js
// Ordered JSON Patch operations
const preview = (track) => {
  const a = ['Stone', track, 'Dusk'],
    ok = track === 'Dawn'
  return {
    title: ok ? 'Two operations applied' : 'Test failed · no changes',
    code: '[{"op":"test","path":"/1","value":"Dawn"},\n {"op":"replace","path":"/1","value":"Rain"}]',
    before: a.join(' / '),
    after: (ok ? ['Stone', 'Rain', 'Dusk'] : a).join(' / '),
    note: 'Index 1 means the second track. The test protects this specific edit against an unexpected current value.',
  }
}

const result = preview(
  "Dawn", // Current second track · Dawn / Noon
)
console.log(result)
```

**Apply** · Change the current second song and compare success with a failed test operation. Validate permitted operation paths, apply operations in order and reject the entire HTTP patch when a required test fails. Check the final document constraints.

[Lesson](../guides/lab-backend.md#ordered-json-patch-operations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ordered-json-patch-operations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ordered-json-patch-operations/SKILL.md) · [↑ Contents](#contents)

## Introducing optional response fields

<!-- entry: introducing-optional-response-fields -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node introducing-optional-response-fields.mjs
```

**File** · `introducing-optional-response-fields.mjs`

```js
// Introducing optional response fields
const preview = (add, reader) => {
  const record = { route: 'N7', ...(add ? { platform: 3 } : {}) },
    reject = add && reader === 'Strict'
  return {
    title: reject ? 'Existing client rejects response' : 'Route displayed · N7',
    code: JSON.stringify(record),
    metrics: { Reader: reader, 'Unknown fields': Number(add) },
    note: reject
      ? 'Review or version the contract before sending this shape to that client.'
      : 'The original route field and its type are preserved.',
  }
}

const result = preview(
  true, // Add platform
  "Tolerant", // Reader · Tolerant / Strict
)
console.log(result)
```

**Apply** · Compare a tolerant reader with a strict schema when the extra field appears. Keep the meaning and type of existing keys stable. Check real client contracts and reserve breaking changes for a coordinated transition.

[Lesson](../guides/lab-backend.md#introducing-optional-response-fields) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/introducing-optional-response-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/introducing-optional-response-fields/SKILL.md) · [↑ Contents](#contents)

## Unknown enum values in older clients

<!-- entry: unknown-enum-values-in-older-clients -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node unknown-enum-values-in-older-clients.mjs
```

**File** · `unknown-enum-values-in-older-clients.mjs`

```js
// Unknown enum values in older clients
const preview = (value) => {
  const known = {
      Loaned: ['On loan', 'Request renewal'],
      Returned: ['Checked in', 'View history'],
    },
    result = known[value] || ['Status unavailable', 'Refresh details']
  return {
    title: result[0],
    table: [
      ['Server value', 'Old app action'],
      [value, result[1]],
    ],
    note: known[value]
      ? 'The client recognises this status.'
      : 'The fallback keeps the item visible while avoiding assumptions about its state.',
  }
}

const result = preview(
  "Repair", // Server status · Repair / Loaned / Returned
)
console.log(result)
```

**Apply** · Select a recognised status and then the new Repair value. Watch the available action. Implement an explicit fallback for unrecognised values. Show a safe neutral label, preserve the raw value where appropriate and limit consequential actions.

[Lesson](../guides/lab-backend.md#unknown-enum-values-in-older-clients) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unknown-enum-values-in-older-clients) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unknown-enum-values-in-older-clients/SKILL.md) · [↑ Contents](#contents)

## Deprecation notices for API clients

<!-- entry: deprecation-notices-for-api-clients -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node deprecation-notices-for-api-clients.mjs
```

**File** · `deprecation-notices-for-api-clients.mjs`

```js
// Deprecation notices for API clients
const preview = (route, sunset) => {
  const old = route === 'Legacy'
  return {
    title: '200 OK · ' + route,
    code: old
      ? 'Deprecation: @1798761600\nLink: </migration/stops>; rel="deprecation"' +
        (sunset ? '\nSunset: Thu, 01 Jul 2027 00:00:00 GMT' : '')
      : 'GET /v2/stops',
    note: old
      ? 'Deprecation begins 1 January 2027 UTC. A separate sunset describes a planned end of service.'
      : 'The current route needs no migration notice.',
  }
}

const result = preview(
  "Legacy", // Route · Legacy / Current
  true, // Retirement scheduled
)
console.log(result)
```

**Apply** · Switch between the current route and the older route. Add or remove the planned retirement date. Use the standard Deprecation date syntax, publish a migration link and communicate any firm retirement with an appropriate Sunset value. Measure remaining usage.

[Lesson](../guides/lab-backend.md#deprecation-notices-for-api-clients) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deprecation-notices-for-api-clients) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deprecation-notices-for-api-clients/SKILL.md) · [↑ Contents](#contents)

## Lossless large identifiers in JSON

<!-- entry: lossless-large-identifiers-in-json -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node lossless-large-identifiers-in-json.mjs
```

**File** · `lossless-large-identifiers-in-json.mjs`

```js
// Lossless large identifiers in JSON
const preview = (mode) => {
  const source = ['9007199254740992', '9007199254740993'],
    decoded = source.map((x) => (mode === 'Number' ? String(Number(x)) : x))
  return {
    title: new Set(decoded).size + ' distinct keys after parsing',
    table: [['Original', 'Browser value'], ...source.map((x, i) => [x, decoded[i]])],
    note: 'Both IDs above the safe integer range survive as strings. Converting these two to Number merges them.',
  }
}

const result = preview(
  "Number", // Encode as · Number / String
)
console.log(result)
```

**Apply** · Switch between strings and numbers and inspect how many distinct IDs survive parsing. Treat opaque IDs as strings throughout the wire contract, database mapping and UI. Avoid arithmetic conversion or formatting meant for measurements.

[Lesson](../guides/lab-backend.md#lossless-large-identifiers-in-json) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/lossless-large-identifiers-in-json) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/lossless-large-identifiers-in-json/SKILL.md) · [↑ Contents](#contents)

## Migrating a renamed API property

<!-- entry: migrating-a-renamed-api-property -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node migrating-a-renamed-api-property.mjs
```

**File** · `migrating-a-renamed-api-property.mjs`

```js
// Migrating a renamed API property
const preview = (mode) => {
  const x =
      mode === 'Old'
        ? { venue: 'Hall A' }
        : mode === 'New'
          ? { location: 'Hall A' }
          : { venue: 'Hall A', location: mode === 'Conflict' ? 'Hall B' : 'Hall A' },
    conflict = x.venue && x.location && x.venue !== x.location
  return {
    title: conflict ? 'Conflicting field values' : 'One canonical location',
    before: JSON.stringify(x),
    after: conflict
      ? 'Reject and explain mismatch'
      : JSON.stringify({ location: x.location ?? x.venue }),
    note: 'Handle old names at the boundary so internal code uses just one name.',
  }
}

const result = preview(
  "Old", // Caller · Old / New / Both agree / Conflict
)
console.log(result)
```

**Apply** · Try an old caller, a new caller and a request that sends both names with different values. Accept the legacy name for a documented period, normalise at the boundary and reject conflicting aliases. Measure usage before removing the old name.

[Lesson](../guides/lab-backend.md#migrating-a-renamed-api-property) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/migrating-a-renamed-api-property) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/migrating-a-renamed-api-property/SKILL.md) · [↑ Contents](#contents)
