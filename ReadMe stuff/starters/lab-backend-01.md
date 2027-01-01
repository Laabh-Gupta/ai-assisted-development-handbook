[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# HTTP responses and resources

## Contents

[Returning the address of a created resource](#returning-the-address-of-a-created-resource) · [HEAD requests for metadata](#head-requests-for-metadata) · [Method restrictions with Allow](#method-restrictions-with-allow) · [Empty success responses](#empty-success-responses) · [Redirect after a form submission](#redirect-after-a-form-submission) · [Negotiating a response format](#negotiating-a-response-format) · [Distinguishing missing and retired resources](#distinguishing-missing-and-retired-resources) · [Conflicts with a resource’s current state](#conflicts-with-a-resources-current-state)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Returning the address of a created resource

<!-- entry: returning-the-address-of-a-created-resource -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node returning-the-address-of-a-created-resource.mjs
```

**File** · `returning-the-address-of-a-created-resource.mjs`

```js
// Returning the address of a created resource
const preview = (id) => {
  const path = '/repairs/' + id
  return {
    title: '201 Created · request ' + id,
    code: 'POST /repairs\n\nHTTP/1.1 201 Created\nLocation: ' + path,
    trail: ['Submit form', 'Store #' + id, 'GET ' + path],
    note: 'The service chooses the identifier. The client follows the returned address.',
  }
}

const result = preview(
  317, // Assigned ID · 301–360
)
console.log(result)
```

**Apply** · Change the assigned number and compare the response with the next read request. Return 201 Created with a Location header for the new resource. Generate the address from the saved identifier and existing route builder.

[Lesson](../guides/lab-backend.md#returning-the-address-of-a-created-resource) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/returning-the-address-of-a-created-resource) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/returning-the-address-of-a-created-resource/SKILL.md) · [↑ Contents](#contents)

## HEAD requests for metadata

<!-- entry: head-requests-for-metadata -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node head-requests-for-metadata.mjs
```

**File** · `head-requests-for-metadata.mjs`

```js
// HEAD requests for metadata
const preview = (method, mib) => ({
  title: method + ' /maps/east.pdf',
  code: 'Content-Type: application/pdf\nContent-Length: ' + mib * 1048576,
  bars: { 'File size': mib, 'Body transferred': method === 'GET' ? mib : 0 },
  unit: ' MiB',
  note: 'The header describes the selected file. A HEAD response carries headers alone and still incurs request overhead.',
})

const result = preview(
  "HEAD", // Method · HEAD / GET
  5, // Guide size · 1–16MiB
)
console.log(result)
```

**Apply** · Switch between HEAD and GET. Compare the declared size and transferred body bytes. Use the same resource selection and access checks as GET. Never include a body in HEAD. Send Content-Length only if it matches the selected GET representation.

[Lesson](../guides/lab-backend.md#head-requests-for-metadata) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/head-requests-for-metadata) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/head-requests-for-metadata/SKILL.md) · [↑ Contents](#contents)

## Method restrictions with Allow

<!-- entry: method-restrictions-with-allow -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node method-restrictions-with-allow.mjs
```

**File** · `method-restrictions-with-allow.mjs`

```js
// Method restrictions with Allow
const preview = (method, state) => {
  const allowed = state === 'Draft' ? ['GET', 'HEAD', 'PATCH', 'DELETE'] : ['GET', 'HEAD'],
    ok = allowed.includes(method)
  return {
    title: ok ? 'Continue to handler' : '405 Method Not Allowed',
    code: method + ' /posters/17' + (ok ? '' : '\nAllow: ' + allowed.join(', ')),
    tokens: allowed,
    note:
      'The sample route is ' +
      state.toLowerCase() +
      '. Supported actions still require the normal account checks.',
  }
}

const result = preview(
  "PATCH", // Method · PATCH / GET / DELETE
  "Published", // Document · Published / Draft
)
console.log(result)
```

**Apply** · Try PATCH for a published poster, switch to a draft and compare GET. For a known but unsupported method on an existing resource, return 405 and generate its Allow header from the route declaration. Keep authorisation separate.

[Lesson](../guides/lab-backend.md#method-restrictions-with-allow) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/method-restrictions-with-allow) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/method-restrictions-with-allow/SKILL.md) · [↑ Contents](#contents)

## Empty success responses

<!-- entry: empty-success-responses -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node empty-success-responses.mjs
```

**File** · `empty-success-responses.mjs`

```js
// Empty success responses
const preview = (list) => ({
  title: list ? '200 OK' : '204 No Content',
  trail: [
    'Remove track',
    list ? 'Return updated list' : 'No response body',
    list ? 'Decode list' : 'Finish locally',
  ],
  code: list ? '["North", "Dawn"]' : 'if (response.status === 204) return',
  metrics: { 'JSON parser calls': Number(list) },
  note: 'The deletion is complete in either case. The response contract determines whether decoding is appropriate.',
})

const result = preview(
  false, // Return list
)
console.log(result)
```

**Apply** · Switch between returning the list and returning only confirmation. Use 204 No Content for a completed operation with no response content. Branch on the status before decoding a body and avoid sending a placeholder object.

[Lesson](../guides/lab-backend.md#empty-success-responses) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/empty-success-responses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/empty-success-responses/SKILL.md) · [↑ Contents](#contents)

## Redirect after a form submission

<!-- entry: redirect-after-a-form-submission -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node redirect-after-a-form-submission.mjs
```

**File** · `redirect-after-a-form-submission.mjs`

```js
// Redirect after a form submission
const preview = (redirect, id) => ({
  title: redirect ? 'Refresh reads the receipt' : 'Refresh may repeat the POST',
  trail: [
    'POST /register',
    redirect ? '303 See Other' : '200 confirmation',
    redirect ? 'GET /tickets/' + id : 'POST response',
  ],
  code: redirect ? 'Location: /tickets/' + id : 'Receipt #' + id + ' rendered from POST',
  note: 'Redirects separate writing from reading. They do not prevent double submissions before the redirect arrives.',
})

const result = preview(
  true, // Use 303
  18, // Ticket number · 12–27
)
console.log(result)
```

**Apply** · Turn the redirect on and off. Check the request used to revisit the result. After a successful write, return a 303 See Other redirect to a readable receipt resource. Preserve validation errors on failure and handle duplicate writes independently.

[Lesson](../guides/lab-backend.md#redirect-after-a-form-submission) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/redirect-after-a-form-submission) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/redirect-after-a-form-submission/SKILL.md) · [↑ Contents](#contents)

## Negotiating a response format

<!-- entry: negotiating-a-response-format -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node negotiating-a-response-format.mjs
```

**File** · `negotiating-a-response-format.mjs`

```js
// Negotiating a response format
const preview = (type) => {
  const ok = type !== 'application/pdf'
  return {
    title: ok ? '200 · ' + type : '406 Not Acceptable',
    code: 'Accept: ' + type + '\nVary: Accept' + (ok ? '\nContent-Type: ' + type : ''),
    quote: !ok
      ? 'Available formats · CSV and JSON'
      : type === 'text/csv'
        ? 'bridge,count\nWest,41'
        : '{"bridge":"West","count":41}',
    note: 'This exercise accepts one explicit media type per request and uses a strict negotiation policy.',
  }
}

const result = preview(
  "text/csv", // Accept · text/csv / application/json / application/pdf
)
console.log(result)
```

**Apply** · Select a requested type and inspect the response. Try the unsupported PDF choice. Match supported media types against the Accept header, accounting for priorities and wildcards in production. Use Vary when selection depends on Accept.

[Lesson](../guides/lab-backend.md#negotiating-a-response-format) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/negotiating-a-response-format) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/negotiating-a-response-format/SKILL.md) · [↑ Contents](#contents)

## Distinguishing missing and retired resources

<!-- entry: distinguishing-missing-and-retired-resources -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distinguishing-missing-and-retired-resources.mjs
```

**File** · `distinguishing-missing-and-retired-resources.mjs`

```js
// Distinguishing missing and retired resources
const preview = (state) => {
  const [code, reason] = {
    Withdrawn: ['410 Gone', 'A public retirement record confirms removal.'],
    Unknown: ['404 Not Found', 'There is no known history for this address.'],
    Current: ['200 OK', 'Return the current edition.'],
  }[state]
  return {
    title: code,
    table: [
      ['Public history', 'Action'],
      [state, code],
    ],
    note: reason,
  }
}

const result = preview(
  "Withdrawn", // Archive record · Withdrawn / Unknown / Current
)
console.log(result)
```

**Apply** · Choose a current, withdrawn or unknown edition and compare the suggested response. Use 410 Gone only when removal is known and expected to persist. Use 404 when permanence is unknown. Do not reveal private records through these distinctions.

[Lesson](../guides/lab-backend.md#distinguishing-missing-and-retired-resources) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-missing-and-retired-resources) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-missing-and-retired-resources/SKILL.md) · [↑ Contents](#contents)

## Conflicts with a resource’s current state

<!-- entry: conflicts-with-a-resources-current-state -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node conflicts-with-a-resources-current-state.mjs
```

**File** · `conflicts-with-a-resources-current-state.mjs`

```js
// Conflicts with a resource’s current state
const preview = (state) => {
  const ok = state === 'Packing'
  return {
    title: ok ? 'Address updated' : '409 Conflict',
    before: 'Gate 4',
    after: ok ? 'Gate 9' : 'Gate 4',
    code: JSON.stringify(ok ? { address: 'Gate 9' } : { code: 'ADDRESS_LOCKED', stage: state }),
    note: ok
      ? 'The parcel is still being packed.'
      : 'The ' + state.toLowerCase() + ' parcel cannot be redirected through the normal editor.',
  }
}

const result = preview(
  "Packing", // Parcel · Packing / Dispatched / Delivered
)
console.log(result)
```

**Apply** · Move the parcel through packing, dispatch and delivery and try an address change. Check permitted transitions atomically. Return a 409 response for a state conflict with a stable error identifier and only the relevant safe details.

[Lesson](../guides/lab-backend.md#conflicts-with-a-resources-current-state) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conflicts-with-a-resources-current-state) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conflicts-with-a-resources-current-state/SKILL.md) · [↑ Contents](#contents)
