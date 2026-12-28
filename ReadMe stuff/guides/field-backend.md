[Handbook](../README.md) · [New skills](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new)

# Backend & APIs · Skill exercises

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Contents

| Section | Lessons |
| --- | --- |
| [API design and documentation](#api-design-and-documentation) | [API contract design](#api-contract-design) · [OpenAPI specifications](#openapi-specifications) · [Document a Sentry API endpoint](#document-a-sentry-api-endpoint) · [TypeSpec API operations](#typespec-api-operations) · [Error handling patterns](#error-handling-patterns) · [Node request middleware](#node-request-middleware) |
| [Services and event flows](#services-and-event-flows) | [Ports and adapters](#ports-and-adapters) · [Service boundaries](#service-boundaries) · [CQRS read and write models](#cqrs-read-and-write-models) · [Event store design](#event-store-design) · [Rebuild a projection](#rebuild-a-projection) · [Saga compensation](#saga-compensation) · [Durable workflows](#durable-workflows) · [Durable Objects coordination](#durable-objects-coordination) |
| [Concurrent work and cleanup](#concurrent-work-and-cleanup) | [Go worker pools](#go-worker-pools) · [Rust async backpressure](#rust-async-backpressure) · [Python asyncio concurrency](#python-asyncio-concurrency) · [Python task queues](#python-task-queues) · [Retry delays in Python](#retry-delays-in-python) · [Python resource cleanup](#python-resource-cleanup) |
| [Cloudflare services](#cloudflare-services) | [Cloudflare Worker request scope](#cloudflare-worker-request-scope) · [Local Workers development](#local-workers-development) · [Workers CPU profiling](#workers-cpu-profiling) · [Wrangler environments](#wrangler-environments) · [Cloudflare email routing](#cloudflare-email-routing) |
| [Identity and server boundaries](#identity-and-server-boundaries) | [Firebase sign-in state](#firebase-sign-in-state) · [Firebase server rendering](#firebase-server-rendering) · [Signing in with Neon Auth](#signing-in-with-neon-auth) · [A first API with Neon Functions](#a-first-api-with-neon-functions) · [Migrating a Firebase extension](#migrating-a-firebase-extension) |
| [Stripe integrations](#stripe-integrations) | [Stripe Dashboard extensions](#stripe-dashboard-extensions) · [Stripe sandbox testing](#stripe-sandbox-testing) · [Planning a Stripe checkout](#planning-a-stripe-checkout) |

## API design and documentation

### API contract design

**GitHub agent skill** · Agree on what a client can send and what it gets back before building the endpoint.

**Source skill** · `api-design-principles`

**How it works** · Start with a real action, such as reserving a seat. Write down the smallest useful request, the successful reply and the reply for a problem the customer can fix.

**Technical detail** · Keep resource names, status codes and error shapes consistent. Document which fields are required and what a conflicting update means to clients.

**Example** · A cinema app can read or reserve a seat. An occupied seat is still readable even when a new reservation cannot be made.

**Verify** · Try a free seat, an occupied seat and a missing seat. Confirm the client can distinguish all three outcomes.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/api-design-principles/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#api-contract-design) · [↑ Contents](#contents)

### OpenAPI specifications

**GitHub agent skill** · Give people and tools a machine-readable description of an API.

**Source skill** · `openapi-spec-generation`

**How it works** · Describe the path, method, inputs and possible replies in one shared document. Consumers can inspect it without opening the server code, and reviewers can see exactly what a proposed change affects.

**Technical detail** · In OpenAPI, each path parameter must be required and have a matching name in the path template. Keep response schemas and examples aligned with observed behaviour.

**Example** · A product lookup accepts a numeric identifier and can return a product or a missing-record message.

**Verify** · Validate the complete specification and compare a successful response and a missing record with the documented schemas.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/documentation-generation/skills/openapi-spec-generation/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#openapi-specifications) · [↑ Contents](#contents)

### Document a Sentry API endpoint

**GitHub agent skill** · Explain a Sentry endpoint with examples that match the code handling it.

**Source skill** · `document-api-endpoint`

**How it works** · Follow the endpoint from its URL to the function that prepares the response. Document which query options matter and show exactly what a caller should see for an empty result.

**Technical detail** · The upstream guide targets Sentry’s Django endpoints and extend_schema annotations. Preserve the project’s serializers, pagination conventions and typed response declarations.

**Example** · A team documents a sample issue list. The include-resolved option changes which records appear without changing the list shape.

**Verify** · Compare the documented fields with a recorded test response. Check an empty list, a filtered list and a missing project.

[getsentry/skills · SKILL.md](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/skills/document-api-endpoint/SKILL.md) · [Apache-2.0 licence](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/LICENSE) · [Commands and code](../starters/field-backend.md#document-a-sentry-api-endpoint) · [↑ Contents](#contents)

### TypeSpec API operations

**GitHub agent skill** · Describe several API operations using the same resource model.

**Source skill** · `typespec-api-operations`

**How it works** · A reader who knows how to fetch a product should recognise how to update it. Write the resource shape once and name each operation after the action it performs.

**Technical detail** · Use TypeSpec operation declarations and the HTTP library to describe verbs, path parameters and bodies. Review the emitted OpenAPI document before connecting a client.

**Example** · A catalogue needs operations to list all products, create a new one, edit a record or delete it.

**Verify** · Inspect generated paths and methods. A collection request should not require an item ID, while editing an item should.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/typespec-api-operations/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-backend.md#typespec-api-operations) · [↑ Contents](#contents)

### Error handling patterns

**GitHub agent skill** · Give users a useful next step while keeping the technical cause available for debugging.

**Source skill** · `error-handling-patterns`

**How it works** · A missing file, a rejected input and a temporarily unavailable service need different responses. Translate each failure at the edge of the app and keep a safe reference to the original event.

**Technical detail** · Use a small set of error types and one transport mapping. Avoid leaking exception details in public messages or silently swallowing unexpected failures.

**Example** · A report download can fail because the file expired or because the service is temporarily busy. Each case offers a different action.

**Verify** · Simulate both failures and an unexpected exception. Ensure the visitor gets a usable message and the logs contain a matching reference.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/error-handling-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#error-handling-patterns) · [↑ Contents](#contents)

### Node request middleware

**GitHub agent skill** · Put shared request checks in an order that protects each route and explains failures.

**Source skill** · `nodejs-backend-patterns`

**How it works** · Trace an incoming request through the layers that read it, check access and send a response. A failed check should stop the request before any work that changes data.

**Technical detail** · In an Express-style chain, finish the response or pass control onward exactly once. Route failures to a central error handler and retain the request identifier.

**Example** · A notes endpoint needs a signed-in writer and a non-empty title. A failed check must leave storage untouched.

**Verify** · Submit an anonymous request, a blank title and a valid note. Expect no write in the first two cases and one write in the last.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/javascript-typescript/skills/nodejs-backend-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#node-request-middleware) · [↑ Contents](#contents)

## Services and event flows

### Ports and adapters

**GitHub agent skill** · Keep business decisions independent of the database or service that stores them.

**Source skill** · `architecture-patterns`

**How it works** · Name the operation the business needs, such as checking a room’s availability. Give the application a small interface for that job and put storage details in an adapter that can be swapped.

**Technical detail** · The domain owns its input and output contracts. Infrastructure code implements those contracts and an entry point wires the dependencies together.

**Example** · A room planner checks capacity with an in-memory adapter during tests and a persistent adapter in the app.

**Verify** · Send the same request through both adapters. A group larger than the room must receive the same refusal in both environments.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/architecture-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#ports-and-adapters) · [↑ Contents](#contents)

### Service boundaries

**GitHub agent skill** · Choose which parts of an app should own a decision and its data.

**Source skill** · `microservices-patterns`

**How it works** · Group changes that need to happen together. If two small services constantly edit the same records, reconsider where that responsibility belongs before adding more network calls.

**Technical detail** · Identify a bounded context, a data owner and a narrow contract for each service. Exchange events or requests so that only the owner writes to its tables.

**Example** · A catalogue owns product descriptions while a warehouse owns stock. The shop can request a reservation without directly editing the stock count.

**Verify** · Trace one sale and identify every writer. If the warehouse is offline, the shop should show a pending or unavailable response and leave inventory consistent.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/microservices-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#service-boundaries) · [↑ Contents](#contents)

### CQRS read and write models

**GitHub agent skill** · Separate the work of changing records from the work of displaying them.

**Source skill** · `cqrs-implementation`

**How it works** · An order form checks rules before accepting a change. A dashboard needs quick totals. They can use different views of the same facts, provided users know when a summary is still catching up.

**Technical detail** · A command requests a state change and a query reads data. Separate models do not require separate databases. If updates travel asynchronously, account for lag.

**Example** · An order is confirmed immediately but the reporting screen refreshes several seconds later.

**Verify** · Pause the summary update and submit one order. The receipt should appear once, and the report should catch up without another submission.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/cqrs-implementation/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#cqrs-read-and-write-models) · [↑ Contents](#contents)

### Event store design

**GitHub agent skill** · Record changes as a history that can explain how the current state came about.

**Source skill** · `event-store-design`

**How it works** · Keep each meaningful change in order. To understand the current quantity, start with the opening amount and apply every accepted addition or removal. A correction becomes a new event.

**Technical detail** · Append events with a stream ID and expected version. Reject a stale write and rebuild state from the latest stream before deciding whether to try again.

**Example** · A library has three copies of a book. Two desks attempt to reserve copies against the same inventory version.

**Verify** · Replay the stored events and compare the total with the live state. Reject a second write that still claims an older version.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/event-store-design/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#event-store-design) · [↑ Contents](#contents)

### Rebuild a projection

**GitHub agent skill** · Turn an ordered stream of changes into a summary that is cheap to display.

**Source skill** · `projection-patterns`

**How it works** · A projection is a ready-made answer to a common question. Remember how far through the history it has read so it can resume after a pause without counting earlier changes twice.

**Technical detail** · Update the projection and its checkpoint consistently. Ignore repeated event offsets and handle out-of-order events before moving a checkpoint forward.

**Example** · A ticket counter receives three changes in order. After a restart the last message is delivered again.

**Verify** · Compare a full replay with a resumed replay. Repeating the last message must leave the visible ticket count unchanged.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/projection-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#rebuild-a-projection) · [↑ Contents](#contents)

### Saga compensation

**GitHub agent skill** · Plan how to undo earlier steps when a multi-service request stops halfway.

**Source skill** · `saga-orchestration`

**How it works** · List what each step reserves or changes. For every completed step, identify a safe reversing action. If a reversal itself fails, keep a record of what still needs attention.

**Technical detail** · A saga coordinates local transactions through explicit actions and compensations. Give both forward and reverse actions stable identifiers so repeated delivery stays safe.

**Example** · A booking reserves a room and a shuttle. If the shuttle is unavailable, the system needs to release the room or flag it for follow-up.

**Verify** · Fail the second reservation and repeat the release message. The room should be released once and the booking should never look confirmed.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/saga-orchestration/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#saga-compensation) · [↑ Contents](#contents)

### Durable workflows

**GitHub agent skill** · Resume a long-running process after a restart without starting all its work again.

**Source skill** · `workflow-orchestration-patterns`

**How it works** · Break a long task into named steps and keep a record of the completed ones. When a worker stops, the next worker can see which action is still outstanding.

**Technical detail** · In Temporal, workflow code must replay deterministically. Keep external effects in activities, account for repeated attempts and configure a sensible timeout for each activity.

**Example** · A print order checks artwork, prepares files and sends a tracking notice. A restart happens after the second step.

**Verify** · Replay a saved history and repeat an activity delivery. The tracking notice should have a stable delivery key and earlier work should be reused.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/workflow-orchestration-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#durable-workflows) · [↑ Contents](#contents)

### Durable Objects coordination

**GitHub agent skill** · Give each shared room one place to coordinate changes from multiple visitors.

**Source skill** · `durable-objects`

**How it works** · When two people claim the last seat, a decision made independently on two servers can disagree. Route requests for the same room through a single owner that records the accepted booking.

**Technical detail** · A Cloudflare Durable Object combines an identity with state and storage. Keep related mutations atomic and account for re-entry around awaited external work.

**Example** · A study room has one open seat. Two requests reach its owner in a known order and the second sees the updated availability.

**Verify** · Send simultaneous claims to the same room in an isolated test. Verify at most one reservation wins and a different room is independent.

[cloudflare/skills · SKILL.md](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/durable-objects/SKILL.md) · [Apache-2.0 licence](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/LICENSE) · [Commands and code](../starters/field-backend.md#durable-objects-coordination) · [↑ Contents](#contents)

## Concurrent work and cleanup

### Go worker pools

**GitHub agent skill** · Keep a busy queue moving without starting a new worker for every job.

**Source skill** · `go-concurrency-patterns`

**How it works** · Give a small group of workers a shared queue. A worker takes another task only when it has room, keeping the program from starting more work than the next service can handle.

**Technical detail** · Use goroutines, a bounded channel and a clear owner for closing it. Propagate cancellation to both senders and receivers and wait for them to finish.

**Example** · A batch processor resizes photos. Each worker handles one file at a time, and every photo takes the same time in this estimate.

**Verify** · Process fewer files than workers and then a much larger batch. Cancel midway and check that every goroutine can exit.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/systems-programming/skills/go-concurrency-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#go-worker-pools) · [↑ Contents](#contents)

### Rust async backpressure

**GitHub agent skill** · Give a fast producer a way to slow down when its consumer is busy.

**Source skill** · `rust-async-patterns`

**How it works** · A bounded channel has a fixed number of seats. When all are full, the sender waits for a free one or reports the overload according to the policy you chose.

**Technical detail** · Tokio bounded channels support awaiting capacity or trying a nonblocking send. Handle closure explicitly and keep blocking work off the asynchronous executor.

**Example** · A sensor reader queues events faster than an exporter can write them. A short burst should not lead to unbounded memory growth.

**Verify** · Pause the receiver until the queue is full. Resume it and confirm progress or the documented rejection policy, then close the receiver.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/systems-programming/skills/rust-async-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#rust-async-backpressure) · [↑ Contents](#contents)

### Python asyncio concurrency

**GitHub agent skill** · Let independent network operations make progress together without overwhelming the next service.

**Source skill** · `async-python-patterns`

**How it works** · An asynchronous function can do other work while it waits for a reply. Put a limit around the part that uses a shared resource and test what happens if one request fails.

**Technical detail** · Use structured tasks with explicit cancellation and a semaphore for bounded concurrency. Move blocking libraries away from the event loop.

**Example** · A script checks a set of supplier feeds. Each takes about 200 milliseconds in an idealised model with no overhead.

**Verify** · Track active requests with a local stub. The highest observed count should stay within the configured limit, even after an error.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/async-python-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#python-asyncio-concurrency) · [↑ Contents](#contents)

### Python task queues

**GitHub agent skill** · Return a tracking number while a worker completes a long request in the background.

**Source skill** · `python-background-jobs`

**How it works** · A web request can save a small job description and return immediately. A separate worker processes the job and records progress so the customer can check back without starting it again.

**Technical detail** · Use a durable queue for work that must survive a restart. Store a stable job identifier and acknowledge a message only after its result has been recorded.

**Example** · A report takes four seconds to generate. A worker stops either before it saves the result or just before it acknowledges the message.

**Verify** · Deliver the same job twice after each simulated interruption. Expect exactly one stored report and a usable final status.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-background-jobs/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#python-task-queues) · [↑ Contents](#contents)

### Retry delays in Python

**GitHub agent skill** · Space out safe retries when a service needs time to recover.

**Source skill** · `python-resilience`

**How it works** · A rapid retry can make an overloaded service even busier. Increase the pause between attempts, stop at a fixed limit and avoid retrying a request that cannot succeed without a change.

**Technical detail** · Use capped exponential backoff with jitter in real clients. Respect the remaining deadline and only repeat operations known to be safe. The example omits jitter for a repeatable calculation.

**Example** · A read-only catalogue call receives a temporary failure while another request has invalid input.

**Verify** · Count attempts against a stub service. Verify the bad input produces no retry and a temporary failure stays inside the total time budget.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-resilience/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#retry-delays-in-python) · [↑ Contents](#contents)

### Python resource cleanup

**GitHub agent skill** · Make sure a file or connection closes when something interrupts a task.

**Source skill** · `python-resource-management`

**How it works** · Put the work that needs the resource inside a clearly bounded block. The cleanup step then belongs to that block and can run even when processing stops early.

**Technical detail** · A context manager releases resources after a successful entry, including when the block raises. Use async with for resources that require asynchronous teardown.

**Example** · A file import fails on an invalid row. The report still needs to close so the next import can start cleanly.

**Verify** · Trigger an exception after opening a test file. Confirm the handle closes and the original error remains visible to the caller.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-resource-management/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-backend.md#python-resource-cleanup) · [↑ Contents](#contents)

## Cloudflare services

### Cloudflare Worker request scope

**GitHub agent skill** · Keep one visitor’s request data from affecting the next request on an edge server.

**Source skill** · `workers-best-practices`

**How it works** · A worker can handle more than one visitor over its lifetime. Keep shared configuration outside the request and keep the person’s name, cart and other changing values inside the request that owns them.

**Technical detail** · A reused isolate can interleave handlers around awaited work. Keep mutable request state local and pass environment bindings explicitly to helpers.

**Example** · Two orders overlap. The first pauses while the second starts and uses a different order reference.

**Verify** · Interleave two fake requests in a test. Each response should show its own reference regardless of completion order.

[cloudflare/skills · SKILL.md](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/workers-best-practices/SKILL.md) · [Apache-2.0 licence](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/LICENSE) · [Commands and code](../starters/field-backend.md#cloudflare-worker-request-scope) · [↑ Contents](#contents)

### Local Workers development

**GitHub agent skill** · Test an edge function with local services before sending requests to a live environment.

**Source skill** · `workers-development`

**How it works** · Start with a route, a known request and small test records. Check which data source the development server actually uses before investigating the response.

**Technical detail** · Inspect local bindings and the development configuration. Keep remote bindings opt-in and use an isolated environment for integration checks.

**Example** · A Worker looks up a product by name. Three common problems are a missing binding, an empty local store and a wrong route.

**Verify** · Try the known product and a missing one with local data. Confirm the test never changes production records.

[cloudflare/skills · SKILL.md](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/workers-development/SKILL.md) · [Apache-2.0 licence](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/LICENSE) · [Commands and code](../starters/field-backend.md#local-workers-development) · [↑ Contents](#contents)

### Workers CPU profiling

**GitHub agent skill** · Separate time spent calculating from time spent waiting for a reply.

**Source skill** · `workers-profiling`

**How it works** · A response can take a long time while using very little processor time if it has to wait for another service. Compare both measurements before choosing between a faster algorithm and fewer network calls.

**Technical detail** · Inspect a representative CPU profile and allocation trace. Wall time can include waiting and overlapping work, so do not infer CPU use from total duration alone.

**Example** · An edge function transforms catalogue data after a network call. The exercise assumes the phases run one after another.

**Verify** · Profile two runs with identical input. Verify the expensive frame shrinks after the change and the returned data stays the same.

[cloudflare/skills · SKILL.md](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/workers-profiling/SKILL.md) · [Apache-2.0 licence](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/LICENSE) · [Commands and code](../starters/field-backend.md#workers-cpu-profiling) · [↑ Contents](#contents)

### Wrangler environments

**GitHub agent skill** · Check which Worker and settings a Wrangler command would use.

**Source skill** · `wrangler`

**How it works** · A development setup and a production setup may refer to different storage even when they run identical code. Confirm the selected environment and the required bindings before testing.

**Technical detail** · Review the project’s Wrangler configuration and locally installed version. Environment-specific bindings may need explicit definitions. Keep secrets out of checked-in config.

**Example** · A support tool has separate preview and staging data stores. A missing staging binding should stop the test with a clear message.

**Verify** · Inspect the resolved configuration for both targets using a dry run or local tools. Neither target should point to the live store.

[cloudflare/skills · SKILL.md](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/wrangler/SKILL.md) · [Apache-2.0 licence](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/LICENSE) · [Commands and code](../starters/field-backend.md#wrangler-environments) · [↑ Contents](#contents)

### Cloudflare email routing

**GitHub agent skill** · Choose what should happen to incoming mail for different addresses.

**Source skill** · `cloudflare-email-service`

**How it works** · A support message and a sales enquiry need different destinations. Start with known addresses, route each one deliberately and decide what should happen when nothing matches.

**Technical detail** · Separate inbound email routing from outbound sending. Verify forwarding destinations and check fallback rules for accidental loops or delivery to an unapproved address.

**Example** · A shop receives mail for support and sales. Messages for unrecognised addresses should never land in a personal inbox.

**Verify** · Send fictional messages through a local test handler. Confirm each approved route and the unmatched-address behaviour without contacting a real recipient.

[cloudflare/skills · SKILL.md](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/cloudflare-email-service/SKILL.md) · [Apache-2.0 licence](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/LICENSE) · [Commands and code](../starters/field-backend.md#cloudflare-email-routing) · [↑ Contents](#contents)

## Identity and server boundaries

### Firebase sign-in state

**GitHub agent skill** · Keep the screen in a loading state while the app checks who is signed in.

**Source skill** · `firebase-auth-basics`

**How it works** · Restoring an existing session can take a moment. Wait for the authentication state to settle before showing a sign-in prompt or the current account’s information.

**Technical detail** · Observe the Firebase Auth state and clear account-specific data on a session change. Enforce permissions independently in backend services and database rules.

**Example** · A returning reader opens the app on a shared device. The screen waits for the active session before loading that reader’s own bookmarks.

**Verify** · Try a slow restore, a signed-out visit and a switch between accounts. The previous reader’s bookmarks should never appear in the new session.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-auth-basics/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Manage users](https://firebase.google.com/docs/auth/web/manage-users) · [Commands and code](../starters/field-backend.md#firebase-sign-in-state) · [↑ Contents](#contents)

### Firebase server rendering

**GitHub agent skill** · Keep one visitor’s server-rendered page separate from the next visitor’s page.

**Source skill** · `firebase-ssr`

**How it works** · A server can answer many people in the same process. Give each request its own verified identity and keep personalized output out of a public page cache.

**Technical detail** · Set up the Firebase server context for the current request, release it when finished and check permissions for every data read. Only cache shared, public content under a shared key.

**Example** · Two customers open the same account page at once. The server can reuse a public header while loading the correct private account summary for each visit.

**Verify** · Send two simultaneous test requests from distinct users followed by a signed-out request. Compare the returned HTML and cache headers for any crossed results.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-ssr/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Server rendering](https://firebase.google.com/docs/web/ssr-apps) · [Commands and code](../starters/field-backend.md#firebase-server-rendering) · [↑ Contents](#contents)

### Signing in with Neon Auth

**GitHub agent skill** · Connect a sign-in screen to the right version of your app.

**Source skill** · `neon-auth`

**How it works** · A test branch and your live site have different addresses. Make sure the login button sends readers back to the same site they came from and that each environment uses its own settings.

**Technical detail** · Use the auth URL of the selected branch. Register exact trusted origins for each environment, validate sessions on the server and check resource access separately.

**Example** · An editor tries a preview link. After signing in, she should land on the preview with its sample articles and stay away from the live database.

**Verify** · Sign in on the preview, sign out, then visit a protected page directly. Check that an unlisted origin is refused and that the preview cannot open a live session.

[neondatabase/agent-skills · SKILL.md](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-auth/SKILL.md) · [Apache-2.0 licence](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/LICENSE) · [Neon Auth](https://neon.com/docs/auth/overview) · [Commands and code](../starters/field-backend.md#signing-in-with-neon-auth) · [↑ Contents](#contents)

### A first API with Neon Functions

**GitHub agent skill** · Decide where a new server endpoint belongs and which database it can reach.

**Source skill** · `neon-functions`

**How it works** · A browser can ask a service to check a reservation without holding database credentials. If you already have a backend, it may be the simplest place for this work. Otherwise a branch can host the function alongside its test data.

**Technical detail** · Keep private configuration on the server. Check the branch, validate the request, enforce authorisation and return only the fields the caller needs.

**Example** · A small booking form needs available times for a selected day. The preview endpoint should only read from the preview schedule.

**Verify** · Send an invalid date, an unauthorised request and a valid request against test data. Verify that the live schedule stays unchanged and responses contain no connection details.

[neondatabase/agent-skills · SKILL.md](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/skills/neon-functions/SKILL.md) · [Apache-2.0 licence](https://github.com/neondatabase/agent-skills/blob/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb/LICENSE) · [Commands and code](../starters/field-backend.md#a-first-api-with-neon-functions) · [↑ Contents](#contents)

### Migrating a Firebase extension

**GitHub agent skill** · Move an extension into code your team maintains while keeping its behaviour intact.

**Source skill** · `extension-to-functions-codebase`

**How it works** · List the events the extension responds to and the resources it uses. Build and test a replacement with the same contract before deciding how to switch traffic.

**Technical detail** · Inventory triggers, required settings, service permissions and lifecycle hooks. Plan an idempotent transition so concurrent handlers do not create duplicate effects. Keep a reviewed rollback path.

**Example** · An extension resizes uploaded pictures. A replacement should produce one thumbnail per original even when an upload event is delivered more than once.

**Verify** · Replay one event twice in a test project, compare the output path and image dimensions, and verify that the recovery plan restores a single active handler.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/extension-to-functions-codebase/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Commands and code](../starters/field-backend.md#migrating-a-firebase-extension) · [↑ Contents](#contents)

## Stripe integrations

### Stripe Dashboard extensions

**GitHub agent skill** · Show a small piece of useful information next to a task in the Stripe Dashboard.

**Source skill** · `stripe-apps`

**How it works** · Start with a question the person at the desk needs answered. Choose a screen where the relevant record is available, ask for the smallest set of permissions and plan what to show if data is missing.

**Technical detail** · Register a matching extension viewport and use its supported context. Keep private credentials in a trusted backend and request only the access the feature needs.

**Example** · A support agent opens a customer record and sees the latest delivery update. A search screen has no selected customer, so the panel asks the agent to pick one.

**Verify** · Test a customer with a delivery, one with no delivery, and a view with no customer selected. Check that denied access hides private information.

[stripe/ai · SKILL.md](https://github.com/stripe/ai/blob/335fe82ee80360ef58431ed621446dcc5ecad105/skills/stripe-apps/SKILL.md) · [MIT licence](https://github.com/stripe/ai/blob/335fe82ee80360ef58431ed621446dcc5ecad105/LICENSE) · [Stripe Apps](https://docs.stripe.com/stripe-apps) · [Commands and code](../starters/field-backend.md#stripe-dashboard-extensions) · [↑ Contents](#contents)

### Stripe sandbox testing

**GitHub agent skill** · Keep checkout tests separate from real orders and other teams’ test runs.

**Source skill** · `stripe-best-practices`

**How it works** · A sandbox lets you rehearse a purchase with fictional information. The test keys, products and webhook destination should point to the same environment so you can tell which run produced an event.

**Technical detail** · Check environment identifiers on the server and use matching sandbox resources and test payment methods. Keep signing secrets separate and make repeated deliveries safe to process.

**Example** · Two developers test checkout in separate sandboxes. A product created in the first cannot be assumed to exist in the second.

**Verify** · Try a successful payment and a failed one with test methods. Replay a test event and confirm it cannot create another order. Check that no live keys or customer information enter the test.

[stripe/ai · SKILL.md](https://github.com/stripe/ai/blob/335fe82ee80360ef58431ed621446dcc5ecad105/skills/stripe-best-practices/SKILL.md) · [MIT licence](https://github.com/stripe/ai/blob/335fe82ee80360ef58431ed621446dcc5ecad105/LICENSE) · [Stripe sandboxes](https://docs.stripe.com/sandboxes) · [Commands and code](../starters/field-backend.md#stripe-sandbox-testing) · [↑ Contents](#contents)

### Planning a Stripe checkout

**GitHub agent skill** · Map a purchase to the screens, events and recovery steps your app needs.

**Source skill** · `stripe-implementation-planner`

**How it works** · Buying a single ticket ends with one order. A membership also needs a plan for renewals, failed payments and cancellation. Sketch the full journey before choosing the checkout flow.

**Technical detail** · For a hosted flow, start with a Checkout Session in the appropriate mode. Verify webhook signatures on the server, handle delayed payment methods and record fulfilment once per order.

**Example** · A drawing club sells individual workshops and monthly memberships. The club grants access only after the server confirms payment, even if the visitor has closed the tab.

**Verify** · In a sandbox, close the browser before the return page loads. Try a delayed confirmation and a repeated notification. Check that access is granted only once.

[stripe/ai · SKILL.md](https://github.com/stripe/ai/blob/335fe82ee80360ef58431ed621446dcc5ecad105/skills/stripe-implementation-planner/SKILL.md) · [MIT licence](https://github.com/stripe/ai/blob/335fe82ee80360ef58431ed621446dcc5ecad105/LICENSE) · [Checkout fulfilment](https://docs.stripe.com/checkout/fulfillment) · [Commands and code](../starters/field-backend.md#planning-a-stripe-checkout) · [↑ Contents](#contents)
