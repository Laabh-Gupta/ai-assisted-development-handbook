[Contents](../README.md) · [All examples](../starters/README.md)

# Backend & APIs · Hands-on skills

Choose a short task, try a variation and check the result. These original handbook lessons work with local examples. Use the optional SKILL.md files with a compatible coding assistant after reviewing the instructions.

## Contents

| Topic | Skills |
| --- | --- |
| [HTTP responses and resources](#http-responses-and-resources) | [Returning the address of a created resource](#returning-the-address-of-a-created-resource) · [HEAD requests for metadata](#head-requests-for-metadata) · [Method restrictions with Allow](#method-restrictions-with-allow) · [Empty success responses](#empty-success-responses) · [Redirect after a form submission](#redirect-after-a-form-submission) · [Negotiating a response format](#negotiating-a-response-format) · [Distinguishing missing and retired resources](#distinguishing-missing-and-retired-resources) · [Conflicts with a resource’s current state](#conflicts-with-a-resources-current-state) |
| [HTTP cache decisions](#http-cache-decisions) | [Calculating HTTP freshness from response age](#calculating-http-freshness-from-response-age) · [Conditional reads with entity tags](#conditional-reads-with-entity-tags) · [Separating cached language variants](#separating-cached-language-variants) · [Separate browser and shared cache lifetimes](#separate-browser-and-shared-cache-lifetimes) · [Revalidation versus no storage](#revalidation-versus-no-storage) · [Respecting mandatory cache revalidation](#respecting-mandatory-cache-revalidation) · [Invalidating cached views after writes](#invalidating-cached-views-after-writes) · [Sharing one cache refill across requests](#sharing-one-cache-refill-across-requests) |
| [Validating request bodies](#validating-request-bodies) | [Required fields and explicit empty values](#required-fields-and-explicit-empty-values) · [Exactly one request shape](#exactly-one-request-shape) · [Dependent request properties](#dependent-request-properties) · [Rejecting unknown write fields](#rejecting-unknown-write-fields) · [Array limits and distinct entries](#array-limits-and-distinct-entries) · [Validating a discriminated request](#validating-a-discriminated-request) · [Defaults without overwriting false values](#defaults-without-overwriting-false-values) · [Validation errors with precise field paths](#validation-errors-with-precise-field-paths) |
| [Collection APIs](#collection-apis) | [Deterministic ordering for ties](#deterministic-ordering-for-ties) · [Cursor boundaries on a changing list](#cursor-boundaries-on-a-changing-list) · [Rejecting mismatched page tokens](#rejecting-mismatched-page-tokens) · [Bounded response sizes](#bounded-response-sizes) · [Repeated filters in a query string](#repeated-filters-in-a-query-string) · [Field selection for compact responses](#field-selection-for-compact-responses) · [Batch lookups in caller order](#batch-lookups-in-caller-order) · [Per-item outcomes in a bulk operation](#per-item-outcomes-in-a-bulk-operation) |
| [Evolving API contracts](#evolving-api-contracts) | [Problem details for API errors](#problem-details-for-api-errors) · [JSON Merge Patch for small edits](#json-merge-patch-for-small-edits) · [Ordered JSON Patch operations](#ordered-json-patch-operations) · [Introducing optional response fields](#introducing-optional-response-fields) · [Unknown enum values in older clients](#unknown-enum-values-in-older-clients) · [Deprecation notices for API clients](#deprecation-notices-for-api-clients) · [Lossless large identifiers in JSON](#lossless-large-identifiers-in-json) · [Migrating a renamed API property](#migrating-a-renamed-api-property) |
| [Background job behaviour](#background-job-behaviour) | [Designing an asynchronous status resource](#designing-an-asynchronous-status-resource) · [Choosing a polling interval](#choosing-a-polling-interval) · [Cooperative job cancellation](#cooperative-job-cancellation) · [Restartable checkpoints for batch work](#restartable-checkpoints-for-batch-work) · [Worker leases with an expiry](#worker-leases-with-an-expiry) · [Fair scheduling across workspaces](#fair-scheduling-across-workspaces) · [Preventing overlapping scheduled runs](#preventing-overlapping-scheduled-runs) · [Job result retention after completion](#job-result-retention-after-completion) |
| [Messaging and consumers](#messaging-and-consumers) | [Acknowledging work after persistence](#acknowledging-work-after-persistence) · [Publisher confirmation versus consumer completion](#publisher-confirmation-versus-consumer-completion) · [Routing messages by topic pattern](#routing-messages-by-topic-pattern) · [Queue prefetch and uneven work](#queue-prefetch-and-uneven-work) · [Inbox deduplication per subscriber](#inbox-deduplication-per-subscriber) · [Transactional outbox delivery](#transactional-outbox-delivery) · [Handling gaps in event order](#handling-gaps-in-event-order) · [Versioned event envelopes](#versioned-event-envelopes) |
| [File processing and streams](#file-processing-and-streams) | [Bounded memory for streamed exports](#bounded-memory-for-streamed-exports) · [Respecting writable stream backpressure](#respecting-writable-stream-backpressure) · [Keeping partial lines between chunks](#keeping-partial-lines-between-chunks) · [Incremental Unicode decoding](#incremental-unicode-decoding) · [Escaping delimited export fields](#escaping-delimited-export-fields) · [Publishing complete files atomically](#publishing-complete-files-atomically) · [Stopping work after a client disconnects](#stopping-work-after-a-client-disconnects) · [Streaming records as newline-delimited JSON](#streaming-records-as-newline-delimited-json) |
| [Calendars and time zones](#calendars-and-time-zones) | [Scheduling with a named time zone](#scheduling-with-a-named-time-zone) · [Ambiguous times during the autumn clock change](#ambiguous-times-during-the-autumn-clock-change) · [Nonexistent times during the spring clock change](#nonexistent-times-during-the-spring-clock-change) · [Querying one local calendar day](#querying-one-local-calendar-day) · [Business days with a holiday calendar](#business-days-with-a-holiday-calendar) · [Testing time-dependent behaviour with a fake clock](#testing-time-dependent-behaviour-with-a-fake-clock) · [Measuring elapsed time with a monotonic clock](#measuring-elapsed-time-with-a-monotonic-clock) · [Calendar dates without time zone drift](#calendar-dates-without-time-zone-drift) |
| [Resilient service design](#resilient-service-design) | [Isolating slow work with bulkheads](#isolating-slow-work-with-bulkheads) · [Load shedding before a queue overflows](#load-shedding-before-a-queue-overflows) · [Avoiding retry multiplication across layers](#avoiding-retry-multiplication-across-layers) · [Budgeting parallel service calls](#budgeting-parallel-service-calls) · [Designing a partial response](#designing-a-partial-response) · [Time-limited fallback data](#time-limited-fallback-data) · [Accounting for fan-out reliability](#accounting-for-fan-out-reliability) · [Bounded duplicate reads for tail latency](#bounded-duplicate-reads-for-tail-latency) |
| [GraphQL operations](#graphql-operations) | [GraphQL selection sets](#graphql-selection-sets) · [GraphQL operation variables](#graphql-operation-variables) · [GraphQL aliases for repeated fields](#graphql-aliases-for-repeated-fields) · [Shared GraphQL fragments](#shared-graphql-fragments) · [Conditional fields with GraphQL directives](#conditional-fields-with-graphql-directives) · [GraphQL unions with inline fragments](#graphql-unions-with-inline-fragments) · [GraphQL null propagation](#graphql-null-propagation) · [Batched GraphQL field resolvers](#batched-graphql-field-resolvers) |

## HTTP responses and resources

### Returning the address of a created resource

**Handbook skill** · Give a caller a reliable way to find a newly saved item.

**How it works** · Creating a record and then guessing its address is fragile. A successful creation response can include the actual location chosen by the service.

**Technical detail** · Return 201 Created with a Location header for the new resource. Generate the address from the saved identifier and existing route builder.

**Example** · A library API files a new repair request and assigns a number.

**Verify** · The Location value and the next GET path must refer to the saved number, including when IDs skip a value.

**Find it** · How can my POST endpoint tell me the URL of the new item?

**Workshop** · lab-backend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/returning-the-address-of-a-created-resource) · [Commands and code](../starters/lab-backend-01.md#returning-the-address-of-a-created-resource) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/returning-the-address-of-a-created-resource/SKILL.md) · [MDN · Created resources](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/201) · [↑ Contents](#contents)

### HEAD requests for metadata

**Handbook skill** · Check a file’s metadata without transferring the file contents.

**How it works** · Sometimes a client wants the size or modification date before committing to a download. A HEAD response can carry the corresponding GET headers with no response body.

**Technical detail** · Use the same resource selection and access checks as GET. Never include a body in HEAD. Send Content-Length only if it matches the selected GET representation.

**Example** · A map kiosk checks the size of an offline trail guide.

**Verify** · Both methods should describe the same representation. Only GET transfers the example file contents.

**Find it** · How can I check file size before I actually download it?

**Workshop** · lab-backend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/head-requests-for-metadata) · [Commands and code](../starters/lab-backend-01.md#head-requests-for-metadata) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/head-requests-for-metadata/SKILL.md) · [MDN · HEAD requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/HEAD) · [↑ Contents](#contents)

### Method restrictions with Allow

**Handbook skill** · Explain which actions an existing endpoint accepts.

**How it works** · A recognised operation can be unavailable for a particular resource. The service should distinguish this from a missing route and tell clients which methods apply.

**Technical detail** · For a known but unsupported method on an existing resource, return 405 and generate its Allow header from the route declaration. Keep authorisation separate.

**Example** · A published poster can be read but only drafts can be edited.

**Verify** · A rejected method returns the applicable list. A supported method should reach the normal handler.

**Find it** · Tell clients which HTTP methods are supported by this route.

**Workshop** · lab-backend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/method-restrictions-with-allow) · [Commands and code](../starters/lab-backend-01.md#method-restrictions-with-allow) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/method-restrictions-with-allow/SKILL.md) · [MDN · Allowed methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Allow) · [↑ Contents](#contents)

### Empty success responses

**Handbook skill** · Avoid trying to parse a JSON document that was never sent.

**How it works** · A change can succeed without returning a new representation. A client that always calls its JSON parser can turn that success into a confusing error.

**Technical detail** · Use 204 No Content for a completed operation with no response content. Branch on the status before decoding a body and avoid sending a placeholder object.

**Example** · A playlist service removes a song and optionally returns the shortened list.

**Verify** · The 204 path should send no payload and make zero parser calls. The 200 path should return the remaining items.

**Find it** · My delete API succeeds but the JSON parser throws an error.

**Workshop** · lab-backend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/empty-success-responses) · [Commands and code](../starters/lab-backend-01.md#empty-success-responses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/empty-success-responses/SKILL.md) · [MDN · No Content](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/204) · [↑ Contents](#contents)

### Redirect after a form submission

**Handbook skill** · Let a person refresh a receipt without repeating the original submission.

**How it works** · A response to a form POST can send the browser to a separate confirmation address. A later refresh retrieves that page again without reposting the form.

**Technical detail** · After a successful write, return a 303 See Other redirect to a readable receipt resource. Preserve validation errors on failure and handle duplicate writes independently.

**Example** · A lecture registration sends the attendee to a ticket receipt.

**Verify** · With the redirect enabled a refresh should read the receipt. It must not create another registration.

**Find it** · Stop the browser asking me to resubmit a form on refresh.

**Workshop** · lab-backend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/redirect-after-a-form-submission) · [Commands and code](../starters/lab-backend-01.md#redirect-after-a-form-submission) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/redirect-after-a-form-submission/SKILL.md) · [MDN · See Other](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/303) · [↑ Contents](#contents)

### Negotiating a response format

**Handbook skill** · Choose a response type the caller knows how to handle.

**How it works** · The same dataset may be useful as JSON in an app and CSV in a spreadsheet. The request can express what the client accepts and the reply should identify the actual type.

**Technical detail** · Match supported media types against the Accept header, accounting for priorities and wildcards in production. Use Vary when selection depends on Accept.

**Example** · A city publishes a cycle-count dataset as CSV and JSON.

**Verify** · A supported format should set its exact content type. In this strict service an unsupported request returns 406.

**Find it** · Serve JSON or CSV from one endpoint using the accept header.

**Workshop** · lab-backend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/negotiating-a-response-format) · [Commands and code](../starters/lab-backend-01.md#negotiating-a-response-format) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/negotiating-a-response-format/SKILL.md) · [MDN · Content negotiation](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Content_negotiation) · [↑ Contents](#contents)

### Distinguishing missing and retired resources

**Handbook skill** · Tell a client when a known resource has been permanently withdrawn.

**How it works** · A missing record might never have existed or its history may be unknown. A deliberate retirement can justify a more precise response when it is safe to disclose.

**Technical detail** · Use 410 Gone only when removal is known and expected to persist. Use 404 when permanence is unknown. Do not reveal private records through these distinctions.

**Example** · A public art archive removes one edition permanently and receives an unrelated unknown identifier.

**Verify** · An unknown ID should never be presented as a confirmed retirement. The current edition should remain readable.

**Find it** · When should I use HTTP 410 instead of a 404?

**Workshop** · lab-backend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-missing-and-retired-resources) · [Commands and code](../starters/lab-backend-01.md#distinguishing-missing-and-retired-resources) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-missing-and-retired-resources/SKILL.md) · [MDN · Retired resources](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/410) · [↑ Contents](#contents)

### Conflicts with a resource’s current state

**Handbook skill** · Explain why a valid action cannot happen at this stage.

**How it works** · A request can be well formed and still conflict with an existing record. Describing the current state helps the client choose an appropriate next step.

**Technical detail** · Check permitted transitions atomically. Return a 409 response for a state conflict with a stable error identifier and only the relevant safe details.

**Example** · A parcel address can be changed while packing but becomes fixed after dispatch.

**Verify** · Only the packing stage can change the saved address. Later attempts should keep the previous value and explain the refusal.

**Find it** · My endpoint should prevent editing an order after shipping.

**Workshop** · lab-backend-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conflicts-with-a-resources-current-state) · [Commands and code](../starters/lab-backend-01.md#conflicts-with-a-resources-current-state) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conflicts-with-a-resources-current-state/SKILL.md) · [MDN · State conflicts](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409) · [↑ Contents](#contents)

## HTTP cache decisions

### Calculating HTTP freshness from response age

**Handbook skill** · Decide how much of a cached response’s lifetime is left.

**How it works** · A response can spend time in another cache before reaching a device. Starting its full lifetime again at every stop would keep it fresh for too long.

**Technical detail** · Use the current age calculated by a compliant cache. For the simplified exercise add the incoming Age to residence time and compare it with max-age.

**Example** · A ferry timetable arrives from a shared cache with part of its lifetime already spent.

**Verify** · With a 120-second lifetime, a total age of exactly 120 seconds should require a stale-response decision.

**Find it** · Why does an HTTP response expire sooner than its max age?

**Workshop** · lab-backend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/calculating-http-freshness-from-response-age) · [Commands and code](../starters/lab-backend-02.md#calculating-http-freshness-from-response-age) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/calculating-http-freshness-from-response-age/SKILL.md) · [MDN · Response age](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Age) · [↑ Contents](#contents)

### Conditional reads with entity tags

**Handbook skill** · Avoid downloading an unchanged document on every refresh.

**How it works** · A stored response can carry an identifier for its current version. Sending that tag with a later read lets the service confirm whether the copy is still usable.

**Technical detail** · Return an ETag for the selected representation. Compare If-None-Match according to HTTP semantics and send the correct metadata with a 304 response.

**Example** · A public menu is checked again after a price review.

**Verify** · A matching conditional GET returns 304 with no new body. A changed menu should deliver its replacement and current tag.

**Find it** · Skip sending the full response when the data did not change.

**Workshop** · lab-backend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-reads-with-entity-tags) · [Commands and code](../starters/lab-backend-02.md#conditional-reads-with-entity-tags) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-reads-with-entity-tags/SKILL.md) · [MDN · Conditional reads](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-None-Match) · [↑ Contents](#contents)

### Separating cached language variants

**Handbook skill** · Prevent a shared URL from returning the wrong translation.

**How it works** · A cache may see one URL while the server chooses text using a request header. The cache needs to know which header changes the response.

**Technical detail** · Send Vary for request fields that determine a cacheable representation. Avoid varying on unnecessary high-cardinality headers and test each supported choice.

**Example** · A museum serves English and French visitor information at the same URL.

**Verify** · When the language differs, a correctly varied cache must obtain the French variant before reuse.

**Find it** · Visitors get the previous reader’s language from our cache.

**Workshop** · lab-backend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-cached-language-variants) · [Commands and code](../starters/lab-backend-02.md#separating-cached-language-variants) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-cached-language-variants/SKILL.md) · [MDN · Representation variants](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Vary) · [↑ Contents](#contents)

### Separate browser and shared cache lifetimes

**Handbook skill** · Control how long an intermediary and a browser may reuse the same response.

**How it works** · A shared service can check the origin less frequently than individual browsers. The appropriate freshness directive depends on which cache is evaluating the response.

**Technical detail** · Use s-maxage for a shared cache override and max-age for browsers. Keep personal content out of a shared caching policy.

**Example** · A public score table is fresh for 30 seconds in browsers and 120 seconds at the edge.

**Verify** · At 45 seconds the browser should consider this response stale while the shared copy is still fresh.

**Find it** · Set a different CDN cache time from the browser cache time.

**Workshop** · lab-backend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separate-browser-and-shared-cache-lifetimes) · [Commands and code](../starters/lab-backend-02.md#separate-browser-and-shared-cache-lifetimes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separate-browser-and-shared-cache-lifetimes/SKILL.md) · [MDN · Cache control directives](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) · [↑ Contents](#contents)

### Revalidation versus no storage

**Handbook skill** · Distinguish checking a stored copy from forbidding storage.

**How it works** · A response that must be checked before reuse can still be valuable when it has a validator. Prohibiting storage is a different requirement.

**Technical detail** · Use no-cache to require successful validation before reuse. Use no-store for content that must not be stored by compliant caches, and review earlier copies separately.

**Example** · A public event notice must be checked on every visit while a temporary private notice must never be retained.

**Verify** · The validation path can reuse a confirmed body. The no-store path must not depend on a retained copy.

**Find it** · Does no cache actually mean the browser cannot store a response?

**Workshop** · lab-backend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/revalidation-versus-no-storage) · [Commands and code](../starters/lab-backend-02.md#revalidation-versus-no-storage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/revalidation-versus-no-storage/SKILL.md) · [MDN · Cache control directives](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) · [↑ Contents](#contents)

### Respecting mandatory cache revalidation

**Handbook skill** · Avoid using a stale response when fresh confirmation is required.

**How it works** · A stale copy can be misleading when a decision depends on a current status. Some cache policies explicitly forbid fallback to an unvalidated response.

**Technical detail** · For a response marked must-revalidate, allow ordinary fresh reuse but require successful validation once stale. Handle an unavailable origin explicitly.

**Example** · A theatre seat chart becomes stale 60 seconds after it is issued.

**Verify** · With a stale copy and no way to revalidate it, the cache should return an error instead of serving that copy.

**Find it** · Do not show yesterday’s availability if the server cannot be reached.

**Workshop** · lab-backend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/respecting-mandatory-cache-revalidation) · [Commands and code](../starters/lab-backend-02.md#respecting-mandatory-cache-revalidation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/respecting-mandatory-cache-revalidation/SKILL.md) · [MDN · Cache control directives](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) · [↑ Contents](#contents)

### Invalidating cached views after writes

**Handbook skill** · Update the collections affected by a change to one resource.

**How it works** · Editing a record can also change a list, a total and a search result at other addresses. Clearing just the edited record can leave related screens out of date.

**Technical detail** · Track the extra application cache keys or tags that depend on a record. Invalidate after commit and provide a bounded freshness fallback for missed notifications.

**Example** · A volunteer adds a fourth book to a shelf that is also counted on a dashboard.

**Verify** · Both screens should eventually show four. A failed write must leave both counts unchanged.

**Find it** · After I save an item the dashboard still shows the old number.

**Workshop** · lab-backend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/invalidating-cached-views-after-writes) · [Commands and code](../starters/lab-backend-02.md#invalidating-cached-views-after-writes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/invalidating-cached-views-after-writes/SKILL.md) · [IETF · HTTP caching](https://www.rfc-editor.org/rfc/rfc9111.html) · [↑ Contents](#contents)

### Sharing one cache refill across requests

**Handbook skill** · Avoid rebuilding an expired value many times at the same instant.

**How it works** · Several requests can all see the same miss. One producer can fetch the missing value while other callers for that same safe key wait for the result.

**Technical detail** · Use per-key request coalescing in the correct scope. Bound waiting, clear the pending task on failure and share only equivalent responses with matching access scope.

**Example** · A public route planner receives a rush of identical requests just after its map index expires.

**Verify** · A shared refill should make one origin call per distinct missing key. A failure must allow a future attempt.

**Find it** · Everyone misses the cache at once and overloads my server.

**Workshop** · lab-backend-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sharing-one-cache-refill-across-requests) · [Commands and code](../starters/lab-backend-02.md#sharing-one-cache-refill-across-requests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sharing-one-cache-refill-across-requests/SKILL.md) · [IETF · HTTP caching](https://www.rfc-editor.org/rfc/rfc9111.html) · [↑ Contents](#contents)

## Validating request bodies

### Required fields and explicit empty values

**Handbook skill** · Distinguish an omitted field from one deliberately sent without a value.

**How it works** · A required property only needs to be present under a basic presence rule. Its value can still be empty unless a separate type and content rule applies.

**Technical detail** · Combine required properties with an explicit type, length constraints and a policy for whitespace. Decide separately whether an explicit null value is allowed.

**Example** · A gallery submission needs a nonblank artist credit.

**Verify** · Only a nonblank string should pass all three requirements in this form.

**Find it** · My required JSON field accepts empty text and null values.

**Workshop** · lab-backend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/required-fields-and-explicit-empty-values) · [Commands and code](../starters/lab-backend-03.md#required-fields-and-explicit-empty-values) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/required-fields-and-explicit-empty-values/SKILL.md) · [JSON Schema · Object properties and required fields](https://json-schema.org/understanding-json-schema/reference/object) · [↑ Contents](#contents)

### Exactly one request shape

**Handbook skill** · Accept alternative inputs without accepting ambiguous mixtures.

**How it works** · An API may allow a parcel to go to a locker or a street address. Supplying both can leave the service guessing which destination the caller intended.

**Technical detail** · Use oneOf for mutually exclusive schema branches. Require each branch’s distinguishing fields and test overlap, absence and valid options.

**Example** · A dispatch request supplies a locker code or a destination street.

**Verify** · Exactly one matching branch should pass. Both matches and zero matches must give a useful explanation.

**Find it** · My request needs either one field or another but never both.

**Workshop** · lab-backend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/exactly-one-request-shape) · [Commands and code](../starters/lab-backend-03.md#exactly-one-request-shape) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/exactly-one-request-shape/SKILL.md) · [JSON Schema · Combining schemas](https://json-schema.org/understanding-json-schema/reference/combining) · [↑ Contents](#contents)

### Dependent request properties

**Handbook skill** · Require the companion field that makes an optional value usable.

**How it works** · A measurement without its unit is easy to misinterpret. The unit can be optional in requests without a measurement and required as soon as a reading appears.

**Technical detail** · Declare a dependentRequired relationship or use the validator’s equivalent. Add the reverse dependency separately if it is part of the contract.

**Example** · A weather station can send a note alone or include a wind speed with units.

**Verify** · Zero is a supplied measurement and still needs a unit. A note without speed is valid here.

**Find it** · Only require this field when another property is present.

**Workshop** · lab-backend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/dependent-request-properties) · [Commands and code](../starters/lab-backend-03.md#dependent-request-properties) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/dependent-request-properties/SKILL.md) · [JSON Schema · Dependent and conditional rules](https://json-schema.org/understanding-json-schema/reference/conditionals) · [↑ Contents](#contents)

### Rejecting unknown write fields

**Handbook skill** · Catch misspelled properties before reporting a successful update.

**How it works** · A request with a typo can appear to work while leaving the intended setting unchanged. A strict write contract can surface the spelling mistake immediately.

**Technical detail** · Declare allowed writable properties and choose an explicit policy for unknown keys. Consider version compatibility before tightening an existing public endpoint.

**Example** · A profile update sends a misspelled nickname property and a correctly named colour.

**Verify** · The strict path should report the exact unknown key. The intended nickname should change only when correctly supplied.

**Find it** · Reject a typo in the JSON body instead of ignoring it silently.

**Workshop** · lab-backend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rejecting-unknown-write-fields) · [Commands and code](../starters/lab-backend-03.md#rejecting-unknown-write-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rejecting-unknown-write-fields/SKILL.md) · [JSON Schema · Object properties and required fields](https://json-schema.org/understanding-json-schema/reference/object) · [↑ Contents](#contents)

### Array limits and distinct entries

**Handbook skill** · Check both the number of choices and whether any choice is repeated.

**How it works** · An array of three tags can contain only two distinct values. Limiting the array length alone cannot enforce a no-duplicates rule.

**Technical detail** · Use minItems, maxItems and uniqueItems for scalar entries. Define normalisation and an explicit identity rule for objects when equality means more than exact value.

**Example** · A workshop signup accepts one to three different session codes.

**Verify** · Three different codes should pass. Repeating a code should fail even when the length is allowed.

**Find it** · How do I prevent duplicate items in an API array?

**Workshop** · lab-backend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/array-limits-and-distinct-entries) · [Commands and code](../starters/lab-backend-03.md#array-limits-and-distinct-entries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/array-limits-and-distinct-entries/SKILL.md) · [JSON Schema · Array limits and uniqueness](https://json-schema.org/understanding-json-schema/reference/array) · [↑ Contents](#contents)

### Validating a discriminated request

**Handbook skill** · Select the right field rules from an explicit operation type.

**How it works** · Different actions often need different information. An explicit kind prevents the validator from guessing which action a partial request represents.

**Technical detail** · Use a required discriminating property with a fixed value in each schema branch. Validate branch-specific requirements and report unsupported kinds directly.

**Example** · A print shop accepts a poster with dimensions or a booklet with a page count.

**Verify** · A booklet must ask for pages even if dimensions are present. Unknown formats should not fall into a default branch.

**Find it** · How can the type of an object decide which fields are required?

**Workshop** · lab-backend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/validating-a-discriminated-request) · [Commands and code](../starters/lab-backend-03.md#validating-a-discriminated-request) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/validating-a-discriminated-request/SKILL.md) · [JSON Schema · Combining schemas](https://json-schema.org/understanding-json-schema/reference/combining) · [↑ Contents](#contents)

### Defaults without overwriting false values

**Handbook skill** · Supply defaults only when the client means to omit a setting.

**How it works** · False, zero and empty text are valid choices in many forms. A broad fallback can turn a deliberate opt-out back on or replace a zero with a larger number.

**Technical detail** · Check property presence or use a nullish fallback when appropriate. Remember that a JSON Schema default is an annotation unless the tool applies it explicitly.

**Example** · A team sets the number of reminder emails to zero to stop reminders.

**Verify** · An explicit zero must survive. An omitted count should use the documented default of two.

**Find it** · My API replaces zero with the default value.

**Workshop** · lab-backend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/defaults-without-overwriting-false-values) · [Commands and code](../starters/lab-backend-03.md#defaults-without-overwriting-false-values) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/defaults-without-overwriting-false-values/SKILL.md) · [JSON Schema · Defaults and annotations](https://json-schema.org/understanding-json-schema/reference/annotations) · [↑ Contents](#contents)

### Validation errors with precise field paths

**Handbook skill** · Point a form at the exact item that needs fixing in a nested request.

**How it works** · A broad error such as Invalid address does little when someone submits several stops. A stable path identifies the failing row and field for any client.

**Technical detail** · Return structured error objects with a stable code and a path such as a JSON Pointer. Escape property names correctly and avoid returning sensitive input values.

**Example** · A route contains three stops with one missing town or postcode.

**Verify** · The pointer starts counting at zero and the visible message starts at one. Both should select the same field.

**Find it** · Which item in a nested JSON array failed validation?

**Workshop** · lab-backend-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/validation-errors-with-precise-field-paths) · [Commands and code](../starters/lab-backend-03.md#validation-errors-with-precise-field-paths) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/validation-errors-with-precise-field-paths/SKILL.md) · [IETF · RFC 6901](https://www.rfc-editor.org/rfc/rfc6901.html) · [↑ Contents](#contents)

## Collection APIs

### Deterministic ordering for ties

**Handbook skill** · Keep records in the same order when several share a sort value.

**How it works** · A date or score may be identical across records. Without a final unique comparison the database can return ties in a different order on the next request.

**Technical detail** · Append a stable unique field to the requested sort. Use the same direction and tie-breaker in pagination queries and supporting indexes.

**Example** · A contest leaderboard has three players tied on 70 points.

**Verify** · When the tie-breaker is enabled the displayed player sequence should remain identical for both input orders.

**Find it** · My sorted API results jump around when dates are equal.

**Workshop** · lab-backend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deterministic-ordering-for-ties) · [Commands and code](../starters/lab-backend-04.md#deterministic-ordering-for-ties) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deterministic-ordering-for-ties/SKILL.md) · [Google · API design patterns](https://google.aip.dev/) · [↑ Contents](#contents)

### Cursor boundaries on a changing list

**Handbook skill** · Continue after the last item seen even if newer items arrive.

**How it works** · An offset counts positions from the start. If a new record appears first, the next offset can point to an item that was already on the previous page.

**Technical detail** · Use a stable unique ordering key for the continuation position. Compare strictly past the last key and define how updates to sort values affect consistency.

**Example** · A news reader has seen issues 8, 7 and 6 when new issues arrive.

**Verify** · The key-based next page should start at issue 5 and avoid repeating issue 6 in this descending list.

**Find it** · The next page repeats an item after a new record is inserted.

**Workshop** · lab-backend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cursor-boundaries-on-a-changing-list) · [Commands and code](../starters/lab-backend-04.md#cursor-boundaries-on-a-changing-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cursor-boundaries-on-a-changing-list/SKILL.md) · [Google · API design patterns](https://google.aip.dev/) · [↑ Contents](#contents)

### Rejecting mismatched page tokens

**Handbook skill** · Keep a continuation token tied to the original list request.

**How it works** · A saved continuation for one filter may omit records when reused with a different filter. Starting the changed query at the beginning is more predictable.

**Technical detail** · Bind each opaque continuation to the allowed query context, order and scope. Validate expiry and scope server-side and return a clear restart instruction.

**Example** · A gallery creates a continuation for oils sorted by title and a visitor switches to watercolours.

**Verify** · Only the original query can continue. A changed query should ask for a fresh starting page.

**Find it** · The next page contains wrong results after I change filters.

**Workshop** · lab-backend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rejecting-mismatched-page-tokens) · [Commands and code](../starters/lab-backend-04.md#rejecting-mismatched-page-tokens) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rejecting-mismatched-page-tokens/SKILL.md) · [Google · API design patterns](https://google.aip.dev/) · [↑ Contents](#contents)

### Bounded response sizes

**Handbook skill** · Define a predictable policy for missing, negative and excessive limits.

**How it works** · An endpoint that returns every record by default can become expensive as data grows. A clear default and upper bound keep callers and servers on the same page.

**Technical detail** · Parse an integer, document omission and zero behaviour and cap or reject excessive values consistently. Return a continuation when more records exist.

**Example** · A directory of 61 pottery studios returns 10 by default and allows up to 25 at once.

**Verify** · This contract treats zero as default, rejects negatives and clamps a large request to 25.

**Find it** · How many records should my list API send if the user asks for too many?

**Workshop** · lab-backend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bounded-response-sizes) · [Commands and code](../starters/lab-backend-04.md#bounded-response-sizes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bounded-response-sizes/SKILL.md) · [Google · API design patterns](https://google.aip.dev/) · [↑ Contents](#contents)

### Repeated filters in a query string

**Handbook skill** · Keep every selected filter value when a key appears more than once.

**How it works** · A single-value lookup loses extra selections in a URL. Defining whether they mean any or all keeps the client and server in agreement.

**Technical detail** · Read repeated values with a multi-value parser. Validate each term and document the combination rule within and across fields.

**Example** · A recipe search sends a tag for quick cooking and another for vegetarian food.

**Verify** · With a single term the two modes agree. With two terms the all-mode result must be a subset.

**Find it** · How can an API read multiple values for the same query parameter?

**Workshop** · lab-backend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/repeated-filters-in-a-query-string) · [Commands and code](../starters/lab-backend-04.md#repeated-filters-in-a-query-string) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/repeated-filters-in-a-query-string/SKILL.md) · [Google · API design patterns](https://google.aip.dev/) · [↑ Contents](#contents)

### Field selection for compact responses

**Handbook skill** · Let a small screen request just the parts of a record it needs.

**How it works** · A list usually needs fewer fields than a detail page. A field mask can avoid calculating and sending large optional properties on every row.

**Technical detail** · Define a documented selection syntax and allowlist. Validate nested fields, enforce access independently and avoid expensive work for unselected fields.

**Example** · A city directory shows café names in a picker and includes extra opening times on the full page.

**Verify** · The identifier should stay consistent. An unrequested summary should be absent and its builder skipped.

**Find it** · How can I request fewer fields from the API?

**Workshop** · lab-backend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/field-selection-for-compact-responses) · [Commands and code](../starters/lab-backend-04.md#field-selection-for-compact-responses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/field-selection-for-compact-responses/SKILL.md) · [Google · API design patterns](https://google.aip.dev/) · [↑ Contents](#contents)

### Batch lookups in caller order

**Handbook skill** · Keep results aligned with the list of requested identifiers.

**How it works** · Storage engines can return rows in a different order from the request and can omit missing entries. Returning those rows directly can pair an answer with the wrong input.

**Technical detail** · Index retrieved rows by stable ID and reconstruct the requested sequence. Define a policy for missing, repeated and inaccessible resources without leaking private records.

**Example** · A colour picker requests swatches by code with a repeat and an unavailable shade.

**Verify** · Repeated inputs should preserve their positions and a missing code should not shift later values.

**Find it** · My list of fetched database rows is returned in the wrong order.

**Workshop** · lab-backend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/batch-lookups-in-caller-order) · [Commands and code](../starters/lab-backend-04.md#batch-lookups-in-caller-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/batch-lookups-in-caller-order/SKILL.md) · [Google · API design patterns](https://google.aip.dev/) · [↑ Contents](#contents)

### Per-item outcomes in a bulk operation

**Handbook skill** · Give the caller enough detail to repeat only unsuccessful work.

**How it works** · A bulk request can contain independent changes. A single summary such as Failed makes it hard to know which items already succeeded.

**Technical detail** · Declare whether the operation is atomic or supports partial success. Keep stable item identifiers and distinguish retryable errors from records needing correction.

**Example** · A library updates three shelf labels. A blocked shelf is temporary and a missing label needs an edit.

**Verify** · Completed updates must stay out of retries. Invalid labels should be corrected before resubmission.

**Find it** · Which changes in my batch API actually succeeded?

**Workshop** · lab-backend-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/per-item-outcomes-in-a-bulk-operation) · [Commands and code](../starters/lab-backend-04.md#per-item-outcomes-in-a-bulk-operation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/per-item-outcomes-in-a-bulk-operation/SKILL.md) · [Google · API design patterns](https://google.aip.dev/) · [↑ Contents](#contents)

## Evolving API contracts

### Problem details for API errors

**Handbook skill** · Give clients consistent information about a failed request.

**How it works** · A status code alone rarely explains what someone can fix. A stable problem type lets a client choose an action while a human description gives the person context.

**Technical detail** · Return application/problem+json with a stable type URI, concise title and matching HTTP status. Use safe details and keep internal debugging data separate.

**Example** · A booking endpoint explains a full class and a registration deadline that has passed.

**Verify** · The body status must match the HTTP response. Client decisions should rely on the type rather than the prose.

**Find it** · How do I give my REST API one consistent error format?

**Workshop** · lab-backend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/problem-details-for-api-errors) · [Commands and code](../starters/lab-backend-05.md#problem-details-for-api-errors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/problem-details-for-api-errors/SKILL.md) · [IETF · RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) · [↑ Contents](#contents)

### JSON Merge Patch for small edits

**Handbook skill** · Change only the fields supplied in a partial update.

**How it works** · A merge patch describes the desired values of selected fields. An omitted property stays in place and an explicit null removes a member from an object.

**Technical detail** · Use application/merge-patch+json, validate the result and remember that arrays are replaced as a whole. Choose a different contract if storing a literal null is essential.

**Example** · A studio owner updates the contact line on a directory card.

**Verify** · Unmentioned fields should survive every change. An explicit removal should leave no phone key.

**Find it** · What is the difference between null and a missing key in a PATCH request?

**Workshop** · lab-backend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/json-merge-patch-for-small-edits) · [Commands and code](../starters/lab-backend-05.md#json-merge-patch-for-small-edits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/json-merge-patch-for-small-edits/SKILL.md) · [IETF · RFC 7396](https://www.rfc-editor.org/rfc/rfc7396.html) · [↑ Contents](#contents)

### Ordered JSON Patch operations

**Handbook skill** · Apply an explicit list of edits to part of a document.

**How it works** · When a client wants to change one list element, replacing the entire list can lose another edit. An ordered patch can check the expected value before changing it.

**Technical detail** · Validate permitted operation paths, apply operations in order and reject the entire HTTP patch when a required test fails. Check the final document constraints.

**Example** · A playlist editor replaces its second song only if it is still Dawn.

**Verify** · When the test fails the original playlist must remain unchanged. Only the second song may change on success.

**Find it** · Can I update one item in a JSON array without replacing the whole list?

**Workshop** · lab-backend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ordered-json-patch-operations) · [Commands and code](../starters/lab-backend-05.md#ordered-json-patch-operations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ordered-json-patch-operations/SKILL.md) · [IETF · RFC 6902](https://www.rfc-editor.org/rfc/rfc6902.html) · [↑ Contents](#contents)

### Introducing optional response fields

**Handbook skill** · Add useful data without breaking readers of an existing response.

**How it works** · A new field often works for tolerant clients. A client that rejects unfamiliar keys can still fail even though its original fields are unchanged.

**Technical detail** · Keep the meaning and type of existing keys stable. Check real client contracts and reserve breaking changes for a coordinated transition.

**Example** · A transport service adds a platform number to a departure card.

**Verify** · The tolerant client should still display the original route. Record the strict client failure before rollout.

**Find it** · Will adding a property to an API response break old clients?

**Workshop** · lab-backend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/introducing-optional-response-fields) · [Commands and code](../starters/lab-backend-05.md#introducing-optional-response-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/introducing-optional-response-fields/SKILL.md) · [Zalando · REST API guidelines](https://opensource.zalando.com/restful-api-guidelines/) · [↑ Contents](#contents)

### Unknown enum values in older clients

**Handbook skill** · Handle a new server status without crashing or showing a false success.

**How it works** · A server can add a state that an installed app has never seen. Treating every unfamiliar value as complete can give inaccurate instructions.

**Technical detail** · Implement an explicit fallback for unrecognised values. Show a safe neutral label, preserve the raw value where appropriate and limit consequential actions.

**Example** · An older library app receives a newly introduced repair status for a borrowed item.

**Verify** · An unknown status should keep the card readable without enabling a return or renewal by assumption.

**Find it** · Our app crashes when the server adds a new enum status.

**Workshop** · lab-backend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unknown-enum-values-in-older-clients) · [Commands and code](../starters/lab-backend-05.md#unknown-enum-values-in-older-clients) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unknown-enum-values-in-older-clients/SKILL.md) · [Zalando · REST API guidelines](https://opensource.zalando.com/restful-api-guidelines/) · [↑ Contents](#contents)

### Deprecation notices for API clients

**Handbook skill** · Give integrators time to move away from an older endpoint.

**How it works** · A deprecated route may still work today. A notice can point to migration instructions and separately declare any planned end of service.

**Technical detail** · Use the standard Deprecation date syntax, publish a migration link and communicate any firm retirement with an appropriate Sunset value. Measure remaining usage.

**Example** · A timetable provider moves partners from its old stops route to a new format.

**Verify** · A deprecated endpoint may still return success. Without a scheduled withdrawal there should be no invented shutdown date.

**Find it** · Warn API users before removing the old version.

**Workshop** · lab-backend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deprecation-notices-for-api-clients) · [Commands and code](../starters/lab-backend-05.md#deprecation-notices-for-api-clients) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deprecation-notices-for-api-clients/SKILL.md) · [IETF · RFC 9745](https://www.rfc-editor.org/rfc/rfc9745.html) · [↑ Contents](#contents)

### Lossless large identifiers in JSON

**Handbook skill** · Keep long numeric identifiers intact when JavaScript reads them.

**How it works** · Some whole numbers are too large for exact representation by a JavaScript Number. Two distinct record IDs can become indistinguishable after conversion.

**Technical detail** · Treat opaque IDs as strings throughout the wire contract, database mapping and UI. Avoid arithmetic conversion or formatting meant for measurements.

**Example** · A media archive sends two neighbouring asset identifiers to a browser.

**Verify** · String transport must preserve both full identifiers and their distinct lookup keys.

**Find it** · My very long ID loses its last digit when I parse JSON.

**Workshop** · lab-backend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/lossless-large-identifiers-in-json) · [Commands and code](../starters/lab-backend-05.md#lossless-large-identifiers-in-json) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/lossless-large-identifiers-in-json/SKILL.md) · [Zalando · REST API guidelines](https://opensource.zalando.com/restful-api-guidelines/) · [↑ Contents](#contents)

### Migrating a renamed API property

**Handbook skill** · Move clients to a new field name without losing older callers.

**How it works** · A sudden rename leaves existing clients reading an empty field. During a transition, support both names and define a safe rule if callers send conflicting values.

**Technical detail** · Accept the legacy name for a documented period, normalise at the boundary and reject conflicting aliases. Measure usage before removing the old name.

**Example** · An event service changes a field from venue to location.

**Verify** · Both compatible requests should yield the same canonical value. Conflicting names should produce an explicit error.

**Find it** · How can I rename a JSON key without breaking existing integrations?

**Workshop** · lab-backend-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/migrating-a-renamed-api-property) · [Commands and code](../starters/lab-backend-05.md#migrating-a-renamed-api-property) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/migrating-a-renamed-api-property/SKILL.md) · [Zalando · REST API guidelines](https://opensource.zalando.com/restful-api-guidelines/) · [↑ Contents](#contents)

## Background job behaviour

### Designing an asynchronous status resource

**Handbook skill** · Give callers a stable place to check work that outlives the request.

**How it works** · Accepting a job only says that the service has taken responsibility for it. A separate resource can describe progress, failure or the eventual result.

**Technical detail** · Return an operation identifier and monitor URL with the acceptance response. Keep status reads authorised and include a result reference only after completion.

**Example** · A 3D printer service prepares a model and exposes a job-specific status page.

**Verify** · The status address should stay the same for the job. A failed operation must contain no successful output URL.

**Find it** · What URL should I return while a long API task is still running?

**Workshop** · lab-backend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/designing-an-asynchronous-status-resource) · [Commands and code](../starters/lab-backend-06.md#designing-an-asynchronous-status-resource) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/designing-an-asynchronous-status-resource/SKILL.md) · [Azure · Asynchronous request-reply](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply) · [↑ Contents](#contents)

### Choosing a polling interval

**Handbook skill** · Balance frequent status updates against the cost of checking for them.

**How it works** · A client checking several times per second can send far more requests than a job needs. A longer interval reduces load but delays the moment the result becomes visible.

**Technical detail** · Honour a server-provided polling hint where available. Stop at terminal states or a caller deadline and vary timings across clients to avoid bursts.

**Example** · A video thumbnail job takes 37 seconds and clients check at regular intervals.

**Verify** · A job completing exactly on a poll should have no extra delay. Count only status checks after acceptance.

**Find it** · How often should I poll a background task without hammering the server?

**Workshop** · lab-backend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-polling-interval) · [Commands and code](../starters/lab-backend-06.md#choosing-a-polling-interval) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-polling-interval/SKILL.md) · [Azure · Asynchronous request-reply](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply) · [↑ Contents](#contents)

### Cooperative job cancellation

**Handbook skill** · Stop long work at a safe checkpoint and report what already happened.

**How it works** · A cancellation request can arrive while a worker is writing a part. Reporting a job as cancelled before that part is safe can hide incomplete work.

**Technical detail** · Record a cancellation request, check it between units and release resources before marking the terminal state. Define how completion races are resolved.

**Example** · A binder produces five sections of a catalogue, checking for cancellation after each completed section.

**Verify** · A request after all five sections finish should leave the job complete. Earlier requests stop at the next safe boundary.

**Find it** · My cancel button says cancelled but the worker is still running.

**Workshop** · lab-backend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cooperative-job-cancellation) · [Commands and code](../starters/lab-backend-06.md#cooperative-job-cancellation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cooperative-job-cancellation/SKILL.md) · [Azure · Asynchronous request-reply](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply) · [↑ Contents](#contents)

### Restartable checkpoints for batch work

**Handbook skill** · Resume a failed batch from the last confirmed unit of work.

**How it works** · Restarting everything wastes time and may repeat side effects. Saving what has committed gives a reliable place to resume after interruption.

**Technical detail** · Store the last safe position with the effects it represents or use replay-safe writes. Advance only after successful processing and verify source ordering is stable.

**Example** · A type foundry converts 120 glyphs and writes a checkpoint at each batch boundary.

**Verify** · The restart position must never skip work after the last durable checkpoint. A crash at a boundary needs no repeated conversion.

**Find it** · Resume my batch job from where it stopped after a crash.

**Workshop** · lab-backend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/restartable-checkpoints-for-batch-work) · [Commands and code](../starters/lab-backend-06.md#restartable-checkpoints-for-batch-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/restartable-checkpoints-for-batch-work/SKILL.md) · [Azure · Asynchronous request-reply](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply) · [↑ Contents](#contents)

### Worker leases with an expiry

**Handbook skill** · Allow another worker to take over an abandoned task safely.

**How it works** · A lease grants temporary ownership. If the original worker pauses and returns after expiry, it must not overwrite the result of a newer owner.

**Technical detail** · Use an atomic claim, an authoritative clock and a changing ownership token. Require the current token and valid lease on progress and completion writes.

**Example** · Two indexing workers compete for a collection with a 30-second claim.

**Verify** · An expired owner must not commit. Once another worker claims the job only its current ownership token may succeed.

**Find it** · Stop an old background worker writing after another worker has taken over.

**Workshop** · lab-backend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/worker-leases-with-an-expiry) · [Commands and code](../starters/lab-backend-06.md#worker-leases-with-an-expiry) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/worker-leases-with-an-expiry/SKILL.md) · [AWS · Visibility timeouts](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) · [↑ Contents](#contents)

### Fair scheduling across workspaces

**Handbook skill** · Stop one large customer’s batch from delaying everyone else indefinitely.

**How it works** · A single first-in queue can put a small urgent task behind hundreds of unrelated items. Cycling between active workspaces lets each make progress.

**Technical detail** · Use a round-robin or weighted policy with per-workspace limits. Document whether fairness is measured in requests, time or resource cost.

**Example** · A print farm queues many posters for studio A and two labels for studio B.

**Verify** · With equally sized jobs and two active studios, alternating should give B a turn by the second slot.

**Find it** · A tenant with a huge queue starves smaller customers.

**Workshop** · lab-backend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/fair-scheduling-across-workspaces) · [Commands and code](../starters/lab-backend-06.md#fair-scheduling-across-workspaces) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/fair-scheduling-across-workspaces/SKILL.md) · [Azure · Asynchronous request-reply](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply) · [↑ Contents](#contents)

### Preventing overlapping scheduled runs

**Handbook skill** · Decide what should happen if the previous scheduled job is still busy.

**How it works** · A periodic task that takes longer than its interval can overlap itself. A deliberate skip or wait policy keeps shared output from being updated twice at once.

**Technical detail** · Define overlap semantics and acquire ownership in shared storage for multiple schedulers. Track skipped starts or queue delays so missed work is visible.

**Example** · A photo archive tries to refresh its public index every fifteen minutes.

**Verify** · No two runs should overlap in either policy. Waiting moves start times and skipping omits a scheduled refresh.

**Find it** · Do not start another cron job if the previous one is still running.

**Workshop** · lab-backend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preventing-overlapping-scheduled-runs) · [Commands and code](../starters/lab-backend-06.md#preventing-overlapping-scheduled-runs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preventing-overlapping-scheduled-runs/SKILL.md) · [Kubernetes · Schedule concurrency](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/) · [↑ Contents](#contents)

### Job result retention after completion

**Handbook skill** · Tell clients how long a completed result remains available.

**How it works** · A finished export may be too large to retain forever. A status record can remain useful after the downloadable file expires if the distinction is clear.

**Technical detail** · Store the result expiry separately from job status and authorise each read. Remove expired artifacts according to policy and offer regeneration where appropriate.

**Example** · A conference badge pack is downloadable for six hours after generation.

**Verify** · At the six-hour boundary the download must disappear while the completed status remains in the example history.

**Find it** · The job says finished but its download link has expired.

**Workshop** · lab-backend-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/job-result-retention-after-completion) · [Commands and code](../starters/lab-backend-06.md#job-result-retention-after-completion) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/job-result-retention-after-completion/SKILL.md) · [Azure · Asynchronous request-reply](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply) · [↑ Contents](#contents)

## Messaging and consumers

### Acknowledging work after persistence

**Handbook skill** · Tell a queue that work is finished only after the result is safe.

**How it works** · Acknowledging too soon can lose an operation if a worker fails before saving. A late acknowledgement may cause a second delivery, so the handler also needs replay protection.

**Technical detail** · Acknowledge after durable success. Use the broker’s documented failure behaviour and an idempotent handler to handle a crash between persistence and acknowledgement.

**Example** · A print worker stops just before recording a new poster order.

**Verify** · A crash before saving should leave unacknowledged work eligible for another delivery. A saved order must tolerate a repeated message.

**Find it** · My worker loses messages when it crashes before the database write.

**Workshop** · lab-backend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/acknowledging-work-after-persistence) · [Commands and code](../starters/lab-backend-07.md#acknowledging-work-after-persistence) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/acknowledging-work-after-persistence/SKILL.md) · [RabbitMQ · Delivery acknowledgements](https://www.rabbitmq.com/docs/confirms) · [↑ Contents](#contents)

### Publisher confirmation versus consumer completion

**Handbook skill** · Separate the broker’s receipt from the worker’s final result.

**How it works** · The producer can learn that a broker accepted a publication long before any consumer handles it. The person waiting for the outcome needs a separate completion signal.

**Technical detail** · Track broker confirms and application results as different states. Handle unroutable messages separately and correlate the final outcome by a stable identifier.

**Example** · A library posts a binding request and waits for the bindery’s receipt.

**Verify** · The publisher confirmation must not make the customer see a finished order. Only a recorded result can do so.

**Find it** · My message was accepted but how do I know the worker processed it?

**Workshop** · lab-backend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/publisher-confirmation-versus-consumer-completion) · [Commands and code](../starters/lab-backend-07.md#publisher-confirmation-versus-consumer-completion) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/publisher-confirmation-versus-consumer-completion/SKILL.md) · [RabbitMQ · Delivery acknowledgements](https://www.rabbitmq.com/docs/confirms) · [↑ Contents](#contents)

### Routing messages by topic pattern

**Handbook skill** · Send the relevant events to each subscriber without broadcasting everything.

**How it works** · A structured topic name can identify a region, an object and an action. A subscription pattern lets one listener follow a whole category while another listens narrowly.

**Technical detail** · Document the routing-key segments. In a topic exchange an asterisk matches one segment and a hash matches zero or more. Test boundary cases with sample keys.

**Example** · A theatre group routes events by city, department and action.

**Verify** · The one-segment wildcard should reject extra levels. The trailing hash should include longer matching descendants.

**Find it** · Subscribe to a group of message topics with wildcard words.

**Workshop** · lab-backend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/routing-messages-by-topic-pattern) · [Commands and code](../starters/lab-backend-07.md#routing-messages-by-topic-pattern) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/routing-messages-by-topic-pattern/SKILL.md) · [RabbitMQ · Topics](https://www.rabbitmq.com/tutorials/tutorial-five-javascript) · [↑ Contents](#contents)

### Queue prefetch and uneven work

**Handbook skill** · Limit how much unfinished work one consumer can hold.

**How it works** · A consumer that reserves many jobs may leave faster workers idle. A smaller prefetch can improve sharing but may add waiting between deliveries.

**Technical detail** · Set a finite prefetch for manual acknowledgements. Compare throughput and idle time with representative job sizes before choosing a value.

**Example** · Two label workers share eight parcels. The first worker receives a long-running job before the second joins.

**Verify** · At prefetch one the first worker holds one parcel and leaves seven available. Track ready and unacknowledged separately.

**Find it** · One slow queue consumer claims too many jobs before other workers start.

**Workshop** · lab-backend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/queue-prefetch-and-uneven-work) · [Commands and code](../starters/lab-backend-07.md#queue-prefetch-and-uneven-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/queue-prefetch-and-uneven-work/SKILL.md) · [RabbitMQ · Delivery acknowledgements](https://www.rabbitmq.com/docs/confirms) · [↑ Contents](#contents)

### Inbox deduplication per subscriber

**Handbook skill** · Recognise a repeated event without blocking other legitimate consumers.

**How it works** · A shared event may need to update several different systems exactly once at the business level. One global seen flag could prevent a second subscriber doing its own work.

**Technical detail** · Combine a stable event ID with a subscriber identity in a unique inbox record. Persist the marker and local effect in the same transaction, and bound retention deliberately.

**Example** · Accounting and inventory both process shipment S17 and inventory receives a second copy.

**Verify** · Each independent consumer should handle S17 once and the repeated inventory delivery should be skipped.

**Find it** · My event deduplication stops a different service handling the same message.

**Workshop** · lab-backend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inbox-deduplication-per-subscriber) · [Commands and code](../starters/lab-backend-07.md#inbox-deduplication-per-subscriber) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inbox-deduplication-per-subscriber/SKILL.md) · [RabbitMQ · Work queues](https://www.rabbitmq.com/tutorials/tutorial-two-javascript) · [↑ Contents](#contents)

### Transactional outbox delivery

**Handbook skill** · Keep a state change and its notification intent together.

**How it works** · Saving a record and sending a message are separate operations. An interruption between them can leave a valid record with no event telling other services about it.

**Technical detail** · Write an outbox row in the same local transaction as the record. Relay it separately, mark confirmed deliveries and make consumers safe for duplicates.

**Example** · A courier saves a new route while the message broker is unavailable.

**Verify** · When the broker is unavailable the outbox must retain the pending event. A later relay can retry without recreating the route.

**Find it** · My database save worked but publishing the event failed afterwards.

**Workshop** · lab-backend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/transactional-outbox-delivery) · [Commands and code](../starters/lab-backend-07.md#transactional-outbox-delivery) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/transactional-outbox-delivery/SKILL.md) · [Microservices.io · Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) · [↑ Contents](#contents)

### Handling gaps in event order

**Handbook skill** · Stop a late message from silently erasing a newer update.

**How it works** · When events carry incremental changes, applying version eight before version seven can lose information. Sequence numbers help detect an old event or a missing predecessor.

**Technical detail** · Track the last applied sequence per entity. Apply the immediate successor, ignore known repeats and defer gaps until recovery fills the missing sequence.

**Example** · A train’s current station display has processed update six and receives another numbered movement.

**Verify** · Only seven should advance the stored sequence in this fixture. Nine must request the missing updates first.

**Find it** · Events arrived out of order and my state went backwards.

**Workshop** · lab-backend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-gaps-in-event-order) · [Commands and code](../starters/lab-backend-07.md#handling-gaps-in-event-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-gaps-in-event-order/SKILL.md) · [RabbitMQ · Work queues](https://www.rabbitmq.com/tutorials/tutorial-two-javascript) · [↑ Contents](#contents)

### Versioned event envelopes

**Handbook skill** · Let a consumer decide how to read a message before unpacking its data.

**How it works** · An event’s name, identifier and format version give a subscriber the information needed to select a parser. Guessing from payload fields can silently misread newer messages.

**Technical detail** · Keep stable envelope fields separate from versioned data. Validate at the boundary, adapt supported old formats and route unknown versions to an observable review path.

**Example** · A gate scanner receives admission events in two supported formats and one future format.

**Verify** · Both supported revisions must yield ticket A9. An unknown revision should never be treated as a successful admission.

**Find it** · How can message consumers support old and new event payloads together?

**Workshop** · lab-backend-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/versioned-event-envelopes) · [Commands and code](../starters/lab-backend-07.md#versioned-event-envelopes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/versioned-event-envelopes/SKILL.md) · [RabbitMQ · Work queues](https://www.rabbitmq.com/tutorials/tutorial-two-javascript) · [↑ Contents](#contents)

## File processing and streams

### Bounded memory for streamed exports

**Handbook skill** · Write a large result without keeping the entire file in memory.

**How it works** · Collecting all records before sending a response makes memory grow with the result size. A cursor and a bounded output buffer can keep the working set smaller.

**Technical detail** · Read a bounded page, encode it incrementally and wait for downstream capacity before fetching more. Measure actual heap and native buffers with realistic rows.

**Example** · A mailroom exports address labels as equally sized record batches.

**Verify** · With a fixed batch size the streamed estimate should stay bounded while whole-file memory grows with row count.

**Find it** · How can I export a huge file without running out of memory?

**Workshop** · lab-backend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bounded-memory-for-streamed-exports) · [Commands and code](../starters/lab-backend-08.md#bounded-memory-for-streamed-exports) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bounded-memory-for-streamed-exports/SKILL.md) · [Node.js · Streams](https://nodejs.org/api/stream.html) · [↑ Contents](#contents)

### Respecting writable stream backpressure

**Handbook skill** · Slow a producer when the destination cannot keep up.

**How it works** · When a writable stream signals its buffer is full, continuing to push data builds a growing backlog. The producer needs to wait for a signal to continue.

**Technical detail** · Use the standard pipeline utility or stop writing when write returns false. Wait for drain and handle errors, cancellation and closure as well as success.

**Example** · A log forwarder creates ten blocks per tick and the archive accepts fewer.

**Verify** · After a negative write result the producer should pause until capacity returns. The current chunk has already been accepted.

**Find it** · Why does memory keep growing when I write to a slow Node stream?

**Workshop** · lab-backend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/respecting-writable-stream-backpressure) · [Commands and code](../starters/lab-backend-08.md#respecting-writable-stream-backpressure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/respecting-writable-stream-backpressure/SKILL.md) · [Node.js · Streams](https://nodejs.org/api/stream.html) · [↑ Contents](#contents)

### Keeping partial lines between chunks

**Handbook skill** · Read complete records even when a network chunk ends mid-line.

**How it works** · The boundary of a transport chunk has no relationship to the end of a data row. Treating each piece as a complete line can split one record into two.

**Technical detail** · Keep the unfinished suffix, prepend it to the next decoded chunk and flush the final nonempty line when the stream ends. Bound the maximum record size.

**Example** · A reading log arrives as two pieces containing three plant names.

**Verify** · The correct reader must always recover three exact names, including the final line without a newline.

**Find it** · My streaming file parser cuts a record in half between chunks.

**Workshop** · lab-backend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-partial-lines-between-chunks) · [Commands and code](../starters/lab-backend-08.md#keeping-partial-lines-between-chunks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-partial-lines-between-chunks/SKILL.md) · [Node.js · Streams](https://nodejs.org/api/stream.html) · [↑ Contents](#contents)

### Incremental Unicode decoding

**Handbook skill** · Preserve characters whose bytes span several network chunks.

**How it works** · One visible character can occupy several bytes. Decoding each chunk separately can replace parts of a valid character with a replacement symbol.

**Technical detail** · Use a streaming TextDecoder with stream enabled across intermediate chunks and flush it at the end. Handle malformed sequences according to the input contract.

**Example** · A café sign arrives in two byte sequences split inside the final accented letter.

**Verify** · The shared decoder should return Café for every split. Splitting inside the final character should reveal the naive failure.

**Find it** · Strange replacement characters appear in data streamed from the API.

**Workshop** · lab-backend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/incremental-unicode-decoding) · [Commands and code](../starters/lab-backend-08.md#incremental-unicode-decoding) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/incremental-unicode-decoding/SKILL.md) · [Node.js · Incremental decoding](https://nodejs.org/api/string_decoder.html) · [↑ Contents](#contents)

### Escaping delimited export fields

**Handbook skill** · Keep a comma or a quote inside a value from creating false columns.

**How it works** · Joining fields with commas works until a real value includes the delimiter, a line break or a quotation mark. Correct quoting keeps the record readable by another system.

**Technical detail** · Use a maintained CSV writer for real data. Quote affected fields, double embedded quotes and align delimiter, encoding and newline rules with the reader.

**Example** · An archive exports a title containing a comma and quotation marks beside an accession number.

**Verify** · A standards-aware reader should reconstruct exactly two columns and the original punctuation for every example.

**Find it** · CSV fields with commas or quotes break my export.

**Workshop** · lab-backend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/escaping-delimited-export-fields) · [Commands and code](../starters/lab-backend-08.md#escaping-delimited-export-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/escaping-delimited-export-fields/SKILL.md) · [IETF · RFC 4180](https://www.rfc-editor.org/rfc/rfc4180.html) · [↑ Contents](#contents)

### Publishing complete files atomically

**Handbook skill** · Keep readers from seeing an unfinished generated file.

**How it works** · Writing directly into the public file can expose a short or empty version during generation. A private staging file can be checked before replacing the old snapshot.

**Technical detail** · For a filesystem with suitable guarantees, write and validate a temporary file on the same volume, then rename it atomically. Clean up interrupted attempts and plan durability separately.

**Example** · A station regenerates its route index from five sections while passengers read it.

**Verify** · Before a successful replacement the previous complete index must stay available. Only a validated five-section file should replace it.

**Find it** · People see half a file when my export job is writing it.

**Workshop** · lab-backend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/publishing-complete-files-atomically) · [Commands and code](../starters/lab-backend-08.md#publishing-complete-files-atomically) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/publishing-complete-files-atomically/SKILL.md) · [Node.js · File operations](https://nodejs.org/api/fs.html) · [↑ Contents](#contents)

### Stopping work after a client disconnects

**Handbook skill** · Release a stream’s resources when its reader goes away.

**How it works** · A browser can close a download while the server is still fetching rows. Continuing unnecessary work uses worker time and can hold database connections open.

**Technical detail** · Propagate the request’s cancellation signal to pipeline stages and release handles in cleanup. Keep durable jobs independent when they must finish despite disconnection.

**Example** · A live preview generates twelve thumbnails until the reader closes the panel.

**Verify** · With cancellation on, later thumbnails should no longer be generated. The data source must be released on both normal completion and interruption.

**Find it** · My backend keeps generating a preview after the user closes the tab.

**Workshop** · lab-backend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stopping-work-after-a-client-disconnects) · [Commands and code](../starters/lab-backend-08.md#stopping-work-after-a-client-disconnects) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stopping-work-after-a-client-disconnects/SKILL.md) · [Node.js · Streams](https://nodejs.org/api/stream.html) · [↑ Contents](#contents)

### Streaming records as newline-delimited JSON

**Handbook skill** · Let a consumer process one complete JSON value at a time.

**How it works** · A single large array often requires waiting for the closing bracket. One JSON record per line gives the consumer clear points where it can make progress.

**Technical detail** · Serialise each value with a JSON encoder followed by a newline. Specify a maximum record size, encoding and a policy for malformed or incomplete records.

**Example** · A telescope feed transmits three small observation records, one with an embedded line break.

**Verify** · A newline inside the encoded note should stay escaped. A trailing partial record must wait for more bytes.

**Find it** · How can a client process JSON before the entire export finishes?

**Workshop** · lab-backend-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/streaming-records-as-newline-delimited-json) · [Commands and code](../starters/lab-backend-08.md#streaming-records-as-newline-delimited-json) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/streaming-records-as-newline-delimited-json/SKILL.md) · [Node.js · Streams](https://nodejs.org/api/stream.html) · [↑ Contents](#contents)

## Calendars and time zones

### Scheduling with a named time zone

**Handbook skill** · Keep a local meeting at the intended hour when clocks change.

**How it works** · A stored UTC offset only describes one relationship to UTC. A named zone provides the date-specific rules needed for future local appointments.

**Technical detail** · Store the wall time, calendar rule and regional zone together. Resolve each occurrence for its own date with an up-to-date time-zone library.

**Example** · A New York drawing class meets at 10 am in both January and July.

**Verify** · The named-zone schedule must stay at 10 am local in both months. The UTC hour should change in this example.

**Find it** · My weekly event shifts an hour after daylight saving time.

**Workshop** · lab-backend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scheduling-with-a-named-time-zone) · [Commands and code](../starters/lab-backend-09.md#scheduling-with-a-named-time-zone) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scheduling-with-a-named-time-zone/SKILL.md) · [Python · Time zone support](https://docs.python.org/3/library/zoneinfo.html) · [↑ Contents](#contents)

### Ambiguous times during the autumn clock change

**Handbook skill** · Identify which occurrence of a repeated local hour a caller means.

**How it works** · When clocks turn back, one local label can refer to two different moments. A timestamp with its offset or an explicit occurrence choice removes the ambiguity.

**Technical detail** · Detect repeated local times using the zone library. Require or document an earlier or later occurrence policy and record the chosen instant.

**Example** · A night editor schedules a release at 01:30 in New York on 2 November 2025.

**Verify** · The local display should stay at 01:30 while the two selected instants differ by exactly one hour.

**Find it** · The clock shows the same time twice which one did my app save?

**Workshop** · lab-backend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ambiguous-times-during-the-autumn-clock-change) · [Commands and code](../starters/lab-backend-09.md#ambiguous-times-during-the-autumn-clock-change) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ambiguous-times-during-the-autumn-clock-change/SKILL.md) · [Python · Time zone support](https://docs.python.org/3/library/zoneinfo.html) · [↑ Contents](#contents)

### Nonexistent times during the spring clock change

**Handbook skill** · Handle a requested local time that the clock skips entirely.

**How it works** · A forward clock change can take a local hour out of the schedule. Silently treating that time as an ordinary hour can surprise a person waiting for an event.

**Technical detail** · Check possible instants or round-trip through the named zone. Reject a gap or apply an agreed shift policy and display the effective result.

**Example** · A New York service schedules a maintenance note for the morning of 9 March 2025.

**Verify** · On this date 02:30 is unavailable. A normal 01:30 or 03:30 should remain unchanged.

**Find it** · My cron task is scheduled during an hour that never happens.

**Workshop** · lab-backend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nonexistent-times-during-the-spring-clock-change) · [Commands and code](../starters/lab-backend-09.md#nonexistent-times-during-the-spring-clock-change) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nonexistent-times-during-the-spring-clock-change/SKILL.md) · [Python · Time zone support](https://docs.python.org/3/library/zoneinfo.html) · [↑ Contents](#contents)

### Querying one local calendar day

**Handbook skill** · Select every record in a business day even when it lasts a different number of hours.

**How it works** · A local day can last 23 or 25 hours when a clock change happens. Adding 24 hours to the first midnight can miss records or include part of tomorrow.

**Technical detail** · Resolve local midnight and the next local midnight separately, convert both to instants and query the half-open interval between them.

**Example** · A New York bike counter prepares a daily report for three dates in 2025.

**Verify** · The example spans 23, 24 and 25 hours respectively. The next midnight should belong to the following report.

**Find it** · Why does my daily stats query miss an hour on clock change days?

**Workshop** · lab-backend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/querying-one-local-calendar-day) · [Commands and code](../starters/lab-backend-09.md#querying-one-local-calendar-day) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/querying-one-local-calendar-day/SKILL.md) · [Python · Time zone support](https://docs.python.org/3/library/zoneinfo.html) · [↑ Contents](#contents)

### Business days with a holiday calendar

**Handbook skill** · Count working days using the service’s actual calendar.

**How it works** · Adding calendar days can promise a delivery on a closed day. A team may have weekends, regional holidays and exceptional closures to account for.

**Technical detail** · Select the business zone and calendar version, define whether the starting date counts and advance by local calendar dates. Make exceptional days explicit.

**Example** · A print request arrives Friday 4 June 2027 and needs two workshop days after receipt.

**Verify** · With Monday open, two working days ends on Tuesday. With Monday closed, the same job finishes Wednesday.

**Find it** · Add business days without counting weekends or local holidays.

**Workshop** · lab-backend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/business-days-with-a-holiday-calendar) · [Commands and code](../starters/lab-backend-09.md#business-days-with-a-holiday-calendar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/business-days-with-a-holiday-calendar/SKILL.md) · [Python · Time zone support](https://docs.python.org/3/library/zoneinfo.html) · [↑ Contents](#contents)

### Testing time-dependent behaviour with a fake clock

**Handbook skill** · Check a deadline precisely without waiting for real time to pass.

**How it works** · A test that sleeps near an expiry boundary can pass on one machine and fail on another. A clock supplied by the caller lets the test move to an exact instant.

**Technical detail** · Use an injectable clock for time comparisons. Advance it to just before, exactly at and just after expiry. Restore real timers after each test.

**Example** · A draft link becomes unavailable 90 seconds after it is issued.

**Verify** · For an exclusive expiry the link is valid at 89999 ms and expired at 90000 ms.

**Find it** · How can I test an expiry without sleeping for a minute?

**Workshop** · lab-backend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-time-dependent-behaviour-with-a-fake-clock) · [Commands and code](../starters/lab-backend-09.md#testing-time-dependent-behaviour-with-a-fake-clock) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-time-dependent-behaviour-with-a-fake-clock/SKILL.md) · [Python · Time zone support](https://docs.python.org/3/library/zoneinfo.html) · [↑ Contents](#contents)

### Measuring elapsed time with a monotonic clock

**Handbook skill** · Keep a duration measurement reliable across wall-clock adjustments.

**How it works** · A system clock can move backward or forward during an operation. Subtracting those wall timestamps can make a valid request appear to have taken negative time.

**Technical detail** · Use the platform’s monotonic duration API for intervals in the same process. Keep wall time for dated log events and coordination between systems.

**Example** · An image scaler takes 350 milliseconds while the system clock is corrected.

**Verify** · The monotonic duration must remain 350 milliseconds even when the ordinary time difference becomes negative.

**Find it** · Why is my request showing a negative duration in the logs?

**Workshop** · lab-backend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/measuring-elapsed-time-with-a-monotonic-clock) · [Commands and code](../starters/lab-backend-09.md#measuring-elapsed-time-with-a-monotonic-clock) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/measuring-elapsed-time-with-a-monotonic-clock/SKILL.md) · [Python · Time zone support](https://docs.python.org/3/library/zoneinfo.html) · [↑ Contents](#contents)

### Calendar dates without time zone drift

**Handbook skill** · Keep birthdays and other date-only fields on the same calendar page.

**How it works** · A date has no hour. Turning it into midnight UTC and displaying that instant in another zone can change the visible day for some readers.

**Technical detail** · Use a plain date type or an explicitly validated calendar string across the API and storage. Convert to an instant only when a time and zone are actually required.

**Example** · A club stores a membership anniversary as 15 May and displays it in several cities.

**Verify** · The anniversary should always read 15 May. A midnight UTC conversion should reveal the preceding day in Los Angeles.

**Find it** · My birthday appears one day early in the browser.

**Workshop** · lab-backend-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/calendar-dates-without-time-zone-drift) · [Commands and code](../starters/lab-backend-09.md#calendar-dates-without-time-zone-drift) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/calendar-dates-without-time-zone-drift/SKILL.md) · [Python · Time zone support](https://docs.python.org/3/library/zoneinfo.html) · [↑ Contents](#contents)

## Resilient service design

### Isolating slow work with bulkheads

**Handbook skill** · Keep a slow optional operation from occupying every worker.

**How it works** · If unrelated operations compete for the same limited pool, one slow dependency can stop critical requests. Separate capacity leaves another path available.

**Technical detail** · Reserve bounded worker or connection slots for important tasks. Measure idle capacity and saturation for each pool before deciding how far to partition.

**Example** · A bookshop shares eight workers between cover processing and checkout.

**Verify** · Under the reserved policy at least two checkout slots remain available even when there are eight cover requests.

**Find it** · One slow feature uses every worker and blocks the rest of my app.

**Workshop** · lab-backend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/isolating-slow-work-with-bulkheads) · [Commands and code](../starters/lab-backend-10.md#isolating-slow-work-with-bulkheads) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/isolating-slow-work-with-bulkheads/SKILL.md) · [Azure · Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [↑ Contents](#contents)

### Load shedding before a queue overflows

**Handbook skill** · Refuse excess work deliberately when a service cannot catch up.

**How it works** · An unbounded waiting room turns a short overload into a long period of timeouts. A finite limit gives callers a clear result and protects accepted requests.

**Technical detail** · Set an admission limit from measured throughput and latency budgets. Return an appropriate overload signal with retry guidance when safe and monitor rejected demand.

**Example** · A poster generator can start four jobs now and has six waiting places.

**Verify** · Running, queued and rejected counts must always sum to the number of requests. Accepted work must never exceed capacity.

**Find it** · How do I stop the server accepting more work than it can handle?

**Workshop** · lab-backend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/load-shedding-before-a-queue-overflows) · [Commands and code](../starters/lab-backend-10.md#load-shedding-before-a-queue-overflows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/load-shedding-before-a-queue-overflows/SKILL.md) · [Azure · Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [↑ Contents](#contents)

### Avoiding retry multiplication across layers

**Handbook skill** · Count how many calls one request can cause when several layers retry.

**How it works** · A client, gateway and worker can each retry independently. During a persistent failure their attempt counts multiply, increasing pressure on the failing service.

**Technical detail** · Choose an owner with enough context to classify retryable work. Propagate the same overall deadline and measure attempts at the downstream boundary.

**Example** · A travel planner sends one request through a gateway to a timetable adapter.

**Verify** · Three attempts at all three layers can produce 27 downstream attempts if nothing stops them earlier.

**Find it** · Why does one failed click generate dozens of backend retries?

**Workshop** · lab-backend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/avoiding-retry-multiplication-across-layers) · [Commands and code](../starters/lab-backend-10.md#avoiding-retry-multiplication-across-layers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/avoiding-retry-multiplication-across-layers/SKILL.md) · [Azure · Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [↑ Contents](#contents)

### Budgeting parallel service calls

**Handbook skill** · Decide how many independent lookups to start at once.

**How it works** · Running every lookup in sequence can be slow. Starting all at once can overwhelm a small dependency. A concurrency limit trades elapsed time against peak demand.

**Technical detail** · Use a bounded task scheduler and propagate cancellation. Start another lookup when one finishes and cap the total work per incoming request.

**Example** · A museum page needs nine independent collection lookups, each taking 80 milliseconds in a test fixture.

**Verify** · One slot should require nine waves. A limit above the number of requests should not start phantom work.

**Find it** · How many API requests should I run in parallel on the backend?

**Workshop** · lab-backend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/budgeting-parallel-service-calls) · [Commands and code](../starters/lab-backend-10.md#budgeting-parallel-service-calls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/budgeting-parallel-service-calls/SKILL.md) · [Azure · Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [↑ Contents](#contents)

### Designing a partial response

**Handbook skill** · Keep useful data available when an optional part of a page fails.

**How it works** · A failed recommendation request should not have to erase a complete product description. Clients need to distinguish missing optional data from a genuinely empty list.

**Technical detail** · Classify required and optional sections, return explicit availability metadata and avoid caching incomplete results as fully populated responses.

**Example** · A book page requires the title and can optionally show reader reviews.

**Verify** · An empty review list and an unavailable review service must have distinct representations. Missing core data should fail the page.

**Find it** · Still return part of an API response when one optional service fails.

**Workshop** · lab-backend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/designing-a-partial-response) · [Commands and code](../starters/lab-backend-10.md#designing-a-partial-response) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/designing-a-partial-response/SKILL.md) · [Azure · Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [↑ Contents](#contents)

### Time-limited fallback data

**Handbook skill** · Put a maximum age on the saved value used during an outage.

**How it works** · Some older reference data is still useful if readers can see its age. Beyond a known point the fallback may be more misleading than an unavailable message.

**Technical detail** · Make the final acceptable age part of the feature contract. Label the timestamp and source of stale data and never substitute it for a decision requiring current state.

**Example** · A community hall can display the last public programme for up to six hours while its feed is unavailable.

**Verify** · Only a failed live request may use the labelled fallback. A copy older than six hours must not be shown.

**Find it** · Show a recent saved copy during an outage but hide it when too old.

**Workshop** · lab-backend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/time-limited-fallback-data) · [Commands and code](../starters/lab-backend-10.md#time-limited-fallback-data) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/time-limited-fallback-data/SKILL.md) · [Azure · Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [↑ Contents](#contents)

### Accounting for fan-out reliability

**Handbook skill** · Estimate how combining dependencies affects the chance of a complete response.

**How it works** · A page that requires every downstream call to succeed can fail more often than any one dependency. The number of mandatory calls matters.

**Technical detail** · List required dependencies and calculate a simple independent-failure estimate as a starting point. Compare it with measured joint failures and shared infrastructure risks.

**Example** · A comparison page needs a successful quote from each required supplier.

**Verify** · With one supplier the combined rate equals the input rate. At 100 percent it stays unchanged for any count.

**Find it** · Why does our endpoint fail more often as we add more services?

**Workshop** · lab-backend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/accounting-for-fan-out-reliability) · [Commands and code](../starters/lab-backend-10.md#accounting-for-fan-out-reliability) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/accounting-for-fan-out-reliability/SKILL.md) · [Azure · Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [↑ Contents](#contents)

### Bounded duplicate reads for tail latency

**Handbook skill** · Estimate the cost of starting a second read when the first is unusually slow.

**How it works** · For a safe repeatable read, a delayed second request to another replica can finish earlier. It also creates additional load and may make overload worse.

**Technical detail** · Consider hedging only after measurement. Cap additional traffic, keep a common deadline, cancel excess work and require equivalent data and permissions on both paths.

**Example** · A map client compares one slow replica with an optional second read after 150 milliseconds.

**Verify** · If the first read finishes before the delay no extra call should start. A late second result should never replace the winner.

**Find it** · Can a second delayed request make a slow read faster and what does it cost?

**Workshop** · lab-backend-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bounded-duplicate-reads-for-tail-latency) · [Commands and code](../starters/lab-backend-10.md#bounded-duplicate-reads-for-tail-latency) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bounded-duplicate-reads-for-tail-latency/SKILL.md) · [Azure · Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [↑ Contents](#contents)

## GraphQL operations

### GraphQL selection sets

**Handbook skill** · Ask for only the fields a particular view uses.

**How it works** · A GraphQL query lists the shape of the data the consumer wants. A compact picker and a detailed page can request different views of the same object.

**Technical detail** · Design a named operation with a valid selection set for each object field. Check the reported response shape and profile resolver work independently.

**Example** · A station picker needs the name and optionally its platform count and district.

**Verify** · The result should contain the requested keys only. The nested station must stay an object.

**Find it** · How does a GraphQL client select the fields it needs?

**Workshop** · lab-backend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-selection-sets) · [Commands and code](../starters/lab-backend-11.md#graphql-selection-sets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-selection-sets/SKILL.md) · [GraphQL · Queries](https://graphql.org/learn/queries/) · [↑ Contents](#contents)

### GraphQL operation variables

**Handbook skill** · Separate a changing value from the operation that uses it.

**How it works** · A search term can change on every request while the query document stays the same. A variables object carries the actual values separately.

**Technical detail** · Declare variable types on a named operation and pass values in the variables payload. Validate missing required variables before invoking the resolver.

**Example** · A theatre retrieves a programme by its event identifier.

**Verify** · The query document should stay identical. A missing required ID must stop the operation before lookup.

**Find it** · Pass values into a GraphQL query without string interpolation.

**Workshop** · lab-backend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-operation-variables) · [Commands and code](../starters/lab-backend-11.md#graphql-operation-variables) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-operation-variables/SKILL.md) · [GraphQL · Queries](https://graphql.org/learn/queries/) · [↑ Contents](#contents)

### GraphQL aliases for repeated fields

**Handbook skill** · Request two variations of the same field in one response.

**How it works** · Two calls to the same field with different arguments otherwise try to write to the same response name. Aliases give them separate addresses in the result.

**Technical detail** · Assign descriptive aliases to conflicting field selections. Keep the original schema field and arguments intact and read the result by alias.

**Example** · A dashboard compares morning and evening attendance in the same hall.

**Verify** · Different arguments under one response key should fail validation. Distinct aliases must expose both values.

**Find it** · How do I query the same GraphQL field twice with different arguments?

**Workshop** · lab-backend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-aliases-for-repeated-fields) · [Commands and code](../starters/lab-backend-11.md#graphql-aliases-for-repeated-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-aliases-for-repeated-fields/SKILL.md) · [GraphQL · Queries](https://graphql.org/learn/queries/) · [↑ Contents](#contents)

### Shared GraphQL fragments

**Handbook skill** · Keep repeated field selections consistent across views.

**How it works** · Two parts of a query may need the same contact card. A named fragment defines its common shape once and can be spread where the type matches.

**Technical detail** · Declare the fragment with a compatible type condition. Use it in each selection and include its definition in the submitted document.

**Example** · A conference shows a speaker and a host using the same Person fields.

**Verify** · A fragment edit should change the shared fields on both objects without duplicating their selections.

**Find it** · Stop repeating the same fields in several GraphQL queries.

**Workshop** · lab-backend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/shared-graphql-fragments) · [Commands and code](../starters/lab-backend-11.md#shared-graphql-fragments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/shared-graphql-fragments/SKILL.md) · [GraphQL · Queries](https://graphql.org/learn/queries/) · [↑ Contents](#contents)

### Conditional fields with GraphQL directives

**Handbook skill** · Change a response shape using a declared boolean variable.

**How it works** · A reader may only need a longer biography when opening a panel. A conditional field can be absent from the response without changing the query text.

**Technical detail** · Use include or skip directives with boolean variables. Handle an omitted field separately from a field returned with an empty value.

**Example** · A book listing asks for a biography only when the author panel expands.

**Verify** · A closed panel should omit bio. An open panel may include an empty string when the source has no text.

**Find it** · Can I include a GraphQL field only if the user asks for details?

**Workshop** · lab-backend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-fields-with-graphql-directives) · [Commands and code](../starters/lab-backend-11.md#conditional-fields-with-graphql-directives) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-fields-with-graphql-directives/SKILL.md) · [GraphQL · Queries](https://graphql.org/learn/queries/) · [↑ Contents](#contents)

### GraphQL unions with inline fragments

**Handbook skill** · Read different result types from one search operation.

**How it works** · A search may return a person or a publication. A type-specific selection lets each result expose the fields that actually belong to it.

**Technical detail** · Select __typename and add inline fragments for each supported type. Handle a future type in the client without assuming its fields match a known one.

**Example** · A library searches across writers, books and a new audio edition.

**Verify** · People should return names and books should return titles. A new type should still have a readable fallback.

**Find it** · How do I show different cards for a GraphQL union?

**Workshop** · lab-backend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-unions-with-inline-fragments) · [Commands and code](../starters/lab-backend-11.md#graphql-unions-with-inline-fragments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-unions-with-inline-fragments/SKILL.md) · [GraphQL · Queries](https://graphql.org/learn/queries/) · [↑ Contents](#contents)

### GraphQL null propagation

**Handbook skill** · Predict which parts of a response survive a failed required field.

**How it works** · When a non-null field fails, the error can move up through its parents until a nullable field can represent the failure. Other branches may still be useful.

**Technical detail** · Choose non-null boundaries deliberately and inspect the errors path together with returned data. Test partial results and root-level failure.

**Example** · A museum query returns the venue name and a room whose required capacity lookup fails.

**Verify** · When the room can be null the venue name survives. A required room should propagate failure to the nullable venue.

**Find it** · Why did one failed GraphQL field make the parent object disappear?

**Workshop** · lab-backend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graphql-null-propagation) · [Commands and code](../starters/lab-backend-11.md#graphql-null-propagation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graphql-null-propagation/SKILL.md) · [GraphQL · Queries](https://graphql.org/learn/queries/) · [↑ Contents](#contents)

### Batched GraphQL field resolvers

**Handbook skill** · Avoid loading the same related object repeatedly within a query.

**How it works** · A resolver runs for each parent result. Several parents may share the same author, so one request-scoped loader can collect their keys and reuse each lookup.

**Technical detail** · Create a loader per request and access scope. Batch compatible keys and return a result for each key in order, including a clear missing-value policy.

**Example** · A comic list has several issues by the same two illustrators.

**Verify** · One combined batch should still map each issue to the correct illustrator. A separate request starts with an empty loader.

**Find it** · GraphQL resolves the same author for every row and gets slow.

**Workshop** · lab-backend-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/batched-graphql-field-resolvers) · [Commands and code](../starters/lab-backend-11.md#batched-graphql-field-resolvers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/batched-graphql-field-resolvers/SKILL.md) · [GraphQL · Queries](https://graphql.org/learn/queries/) · [↑ Contents](#contents)
