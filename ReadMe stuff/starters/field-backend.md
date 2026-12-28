[All starters](README.md) · [Guide](../guides/field-backend.md)

# Backend & APIs · New examples

## Contents

[API contract design](#api-contract-design) · [OpenAPI specifications](#openapi-specifications) · [Document a Sentry API endpoint](#document-a-sentry-api-endpoint) · [TypeSpec API operations](#typespec-api-operations) · [Error handling patterns](#error-handling-patterns) · [Node request middleware](#node-request-middleware) · [Ports and adapters](#ports-and-adapters) · [Service boundaries](#service-boundaries) · [CQRS read and write models](#cqrs-read-and-write-models) · [Event store design](#event-store-design) · [Rebuild a projection](#rebuild-a-projection) · [Saga compensation](#saga-compensation) · [Durable workflows](#durable-workflows) · [Durable Objects coordination](#durable-objects-coordination) · [Go worker pools](#go-worker-pools) · [Rust async backpressure](#rust-async-backpressure) · [Python asyncio concurrency](#python-asyncio-concurrency) · [Python task queues](#python-task-queues) · [Retry delays in Python](#retry-delays-in-python) · [Python resource cleanup](#python-resource-cleanup) · [Cloudflare Worker request scope](#cloudflare-worker-request-scope) · [Local Workers development](#local-workers-development) · [Workers CPU profiling](#workers-cpu-profiling) · [Wrangler environments](#wrangler-environments) · [Cloudflare email routing](#cloudflare-email-routing) · [Firebase sign-in state](#firebase-sign-in-state) · [Firebase server rendering](#firebase-server-rendering) · [Signing in with Neon Auth](#signing-in-with-neon-auth) · [A first API with Neon Functions](#a-first-api-with-neon-functions) · [Migrating a Firebase extension](#migrating-a-firebase-extension) · [Stripe Dashboard extensions](#stripe-dashboard-extensions) · [Stripe sandbox testing](#stripe-sandbox-testing) · [Planning a Stripe checkout](#planning-a-stripe-checkout)

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## API contract design

<!-- entry: api-contract-design -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use api-design-principles with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node api-contract-design.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/api-design-principles
```

**File** · `api-contract-design.mjs`

```js
// API contract design · local teaching model
// Choose an operation and seat status to inspect the response contract.
const preview = (action, seat) => ({
  Status:
    seat === 'Missing' ? 404 : action === 'Read' ? 200 : seat === 'Occupied' ? 409 : 201,
  Message:
    seat === 'Missing'
      ? 'Seat not found'
      : action === 'Read'
        ? seat
        : seat === 'Occupied'
          ? 'Pick another seat'
          : 'Seat reserved',
})

const result = preview(
  'Reserve', // Operation (Reserve / Read)
  'Available', // Seat (Available / Occupied / Missing)
)
console.table(result)
```

**Apply** · Choose an operation and seat status to inspect the response contract. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#api-contract-design) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/api-contract-design) · [↑ Contents](#contents)

## OpenAPI specifications

<!-- entry: openapi-specifications -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use openapi-spec-generation with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node openapi-specifications.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/documentation-generation/skills/openapi-spec-generation
```

**File** · `openapi-specifications.mjs`

```js
// OpenAPI specifications · local teaching model
// Rename the resource and parameter to see how the path must stay aligned with the contract.
const preview = (resource, key) => ({
  Endpoint: 'GET /' + resource + '/{' + key + '}',
  Parameter: JSON.stringify({
    in: 'path',
    name: key,
    required: true,
    schema: { type: key === 'slug' ? 'string' : 'integer' },
  }),
  Responses: '200, 404',
})

const result = preview(
  'products', // Resource (products / books / orders)
  'id', // Identifier (id / number / slug)
)
console.table(result)
```

**Apply** · Rename the resource and parameter to see how the path must stay aligned with the contract. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#openapi-specifications) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/openapi-specifications) · [↑ Contents](#contents)

## Document a Sentry API endpoint

<!-- entry: document-a-sentry-api-endpoint -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use document-api-endpoint with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node document-a-sentry-api-endpoint.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/document-api-endpoint
```

**File** · `document-a-sentry-api-endpoint.mjs`

```js
// Document a Sentry API endpoint · local teaching model
// Choose a sample project and resolution filter to build a documentation example.
const preview = (project, include) => ({
  Query: 'includeResolved=' + include,
  Status: project === 'Unknown' ? 404 : 200,
  Example:
    project === 'Unknown'
      ? 'Project not found'
      : project === 'Empty'
        ? '[]'
        : JSON.stringify(include ? [{ id: 1 }, { id: 2 }] : [{ id: 1 }]),
})

const result = preview(
  'Demo', // Project (Demo / Empty / Unknown)
  false, // Include resolved
)
console.table(result)
```

**Apply** · Choose a sample project and resolution filter to build a documentation example. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#document-a-sentry-api-endpoint) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/document-a-sentry-api-endpoint) · [↑ Contents](#contents)

## TypeSpec API operations

<!-- entry: typespec-api-operations -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use typespec-api-operations with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node typespec-api-operations.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/typespec-api-operations
```

**File** · `typespec-api-operations.mjs`

```js
// TypeSpec API operations · local teaching model
// Pick a resource and action to see its path and request body requirements.
const preview = (resource, action) => ({
  Method: { List: 'GET', Create: 'POST', Edit: 'PATCH', Remove: 'DELETE' }[action],
  Path: '/' + resource + (['Edit', 'Remove'].includes(action) ? '/{id}' : ''),
  Body:
    action === 'Create' ? 'New resource' : action === 'Edit' ? 'Changed fields' : 'None',
})

const result = preview(
  'books', // Resource (books / shows / orders)
  'List', // Action (List / Create / Edit / Remove)
)
console.table(result)
```

**Apply** · Pick a resource and action to see its path and request body requirements. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#typespec-api-operations) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/typespec-api-operations) · [↑ Contents](#contents)

## Error handling patterns

<!-- entry: error-handling-patterns -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use error-handling-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node error-handling-patterns.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/error-handling-patterns
```

**File** · `error-handling-patterns.mjs`

```js
// Error handling patterns · local teaching model
// Change the failure and decide whether a support reference is available.
const preview = (issue, ref) => ({
  Action: {
    Expired: 'Create a fresh export',
    Busy: 'Try again later',
    Unexpected: 'Contact support',
  }[issue],
  Status: { Expired: 410, Busy: 503, Unexpected: 500 }[issue],
  Reference: ref ? 'report-42' : 'No public reference',
})

const result = preview(
  'Expired', // Problem (Expired / Busy / Unexpected)
  true, // Include reference
)
console.table(result)
```

**Apply** · Change the failure and decide whether a support reference is available. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#error-handling-patterns) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/error-handling-patterns) · [↑ Contents](#contents)

## Node request middleware

<!-- entry: node-request-middleware -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use nodejs-backend-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node node-request-middleware.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/javascript-typescript/skills/nodejs-backend-patterns
```

**File** · `node-request-middleware.mjs`

```js
// Node request middleware · local teaching model
// Change the session and title flags and trace how far the request travels.
const preview = (signed, title) => ({
  Route: !signed
    ? 'Session check'
    : !title
      ? 'Session → Validate'
      : 'Session → Validate → Save',
  Status: !signed ? 401 : !title ? 422 : 201,
  Writes: Number(signed && title),
})

const result = preview(
  true, // Signed in
  false, // Has title
)
console.table(result)
```

**Apply** · Change the session and title flags and trace how far the request travels. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#node-request-middleware) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/node-request-middleware) · [↑ Contents](#contents)

## Ports and adapters

<!-- entry: ports-and-adapters -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use architecture-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node ports-and-adapters.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/architecture-patterns
```

**File** · `ports-and-adapters.mjs`

```js
// Ports and adapters · local teaching model
// Switch the storage adapter and check whether the same capacity rule still applies.
const preview = (adapter, size) => ({
  Booking: size <= 8 ? 'Room available' : 'Exceeds capacity',
  Port: 'checkCapacity(' + size + ')',
  Adapter: adapter,
  Capacity: 8,
})

const result = preview(
  'Memory', // Adapter (Memory / Database)
  6, // Party size (1–12)
)
console.table(result)
```

**Apply** · Switch the storage adapter and check whether the same capacity rule still applies. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#ports-and-adapters) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ports-and-adapters) · [↑ Contents](#contents)

## Service boundaries

<!-- entry: service-boundaries -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use microservices-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node service-boundaries.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/microservices-patterns
```

**File** · `service-boundaries.mjs`

```js
// Service boundaries · local teaching model
// Choose a requested change and the service handling it. Trace the owner of the write.
const preview = (change, caller) => {
  const owner = change === 'Stock' ? 'Warehouse' : 'Catalogue'
  return {
    Owner: owner,
    Route: owner === caller ? 'Handle locally' : caller + ' → ' + owner,
    Writer: owner + ' only',
  }
}

const result = preview(
  'Stock', // Change (Stock / Description)
  'Catalogue', // Caller (Catalogue / Warehouse)
)
console.table(result)
```

**Apply** · Choose a requested change and the service handling it. Trace the owner of the write. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#service-boundaries) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/service-boundaries) · [↑ Contents](#contents)

## CQRS read and write models

<!-- entry: cqrs-read-and-write-models -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use cqrs-implementation with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node cqrs-read-and-write-models.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/cqrs-implementation
```

**File** · `cqrs-read-and-write-models.mjs`

```js
// CQRS read and write models · local teaching model
// Submit sample orders and delay the reporting view. Compare the receipt and the visible total.
const preview = (orders, ready) => ({
  Confirmed: 20 + orders,
  Visible: 20 + (ready ? orders : 0),
  Waiting: ready ? 0 : orders,
})

const result = preview(
  3, // New orders (0–8)
  false, // Summary updated
)
console.table(result)
```

**Apply** · Submit sample orders and delay the reporting view. Compare the receipt and the visible total. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#cqrs-read-and-write-models) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cqrs-read-and-write-models) · [↑ Contents](#contents)

## Event store design

<!-- entry: event-store-design -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use event-store-design with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node event-store-design.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/event-store-design
```

**File** · `event-store-design.mjs`

```js
// Event store design · local teaching model
// Change the expected version and the number of copies requested from a stream at version five.
const preview = (version, count) => {
  const ok = version === 5 && count <= 3
  return {
    Decision:
      version !== 5
        ? 'Reload the stream'
        : ok
          ? 'Append reservation'
          : 'Insufficient copies',
    Version: ok ? 6 : 5,
    Remaining: ok ? 3 - count : 3,
  }
}

const result = preview(
  5, // Expected version (3–6)
  2, // Copies requested (1–4)
)
console.table(result)
```

**Apply** · Change the expected version and the number of copies requested from a stream at version five. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#event-store-design) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/event-store-design) · [↑ Contents](#contents)

## Rebuild a projection

<!-- entry: rebuild-a-projection -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use projection-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node rebuild-a-projection.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/projection-patterns
```

**File** · `rebuild-a-projection.mjs`

```js
// Rebuild a projection · local teaching model
// Move through three ticket changes and replay the final delivery. Compare with and without a checkpoint.
const preview = (n, replay, checkpoint) => {
  const events = [5, -2, 4].slice(0, n)
  const sum = events.reduce((a, b) => a + b, 0)
  return {
    Tickets: sum + (replay && !checkpoint ? events[n - 1] : 0),
    Expected: sum,
    Offsets: events.map((v, i) => i + 1).join(', '),
    Checkpoint: checkpoint ? n : 'Disabled',
  }
}

const result = preview(
  3, // Processed events (1–3)
  true, // Replay last
  true, // Use checkpoint
)
console.table(result)
```

**Apply** · Move through three ticket changes and replay the final delivery. Compare with and without a checkpoint. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#rebuild-a-projection) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rebuild-a-projection) · [↑ Contents](#contents)

## Saga compensation

<!-- entry: saga-compensation -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use saga-orchestration with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node saga-compensation.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/saga-orchestration
```

**File** · `saga-compensation.mjs`

```js
// Saga compensation · local teaching model
// Change shuttle availability and room release to trace a multi-step booking.
const preview = (shuttle, released) => ({
  Booking: shuttle ? 'Confirmed' : released ? 'Cancelled' : 'Needs attention',
  Room: shuttle ? 'Reserved' : released ? 'Released' : 'Waiting for release',
  Shuttle: shuttle ? 'Reserved' : 'Unavailable',
})

const result = preview(
  false, // Shuttle available
  true, // Room release succeeds
)
console.table(result)
```

**Apply** · Change shuttle availability and room release to trace a multi-step booking. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#saga-compensation) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/saga-compensation) · [↑ Contents](#contents)

## Durable workflows

<!-- entry: durable-workflows -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use workflow-orchestration-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node durable-workflows.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/workflow-orchestration-patterns
```

**File** · `durable-workflows.mjs`

```js
// Durable workflows · local teaching model
// Set the last finished step and simulate a restart to see where work resumes.
const preview = (n, restart) => {
  const steps = ['Check artwork', 'Prepare files', 'Send notice']
  return {
    Next: steps[n] || 'Complete',
    Recorded: n,
    History: restart ? 'Replay completed steps' : 'Continue in current worker',
    Key: n < 3 ? 'order-72-' + n : 'Finished',
  }
}

const result = preview(
  2, // Completed steps (0–3)
  true, // Worker restarted
)
console.table(result)
```

**Apply** · Set the last finished step and simulate a restart to see where work resumes. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#durable-workflows) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/durable-workflows) · [↑ Contents](#contents)

## Durable Objects coordination

<!-- entry: durable-objects-coordination -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use durable-objects with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node durable-objects-coordination.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/durable-objects
```

**File** · `durable-objects-coordination.mjs`

```js
// Durable Objects coordination · local teaching model
// Change the available seats and the order of requests. Watch which visitors can enter.
const preview = (seats, first) => {
  const queue = first === 'Ari' ? ['Ari', 'Lee'] : ['Lee', 'Ari']
  return {
    Accepted: queue.slice(0, seats).join(', ') || 'None',
    Waiting: queue.slice(seats).join(', ') || 'None',
    Owner: 'study-room-7',
  }
}

const result = preview(
  1, // Seats (0–2)
  'Ari', // First visitor (Ari / Lee)
)
console.table(result)
```

**Apply** · Change the available seats and the order of requests. Watch which visitors can enter. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#durable-objects-coordination) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/durable-objects-coordination) · [↑ Contents](#contents)

## Go worker pools

<!-- entry: go-worker-pools -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use go-concurrency-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node go-worker-pools.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/systems-programming/skills/go-concurrency-patterns
```

**File** · `go-worker-pools.mjs`

```js
// Go worker pools · local teaching model
// Change the job and worker counts. Look at the number of waves if all jobs take equal time.
const preview = (jobs, workers) => ({
  Waves: Math.ceil(jobs / workers),
  'First wave': Math.min(jobs, workers),
  Waiting: Math.max(0, jobs - workers),
})

const result = preview(
  35, // Photos (1–100)
  4, // Workers (1–12)
)
console.table(result)
```

**Apply** · Change the job and worker counts. Look at the number of waves if all jobs take equal time. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#go-worker-pools) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/go-worker-pools) · [↑ Contents](#contents)

## Rust async backpressure

<!-- entry: rust-async-backpressure -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use rust-async-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node rust-async-backpressure.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/systems-programming/skills/rust-async-patterns
```

**File** · `rust-async-backpressure.mjs`

```js
// Rust async backpressure · local teaching model
// Fill a bounded channel and choose whether excess sends wait or return a full error.
const preview = (events, limit, policy) => ({
  Buffered: Math.min(events, limit),
  Waiting: policy === 'Wait' ? Math.max(0, events - limit) : 0,
  Rejected: policy === 'Reject' ? Math.max(0, events - limit) : 0,
  Policy: policy,
})

const result = preview(
  18, // Events (1–40)
  8, // Capacity (2–20)
  'Wait', // Policy (Wait / Reject)
)
console.table(result)
```

**Apply** · Fill a bounded channel and choose whether excess sends wait or return a full error. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#rust-async-backpressure) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rust-async-backpressure) · [↑ Contents](#contents)

## Python asyncio concurrency

<!-- entry: python-asyncio-concurrency -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use async-python-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node python-asyncio-concurrency.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/async-python-patterns
```

**File** · `python-asyncio-concurrency.mjs`

```js
// Python asyncio concurrency · local teaching model
// Change the feed count and concurrency limit. Compare the estimate with serial processing.
const preview = (feeds, limit) => ({
  'Estimated time': Math.ceil(feeds / limit) * 200 + ' ms',
  Serial: feeds * 200 + ' ms',
  Peak: Math.min(feeds, limit),
})

const result = preview(
  12, // Feeds (1–50)
  3, // Concurrency (1–10)
)
console.table(result)
```

**Apply** · Change the feed count and concurrency limit. Compare the estimate with serial processing. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#python-asyncio-concurrency) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/python-asyncio-concurrency) · [↑ Contents](#contents)

## Python task queues

<!-- entry: python-task-queues -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use python-background-jobs with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node python-task-queues.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-background-jobs
```

**File** · `python-task-queues.mjs`

```js
// Python task queues · local teaching model
// Interrupt a report job, then redeliver it. Watch how the stored result changes the next action.
const preview = (stage, retry) => {
  const saved = stage !== 'Before save'
  return {
    Next:
      stage === 'Acknowledged'
        ? 'Complete'
        : !retry
          ? 'Waiting'
          : saved
            ? 'Reuse report and acknowledge'
            : 'Generate and save report',
    Reports: Number(saved || retry),
    Stored: saved ? 'Already saved' : 'No previous result',
  }
}

const result = preview(
  'Before save', // Stop point (Before save / After save / Acknowledged)
  true, // Redeliver
)
console.table(result)
```

**Apply** · Interrupt a report job, then redeliver it. Watch how the stored result changes the next action. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#python-task-queues) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/python-task-queues) · [↑ Contents](#contents)

## Retry delays in Python

<!-- entry: retry-delays-in-python -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use python-resilience with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node retry-delays-in-python.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-resilience
```

**File** · `retry-delays-in-python.mjs`

```js
// Retry delays in Python · local teaching model
// Pick a failed attempt and the failure type to see the next delay under a four-second cap.
const preview = (n, reason) => ({
  Next:
    reason === 'Invalid input'
      ? 'Fix the request'
      : n === 6
        ? 'Stop retrying'
        : Math.min(4000, 250 * 2 ** (n - 1)) + ' ms',
  Attempt: n,
  Limit: 6,
})

const result = preview(
  3, // Failed attempt (1–6)
  'Temporary', // Failure (Temporary / Invalid input)
)
console.table(result)
```

**Apply** · Pick a failed attempt and the failure type to see the next delay under a four-second cap. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#retry-delays-in-python) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/retry-delays-in-python) · [↑ Contents](#contents)

## Python resource cleanup

<!-- entry: python-resource-cleanup -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use python-resource-management with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node python-resource-cleanup.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-resource-management
```

**File** · `python-resource-cleanup.mjs`

```js
// Python resource cleanup · local teaching model
// Compare a managed resource with a close call that only runs after successful processing.
const preview = (failed, managed) => ({
  Handle: managed || !failed ? 'Closed' : 'Still open',
  Outcome: failed ? 'Import failed' : 'Import complete',
  Cleanup: managed ? 'On block exit' : 'Success path only',
})

const result = preview(
  true, // Failure halfway
  true, // Use context manager
)
console.table(result)
```

**Apply** · Compare a managed resource with a close call that only runs after successful processing. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#python-resource-cleanup) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/python-resource-cleanup) · [↑ Contents](#contents)

## Cloudflare Worker request scope

<!-- entry: cloudflare-worker-request-scope -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use workers-best-practices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node cloudflare-worker-request-scope.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/workers-best-practices
```

**File** · `cloudflare-worker-request-scope.mjs`

```js
// Cloudflare Worker request scope · local teaching model
// Overlap two requests and change the storage location of the current order reference.
const preview = (scope, overlap) => ({
  First: overlap && scope === 'Shared variable' ? 'order-B' : 'order-A',
  Second: 'order-B',
  Isolation:
    overlap && scope === 'Shared variable' ? 'Crossed references' : 'Correct references',
})

const result = preview(
  'Shared variable', // Store (Shared variable / Request local)
  true, // Overlap requests
)
console.table(result)
```

**Apply** · Overlap two requests and change the storage location of the current order reference. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#cloudflare-worker-request-scope) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cloudflare-worker-request-scope) · [↑ Contents](#contents)

## Local Workers development

<!-- entry: local-workers-development -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use workers-development with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node local-workers-development.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/workers-development
```

**File** · `local-workers-development.mjs`

```js
// Local Workers development · local teaching model
// Change the sample binding and its records to separate a setup failure from a missing product.
const preview = (binding, product) => ({
  Result: !binding
    ? 'Configure local binding'
    : product
      ? 'Return sample item'
      : 'Product unavailable',
  Status: !binding ? 500 : product ? 200 : 404,
  Source: 'Local fixture',
})

const result = preview(
  true, // Binding configured
  false, // Sample product present
)
console.table(result)
```

**Apply** · Change the sample binding and its records to separate a setup failure from a missing product. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#local-workers-development) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/local-workers-development) · [↑ Contents](#contents)

## Workers CPU profiling

<!-- entry: workers-cpu-profiling -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use workers-profiling with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node workers-cpu-profiling.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/workers-profiling
```

**File** · `workers-cpu-profiling.mjs`

```js
// Workers CPU profiling · local teaching model
// Change the two sequential phases and compare the time attributed to each.
const preview = (cpu, wait) => ({
  Duration: cpu + wait + ' ms',
  'CPU share': Math.round((100 * cpu) / (cpu + wait)) + '%',
  Inspect: cpu > wait ? 'Transformation' : 'Network dependency',
})

const result = preview(
  35, // CPU time (5–100 ms)
  150, // Network wait (0–450 ms)
)
console.table(result)
```

**Apply** · Change the two sequential phases and compare the time attributed to each. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#workers-cpu-profiling) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/workers-cpu-profiling) · [↑ Contents](#contents)

## Wrangler environments

<!-- entry: wrangler-environments -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use wrangler with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node wrangler-environments.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/wrangler
```

**File** · `wrangler-environments.mjs`

```js
// Wrangler environments · local teaching model
// Choose a target and remove its binding. This preview never runs a command.
const preview = (target, bound) => ({
  Environment: target,
  Binding: bound ? 'CATALOG_' + target.toUpperCase() : 'Missing',
  Next: bound ? 'Inspect matching local data' : 'Stop and configure this target',
})

const result = preview(
  'Preview', // Target (Preview / Staging)
  true, // Binding available
)
console.table(result)
```

**Apply** · Choose a target and remove its binding. This preview never runs a command. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#wrangler-environments) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/wrangler-environments) · [↑ Contents](#contents)

## Cloudflare email routing

<!-- entry: cloudflare-email-routing -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use cloudflare-email-service with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node cloudflare-email-routing.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/cloudflare-email-service
```

**File** · `cloudflare-email-routing.mjs`

```js
// Cloudflare email routing · local teaching model
// Pick a fictional alias and change whether its destination is verified.
const preview = (alias, verified) => ({
  Route:
    alias === 'unknown'
      ? 'No matching alias'
      : verified
        ? alias + ' queue'
        : 'Hold for verification',
  Recipient: alias + '@example.test',
  Delivery: 'Simulated only',
})

const result = preview(
  'support', // Alias (support / sales / unknown)
  true, // Target verified
)
console.table(result)
```

**Apply** · Pick a fictional alias and change whether its destination is verified. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#cloudflare-email-routing) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cloudflare-email-routing) · [↑ Contents](#contents)

## Firebase sign-in state

<!-- entry: firebase-sign-in-state -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firebase-auth-basics with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node firebase-sign-in-state.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-auth-basics
```

**File** · `firebase-sign-in-state.mjs`

```js
// Firebase sign-in state · local teaching model
// Choose a session state and a saved bookmark owner. The sample never renders another reader’s saved data.
const preview = (state, saved) => {
  const ready = ['Ana', 'Mo'].includes(state)
  return {
    'Saved under': saved,
    Screen:
      state === 'Restoring'
        ? 'Checking session'
        : ready
          ? 'Library for ' + state
          : 'Sign in',
    Bookmarks:
      ready && state === saved
        ? 'Use matching cache'
        : ready
          ? 'Load for current reader'
          : 'Keep hidden',
  }
}

const result = preview(
  'Restoring', // Session (Restoring / Ana / Mo / Signed out)
  'Ana', // Saved bookmarks (Ana / Mo / None)
)
console.table(result)
```

**Apply** · Choose a session state and a saved bookmark owner. The sample never renders another reader’s saved data. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#firebase-sign-in-state) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/firebase-sign-in-state) · [↑ Contents](#contents)

## Firebase server rendering

<!-- entry: firebase-server-rendering -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firebase-ssr with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node firebase-server-rendering.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-ssr
```

**File** · `firebase-server-rendering.mjs`

```js
// Firebase server rendering · local teaching model
// Plan a response for an account or a public help page. The sample always checks account scope before showing an account view.
const preview = (page, user) => {
  const personal = page === 'Account'
  return {
    'Request context': user,
    Content: !personal
      ? 'Public help'
      : user === 'Guest'
        ? 'Sign in'
        : 'Summary for ' + user,
    'Cache policy': personal ? 'Private · no shared cache' : 'Public content eligible',
  }
}

const result = preview(
  'Account', // Page (Account / Help)
  'Ana', // Visitor (Ana / Mo / Guest)
)
console.table(result)
```

**Apply** · Plan a response for an account or a public help page. The sample always checks account scope before showing an account view. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#firebase-server-rendering) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/firebase-server-rendering) · [↑ Contents](#contents)

## Signing in with Neon Auth

<!-- entry: signing-in-with-neon-auth -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use neon-auth with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node signing-in-with-neon-auth.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/neondatabase/agent-skills/tree/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-auth
```

**File** · `signing-in-with-neon-auth.mjs`

```js
// Signing in with Neon Auth · local teaching model
// Pick a site, choose the branch serving sign-in and check whether that site is on the branch’s trusted list.
const preview = (site, branch, listed) => ({
  Return: site === 'Preview' ? 'preview.example.com' : 'app.example.com',
  Service: branch + ' auth',
  Origin: listed ? 'Listed' : 'Unlisted',
  Check:
    site !== branch
      ? 'Align site and branch'
      : !listed
        ? 'Review trusted origins'
        : 'Ready for a sign-in test',
})

const result = preview(
  'Preview', // Site (Preview / Live)
  'Live', // Auth branch (Live / Preview)
  true, // Origin listed
)
console.table(result)
```

**Apply** · Pick a site, choose the branch serving sign-in and check whether that site is on the branch’s trusted list. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#signing-in-with-neon-auth) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/signing-in-with-neon-auth) · [↑ Contents](#contents)

## A first API with Neon Functions

<!-- entry: a-first-api-with-neon-functions -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use neon-functions with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node a-first-api-with-neon-functions.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/neondatabase/agent-skills/tree/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-functions
```

**File** · `a-first-api-with-neon-functions.mjs`

```js
// A first API with Neon Functions · local teaching model
// Plan a preview endpoint. Decide if an existing service can handle it, then check the target data and request.
const preview = (existing, source, date) => ({
  Owner: existing ? 'Existing backend' : 'Neon Function',
  Database: source,
  Action:
    source === 'Live'
      ? 'Block preview access'
      : date === 'Missing'
        ? 'Request a date'
        : 'Read available times',
})

const result = preview(
  false, // Suitable backend
  'Preview', // Data source (Preview / Live)
  'Valid', // Date (Valid / Missing)
)
console.table(result)
```

**Apply** · Plan a preview endpoint. Decide if an existing service can handle it, then check the target data and request. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#a-first-api-with-neon-functions) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-first-api-with-neon-functions) · [↑ Contents](#contents)

## Migrating a Firebase extension

<!-- entry: migrating-a-firebase-extension -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use extension-to-functions-codebase with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node migrating-a-firebase-extension.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/extension-to-functions-codebase
```

**File** · `migrating-a-firebase-extension.mjs`

```js
// Migrating a Firebase extension · local teaching model
// Simulate delivery of one upload event during a migration. A shared event check can make retries harmless.
const preview = (mode, twice, guard) => {
  const calls = (mode === 'Both' ? 2 : 1) * (twice ? 2 : 1)
  return {
    Handlers: mode,
    Invocations: calls,
    Thumbnails: guard ? 1 : calls,
    Duplicates: guard ? 0 : calls - 1,
  }
}

const result = preview(
  'Extension only', // Active handlers (Extension only / Both / Replacement only)
  true, // Event delivered twice
  false, // Shared duplicate check
)
console.table(result)
```

**Apply** · Simulate delivery of one upload event during a migration. A shared event check can make retries harmless. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#migrating-a-firebase-extension) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/migrating-a-firebase-extension) · [↑ Contents](#contents)

## Stripe Dashboard extensions

<!-- entry: stripe-dashboard-extensions -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use stripe-apps with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node stripe-dashboard-extensions.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/stripe/ai/tree/335fe82ee80360ef58431ed621446dcc5ecad105/skills/stripe-apps
```

**File** · `stripe-dashboard-extensions.mjs`

```js
// Stripe Dashboard extensions · local teaching model
// Choose the Dashboard context and a fictional delivery record. See what a support panel may reveal.
const preview = (page, read, delivery) => {
  const visible = page === 'Customer' && read
  return {
    Context: page,
    Access: read ? 'Read only' : 'Denied',
    Panel: !visible
      ? page === 'Search'
        ? 'Select a customer'
        : 'Access required'
      : delivery === 'None'
        ? 'No delivery yet'
        : delivery,
  }
}

const result = preview(
  'Customer', // Context (Customer / Search)
  true, // Read access
  'In transit', // Delivery (In transit / Delivered / None)
)
console.table(result)
```

**Apply** · Choose the Dashboard context and a fictional delivery record. See what a support panel may reveal. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#stripe-dashboard-extensions) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stripe-dashboard-extensions) · [↑ Contents](#contents)

## Stripe sandbox testing

<!-- entry: stripe-sandbox-testing -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use stripe-best-practices with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node stripe-sandbox-testing.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/stripe/ai/tree/335fe82ee80360ef58431ed621446dcc5ecad105/skills/stripe-best-practices
```

**File** · `stripe-sandbox-testing.mjs`

```js
// Stripe sandbox testing · local teaching model
// Match the test key, product and event destination. These are fictional labels and no payment will be sent.
const preview = (key, product, hook) => ({
  Test: key,
  Catalogue: product === key ? 'Matches' : 'Different sandbox',
  Events: hook === key ? 'Correct destination' : 'Wrong destination',
  Decision:
    key === product && key === hook ? 'Rehearse checkout' : 'Fix test settings first',
})

const result = preview(
  'Sandbox A', // Key (Sandbox A / Sandbox B)
  'Sandbox B', // Product (Sandbox B / Sandbox A)
  'Sandbox A', // Webhook (Sandbox A / Sandbox B)
)
console.table(result)
```

**Apply** · Match the test key, product and event destination. These are fictional labels and no payment will be sent. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#stripe-sandbox-testing) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stripe-sandbox-testing) · [↑ Contents](#contents)

## Planning a Stripe checkout

<!-- entry: planning-a-stripe-checkout -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use stripe-implementation-planner with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node planning-a-stripe-checkout.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/stripe/ai/tree/335fe82ee80360ef58431ed621446dcc5ecad105/skills/stripe-implementation-planner
```

**File** · `planning-a-stripe-checkout.mjs`

```js
// Planning a Stripe checkout · local teaching model
// Compare a ticket and a membership. Change the server’s payment status and check how a repeated confirmation affects access.
const preview = (order, state, done) => ({
  Mode: order === 'Ticket' ? 'payment' : 'subscription',
  Status: state,
  Action: done
    ? 'Keep existing record'
    : state === 'Paid'
      ? 'Grant access once'
      : state === 'Pending'
        ? 'Wait for confirmation'
        : 'Offer another attempt',
  Later: order === 'Ticket' ? 'Track the order' : 'Handle renewal and cancellation',
})

const result = preview(
  'Ticket', // Order (Ticket / Membership)
  'Paid', // Server status (Paid / Pending / Failed)
  false, // Already fulfilled
)
console.table(result)
```

**Apply** · Compare a ticket and a membership. Change the server’s payment status and check how a repeated confirmation affects access. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-backend.md#planning-a-stripe-checkout) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/planning-a-stripe-checkout) · [↑ Contents](#contents)
