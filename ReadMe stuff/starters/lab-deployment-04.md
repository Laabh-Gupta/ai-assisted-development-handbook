[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# Contract tests for APIs

## Contents

[Selecting consumer contract fields](#selecting-consumer-contract-fields) · [Choosing exact and type-based response matchers](#choosing-exact-and-type-based-response-matchers) · [Preparing provider states independently](#preparing-provider-states-independently) · [Testing a request built by a real client](#testing-a-request-built-by-a-real-client) · [Specifying list shape and minimum length](#specifying-list-shape-and-minimum-length) · [Contracting for a known error response](#contracting-for-a-known-error-response) · [Replaying consumer expectations against a provider](#replaying-consumer-expectations-against-a-provider) · [Checking compatibility across active client versions](#checking-compatibility-across-active-client-versions)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Selecting consumer contract fields

<!-- entry: selecting-consumer-contract-fields -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node selecting-consumer-contract-fields.mjs
```

**File** · `selecting-consumer-contract-fields.mjs`

```js
// Selecting consumer contract fields
const preview = (v) => {
  const obj = {
    title: 'Atlas',
    ...(v === 'No author' ? {} : { author: 'Mira' }),
    ...(v === 'Extra publisher' ? { publisher: 'Oak' } : {}),
  }
  return {
    title: v === 'No author' ? 'Required field missing' : 'Consumer can render the card',
    code: JSON.stringify(obj, null, 2),
    check: [
      ['Reader contract', v !== 'No author'],
      ['Exact original snapshot', v === 'Original'],
    ],
    note: 'This client tolerates extra fields. A strict decoder may have a different contract and should be tested as it is used.',
  }
}

const result = preview(
  "Original", // Provider response · Original / Extra publisher / No author
)
console.log(result)
```

**Apply** · Add a harmless publisher field or remove the author and compare two test styles. Trace the client’s deserialisation and display logic. Assert the needed fields and their types, accounting for whether the client tolerates extra fields.

[Lesson](../guides/lab-deployment.md#selecting-consumer-contract-fields) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/selecting-consumer-contract-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/selecting-consumer-contract-fields/SKILL.md) · [↑ Contents](#contents)

## Choosing exact and type-based response matchers

<!-- entry: choosing-exact-and-type-based-response-matchers -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-exact-and-type-based-response-matchers.mjs
```

**File** · `choosing-exact-and-type-based-response-matchers.mjs`

```js
// Choosing exact and type-based response matchers
const preview = (v) => {
  const ref = v === 'Quoted number' ? '417' : 417,
    status = v === 'Pending' ? 'pending' : 'confirmed'
  return {
    title: v === 'New number' ? 'Both matchers pass' : 'Contract mismatch',
    code: JSON.stringify({ ref, status }),
    check: [
      ['Reference is numeric', typeof ref === 'number'],
      ['Status is confirmed', status === 'confirmed'],
    ],
    note: 'The reference can change without breaking the consumer. The status controls whether the confirmation page is shown.',
  }
}

const result = preview(
  "New number", // Variation · New number / Quoted number / Pending
)
console.log(result)
```

**Apply** · Choose a different reference, a string reference or a pending status. Use a type or format matcher for a generated identifier and literal equality for behaviour-driving values. Supply realistic example values to the mock.

[Lesson](../guides/lab-deployment.md#choosing-exact-and-type-based-response-matchers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-exact-and-type-based-response-matchers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-exact-and-type-based-response-matchers/SKILL.md) · [↑ Contents](#contents)

## Preparing provider states independently

<!-- entry: preparing-provider-states-independently -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node preparing-provider-states-independently.mjs
```

**File** · `preparing-provider-states-independently.mjs`

```js
// Preparing provider states independently
const preview = (state, setup) => {
  const exists = state === 'Item exists',
    actual = setup && exists
  return {
    title: exists === actual ? 'Response matches state' : 'Setup does not match the contract',
    trail: [state, actual ? 'Insert sketch 14' : 'Empty fixture', 'GET /items/14'],
    metrics: { Expected: exists ? 200 : 404, Observed: actual ? 200 : 404 },
    note: 'The empty fixture happens to suit an absent-item test. Each interaction should deliberately prepare its own state.',
  }
}

const result = preview(
  "Item exists", // Expected state · Item exists / Item absent
  false, // Set up state
)
console.log(result)
```

**Apply** · Switch the required state and compare isolated setup with an empty shared fixture. Create repeatable isolated setup and cleanup for each interaction. Keep state descriptions about the provider’s world before the request arrives.

[Lesson](../guides/lab-deployment.md#preparing-provider-states-independently) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preparing-provider-states-independently) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preparing-provider-states-independently/SKILL.md) · [↑ Contents](#contents)

## Testing a request built by a real client

<!-- entry: testing-a-request-built-by-a-real-client -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node testing-a-request-built-by-a-real-client.mjs
```

**File** · `testing-a-request-built-by-a-real-client.mjs`

```js
// Testing a request built by a real client
const preview = (v) => {
  const method = v === 'Wrong method' ? 'POST' : 'GET',
    query = v !== 'Period missing'
  return {
    title: v === 'Correct' ? 'Request matches' : 'Mock should reject this request',
    before: 'GET /platforms/7?period=morning',
    after: method + ' /platforms/7' + (query ? '?period=morning' : ''),
    check: [
      ['GET method', method === 'GET'],
      ['Period specified', query],
    ],
    note: 'The controlled provider checks how the client asks for data. A separate provider verification checks the real implementation.',
  }
}

const result = preview(
  "Correct", // Client behaviour · Correct / Wrong method / Period missing
)
console.log(result)
```

**Apply** · Introduce a method or query error and see which part of the recorded request differs. Call the production client against a controlled mock provider. Match expected method, path and required query values, then verify that the request occurred.

[Lesson](../guides/lab-deployment.md#testing-a-request-built-by-a-real-client) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-a-request-built-by-a-real-client) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-a-request-built-by-a-real-client/SKILL.md) · [↑ Contents](#contents)

## Specifying list shape and minimum length

<!-- entry: specifying-list-shape-and-minimum-length -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node specifying-list-shape-and-minimum-length.mjs
```

**File** · `specifying-list-shape-and-minimum-length.mjs`

```js
// Specifying list shape and minimum length
const preview = (kind) => {
  const a =
      kind === 'Empty'
        ? []
        : [{ title: 'Dawn' }, kind === 'Two tracks' ? { title: 'Harbour' } : { duration: 22 }],
    shape = a.every((x) => typeof x.title === 'string')
  return {
    title: a.length && shape ? 'Playable response' : 'Review the track list',
    code: JSON.stringify(a, null, 2),
    check: [
      ['At least one track', a.length > 0],
      ['Every provided item has a title', shape],
    ],
    note: 'Checking every item succeeds on an empty list because there is nothing to contradict it. The minimum count supplies a separate guarantee.',
  }
}

const result = preview(
  "Two tracks", // Track list · Two tracks / Empty / Incomplete item
)
console.log(result)
```

**Apply** · Return no entries or an entry without a title and inspect both constraints. Match the element shape and explicit lower bound. Give a supported empty state its own interaction when the UI behaves differently.

[Lesson](../guides/lab-deployment.md#specifying-list-shape-and-minimum-length) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/specifying-list-shape-and-minimum-length) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/specifying-list-shape-and-minimum-length/SKILL.md) · [↑ Contents](#contents)

## Contracting for a known error response

<!-- entry: contracting-for-a-known-error-response -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node contracting-for-a-known-error-response.mjs
```

**File** · `contracting-for-a-known-error-response.mjs`

```js
// Contracting for a known error response
const preview = (mode) => {
  const known = mode !== 'Unknown reason',
    reason = known ? 'ON_LOAN' : 'OTHER'
  return {
    title: known ? 'Offer another camera' : 'Show general help',
    code:
      '409\n' +
      JSON.stringify({ reason, message: mode === 'Translated' ? 'En préstamo' : 'Unavailable' }),
    trail: ['HTTP 409', reason, known ? 'Alternatives' : 'Help'],
    note: 'This fictional API uses a stable code to choose the next action. The display message may change independently.',
  }
}

const result = preview(
  "English", // Response · English / Translated / Unknown reason
)
console.log(result)
```

**Apply** · Translate the message or change the reason and inspect the client’s recovery path. Define a separate interaction for the unavailable state. Test the stable error fields and vary human-readable text when the client does not parse it.

[Lesson](../guides/lab-deployment.md#contracting-for-a-known-error-response) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/contracting-for-a-known-error-response) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/contracting-for-a-known-error-response/SKILL.md) · [↑ Contents](#contents)

## Replaying consumer expectations against a provider

<!-- entry: replaying-consumer-expectations-against-a-provider -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node replaying-consumer-expectations-against-a-provider.mjs
```

**File** · `replaying-consumer-expectations-against-a-provider.mjs`

```js
// Replaying consumer expectations against a provider
const preview = (kind) => {
  const ok = kind === 'Numeric cents'
  return {
    title: ok ? 'Both sides agree' : 'Provider verification fails',
    trail: ['Client test', 'Recorded agreement', 'Provider replay'],
    table: [
      ['Stage', 'Payload', 'Status'],
      ['Mock', 'cents = 420', 'Pass'],
      ['Provider', ok ? 'cents = 420' : 'label = 4.20', ok ? 'Pass' : 'Fail'],
    ],
    note: 'The provider replay checks the published requirement. A mock by itself cannot establish the service’s behaviour.',
  }
}

const result = preview(
  "Numeric cents", // Provider response · Numeric cents / Price label only
)
console.log(result)
```

**Apply** · Select the service build and see where disagreement first appears. Publish the tested interaction with its consumer version. Recreate the required state and replay against a controlled provider build, then record the provider version and result.

[Lesson](../guides/lab-deployment.md#replaying-consumer-expectations-against-a-provider) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/replaying-consumer-expectations-against-a-provider) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/replaying-consumer-expectations-against-a-provider/SKILL.md) · [↑ Contents](#contents)

## Checking compatibility across active client versions

<!-- entry: checking-compatibility-across-active-client-versions -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-compatibility-across-active-client-versions.mjs
```

**File** · `checking-compatibility-across-active-client-versions.mjs`

```js
// Checking compatibility across active client versions
const preview = (v, mobile) => {
  const web = v !== 'Old only',
    old = v !== 'New only'
  return {
    title: web && (!mobile || old) ? 'Supported clients covered' : 'Incompatible client detected',
    table: [
      ['Consumer', 'Reads', 'Check'],
      ['Mobile 1', 'name', mobile ? (old ? 'Pass' : 'Fail') : 'Retired'],
      ['Web 2', 'displayName', web ? 'Pass' : 'Fail'],
    ],
    note: 'Retire a version only after confirming the support decision and actual traffic. This matrix illustrates the field requirement alone.',
  }
}

const result = preview(
  "Both", // Provider fields · Both / New only / Old only
  true, // Mobile still supported
)
console.log(result)
```

**Apply** · Choose a provider shape and decide whether the older mobile version is still supported. Keep a versioned matrix of provider verification results for the consumer versions in use. Treat absent evidence as unknown and refresh it before a release decision.

[Lesson](../guides/lab-deployment.md#checking-compatibility-across-active-client-versions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-compatibility-across-active-client-versions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-compatibility-across-active-client-versions/SKILL.md) · [↑ Contents](#contents)
