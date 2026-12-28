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

**Why it matters** · Repeated catalogue reads can crowd out writes. A shared cache saves work across servers, but stale values and a cache outage can both reach customers.

**How to implement**

1. Measure query volume, repeat rate and p95 latency. Compare a query fix and HTTP caching before adding Redis.
2. Choose a safe public value and a key that includes every variant, such as product and language. Populate misses with an expiry and invalidate affected keys after a successful edit.
3. Bound cache waits. Test concurrent misses, a stale write racing an edit and an outage with the database under load. Keep a bypass switch.

**Example** · A product description can be cached by product and language for a short period. Keep live stock and the price used at checkout outside this cache.

**Verify** · Compare cold and warm reads under equal load. Edit a product, check invalidation, then test a cache outage and measure the resulting database load.

**Prompt** · Inspect the most repeated read in this project. Compare a query improvement, HTTP caching and Redis using what we can measure locally. If Redis earns its cost, sketch the key, expiry, invalidation and fallback. Show cold, warm, concurrent and outage tests using fixtures. Flag values that require traffic measurements.

[Redis cache-aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/) · [Databases and Caching](../guides/databases.md) · [Backend and APIs](../guides/backend.md) · [Worked recipe](../recipes/redis-cache-aside.md) · [↑ Index](#review-index)

### PERF-02. Debounce requests triggered by typing

**Option** · For live search, a short delay can group rapid edits into one request. Keep input immediate and guard against late responses. Explicit submission can bypass the delay.

**Why it matters** · Typing six letters can launch six searches. Late responses can also replace the current results with an earlier query.

**How to implement**

1. Update the input immediately and restart a short timer on each change. Clear the timer when the view closes.
2. Run the search after the pause. Let explicit submission run immediately and cancel any scheduled duplicate.
3. Cancel obsolete work where supported and ignore stale responses by request ID. Clear results and invalidate outstanding requests when the field becomes empty.

**Example** · A visitor types “camera” quickly. Search after a trial pause of 250 ms, allow Enter to submit at once and clear the results when the field is emptied.

**Verify** · Trace a rapid burst, a deliberate pause and a cleared query. Return results out of order and confirm an old response cannot overwrite the new one.

**Prompt** · Find the live search in this project. Keep typing immediate, debounce only the network call and make Enter submit once. Discard stale responses even when cancellation fails. Use fake timers to test rapid edits, a pause, clearing the field and a slow first response. Explain how to tune the delay.

[MDN on debouncing](https://developer.mozilla.org/en-US/docs/Glossary/Debounce) · [Frontend Engineering](../guides/frontend.md) · [↑ Index](#review-index)

### PERF-03. Lazy-load offscreen images

**Option** · Let the browser defer images below the visible area. Reserve their dimensions and keep the prominent first image eligible for immediate loading.

**Why it matters** · Downloading an entire gallery on entry competes with the image a reader can already see. Missing image dimensions can also move the text while someone is reading.

**How to implement**

1. Identify images likely to appear on the first screen at phone and desktop widths. Leave the main image eager.
2. Add native lazy loading to images further down the page. Supply accurate width and height or an equivalent aspect ratio.
3. Compare a cold network trace before and after scrolling. Check the first visible image and the last image on the page.

**Example** · A long article loads its lead photograph normally and gives later figures the HTML attribute `loading="lazy"` plus their intrinsic dimensions.

**Verify** · Inspect the network trace on a slow connection and scroll to the last figure. Browsers may fetch nearby images early. Check that the lead image starts promptly and the page stays stable.

**Prompt** · Inspect the article or gallery template. Identify the likely first-screen image at two viewport sizes and keep it eager. Add native lazy loading and intrinsic dimensions where appropriate below it. Give me a cold-load network check and a scroll test for missing images or moving text.

[Browser-level image lazy loading](https://web.dev/articles/browser-level-image-lazy-loading) · [Frontend Engineering](../guides/frontend.md) · [↑ Index](#review-index)

### PERF-04. Choose an efficient image format and size

**Option** · Compare the encoded size and visible quality of WebP, AVIF and the current format for the actual content. Supply sizes that match the display area.

**Why it matters** · A phone may download millions of unused pixels for a small thumbnail. Over-compression can also blur text or give a transparent logo a visible edge.

**How to implement**

1. Measure the rendered width of each image slot across the layout. Include high-density displays in the candidate sizes.
2. Encode a few representative assets at those widths and compare quality and bytes. Keep the best supported fallback.
3. Set responsive source candidates and accurate sizes. Inspect the file the browser selects at each target width.

**Example** · A 3,000-pixel product photo appears in a 320-pixel card. Generate suitable sizes and let the browser select one with `srcset` and `sizes`. Keep a compatible fallback.

**Verify** · Compare transferred bytes, sharpness, transparency and decode time on the target devices. Check the browser’s selected candidate for each viewport.

**Prompt** · Review the largest images in this app. Map their rendered sizes, propose responsive sources with a fallback and compare actual byte counts for two formats. Keep transparency and small lettering legible. Show how I can verify the selected files at phone and desktop widths.

[MDN image format guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types) · [Frontend Engineering](../guides/frontend.md) · [↑ Index](#review-index)

### PERF-05. Paginate growing API results

**Check** · Bound collection responses to limit memory, transfer and query costs. Define a maximum page size and a deterministic order, including a unique tie-breaker.

**Why it matters** · An unbounded feed grows more expensive as records accumulate. Rows with identical sort values can vanish between pages unless the order is stable.

**How to implement**

1. Pick a deterministic order with a unique final key. Document how new or deleted rows should affect an active traversal.
2. Cap page size on the server. Bind each cursor to the relevant position and filters, validate it and recheck access for every request.
3. Return a next cursor only when more results exist. Test the last page, tied timestamps and a filter change.

**Example** · An activity feed sorts by event time and ID. The next cursor identifies the last pair returned and retains the active filter.

**Verify** · On a fixed dataset with tied timestamps, walk all pages exactly once. Repeat with inserts between requests and verify the documented consistency behaviour.

**Prompt** · Design pagination for our fastest-growing list. Use the current database and choose a stable sort with a unique tie-breaker. Show the page-size cap, cursor validation and end-of-list response. Add fixtures with equal timestamps, concurrent inserts and two users. Explain the consistency guarantee.

[Pagination and ordering](https://learn.microsoft.com/en-us/ef/core/querying/pagination) · [Backend and APIs](../guides/backend.md) · [↑ Index](#review-index)

### PERF-06. Remove N+1 database queries

**Check** · A list query followed by a separate lookup for each row can make latency grow with page size. Batch lookups or project only the related fields the page requires.

**Why it matters** · A cheap lookup becomes expensive when repeated for every item. Twenty orders can require twenty-one database trips even when they share just two customers.

**How to implement**

1. Count statements for a single row and a full page. Locate repeated lookups in the handler or serializer.
2. Select only the required fields. Use a join, prefetch, or one batched lookup depending on the relationship.
3. Compare query counts, bytes returned and row totals for small and large lists. Check missing and shared relations.

**Example** · A page of 20 orders loads 20 customer names separately. Try a join or fetch the distinct customer IDs in one extra query.

**Verify** · Compare statement counts for 1, 20 and 100 rows, then inspect transferred data and totals. A single join that multiplies rows can create a different bottleneck.

**Prompt** · Trace database statements for our list route with 1, 20 and 100 fixture rows. Locate repeated lookups. Compare a narrow join with a batched fetch, then propose the smaller change. Add a regression test for statement growth and verify identical order, totals and access rules.

[Efficient querying](https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying) · [Databases and Caching](../guides/databases.md) · [↑ Index](#review-index)

### PERF-07. Compress text responses with Brotli where useful

**Option** · Negotiate compression between client and server. Brotli can reduce transferred HTML, CSS, scripts and JSON. Compressing small or already compressed files may waste CPU.

**Why it matters** · Large text responses slow first paint on limited connections. Compression trades server work for fewer transferred bytes, so some responses cost more than they save.

**How to implement**

1. Measure the largest text responses and identify where the CDN, proxy or app already compresses them.
2. Negotiate an encoding supported by the client. Keep a fallback and separate cached representations by accepted encoding.
3. Compare transferred size and CPU across Brotli, gzip and identity. Skip tiny or pre-compressed content when the measurements favour it.

**Example** · Precompress a large versioned JavaScript bundle at build time. Serve the representation supported by the client and keep a compatible alternative.

**Verify** · Compare response headers and transferred bytes for Brotli, gzip and an uncompressed client. Confirm any shared cache distinguishes the encodings and measure server cost.

**Prompt** · Inspect how this project serves HTML, JSON, CSS and scripts. Identify the layer that controls compression. Propose Brotli where justified with gzip and identity fallback. Provide a local check for Content-Encoding, Vary, transferred bytes and CPU cost. Flag files that already arrive compressed.

[HTTP compression](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

## Interface Quality and User Experience

### UX-01. Show a meaningful loading state

**Option** · Use a skeleton when the shape of a delayed view is predictable. Reserve space, communicate a concise loading status and provide a recovery state if loading fails.

**Why it matters** · A blank list can look empty, and a spinner that never resolves leaves people guessing. A clear status explains what is happening while keeping the page steady.

**How to implement**

1. Separate the first load from a refresh. Keep useful results in place during a refresh.
2. Reserve the expected layout and expose one concise loading status to assistive technology. Hide decorative placeholders from it.
3. Replace the loading view with results, an empty state or an error with a recovery action. Test each path under delay.

**Example** · A project list displays placeholder rows on its first load. During a refresh it keeps the existing list visible and labels it as updating.

**Verify** · Try a fast response, a long wait and an error. Check that assistive technology hears one meaningful status and placeholders disappear in every final state.

**Prompt** · Map this screen’s first load, refresh, success, empty and error states. Preserve existing data during refresh and add one accessible status. Show the component change and tests for a quick response, a slow response and a rejected request. Keep the layout stable.

[UX and Accessibility](../guides/ux-design.md) · [↑ Index](#review-index)

### UX-02. Make optimistic updates reversible

**Option** · For low-risk actions, showing the intended state immediately can reduce perceived delay. Track which change is pending and reconcile it with the server. Use confirmation for consequential actions.

**Why it matters** · Immediate feedback makes a frequent action feel responsive. Without reconciliation, a rejected save can leave the screen promising a change the server never made.

**How to implement**

1. Choose a reversible action. Capture its last confirmed value and assign a sequence to pending changes.
2. Show the new value while saving. Reconcile the latest intent with the authoritative result and prevent older responses from undoing newer actions.
3. On failure, recover the confirmed value or refetch it, explain the failure and offer retry. Test two quick changes in both completion orders.

**Example** · A bookmark icon fills on click. If saving fails, restore the previous value, explain why and offer Retry without hiding the item.

**Verify** · Try a rejected write, two quick toggles and out-of-order responses. Refresh to confirm the final server state matches the screen.

**Prompt** · Use the existing save control as a reversible optimistic update. Define pending, confirmed and failed states and handle overlapping saves. Preserve the item on error and make retry clear. Write tests for rejection, two quick changes and reversed responses, including a check against the final stored value.

[React optimistic UI example](https://react.dev/reference/react/useOptimistic) · [UX and Accessibility](../guides/ux-design.md) · [↑ Index](#review-index)

### UX-03. Prevent unexpected layout shifts

**Check** · Reserve space for media and late data so controls stay where people expect them. Test dynamic content after the initial page load as well.

**Why it matters** · A button that moves under a pointer can turn a harmless tap into a different action. Late images, fonts and status messages are common causes.

**How to implement**

1. Record a slow first load and a delayed interaction. Identify the moving element and what changed above it.
2. Declare media dimensions, match placeholder geometry to real content and plan space for delayed results.
3. Repeat the recording with different content lengths, delayed fonts and failed media. Confirm that controls remain predictable.

**Example** · A shop gives its card images an aspect ratio and reserves a line for delivery estimates. The Buy button stays in place when the estimate arrives.

**Verify** · Throttle images and fonts and inspect layout shifts while interacting. Record the element that moved and the cause, then repeat after the change.

**Prompt** · Find the largest unexpected layout movement on this page using a slow network and delayed fonts. Identify its source, reserve only the space the layout needs and keep interactive targets stable. Propose a repeatable before-and-after check for both initial load and late updates.

[Optimising layout stability](https://web.dev/articles/optimize-cls) · [Frontend Engineering](../guides/frontend.md) · [↑ Index](#review-index)

### UX-04. Make layouts responsive and readable at zoom

**Check** · Let text, controls and navigation reflow across screen sizes. Give genuinely two-dimensional content, such as large tables, an intentional way to scroll within its region.

**Why it matters** · Readers using high zoom or small windows can lose actions outside the viewport. A layout that reflows keeps the task available at larger text sizes.

**How to implement**

1. Start with the narrowest useful layout. Let text wrap and collapse columns when their content stops fitting.
2. Keep primary actions in the normal flow. Give wide data tables their own named, keyboard-accessible scrolling area.
3. Check keyboard focus, long translations and enlarged text at narrow widths. Look for hidden controls and horizontal page scrolling.

**Example** · An invoicing screen stacks labels above fields on a narrow screen. Its line-item table has a labelled scrolling region while totals stay visible.

**Verify** · Try a narrow window, high zoom, long translations and keyboard focus. Ensure the full task remains usable without clipping or page-wide sideways scrolling.

**Prompt** · Review this view at 320 CSS pixels, at normal desktop width and at high browser zoom. Identify clipped text and unreachable actions. Use flexible sizing and preserve meaningful reading order. For essential wide tables, keep scrolling inside the table region. Include a keyboard test and a long-label fixture.

[W3C guidance on reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [UI Design and Components](../guides/ui-design.md) · [↑ Index](#review-index)

### UX-05. Explain empty states and recovery

**Check** · Distinguish the first visit, a filter with no matches, insufficient access and a failed request. A clear next action helps people recover without guessing.

**Why it matters** · An empty search means something different from a failed request. Giving both the same message can prompt someone to recreate data or abandon a recoverable task.

**How to implement**

1. Identify first use, no matches, unavailable access and a failed load as separate states in the data model.
2. Write one short message and one permitted next action per state. Preserve the current filters when retrying.
3. Run each scenario with realistic permissions. Confirm a retry or cleared filter returns the reader to useful content.

**Example** · An empty workspace offers “Create project”. A filtered list offers “Clear filters”. A failed fetch offers “Retry” and preserves the filter.

**Verify** · Trigger each case. Verify the action resolves the right problem and appears only for people who may use it.

**Prompt** · Map the empty states in this list. Distinguish a first visit, no matches, lack of access and a failed fetch. Write concise copy and a working recovery action for each permitted case. Preserve filters on retry and add tests that restricted users never see privileged controls.

[UX and Accessibility](../guides/ux-design.md) · [↑ Index](#review-index)

### UX-06. Use purposeful page transitions

**Option** · Use motion to explain a relationship or change of state. Let navigation complete when animation is reduced, interrupted or unavailable.

**Why it matters** · A short transition can explain where a panel came from. If navigation depends on that animation finishing, a quick second action can leave the wrong content visible.

**How to implement**

1. Name the relationship the motion explains. Keep destination, focus and URL changes independent of animation events.
2. Animate a small transform or opacity change. Support cancellation and skip optional motion when reduced motion is requested.
3. Exercise rapid navigation, Back, Escape and keyboard activation. Check the visible heading and focus after every interruption.

**Example** · A side panel opens from the selected row. Dismissing it returns focus to the row. With reduced motion the transition is immediate.

**Verify** · Switch views rapidly, use Back and enable reduced motion. Check the visible heading, focus and URL always describe the same destination.

**Prompt** · Review the transition from list to detail. Keep focus and browser history correct even if motion is interrupted. Use a short transition only if it clarifies the relationship between the two views. Implement a reduced-motion path and tests for rapid toggles, Back and keyboard navigation.

[W3C guidance on animation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) · [Motion and 3D](../guides/motion-and-3d.md) · [↑ Index](#review-index)

## Security and Access Control

### SEC-01. Protect locally managed passwords with Argon2id

**Check** · If the app stores passwords, use a maintained password-hashing library and an appropriate Argon2id configuration. Let the library manage unique salts. For managed sign-in, identify the provider responsible for storage.

**Why it matters** · A password database needs protection even if stored records are exposed. Purpose-built password hashing lets the service set a deliberate cost for each verification.

**How to implement**

1. Confirm who stores credentials. If an identity provider handles them, document that responsibility and skip local password storage.
2. For local storage, select a maintained Argon2id library. Check the current OWASP parameters and measure memory and latency at expected sign-in concurrency.
3. Use the library’s salt generation and verification functions. Upgrade older settings after a successful login and test with disposable accounts.

**Example** · During sign-in, the library verifies a stored hash. If the work settings are outdated, the service can upgrade the hash after successful verification.

**Verify** · Review the configuration against current OWASP guidance, measure resource cost and test migration with disposable accounts. Never log the submitted password or hash.

**Prompt** · Review this app’s sign-in architecture without accessing real credentials or user records. Identify who stores passwords. If storage is local, propose an Argon2id library configuration based on current OWASP guidance, a resource budget, an upgrade path and disposable-account tests. Keep passwords and hashes out of logs and reports.

[OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) · [Authentication and Access Control](../guides/identity.md) · [↑ Index](#review-index)

### SEC-02. Keep private API keys on the server

**Check** · Restrict secret credentials to the server or another trusted runtime. Scope each key to its task and keep it out of client packages, URLs, logs and source control.

**Why it matters** · Anyone who receives the client bundle can inspect it. An embedded provider credential can expose a shared account to unauthorised use and unexpected charges.

**How to implement**

1. List the credentials the feature needs by purpose and owner. Identify which runtime can use each one safely.
2. Move private provider calls behind an authenticated, authorised server action. Inject narrowly scoped credentials through the runtime’s secret store.
3. Use a harmless marker in a test build to check client files, URLs and logs for accidental disclosure. Document rotation and revocation.

**Example** · A browser requests a summary from an authenticated backend. The backend enforces access and usage limits, then calls the model provider with a private runtime credential.

**Verify** · Use a harmless test value to check the built client, error reports and logs. Rehearse rotating a test credential without exposing its value.

**Prompt** · Trace the provider integration using variable names and test placeholders only. Propose a server-side call with access checks, usage limits and a narrowly scoped runtime secret. Show how to test a client build and logs with a dummy marker. Include a rotation plan. Never read or print secret values.

[OWASP secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) · [AI Features and Speech](../guides/ai-features.md) · [↑ Index](#review-index)

### SEC-03. Enforce access rules on every request

**Check** · Check the caller, action and resource on the server. Role-based access control (RBAC) can express broad permissions. Add ownership or tenant rules where the role alone is insufficient.

**Why it matters** · A hidden button cannot protect a record. The service needs enough context to distinguish a team member from someone with the same role in a different workspace.

**How to implement**

1. Make a matrix of callers, actions and resources. Mark the ownership and workspace conditions for each allowed action.
2. Apply a shared server policy that denies by default. Scope reads and writes to the authorised resource set, including bulk operations.
3. Test the policy on isolated fixture data with signed-out, owner, viewer and other-workspace callers. Check both response and stored state.

**Example** · A workspace editor can rename documents in their own team. The same role in another team does not grant access to those records.

**Verify** · Use isolated fixtures for an owner, an editor, a viewer, a user in another team and a signed-out visitor. Verify denied reads reveal no protected data and denied writes change nothing.

**Prompt** · Create an access matrix for this feature using synthetic users in two workspaces. Map each allowed action to an existing server-side policy or propose a deny-by-default check. Add local tests showing permitted actions succeed and denied reads or writes reveal or change nothing. Use no live services.

[OWASP authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [Authentication and Access Control](../guides/identity.md) · [↑ Index](#review-index)

### SEC-04. Prevent SQL injection with parameter binding

**Check** · Bind dynamic data using the database driver’s parameter interface. Map user-selectable identifiers and sort directions to a fixed set of known expressions.

**Why it matters** · Query text and user values serve different purposes. Driver parameters preserve the intended query structure even when names contain quotes and punctuation.

**How to implement**

1. Write the query structure with placeholders and pass dynamic values through the database driver’s binding interface.
2. Map user-selected column names and sort choices to a fixed list of application-defined expressions. Reject unsupported choices consistently.
3. Run local cases for punctuation, Unicode, empty filters and invalid sort selections. Compare returned rows and ordering to expected fixtures.

**Example** · A directory search binds a name as a value. The selected sort option maps to a fixed name or date expression provided by the application.

**Verify** · Review the query construction and run tests for punctuation, Unicode and an unknown sort option. Verify unsupported sort options follow the documented fallback or rejection path.

**Prompt** · Use this project’s database driver to implement a parameterised directory search over local fixtures. Bind filter values separately and map sort choices to a fixed set of expressions. Cover names with punctuation, Unicode, empty filters and an unknown sort key. Show the expected result for each case.

[OWASP SQL injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) · [Databases and Caching](../guides/databases.md) · [↑ Index](#review-index)

### SEC-05. Rate-limit exposed or expensive operations

**Check** · Define which resource is protected, who shares a budget and how the user recovers. Enforce the limit at a trusted boundary across the instances that serve the operation.

**Why it matters** · One expensive operation can use up worker capacity or a shared provider budget. A fair limit protects other customers and tells a caller when to try again.

**How to implement**

1. Choose the scarce resource, the identity that shares a budget and a time window based on expected demand.
2. Enforce the budget before doing the work. Coordinate decisions across service instances and decide what to do if the limiter becomes unavailable.
3. Return HTTP 429 for a limit refusal, with retry timing when known. Test concurrent calls, independent budgets and recovery after a reset.

**Example** · An export service budgets requests by workspace and action. If the budget runs out, the API returns HTTP 429 and indicates when to retry when that time is known.

**Verify** · Test the boundary with concurrent requests, separate workspaces and a reset. Confirm rejected requests never enqueue work and the response gives a useful recovery path.

**Prompt** · Design a limit for this expensive operation using a synthetic workload. Identify the protected resource and fair budget key. Show the atomic decision before work is queued, the 429 response and the limiter-outage policy. Test two independent workspaces, concurrent calls at the boundary and a reset. Mark any thresholds that still need evidence.

[OWASP REST security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) · [Backend and APIs](../guides/backend.md) · [Worked recipe](../recipes/rate-limiting.md) · [↑ Index](#review-index)

### SEC-06. Secure browser session cookies

**Check** · For cookie sessions, use HTTPS with Secure, HttpOnly and an appropriate SameSite setting. Minimise cookie scope, rotate session identifiers after sign-in and protect state-changing requests against CSRF.

**Why it matters** · A session identifier can grant account access. The browser needs explicit rules about where to send it, and the server must recognise legitimate state-changing requests.

**How to implement**

1. Use HTTPS, a narrowly scoped session cookie with Secure and HttpOnly, and a SameSite value compatible with the sign-in flow.
2. Rotate the identifier after authentication or a privilege change. Enforce expiry and server-side invalidation on logout.
3. Use the framework’s CSRF protections for state changes. Verify sign-in, cross-site callbacks and rejection of requests missing required proof in a test browser.

**Example** · A same-site app sets a host-scoped session cookie and validates a CSRF token on form writes. A cross-site sign-in integration needs an explicit review of cookie behaviour.

**Verify** · Inspect cookie attributes in a test browser. Verify sign-in, expiry, logout and rejection of a state-changing request without its required CSRF evidence.

**Prompt** · Map our session lifecycle from sign-in through logout. Recommend cookie scope, Secure, HttpOnly and SameSite settings compatible with our callbacks. Use the framework’s CSRF mechanism. Provide isolated browser tests for rotation, expiry, logout and a missing CSRF token. Keep every session value out of the report.

[OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · [Authentication and Access Control](../guides/identity.md) · [CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [↑ Index](#review-index)

## Scalability and Resilience

### SCALE-01. Scale horizontally after measuring the bottleneck

**Option** · Adding service instances helps when the work can be distributed and shared dependencies have capacity. A database bottleneck may get worse if every new replica opens another connection pool.

**Why it matters** · Extra replicas help when work is spread across servers. If every replica waits on the same database, more connections can raise costs and increase latency.

**How to implement**

1. Measure CPU, queue depth, connection usage, throughput and latency under a controlled workload. Locate the first saturated resource.
2. Compare two replica counts under identical load. Calculate the total downstream connection budget and cost at the proposed maximum.
3. Define conservative scale-up and scale-down signals and limits. Rehearse removing an instance while work is in flight.

**Example** · A search API adds replicas as sustained demand rises. Set a maximum replica count based on downstream capacity and cost.

**Verify** · Compare throughput, tail latency, database connections and cost under the same load at two replica counts. Check the effect of scaling back down.

**Prompt** · Use the available performance data to identify the limiting resource. Design a staging comparison at two replica counts with identical traffic. Account for database connections, provider limits, cost and safe scale-down. Specify what result would justify scaling, and what would send us back to query or code changes. Do not provision resources.

[Kubernetes horizontal autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

### SCALE-02. Move slow work to a background queue

**Option** · When a task outlives a reasonable request, accept it durably and return a job identifier. Make retry, progress, cancellation and terminal failure explicit.

**Why it matters** · Slow exports and reports can keep requests open long after a browser gives up. A durable job lets the worker finish separately and gives the caller a way to check progress.

**How to implement**

1. Persist the request and a job ID before acknowledging it. Ensure a committed job can still be published after a process interruption.
2. Process the job with a stable operation key, a bounded retry policy and a clear terminal failure path. Acknowledge delivery after the effect is durable.
3. Expose status to authorised callers. Test a worker stopping after the write, and verify that redelivery yields one visible result.

**Example** · A monthly export returns an accepted status. A worker builds the file and records completion. A status page shows progress and a link only after the file is ready.

**Verify** · Stop a test worker after the write but before acknowledgement. Verify redelivery produces one visible result, with bounded retries and a way to inspect persistent failures.

**Prompt** · Design a background job for our slowest user-triggered task. Show the durable acceptance boundary, job status contract, idempotent worker and retry ceiling. Include cancellation and terminal failure behaviour. Simulate a worker interruption after committing but before acknowledgement in an isolated test. Prove one visible result.

[Queue-based load leveling](https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling) · [Backend and APIs](../guides/backend.md) · [Worked recipe](../recipes/background-jobs.md) · [↑ Index](#review-index)

### SCALE-03. Keep replicated request handlers stateless

**Option** · When requests may reach different instances, keep necessary shared state in an appropriate durable or shared store. Local memory can still hold dispensable caches.

**Why it matters** · A person’s next request may reach another instance after a deploy or a restart. If only the first server remembers the basket, the next one cannot continue the task.

**How to implement**

1. List per-user data held in process memory or local files. Classify each value as recoverable, disposable or required.
2. Move required shared state into an appropriate store with an owner, access policy, expiry and concurrency rules.
3. Alternate requests between two instances and restart one during the task. Check that the authoritative state survives.

**Example** · A customer adds an item to a basket on instance A. The next request reaches instance B, which looks up the same basket in shared storage.

**Verify** · Alternate requests across instances and restart one mid-session. Verify the basket, authentication and progress survive according to the product’s guarantees.

**Prompt** · Trace a multi-step user task through this codebase. Identify which state must survive routing to another instance. Separate disposable caches from durable data and propose the smallest shared storage change. Design an alternating-instance test that includes a restart, concurrent updates and expiry.

[Twelve-Factor App on processes](https://12factor.net/processes) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

### SCALE-04. Route traffic to ready instances

**Option** · Distribute traffic across healthy backends when availability or throughput calls for multiple instances. Define readiness, connection draining and behaviour when no target is healthy.

**Why it matters** · A listening process may still be loading data. Sending requests too early or shutting down a busy target too soon creates errors during otherwise routine deployments.

**How to implement**

1. Define a fast readiness check that reflects the ability to serve work. Distinguish startup, readiness and process health.
2. Route new requests to ready targets. On shutdown, remove a target from new traffic before allowing time for active requests to finish.
3. Rehearse a slow start and a failed target in staging. Document what the chosen platform does if every target fails readiness.

**Example** · A replacement server warms its route data before accepting requests. The old server stops receiving new work while active requests finish.

**Verify** · In staging, remove a target during a steady workload and add one that fails readiness. Measure failed requests and time to recover. Check the platform’s all-targets-unhealthy behaviour.

**Prompt** · Review our deployment configuration. Design readiness and draining for a rolling release, including warm-up and long requests. Identify the platform’s all-unhealthy behaviour from its documentation. Write a staging exercise with request counts and recovery time as evidence. Do not change live routing.

[Load balancer health checks](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

### SCALE-05. Use circuit breakers for repeated dependency failures

**Option** · A circuit breaker temporarily stops calls to a failing dependency and allows controlled recovery probes. Pair it with deadlines and a fallback that preserves the meaning of the response.

**Why it matters** · Repeatedly waiting for a failing optional dependency occupies resources the healthy parts of a page could use. A timed pause gives that dependency room to recover.

**How to implement**

1. Choose the failing operation and define which errors, timeouts and sample window count towards opening the circuit.
2. Stop calls while open. Provide an honest fallback, then admit a small number of recovery probes after a cooldown.
3. Return to normal only after sufficient successful probes. Test timeouts, failed probes and recovery using a controlled clock.

**Example** · A product page hides optional recommendations after repeated recommendation failures. Product details remain usable while the service recovers.

**Verify** · Simulate slow calls and errors. Verify calls fall while the circuit is open, probes are limited and successful recovery restores the feature.

**Prompt** · Model a circuit breaker for our optional dependency. Specify the closed, open and half-open states, relevant failure signals and a truthful fallback. Make thresholds configurable. Use a fake dependency and clock to verify bounded calls, a failed recovery probe and successful recovery without real network traffic.

[Circuit breaker pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) · [Backend and APIs](../guides/backend.md) · [↑ Index](#review-index)

### SCALE-06. Make retried writes idempotent

**Check** · If a client may retry after losing a response, define an operation key, scope it to the caller and action, and persist the outcome for the retry window. Reject reuse with different inputs.

**Why it matters** · A client can lose the response to a successful write. Retrying the same request should return the recorded outcome without making a second booking or charging twice.

**How to implement**

1. Define a stable operation key scoped to the authenticated caller and action. Record the intended inputs and the retry window.
2. Coordinate the unique key, business effect and recorded result transactionally where possible. Use the provider’s duplicate protection for any separate external effect.
3. Replay matching requests safely. Return a documented conflict for changed inputs, and define a response when the original operation is still running.

**Example** · A booking API receives two copies of the same request. A unique operation key and a transaction let both callers see the same reservation. For external side effects, coordinate with the provider’s retry controls.

**Verify** · Issue concurrent duplicates and simulate a lost response. Check for one side effect, a stable response and a documented conflict when the payload changes.

**Prompt** · Trace one retriable write in this app. Propose a caller-scoped operation key, payload comparison, atomic persistence and replay response. Cover in-progress requests, changed inputs and key expiry. Add local tests for concurrent duplicates and a lost response. Stub external providers and verify the effect occurs once.

[Idempotent request example](https://docs.stripe.com/api/idempotent_requests) · [Testing and Quality](../guides/testing.md) · [Worked recipe](../recipes/background-jobs.md) · [↑ Index](#review-index)

## Reliability, Monitoring and Releases

### OPS-01. Automate backups and prove recovery

**Check** · For state that cannot be recreated, define how much data loss and downtime the service can tolerate. Schedule backups, restrict access, monitor failures and practise restoration away from production.

**Why it matters** · A successful backup job only confirms that something was saved. A recovery exercise shows whether people can actually use their data within the promised time.

**How to implement**

1. Agree on acceptable data loss and recovery time. List databases, files, configuration, access and dependencies needed to restart the app.
2. Schedule and monitor protected backups. Document retention, access and the steps for restoring to an isolated environment.
3. Rehearse the restore away from production. Measure the newest recovered write and time to a usable application, then verify a business workflow.

**Example** · An ordering system targets at most 15 minutes of lost data and a two-hour recovery. Its team combines scheduled backups with a supported recovery log and rehearses a restore.

**Verify** · Record the last recovered write and elapsed time to a usable application. Reconcile key records and verify attachments and access controls as well as row counts.

**Prompt** · Prepare a recovery plan from our architecture and existing runbooks. List the data, files, permissions and dependencies needed for an isolated restore. Identify missing recovery objectives. Write a drill checklist with elapsed time, last recovered record and one application-level verification. Do not execute any restore or access customer data.

[AWS recovery testing guidance](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html) · [Databases and Caching](../guides/databases.md) · [Worked recipe](../recipes/database-backups.md) · [↑ Index](#review-index)

### OPS-02. Capture structured logs with safe fields

**Check** · Use stable event names, timestamps, outcomes and correlation identifiers so operators can follow a failure. Limit logs to necessary fields and protect access and retention.

**Why it matters** · A failure can span a browser request, a queue and a worker. A shared identifier connects those events without requiring the complete request body in a log.

**How to implement**

1. Define a small event schema with time, event type, correlation ID, outcome, duration and a safe error category.
2. Pass the identifier across boundaries. Allow only necessary fields through the logger and set access and retention rules.
3. Follow a synthetic failure from entry to completion. Check that test markers for sensitive data are absent from the destination.

**Example** · The API and worker record a shared job ID, event type, duration and error category for a failed export. Omit access tokens, full request bodies and the exported content.

**Verify** · Trace one test failure from request to worker. Check that expected identifiers are present and synthetic sensitive markers are absent from stored logs.

**Prompt** · Propose a structured event schema for this request and its worker. Carry a correlation ID across the queue, allowlist safe fields and exclude bodies, tokens and personal data. Give sample events with fictional values. Add a test that follows a failed job and confirms a synthetic private marker never reaches the log.

[OWASP logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) · [Backend and APIs](../guides/backend.md) · [↑ Index](#review-index)

### OPS-03. Trace distributed requests with OpenTelemetry

**Option** · Tracing helps locate delays across boundaries that separate service logs cannot easily explain. Propagate context deliberately, limit sensitive attributes and choose a sampling policy.

**Why it matters** · Separate service averages can look healthy while one user waits on a chain of calls. A trace places the spans of that request on the same timeline.

**How to implement**

1. Select one slow journey. Instrument its entry point and relevant outbound calls using the supported OpenTelemetry libraries for this stack.
2. Propagate trace context through trusted boundaries. Limit attributes and set sampling and export policies appropriate to the workload.
3. Introduce a known delay in a test dependency and inspect the trace. Confirm timing, parentage and field filtering at the destination.

**Example** · A search trace connects the API span to a database query and an optional enrichment service. The slow span shows which dependency consumed the time budget.

**Verify** · Use a sampled test request with a known delay. Check parent-child relationships, recorded duration and removal of confidential fields at the telemetry destination.

**Prompt** · Map the spans for one slow operation in our app. Identify suitable OpenTelemetry instrumentation, propagation boundaries, safe attributes and sampling assumptions. Use a local collector or in-memory exporter to test a known delay. Verify parent-child relationships and the absence of sensitive fields without contacting production.

[OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [Handling sensitive telemetry](https://opentelemetry.io/docs/security/handling-sensitive-data/) · [↑ Index](#review-index)

### OPS-04. Set deadlines for remote calls

**Check** · Bound network waits and keep retries inside the caller’s overall budget. Set connection and response limits according to observed behaviour and whether retrying is safe.

**Why it matters** · A remote service can keep a caller waiting long after the result would be useful. Unbounded retries multiply that delay and consume additional capacity.

**How to implement**

1. Set an overall deadline from the user-facing task and observed latency. Allocate time for connection, response and local processing.
2. Pass the remaining budget downstream and cancel work on expiry when supported. Retry only safe operations that still fit inside the remaining time.
3. Simulate connection and response stalls separately. Measure total wait, outstanding resources, retry count and what the user sees.

**Example** · A page with a two-second server budget gives optional recommendations a smaller share. On timeout, the service returns the main content and cancels unnecessary work where possible.

**Verify** · Simulate a stalled connection and a stalled response separately. Check elapsed time, cleanup, retry count and the message shown to the caller.

**Prompt** · Trace this endpoint’s outbound calls. Allocate a single end-to-end deadline using measured latency where available. Define connection and response limits, cancellation, safe retries and a useful fallback. Write controlled tests for a stalled connection and a stalled response. Show the maximum elapsed time for each case.

[Timeouts, retries and backoff](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) · [Backend and APIs](../guides/backend.md) · [↑ Index](#review-index)

### OPS-05. Test critical integrations

**Check** · Test the points where an application depends on a database, queue, external service or identity provider. Use controlled test resources and include the failure path.

**Why it matters** · Two components can pass their individual tests yet disagree about a field, a transaction or a delivery guarantee. An integration test exercises the seam where that disagreement matters.

**How to implement**

1. Choose one critical business outcome and identify which components must agree. Prepare clean, disposable fixtures.
2. Run the real integration locally where possible and isolate external effects. Assert both the response and the durable result.
3. Repeat with a controlled failure and then from a clean state. Run the same checks in the release pipeline.

**Example** · A test creates a ticket through the API and checks the database plus the outgoing notification event. A second case forces the transaction to fail.

**Verify** · Verify a successful request creates one record and one intended event, while a failed write leaves neither. Run from a clean state as a release check.

**Prompt** · Choose a critical write and its dependent event. Design an integration test with isolated data that checks the response, one persisted record and one intended event. Add a forced transaction failure and show that neither effect survives. Include setup, cleanup and the command to repeat the test in CI.

[Testing and Quality](../guides/testing.md) · [↑ Index](#review-index)

### OPS-06. Prepare rollback and automate it where safe

**Check** · Plan recovery for code, configuration and data together. Automated rollback is suitable when a health signal is trustworthy and the prior version can operate on the current data.

**Why it matters** · Reverting a service binary can leave a newer schema or configuration behind. Recovery needs a version that works with the data and settings already in place.

**How to implement**

1. Record the previous working build, configuration and migration state. Check whether that build can still read and write the new schema.
2. Choose a trusted release signal, an observation window and a person responsible for stopping the rollout. Automate only the steps proven safe.
3. Rehearse in staging with the post-release schema. Verify recovery with a real user journey and prepare a separate data repair path if necessary.

**Example** · A canary version raises the error rate above its approved limit. The rollout pauses and traffic returns to the prior build. A destructive migration would need a separate recovery plan.

**Verify** · Rehearse the rollback in staging, including the database schema the new version leaves behind. Verify the prior build works and the alert identifies the release.

**Prompt** · Draft a rollback runbook for this change. Identify the previous artifact, config changes and schema compatibility constraints. Define the health signal and who can stop the rollout. Separate safe automated steps from data repairs requiring review. Provide a staging rehearsal and a user-facing success check. Do not deploy or roll back anything.

[Rollback safety during deployments](https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [Automatic rollback example](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html) · [↑ Index](#review-index)

### OPS-07. Monitor p95 API latency

**Check** · The 95th percentile describes the duration at or below which 95% of observations fall. Track it by route over a defined window alongside request count, errors and timeouts. Aggregate compatible histograms before calculating a service-wide percentile.

**Why it matters** · A fast median can hide a consistently slow experience for a minority of users. A route-level tail metric helps the team see delays that the average smooths away.

**How to implement**

1. Choose a route, measurement boundary and time window. Record request durations in compatible distributions together with volume, failures and timeouts.
2. Merge compatible histograms across instances before estimating p95. Choose bucket boundaries near the latency target and avoid high-cardinality labels.
3. Compare the result with a controlled workload containing slow responses. Define a minimum traffic level and sustained breach before alerting.

**Example** · A search endpoint has a sample target of p95 below 400 ms over 15 minutes at representative traffic. The team investigates a sustained breach even when the median looks normal.

**Verify** · Inject a slow path into a controlled workload. Confirm the dashboard changes, captures timeouts and avoids averaging separate instance percentiles. Check low-volume windows before paging.

**Prompt** · Design a p95 latency panel for our busiest API route. Specify time boundaries, histogram buckets, aggregation across replicas, traffic volume and separate timeout and error signals. Use a synthetic slow path to verify the estimate. Explain how to handle sparse windows and why averaging per-instance percentiles would be misleading.

[Prometheus histograms and percentiles](https://prometheus.io/docs/practices/histograms/) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

[Handbook](../README.md) · [Review index](#review-index)
