[Handbook](../README.md) · [Walkthroughs](../README.md#implementation-recipes)

# Production Readiness Checklist

Use this checklist to review one change, service or release. Start with what could go wrong for users. Keep an evidence link, a short explanation or an owner for every open question.

**Check** means verify the outcome whenever the feature exists. **Option** means adopt the technique when a measured need justifies its cost. The examples use illustrative numbers. Set thresholds for your own workload.

## Review index

| Area | Checks and options |
| --- | --- |
| [Performance and Efficiency](#performance-and-efficiency) | [Redis caching](#perf-01-cache-repeated-reads-with-redis-when-justified) · [Debounce](#perf-02-debounce-requests-triggered-by-typing) · [Lazy loading](#perf-03-lazy-load-offscreen-images) · [Image formats](#perf-04-choose-an-efficient-image-format-and-size) · [Pagination](#perf-05-paginate-growing-api-results) · [N+1 queries](#perf-06-remove-n1-database-queries) · [Brotli](#perf-07-compress-text-responses-with-brotli-where-useful) |
| [Interface Quality and User Experience](#interface-quality-and-user-experience) | [Loading states](#ux-01-show-a-meaningful-loading-state) · [Optimistic UI](#ux-02-make-optimistic-updates-reversible) · [Layout shifts](#ux-03-prevent-unexpected-layout-shifts) · [Responsive layouts](#ux-04-make-layouts-responsive-and-readable-at-zoom) · [Empty states](#ux-05-explain-empty-states-and-recovery) · [Transitions](#ux-06-use-purposeful-page-transitions) |
| [Security and Access Control](#security-and-access-control) | [Argon2id](#sec-01-protect-locally-managed-passwords-with-argon2id) · [Secret keys](#sec-02-keep-private-api-keys-on-the-server) · [Access rules](#sec-03-enforce-access-rules-on-every-request) · [SQL safety](#sec-04-prevent-sql-injection-with-parameter-binding) · [Rate limits](#sec-05-rate-limit-exposed-or-expensive-operations) · [Cookies](#sec-06-secure-browser-session-cookies) |
| [Scalability and Resilience](#scalability-and-resilience) | [Scale out](#scale-01-scale-horizontally-after-measuring-the-bottleneck) · [Job queues](#scale-02-move-slow-work-to-a-background-queue) · [Stateless handlers](#scale-03-keep-replicated-request-handlers-stateless) · [Load balancing](#scale-04-route-traffic-to-ready-instances) · [Circuit breakers](#scale-05-use-circuit-breakers-for-repeated-dependency-failures) · [Idempotency](#scale-06-make-retried-writes-idempotent) |
| [Reliability, Monitoring and Releases](#reliability-monitoring-and-releases) | [Backups](#ops-01-automate-backups-and-prove-recovery) · [Logging](#ops-02-capture-structured-logs-with-safe-fields) · [Tracing](#ops-03-trace-distributed-requests-with-opentelemetry) · [Timeouts](#ops-04-set-deadlines-for-remote-calls) · [Integration tests](#ops-05-test-critical-integrations) · [Rollback](#ops-06-prepare-rollback-and-automate-it-where-safe) · [p95 latency](#ops-07-monitor-p95-api-latency) |

<details>
<summary>Copy a 32-item task list for a release review</summary>

Copy the text below into an issue or pull request. Mark optional items that do not apply and record the reason.

```markdown
- [ ] Cache repeated reads with Redis when justified
- [ ] Debounce requests triggered by typing
- [ ] Lazy-load offscreen images
- [ ] Choose an efficient image format and size
- [ ] Paginate growing API results
- [ ] Remove N+1 database queries
- [ ] Compress text responses with Brotli where useful
- [ ] Show a meaningful loading state
- [ ] Make optimistic updates reversible
- [ ] Prevent unexpected layout shifts
- [ ] Make layouts responsive and readable at zoom
- [ ] Explain empty states and recovery
- [ ] Use purposeful page transitions
- [ ] Protect locally managed passwords with Argon2id
- [ ] Keep private API keys on the server
- [ ] Enforce access rules on every request
- [ ] Prevent SQL injection with parameter binding
- [ ] Rate-limit exposed or expensive operations
- [ ] Secure browser session cookies
- [ ] Scale horizontally after measuring the bottleneck
- [ ] Move slow work to a background queue
- [ ] Keep replicated request handlers stateless
- [ ] Route traffic to ready instances
- [ ] Use circuit breakers for repeated dependency failures
- [ ] Make retried writes idempotent
- [ ] Automate backups and prove recovery
- [ ] Capture structured logs with safe fields
- [ ] Trace distributed requests with OpenTelemetry
- [ ] Set deadlines for remote calls
- [ ] Test critical integrations
- [ ] Prepare rollback and automate it where safe
- [ ] Monitor p95 API latency
```

</details>

Use **Pass**, **Needs work**, **Unknown** or **Not applicable** when recording evidence. Keep sensitive details in approved private systems.

| ID | Result | Evidence or reason | Next step |
| --- | --- | --- | --- |
| PERF-01 | Not applicable | Example site serves static assets and has no database. | Review if a dynamic catalogue is added. |
| OPS-01 | Unknown | The backup job runs but there is no recent restore record. | Schedule a recovery drill with the service owner. |

> **Read-only review prompt**
>
> Review this change against the relevant checklist IDs. For each one, identify the code, test or operational evidence that supports your conclusion. Mark unknowns explicitly and explain skipped items. Rank unresolved risks by user impact. Do not modify files, call production services or include secrets.

## Performance and Efficiency

### PERF-01. Cache repeated reads with Redis when justified

**Option** · When many requests read the same expensive data, compare a better query, the existing HTTP cache and a shared cache. Redis adds an extra service and requires a freshness policy.

**Example** · A product description can be cached by product and language for a short period. Keep live stock and the price used at checkout outside this cache.

**Verify** · Compare cold and warm reads under equal load. Edit a product, check invalidation, then test a cache outage and measure the resulting database load.

[Redis cache-aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/) · [Databases and Caching](../guides/databases.md) · [Backend and APIs](../guides/backend.md) · [Worked recipe](../recipes/redis-cache-aside.md) · [↑ Index](#review-index)

### PERF-02. Debounce requests triggered by typing

**Option** · For live search, a short delay can group rapid edits into one request. Keep input immediate and guard against late responses. Explicit submission can bypass the delay.

**Example** · A visitor types “camera” quickly. Search after a trial pause of 250 ms, allow Enter to submit at once and clear the results when the field is emptied.

**Verify** · Trace a rapid burst, a deliberate pause and a cleared query. Return results out of order and confirm an old response cannot overwrite the new one.

[MDN on debouncing](https://developer.mozilla.org/en-US/docs/Glossary/Debounce) · [Frontend Engineering](../guides/frontend.md) · [↑ Index](#review-index)

### PERF-03. Lazy-load offscreen images

**Option** · Let the browser defer images below the visible area. Reserve their dimensions and keep the prominent first image eligible for immediate loading.

**Example** · A long article loads its lead photograph normally and gives later figures the HTML attribute `loading="lazy"` plus their intrinsic dimensions.

**Verify** · Inspect the network trace on a slow connection and scroll to the last figure. Browsers may fetch nearby images early. Check that the lead image starts promptly and the page stays stable.

[Browser-level image lazy loading](https://web.dev/articles/browser-level-image-lazy-loading) · [Frontend Engineering](../guides/frontend.md) · [↑ Index](#review-index)

### PERF-04. Choose an efficient image format and size

**Option** · Compare the encoded size and visible quality of WebP, AVIF and the current format for the actual content. Supply sizes that match the display area.

**Example** · A 3,000-pixel product photo appears in a 320-pixel card. Generate suitable sizes and let the browser select one with `srcset` and `sizes`. Keep a compatible fallback.

**Verify** · Compare transferred bytes, sharpness, transparency and decode time on the target devices. Check the browser’s selected candidate for each viewport.

[MDN image format guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types) · [Frontend Engineering](../guides/frontend.md) · [↑ Index](#review-index)

### PERF-05. Paginate growing API results

**Check** · Bound collection responses to limit memory, transfer and query costs. Define a maximum page size and a deterministic order, including a unique tie-breaker.

**Example** · An activity feed sorts by event time and ID. The next cursor identifies the last pair returned and retains the active filter.

**Verify** · On a fixed dataset with tied timestamps, walk all pages exactly once. Repeat with inserts between requests and verify the documented consistency behaviour.

[Pagination and ordering](https://learn.microsoft.com/en-us/ef/core/querying/pagination) · [Backend and APIs](../guides/backend.md) · [↑ Index](#review-index)

### PERF-06. Remove N+1 database queries

**Check** · A list query followed by a separate lookup for each row can make latency grow with page size. Batch lookups or project only the related fields the page requires.

**Example** · A page of 20 orders loads 20 customer names separately. Try a join or fetch the distinct customer IDs in one extra query.

**Verify** · Compare statement counts for 1, 20 and 100 rows, then inspect transferred data and totals. A single join that multiplies rows can create a different bottleneck.

[Efficient querying](https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying) · [Databases and Caching](../guides/databases.md) · [↑ Index](#review-index)

### PERF-07. Compress text responses with Brotli where useful

**Option** · Negotiate compression between client and server. Brotli can reduce transferred HTML, CSS, scripts and JSON. Compressing small or already compressed files may waste CPU.

**Example** · Precompress a large versioned JavaScript bundle at build time. Serve the representation supported by the client and keep a compatible alternative.

**Verify** · Compare response headers and transferred bytes for Brotli, gzip and an uncompressed client. Confirm any shared cache distinguishes the encodings and measure server cost.

[HTTP compression](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

## Interface Quality and User Experience

### UX-01. Show a meaningful loading state

**Option** · Use a skeleton when the shape of a delayed view is predictable. Reserve space, communicate a concise loading status and provide a recovery state if loading fails.

**Example** · A project list displays placeholder rows on its first load. During a refresh it keeps the existing list visible and labels it as updating.

**Verify** · Try a fast response, a long wait and an error. Check that assistive technology hears one meaningful status and placeholders disappear in every final state.

[UX and Accessibility](../guides/ux-design.md) · [↑ Index](#review-index)

### UX-02. Make optimistic updates reversible

**Option** · For low-risk actions, showing the intended state immediately can reduce perceived delay. Track which change is pending and reconcile it with the server. Use confirmation for consequential actions.

**Example** · A bookmark icon fills on click. If saving fails, restore the previous value, explain why and offer Retry without hiding the item.

**Verify** · Try a rejected write, two quick toggles and out-of-order responses. Refresh to confirm the final server state matches the screen.

[React optimistic UI example](https://react.dev/reference/react/useOptimistic) · [UX and Accessibility](../guides/ux-design.md) · [↑ Index](#review-index)

### UX-03. Prevent unexpected layout shifts

**Check** · Reserve space for media and late data so controls stay where people expect them. Test dynamic content after the initial page load as well.

**Example** · A shop gives its card images an aspect ratio and reserves a line for delivery estimates. The Buy button stays in place when the estimate arrives.

**Verify** · Throttle images and fonts and inspect layout shifts while interacting. Record the element that moved and the cause, then repeat after the change.

[Optimising layout stability](https://web.dev/articles/optimize-cls) · [Frontend Engineering](../guides/frontend.md) · [↑ Index](#review-index)

### UX-04. Make layouts responsive and readable at zoom

**Check** · Let text, controls and navigation reflow across screen sizes. Give genuinely two-dimensional content, such as large tables, an intentional way to scroll within its region.

**Example** · An invoicing screen stacks labels above fields on a narrow screen. Its line-item table has a labelled scrolling region while totals stay visible.

**Verify** · Try a narrow window, high zoom, long translations and keyboard focus. Ensure the full task remains usable without clipping or page-wide sideways scrolling.

[W3C guidance on reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [UI Design and Components](../guides/ui-design.md) · [↑ Index](#review-index)

### UX-05. Explain empty states and recovery

**Check** · Distinguish the first visit, a filter with no matches, insufficient access and a failed request. A clear next action helps people recover without guessing.

**Example** · An empty workspace offers “Create project”. A filtered list offers “Clear filters”. A failed fetch offers “Retry” and preserves the filter.

**Verify** · Trigger each case. Verify the action resolves the right problem and appears only for people who may use it.

[UX and Accessibility](../guides/ux-design.md) · [↑ Index](#review-index)

### UX-06. Use purposeful page transitions

**Option** · Use motion to explain a relationship or change of state. Let navigation complete when animation is reduced, interrupted or unavailable.

**Example** · A side panel opens from the selected row. Dismissing it returns focus to the row. With reduced motion the transition is immediate.

**Verify** · Switch views rapidly, use Back and enable reduced motion. Check the visible heading, focus and URL always describe the same destination.

[W3C guidance on animation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) · [Motion and 3D](../guides/motion-and-3d.md) · [↑ Index](#review-index)

## Security and Access Control

### SEC-01. Protect locally managed passwords with Argon2id

**Check** · If the app stores passwords, use a maintained password-hashing library and an appropriate Argon2id configuration. Let the library manage unique salts. For managed sign-in, identify the provider responsible for storage.

**Example** · During sign-in, the library verifies a stored hash. If the work settings are outdated, the service can upgrade the hash after successful verification.

**Verify** · Review the configuration against current OWASP guidance, measure resource cost and test migration with disposable accounts. Never log the submitted password or hash.

[OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) · [Authentication and Access Control](../guides/identity.md) · [↑ Index](#review-index)

### SEC-02. Keep private API keys on the server

**Check** · Restrict secret credentials to the server or another trusted runtime. Scope each key to its task and keep it out of client packages, URLs, logs and source control.

**Example** · A browser requests a summary from an authenticated backend. The backend enforces access and usage limits, then calls the model provider with a private runtime credential.

**Verify** · Use a harmless test value to check the built client, error reports and logs. Rehearse rotating a test credential without exposing its value.

[OWASP secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) · [AI Features and Speech](../guides/ai-features.md) · [↑ Index](#review-index)

### SEC-03. Enforce access rules on every request

**Check** · Check the caller, action and resource on the server. Role-based access control (RBAC) can express broad permissions. Add ownership or tenant rules where the role alone is insufficient.

**Example** · A workspace editor can rename documents in their own team. The same role in another team does not grant access to those records.

**Verify** · Use isolated fixtures for an owner, an editor, a viewer, a user in another team and a signed-out visitor. Verify denied reads reveal no protected data and denied writes change nothing.

[OWASP authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [Authentication and Access Control](../guides/identity.md) · [↑ Index](#review-index)

### SEC-04. Prevent SQL injection with parameter binding

**Check** · Bind dynamic data using the database driver’s parameter interface. Map user-selectable identifiers and sort directions to a fixed set of known expressions.

**Example** · A directory search binds a name as a value. The selected sort option maps to a fixed name or date expression provided by the application.

**Verify** · Review the query construction and run tests for punctuation, Unicode and an unknown sort option. Verify unsupported sort options follow the documented fallback or rejection path.

[OWASP SQL injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) · [Databases and Caching](../guides/databases.md) · [↑ Index](#review-index)

### SEC-05. Rate-limit exposed or expensive operations

**Check** · Define which resource is protected, who shares a budget and how the user recovers. Enforce the limit at a trusted boundary across the instances that serve the operation.

**Example** · An export service budgets requests by workspace and action. If the budget runs out, the API returns HTTP 429 and indicates when to retry when that time is known.

**Verify** · Test the boundary with concurrent requests, separate workspaces and a reset. Confirm rejected requests never enqueue work and the response gives a useful recovery path.

[OWASP REST security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) · [Backend and APIs](../guides/backend.md) · [Worked recipe](../recipes/rate-limiting.md) · [↑ Index](#review-index)

### SEC-06. Secure browser session cookies

**Check** · For cookie sessions, use HTTPS with Secure, HttpOnly and an appropriate SameSite setting. Minimise cookie scope, rotate session identifiers after sign-in and protect state-changing requests against CSRF.

**Example** · A same-site app sets a host-scoped session cookie and validates a CSRF token on form writes. A cross-site sign-in integration needs an explicit review of cookie behaviour.

**Verify** · Inspect cookie attributes in a test browser. Verify sign-in, expiry, logout and rejection of a state-changing request without its required CSRF evidence.

[OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · [Authentication and Access Control](../guides/identity.md) · [CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [↑ Index](#review-index)

## Scalability and Resilience

### SCALE-01. Scale horizontally after measuring the bottleneck

**Option** · Adding service instances helps when the work can be distributed and shared dependencies have capacity. A database bottleneck may get worse if every new replica opens another connection pool.

**Example** · A search API adds replicas as sustained demand rises. Set a maximum replica count based on downstream capacity and cost.

**Verify** · Compare throughput, tail latency, database connections and cost under the same load at two replica counts. Check the effect of scaling back down.

[Kubernetes horizontal autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

### SCALE-02. Move slow work to a background queue

**Option** · When a task outlives a reasonable request, accept it durably and return a job identifier. Make retry, progress, cancellation and terminal failure explicit.

**Example** · A monthly export returns an accepted status. A worker builds the file and records completion. A status page shows progress and a link only after the file is ready.

**Verify** · Stop a test worker after the write but before acknowledgement. Verify redelivery produces one visible result, with bounded retries and a way to inspect persistent failures.

[Queue-based load leveling](https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling) · [Backend and APIs](../guides/backend.md) · [Worked recipe](../recipes/background-jobs.md) · [↑ Index](#review-index)

### SCALE-03. Keep replicated request handlers stateless

**Option** · When requests may reach different instances, keep necessary shared state in an appropriate durable or shared store. Local memory can still hold dispensable caches.

**Example** · A customer adds an item to a basket on instance A. The next request reaches instance B, which looks up the same basket in shared storage.

**Verify** · Alternate requests across instances and restart one mid-session. Verify the basket, authentication and progress survive according to the product’s guarantees.

[Twelve-Factor App on processes](https://12factor.net/processes) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

### SCALE-04. Route traffic to ready instances

**Option** · Distribute traffic across healthy backends when availability or throughput calls for multiple instances. Define readiness, connection draining and behaviour when no target is healthy.

**Example** · A replacement server warms its route data before accepting requests. The old server stops receiving new work while active requests finish.

**Verify** · In staging, remove a target during a steady workload and add one that fails readiness. Measure failed requests and time to recover. Check the platform’s all-targets-unhealthy behaviour.

[Load balancer health checks](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

### SCALE-05. Use circuit breakers for repeated dependency failures

**Option** · A circuit breaker temporarily stops calls to a failing dependency and allows controlled recovery probes. Pair it with deadlines and a fallback that preserves the meaning of the response.

**Example** · A product page hides optional recommendations after repeated recommendation failures. Product details remain usable while the service recovers.

**Verify** · Simulate slow calls and errors. Verify calls fall while the circuit is open, probes are limited and successful recovery restores the feature.

[Circuit breaker pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) · [Backend and APIs](../guides/backend.md) · [↑ Index](#review-index)

### SCALE-06. Make retried writes idempotent

**Check** · If a client may retry after losing a response, define an operation key, scope it to the caller and action, and persist the outcome for the retry window. Reject reuse with different inputs.

**Example** · A booking API receives two copies of the same request. A unique operation key and a transaction let both callers see the same reservation. For external side effects, coordinate with the provider’s retry controls.

**Verify** · Issue concurrent duplicates and simulate a lost response. Check for one side effect, a stable response and a documented conflict when the payload changes.

[Idempotent request example](https://docs.stripe.com/api/idempotent_requests) · [Testing and Quality](../guides/testing.md) · [Worked recipe](../recipes/background-jobs.md) · [↑ Index](#review-index)

## Reliability, Monitoring and Releases

### OPS-01. Automate backups and prove recovery

**Check** · For state that cannot be recreated, define how much data loss and downtime the service can tolerate. Schedule backups, restrict access, monitor failures and practise restoration away from production.

**Example** · An ordering system targets at most 15 minutes of lost data and a two-hour recovery. Its team combines scheduled backups with a supported recovery log and rehearses a restore.

**Verify** · Record the last recovered write and elapsed time to a usable application. Reconcile key records and verify attachments and access controls as well as row counts.

[AWS recovery testing guidance](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html) · [Databases and Caching](../guides/databases.md) · [Worked recipe](../recipes/database-backups.md) · [↑ Index](#review-index)

### OPS-02. Capture structured logs with safe fields

**Check** · Use stable event names, timestamps, outcomes and correlation identifiers so operators can follow a failure. Limit logs to necessary fields and protect access and retention.

**Example** · The API and worker record a shared job ID, event type, duration and error category for a failed export. Omit access tokens, full request bodies and the exported content.

**Verify** · Trace one test failure from request to worker. Check that expected identifiers are present and synthetic sensitive markers are absent from stored logs.

[OWASP logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) · [Backend and APIs](../guides/backend.md) · [↑ Index](#review-index)

### OPS-03. Trace distributed requests with OpenTelemetry

**Option** · Tracing helps locate delays across boundaries that separate service logs cannot easily explain. Propagate context deliberately, limit sensitive attributes and choose a sampling policy.

**Example** · A search trace connects the API span to a database query and an optional enrichment service. The slow span shows which dependency consumed the time budget.

**Verify** · Use a sampled test request with a known delay. Check parent-child relationships, recorded duration and removal of confidential fields at the telemetry destination.

[OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [Handling sensitive telemetry](https://opentelemetry.io/docs/security/handling-sensitive-data/) · [↑ Index](#review-index)

### OPS-04. Set deadlines for remote calls

**Check** · Bound network waits and keep retries inside the caller’s overall budget. Set connection and response limits according to observed behaviour and whether retrying is safe.

**Example** · A page with a two-second server budget gives optional recommendations a smaller share. On timeout, the service returns the main content and cancels unnecessary work where possible.

**Verify** · Simulate a stalled connection and a stalled response separately. Check elapsed time, cleanup, retry count and the message shown to the caller.

[Timeouts, retries and backoff](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) · [Backend and APIs](../guides/backend.md) · [↑ Index](#review-index)

### OPS-05. Test critical integrations

**Check** · Test the points where an application depends on a database, queue, external service or identity provider. Use controlled test resources and include the failure path.

**Example** · A test creates a ticket through the API and checks the database plus the outgoing notification event. A second case forces the transaction to fail.

**Verify** · Verify a successful request creates one record and one intended event, while a failed write leaves neither. Run from a clean state as a release check.

[Testing and Quality](../guides/testing.md) · [↑ Index](#review-index)

### OPS-06. Prepare rollback and automate it where safe

**Check** · Plan recovery for code, configuration and data together. Automated rollback is suitable when a health signal is trustworthy and the prior version can operate on the current data.

**Example** · A canary version raises the error rate above its approved limit. The rollout pauses and traffic returns to the prior build. A destructive migration would need a separate recovery plan.

**Verify** · Rehearse the rollback in staging, including the database schema the new version leaves behind. Verify the prior build works and the alert identifies the release.

[Rollback safety during deployments](https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [Automatic rollback example](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html) · [↑ Index](#review-index)

### OPS-07. Monitor p95 API latency

**Check** · The 95th percentile describes the duration at or below which 95% of observations fall. Track it by route over a defined window alongside request count, errors and timeouts. Aggregate compatible histograms before calculating a service-wide percentile.

**Example** · A search endpoint has a sample target of p95 below 400 ms over 15 minutes at representative traffic. The team investigates a sustained breach even when the median looks normal.

**Verify** · Inject a slow path into a controlled workload. Confirm the dashboard changes, captures timeouts and avoids averaging separate instance percentiles. Check low-volume windows before paging.

[Prometheus histograms and percentiles](https://prometheus.io/docs/practices/histograms/) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

[Handbook](../README.md) · [Review index](#review-index)
