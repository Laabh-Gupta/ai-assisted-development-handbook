[Handbook](../README.md) · [Walkthroughs](../README.md#implementation-recipes)

# Production Readiness Checklist

Use this checklist to review one change, service or release. Start with what could go wrong for users. Keep an evidence link, a short explanation or an owner for every open question.

**Check** means verify the outcome whenever the feature exists. **Option** means adopt the technique when a measured need justifies its cost. The examples use illustrative numbers. Set thresholds for your own workload.

Every rule includes an example and a prompt. Follow **Related skills** to practise the technique. In the [web reader](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/chapter/production), use **Copy example prompt** for a focused implementation request. **Copy prompt** includes commands, code, tests and recovery steps. Add your project context first if needed.

## Review index

| Area | Checks and options |
| --- | --- |
| [Performance and Efficiency](#performance-and-efficiency) | [Redis caching](#perf-01-cache-repeated-reads-with-redis-when-justified) · [Debounce](#perf-02-debounce-requests-triggered-by-typing) · [Lazy loading](#perf-03-lazy-load-offscreen-images) · [Image formats](#perf-04-choose-an-efficient-image-format-and-size) · [Pagination](#perf-05-paginate-growing-api-results) · [N+1 queries](#perf-06-remove-n1-database-queries) · [Brotli](#perf-07-compress-text-responses-with-brotli-where-useful) |
| [Interface Quality and User Experience](#interface-quality-and-user-experience) | [Loading states](#ux-01-show-a-meaningful-loading-state) · [Optimistic UI](#ux-02-make-optimistic-updates-reversible) · [Layout shifts](#ux-03-prevent-unexpected-layout-shifts) · [Responsive layouts](#ux-04-make-layouts-responsive-and-readable-at-zoom) · [Empty states](#ux-05-explain-empty-states-and-recovery) · [Transitions](#ux-06-use-purposeful-page-transitions) |
| [Security and Access Control](#security-and-access-control) | [Argon2id](#sec-01-protect-locally-managed-passwords-with-argon2id) · [Secret keys](#sec-02-keep-private-api-keys-on-the-server) · [Access rules](#sec-03-enforce-access-rules-on-every-request) · [SQL safety](#sec-04-prevent-sql-injection-with-parameter-binding) · [Rate limits](#sec-05-rate-limit-exposed-or-expensive-operations) · [Cookies](#sec-06-secure-browser-session-cookies) |
| [Scalability and Resilience](#scalability-and-resilience) | [Scale out](#scale-01-scale-horizontally-after-measuring-the-bottleneck) · [Job queues](#scale-02-move-slow-work-to-a-background-queue) · [Stateless handlers](#scale-03-keep-replicated-request-handlers-stateless) · [Load balancing](#scale-04-route-traffic-to-ready-instances) · [Circuit breakers](#scale-05-use-circuit-breakers-for-repeated-dependency-failures) · [Idempotency](#scale-06-make-retried-writes-idempotent) |
| [Reliability, Monitoring and Releases](#reliability-monitoring-and-releases) | [Backups](#ops-01-automate-backups-and-prove-recovery) · [Logging](#ops-02-capture-structured-logs-with-safe-fields) · [Tracing](#ops-03-trace-distributed-requests-with-opentelemetry) · [Timeouts](#ops-04-set-deadlines-for-remote-calls) · [Integration tests](#ops-05-test-critical-integrations) · [Rollback](#ops-06-prepare-rollback-and-automate-it-where-safe) · [p95 latency](#ops-07-monitor-p95-api-latency) |
| [Data Integrity and Safe Changes](#data-integrity-and-safe-changes) | [DATA-01](#data-01-commit-dependent-writes-together) · [DATA-02](#data-02-enforce-uniqueness-in-the-database) · [DATA-03](#data-03-reject-overwrites-based-on-stale-edits) · [DATA-04](#data-04-roll-out-schema-changes-in-compatible-stages) · [DATA-05](#data-05-reconcile-imported-data-before-publishing) · [DATA-06](#data-06-store-timestamps-with-a-clear-time-basis) · [DATA-07](#data-07-keep-exact-quantities-and-units-through-calculations) · [DATA-08](#data-08-apply-an-explicit-retention-schedule) |
| [Request Safety and Privacy](#request-safety-and-privacy) | [EDGE-01](#edge-01-validate-incoming-data-on-the-server) · [EDGE-02](#edge-02-limit-the-size-of-incoming-requests) · [EDGE-03](#edge-03-keep-uploaded-files-isolated-until-approved) · [EDGE-04](#edge-04-protect-cookie-authenticated-changes-from-csrf) · [EDGE-05](#edge-05-restrict-cross-origin-browser-access) · [EDGE-06](#edge-06-render-untrusted-content-as-data) · [EDGE-07](#edge-07-use-https-throughout-the-user-journey) · [EDGE-08](#edge-08-prevent-sensitive-responses-from-entering-shared-caches) |
| [Build and Release Safety](#build-and-release-safety) | [SHIP-01](#ship-01-rebuild-from-a-committed-dependency-lock) · [SHIP-02](#ship-02-review-changes-to-the-dependency-tree) · [SHIP-03](#ship-03-validate-configuration-before-serving-traffic) · [SHIP-04](#ship-04-keep-frontend-assets-compatible-during-deployment) · [SHIP-05](#ship-05-identify-the-running-release) · [SHIP-06](#ship-06-roll-out-high-impact-changes-gradually) · [SHIP-07](#ship-07-retire-temporary-feature-flags) · [SHIP-08](#ship-08-test-core-journeys-with-a-keyboard) |
| [Live Service Operations](#live-service-operations) | [CARE-01](#care-01-bound-retries-and-spread-them-out) · [CARE-02](#care-02-drain-work-before-shutting-down) · [CARE-03](#care-03-watch-queue-age-as-well-as-depth) · [CARE-04](#care-04-quarantine-jobs-that-repeatedly-fail) · [CARE-05](#care-05-alert-on-resource-exhaustion-before-failure) · [CARE-06](#care-06-check-a-user-journey-from-outside-the-service) · [CARE-07](#care-07-contain-failures-in-optional-interface-sections) · [CARE-08](#care-08-assign-ownership-and-communicate-incident-impact) |

<details>
<summary>Copy a 64-item task list for a release review</summary>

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
- [ ] Commit dependent writes together
- [ ] Enforce uniqueness in the database
- [ ] Reject overwrites based on stale edits
- [ ] Roll out schema changes in compatible stages
- [ ] Reconcile imported data before publishing
- [ ] Store timestamps with a clear time basis
- [ ] Keep exact quantities and units through calculations
- [ ] Apply an explicit retention schedule
- [ ] Validate incoming data on the server
- [ ] Limit the size of incoming requests
- [ ] Keep uploaded files isolated until approved
- [ ] Protect cookie-authenticated changes from CSRF
- [ ] Restrict cross-origin browser access
- [ ] Render untrusted content as data
- [ ] Use HTTPS throughout the user journey
- [ ] Prevent sensitive responses from entering shared caches
- [ ] Rebuild from a committed dependency lock
- [ ] Review changes to the dependency tree
- [ ] Validate configuration before serving traffic
- [ ] Keep frontend assets compatible during deployment
- [ ] Identify the running release
- [ ] Roll out high-impact changes gradually
- [ ] Retire temporary feature flags
- [ ] Test core journeys with a keyboard
- [ ] Bound retries and spread them out
- [ ] Drain work before shutting down
- [ ] Watch queue age as well as depth
- [ ] Quarantine jobs that repeatedly fail
- [ ] Alert on resource exhaustion before failure
- [ ] Check a user journey from outside the service
- [ ] Contain failures in optional interface sections
- [ ] Assign ownership and communicate incident impact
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

**Recovery** · If stale results or timeouts rise, limit fallback concurrency, check database headroom and bypass this namespace gradually. Let old keys expire.

**Related skills** · [Sharing one cache refill across requests](../guides/lab-backend.md#sharing-one-cache-refill-across-requests) · [Monitoring Redis health](../guides/field-databases.md#monitoring-redis-health)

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

**Recovery** · If submission stalls or results disappear, remove the timer while retaining stale-response protection. Monitor requests per search and time to results.

**Related skills** · [Settling asynchronous responses in order](../guides/lab-frontend.md#settling-asynchronous-responses-in-order) · [JavaScript](../guides/developer-tools.md#javascript)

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

**Recovery** · If the lead image starts later or figures remain blank on scroll, return affected images to eager loading. Retain intrinsic dimensions.

**Related skills** · [Preloading a late-discovered hero asset](../guides/lab-frontend.md#preloading-a-late-discovered-hero-asset) · [Reserving image space with aspect ratio](../guides/lab-frontend.md#reserving-image-space-with-aspect-ratio)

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

**Recovery** · If the output is soft or decoding regresses, restore the previous image URL and keep the generated variants out of the HTML until corrected.

**Related skills** · [Responsive image width candidates](../guides/lab-frontend.md#responsive-image-width-candidates) · [Format fallback chains](../guides/lab-frontend.md#format-fallback-chains)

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

**Recovery** · If clients skip or repeat records, restore the previous versioned list contract. Never remove authorization or the upper page-size bound.

**Related skills** · [Cursor boundaries on a changing list](../guides/lab-backend.md#cursor-boundaries-on-a-changing-list) · [Bounded response sizes](../guides/lab-backend.md#bounded-response-sizes)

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

**Recovery** · Revert to the previous scoped fetch if rows, totals or visibility change. Protect the route with the current cap while reviewing the query plan.

**Related skills** · [Batch lookups in caller order](../guides/lab-backend.md#batch-lookups-in-caller-order) · [SQL query plan review](../guides/field-databases.md#sql-query-plan-review)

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

**Recovery** · On corrupt responses or a CPU spike, disable the new encoder at its owning layer. Verify gzip and identity variants from a cold cache.

**Related skills** · [Page performance budgets](../guides/field-frontend.md#page-performance-budgets) · [Reading a request timing breakdown](../guides/lab-tools.md#reading-a-request-timing-breakdown)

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

**Recovery** · If announcements repeat or placeholders linger, keep a single text status and the existing results while disabling the skeleton.

**Related skills** · [Progress Ring](../guides/ui-design.md#progress-ring) · [Discriminated unions for screen states](../guides/lab-tools.md#discriminated-unions-for-screen-states)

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

**Recovery** · If displayed and persisted states diverge, refetch the record and switch to confirmation-first rendering until ordering is fixed.

**Related skills** · [Correcting a failed optimistic update](../guides/lab-ux-design.md#correcting-a-failed-optimistic-update) · [Undo an accidental archive](../guides/lab-ux-design.md#undo-an-accidental-archive)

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

**Recovery** · If copy clips, release restrictive heights first. Restore the previous layout with correctly sized image placeholders and rerun the delayed-load check.

**Related skills** · [Reserving image space with aspect ratio](../guides/lab-frontend.md#reserving-image-space-with-aspect-ratio) · [Font loading and text visibility](../guides/lab-frontend.md#font-loading-and-text-visibility)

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

**Recovery** · If zoom hides actions, remove the fixed width or sticky overlay and return to the single-column flow. Never disable user scaling.

**Related skills** · [Text zoom and reflow](../guides/lab-ux-design.md#text-zoom-and-reflow) · [Auto-fitting CSS grid tracks](../guides/lab-frontend.md#auto-fitting-css-grid-tracks)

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

**Recovery** · If a recovery action is invalid, hide that action and retain the explanation and previous filters. Review the permission mapping.

**Related skills** · [Recovering from an empty search](../guides/lab-ux-design.md#recovering-from-an-empty-search)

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

**Recovery** · If focus, history or reduced motion breaks, remove the keyframes. Keep the working dialog and routing behaviour.

**Related skills** · [User-controlled animation alternatives](../guides/lab-frontend.md#user-controlled-animation-alternatives) · [Crossfading persistent layers](../guides/lab-frontend.md#crossfading-persistent-layers)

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

**Recovery** · If resource limits are exceeded, pause upgrades and retain the ability to verify every previously issued format. Never downgrade stored hashes or request plaintext exports.

**Related skills** · [Better Auth](../guides/identity.md#better-auth)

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

**Recovery** · If a real key is exposed, revoke or rotate it through the owner’s incident process, remove affected builds and verify the replacement without displaying its value.

**Related skills** · [Wrangler environments](../guides/field-backend.md#wrangler-environments) · [Netlify](../guides/cloud-and-deployment.md#netlify)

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

**Recovery** · On an unexpected allow, disable the affected action or revert to the last verified restrictive policy. Preserve audit evidence without exposing private records.

**Related skills** · [Supabase row policies](../guides/field-databases.md#supabase-row-policies) · [Cloud Firestore access rules](../guides/field-databases.md#cloud-firestore-access-rules)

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

**Recovery** · Disable the affected filter or serve the last verified bound query if the driver rejects the change. Do not fall back to interpolated user input.

**Related skills** · [SQL](../guides/databases.md#sql)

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

**Recovery** · If the limiter is unavailable, apply a documented bounded fallback or reject expensive work with a temporary failure. Restore the last measured policy if legitimate callers are blocked.

**Related skills** · [Load shedding before a queue overflows](../guides/lab-backend.md#load-shedding-before-a-queue-overflows) · [Fair scheduling across workspaces](../guides/lab-backend.md#fair-scheduling-across-workspaces)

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

**Recovery** · If login callbacks fail, revert to the previous secure policy and invalidate affected sessions as required. Keep HTTPS, HttpOnly and CSRF validation enforced.

**Related skills** · [Better Auth](../guides/identity.md#better-auth) · [Grace period before a session ends](../guides/lab-ux-design.md#grace-period-before-a-session-ends)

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

**Recovery** · When downstream saturation rises or throughput flattens, halt scale-out and drain excess replicas gradually. Revisit connection pools and slow queries.

**Related skills** · [Planning spare capacity for one unavailable instance](../guides/lab-production.md#planning-spare-capacity-for-one-unavailable-instance) · [Selecting a load test profile](../guides/lab-deployment.md#selecting-a-load-test-profile)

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

**Recovery** · If oldest-job age or duplicates spike, pause affected consumers while preserving pending work. Reconcile committed outputs before allowing a controlled replay.

**Related skills** · [Designing an asynchronous status resource](../guides/lab-backend.md#designing-an-asynchronous-status-resource) · [Python task queues](../guides/field-backend.md#python-task-queues)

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

**Recovery** · If shared writes disagree, stop the migration and reconcile versioned records. Route requests to the last compatible reader and keep the authoritative state intact.

**Related skills** · [Cloudflare Worker request scope](../guides/field-backend.md#cloudflare-worker-request-scope)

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

**Recovery** · If a rollout has too few ready targets, pause it and retain the healthy pool. Check draining time and probe thresholds before resuming.

**Related skills** · [Load balancers](../guides/cloud-and-deployment.md#load-balancers) · [Planning spare capacity for one unavailable instance](../guides/lab-production.md#planning-spare-capacity-for-one-unavailable-instance)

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

**Recovery** · If probes overload the dependency, disable optional calls and keep the fallback. Resume with a single bounded probe after the upstream signal recovers.

**Related skills** · [Isolating slow work with bulkheads](../guides/lab-backend.md#isolating-slow-work-with-bulkheads) · [Time-limited fallback data](../guides/lab-backend.md#time-limited-fallback-data)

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

**Recovery** · On conflicting replays, pause automatic retries, look up the original outcome and reconcile before resubmitting. Keep the deduplication records during rollback.

**Related skills** · [Inbox deduplication per subscriber](../guides/lab-backend.md#inbox-deduplication-per-subscriber) · [Acknowledging work after persistence](../guides/lab-backend.md#acknowledging-work-after-persistence)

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

**Recovery** · If any required check fails, keep production untouched. Assign an owner to the missing dependency and repeat an authorized isolated drill before signing off.

**Related skills** · [Testing a recovery time objective](../guides/lab-production.md#testing-a-recovery-time-objective) · [Verifying restored data beyond row counts](../guides/lab-production.md#verifying-restored-data-beyond-row-counts)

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

**Recovery** · If a private marker reaches the sink, stop the offending field at ingestion, restrict access and follow the incident retention process. Confirm the corrected events still correlate.

**Related skills** · [Checking log records without brittle text snapshots](../guides/lab-deployment.md#checking-log-records-without-brittle-text-snapshots) · [Selecting Python logging levels](../guides/lab-tools.md#selecting-python-logging-levels)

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

**Recovery** · Disable the new exporter or reduce sampling if telemetry adds latency or leaks data. Verify application requests still work and inspect the redaction policy before resuming.

**Related skills** · [Service mesh observability](../guides/field-deployment.md#service-mesh-observability) · [Reading a request timing breakdown](../guides/lab-tools.md#reading-a-request-timing-breakdown)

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

**Recovery** · If valid requests time out, restore the last measured finite budget, disable optional calls and review tail latency and resource cleanup before adding retries.

**Related skills** · [Budgeting parallel service calls](../guides/lab-backend.md#budgeting-parallel-service-calls) · [Stopping work after a client disconnects](../guides/lab-backend.md#stopping-work-after-a-client-disconnects)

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

**Recovery** · If a test leaves a partial write, block the release, reconcile test fixtures and repair the transaction boundary before rerunning from a clean database.

**Related skills** · [Replaying consumer expectations against a provider](../guides/lab-deployment.md#replaying-consumer-expectations-against-a-provider) · [Integration testing](../guides/testing.md#integration-testing)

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

**Recovery** · Pause on a failed gate, keep the compatible build available and verify a critical user journey in staging. Escalate for data repair when the previous build cannot use the new schema.

**Related skills** · [Proving a rollback with a user journey](../guides/lab-production.md#proving-a-rollback-with-a-user-journey) · [Choosing a reversible mitigation](../guides/lab-production.md#choosing-a-reversible-mitigation)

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

**Recovery** · If estimates disagree beyond bucket precision, pause alerts from the new panel, keep prior monitoring active and verify units, bucket boundaries, window and minimum volume.

**Related skills** · [Reading cumulative histogram buckets](../guides/lab-production.md#reading-cumulative-histogram-buckets) · [Combining latency and failure thresholds](../guides/lab-deployment.md#combining-latency-and-failure-thresholds)

**Prompt** · Design a p95 latency panel for our busiest API route. Specify time boundaries, histogram buckets, aggregation across replicas, traffic volume and separate timeout and error signals. Use a synthetic slow path to verify the estimate. Explain how to handle sparse windows and why averaging per-instance percentiles would be misleading.

[Prometheus histograms and percentiles](https://prometheus.io/docs/practices/histograms/) · [Cloud Infrastructure and Deployment](../guides/cloud-and-deployment.md) · [↑ Index](#review-index)

## Data Integrity and Safe Changes

### DATA-01. Commit dependent writes together

**Check** · Use one database transaction for changes that only make sense as a complete set.

**Why it matters** · If one table changes and the next write fails, the screen can show that a part is assigned while the stock count says it is still available.

**How to implement**

1. Name the records that must agree and document the condition that should always hold.
2. Make the dependent writes through the same transaction and connection. Check that each expected row changed.
3. Abort on a missing row or failed write. Defer external side effects until a successful commit or use an outbox.

**Example** · A repair shop takes one lens from stock and attaches it to a work order.

**Expected result** · Both writes rolled back

**Verify** · Force the assignment to fail in an isolated test. Stock and work order must both stay unchanged. On success their combined total must be ten.

**Recovery** · Roll back the transaction. If prior partial records exist, pause the affected workflow and reconcile them against confirmed orders before resuming.

**Related skills** · [Partial rollback with savepoints](../guides/lab-databases.md#partial-rollback-with-savepoints) · [Transactional outbox delivery](../guides/lab-backend.md#transactional-outbox-delivery)

**Prompt** · Find a multi-write operation in this app and make its database changes atomic using the existing transaction API. Include a test that fails the second write and proves the first was rolled back. Explain separately how you handle external side effects.

[PostgreSQL · Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) · [Commands and tests](../starters/production-data.md#data-01-commit-dependent-writes-together) · [↑ Index](#review-index)

### DATA-02. Enforce uniqueness in the database

**Check** · Put a unique constraint on the fields that identify a single real-world record.

**Why it matters** · Two requests can both see an empty slot before either insert completes. A preliminary lookup alone cannot guarantee that only one record is created.

**How to implement**

1. Define the precise key including workspace scope, normalisation and how missing values are handled.
2. Check for existing duplicates and resolve them with the owner before adding a reviewed uniqueness constraint.
3. Handle a conflict as a known application outcome and test simultaneous submissions over separate connections.

**Example** · A campus reserves one locker per building and locker number. Two requests try to claim the same number.

**Expected result** · Second claim conflicts

**Verify** · Run two concurrent claims for the same locker. One wins, one gets a clear conflict and a locker with the same number in another building remains independent.

**Recovery** · Stop new conflicting writes and review duplicates before proceeding. Keep the constraint in place while reverting application handling if needed.

**Related skills** · [Nullable uniqueness in PostgreSQL](../guides/lab-databases.md#nullable-uniqueness-in-postgresql) · [Exclusion constraints for overlapping reservations](../guides/lab-databases.md#exclusion-constraints-for-overlapping-reservations)

**Prompt** · Identify the true uniqueness key for a contested resource in this project. Audit existing duplicates with a read-only query, propose a safe migration, handle conflicts and add a concurrent insert test. Preserve separate tenant scopes and document blank-value behaviour.

[PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [Commands and tests](../starters/production-data.md#data-02-enforce-uniqueness-in-the-database) · [↑ Index](#review-index)

### DATA-03. Reject overwrites based on stale edits

**Check** · Require a matching version before saving an edit that could replace another person’s work.

**Why it matters** · A draft opened earlier can silently erase a newer update. A version check gives the editor a chance to compare, merge or discard the stale draft.

**How to implement**

1. Return a strong entity tag or a record revision when loading the editable resource.
2. Require that revision for the write. Compare and update in one atomic operation so another write cannot slip through.
3. On a mismatch retain the draft, show the newer result and require an explicit resolution before retrying.

**Example** · An inventory editor opens revision 4 while a teammate corrects the shelf location to revision 5.

**Expected result** · 412 · precondition failed

**Verify** · Submit the old revision after the newer save. Expect no overwritten values and a conflict path. A matching revision should save and advance the version.

**Recovery** · Keep the latest confirmed version and the unsaved draft. If the editor cannot merge, switch to read-only mode until the versions can be reconciled.

**Related skills** · [Resolving conflicting edits](../guides/lab-ux-design.md#resolving-conflicting-edits) · [Conflicts with a resource’s current state](../guides/lab-backend.md#conflicts-with-a-resources-current-state)

**Prompt** · Implement optimistic concurrency for an editable record. Use the project’s version field or a strong ETag with If-Match. Prevent stale and missing preconditions from silently overwriting data. Preserve the draft and add tests with two independent editors.

[MDN · If-Match](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match) · [Commands and tests](../starters/production-data.md#data-03-reject-overwrites-based-on-stale-edits) · [↑ Index](#review-index)

### DATA-04. Roll out schema changes in compatible stages

**Check** · Make both old and new app versions work during a database release.

**Why it matters** · Removing a field immediately can break older workers or a rollback. A transition period lets both generations read the data they understand.

**How to implement**

1. Introduce the replacement field without removing the old one and deploy compatible writers first.
2. Backfill historical rows in bounded batches, reconcile differences and switch readers after the coverage check passes.
3. Wait until old readers and the agreed rollback window are gone. Review the final removal as a separate release.

**Example** · A dispatch app replaces a single address label with structured pickup details while older scanner apps are still active.

**Expected result** · Keep the old field

**Verify** · Exercise both application versions on a staging database. Stop the backfill midway and verify that it resumes without losing changes. Block removal until the old readers retire.

**Recovery** · Keep both representations. Route reads back to the known compatible field while reconciling any divergence, then resume the reviewed backfill.

**Related skills** · [Database migration planning](../guides/field-databases.md#database-migration-planning) · [Migrating a renamed API property](../guides/lab-backend.md#migrating-a-renamed-api-property)

**Prompt** · Plan an expand-and-contract migration for the schema change in this repository. Provide separate compatible patches, a restartable backfill, validation queries and a rollback window. Keep destructive cleanup separate and do not execute it.

[Prisma · Expand and contract](https://www.prisma.io/docs/guides/database/data-migration) · [Commands and tests](../starters/production-data.md#data-04-roll-out-schema-changes-in-compatible-stages) · [↑ Index](#review-index)

### DATA-05. Reconcile imported data before publishing

**Check** · Check keys, rejected records and important totals before switching readers to an imported dataset.

**Why it matters** · Two files can have identical row counts and still contain different records. A missing item can be hidden by an extra copy of another one.

**How to implement**

1. Stage imports under a batch identifier. Record input counts, rejected lines and an expected set of identifiers.
2. Compare missing, duplicated and unexpected keys, then reconcile at least one meaningful total or representative value.
3. Keep a failed batch isolated with a clear report. Promote a validated batch atomically and keep the previous one recoverable.

**Example** · A catalogue imports four editions. A duplicate edition slips in where a different title should have appeared.

**Expected result** · Hold for review

**Verify** · Test a duplicate, a missing edition and a changed quantity with unchanged row counts. Only a matching batch should be eligible to publish.

**Recovery** · Leave readers on the previous validated batch. Quarantine the mismatched staging data, correct the mapping and rerun validation with the same source snapshot.

**Related skills** · [Validating merge cardinality](../guides/lab-databases.md#validating-merge-cardinality) · [Safe numeric conversion with rejected rows](../guides/lab-databases.md#safe-numeric-conversion-with-rejected-rows)

**Prompt** · Add an import validation gate to the existing pipeline. Compare stable keys and a business total, report rejected rows without private values, and keep the live batch untouched on mismatch. Add equal-count failure fixtures and show how to rerun a corrected batch.

[AWS · Validating migrated data](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html) · [Commands and tests](../starters/production-data.md#data-05-reconcile-imported-data-before-publishing) · [↑ Index](#review-index)

### DATA-06. Store timestamps with a clear time basis

**Check** · Record an actual moment unambiguously and preserve local calendar intent where it matters.

**Why it matters** · A timestamp without a zone may mean two different moments to two servers. A future local appointment can move when regional time rules change.

**How to implement**

1. Classify each field as a calendar date, an instant or a future local schedule. Keep date-only data as dates.
2. Use an explicit offset or UTC for instants. Retain the named zone and wall-clock intent for scheduled work.
3. Define how to handle skipped or repeated times. Test round trips across a date boundary and a daylight-saving transition.

**Example** · A workshop begins at 00:30 UTC on 2 April and a participant on the west coast sees the evening of 1 April.

**Expected result** · One instant in America/Los_Angeles

**Verify** · Compare the same instant in two named zones. Its epoch value must stay constant and a separate birthday field must not shift dates.

**Recovery** · Revert the display conversion if dates shift incorrectly. Preserve raw inputs and isolate records of uncertain origin for reconciliation before any migration.

**Related skills** · [Scheduling with a named time zone](../guides/lab-backend.md#scheduling-with-a-named-time-zone) · [Querying one local calendar day](../guides/lab-backend.md#querying-one-local-calendar-day)

**Prompt** · Audit timestamp handling in the app. Distinguish date-only fields, exact instants and future local schedules. Normalise instants with the project’s standard time library, handle ambiguous inputs explicitly and add cross-zone round-trip tests without rewriting historical data.

[Python · Aware and naive times](https://docs.python.org/3/library/datetime.html) · [Commands and tests](../starters/production-data.md#data-06-store-timestamps-with-a-clear-time-basis) · [↑ Index](#review-index)

### DATA-07. Keep exact quantities and units through calculations

**Check** · Choose a precise representation and a consistent rounding point for amounts that must reconcile.

**Why it matters** · Repeated rounding can create a different total from rounding once. A bare number can also mean different things if callers disagree about its unit.

**How to implement**

1. Define the unit, allowed precision, rounding direction and where rounding happens. Agree on them across clients and storage.
2. Use integer subunits within safe bounds or an exact decimal library. Reject mixed units unless an explicit conversion is defined.
3. Add fixtures for fractions, negative corrections, large values and reconciliation of the displayed parts to the stored total.

**Example** · A print lab divides a fixed number of credit units among three departments and must allocate every remaining unit.

**Expected result** · 1 remainder unit distributed

**Verify** · Distribute 100 units among three recipients and check that the shares add to exactly 100. Try a divisible total, zero and more recipients than units.

**Recovery** · Stop finalising any mismatched batch. Retain the original quantities, restore the previous calculation path and compare affected totals before reprocessing.

**Related skills** · [Unit price comparisons](../guides/lab-ui-design.md#unit-price-comparisons) · [Displaying currency without conversion](../guides/lab-frontend.md#displaying-currency-without-conversion)

**Prompt** · Find where exact quantities are rounded or converted. Implement explicit units and a documented remainder policy with integer subunits or an exact decimal type. Add tests showing that parts recombine to the original total, including a zero and an uneven split.

[PostgreSQL · Exact numeric types](https://www.postgresql.org/docs/current/datatype-numeric.html) · [Commands and tests](../starters/production-data.md#data-07-keep-exact-quantities-and-units-through-calculations) · [↑ Index](#review-index)

### DATA-08. Apply an explicit retention schedule

**Check** · Set a reviewed lifetime for temporary data and make expiry observable.

**Why it matters** · Old exports and unused attachments keep taking space and can remain accessible long after their original purpose ends.

**How to implement**

1. Inventory the primary copy, replicas, derived files and backup handling. Agree on retention, exceptions and ownership for each class.
2. Implement expiry using a managed lifecycle rule or bounded job with a preview mode and an explicit hold check.
3. Verify the candidate list on synthetic records before any approved deletion and monitor overdue data without logging content.

**Example** · A report service keeps temporary exports for 14 days unless a record is on an approved hold.

**Expected result** · Dry run · 1 eligible

**Verify** · Preview a new file, an expired file, an exact-boundary file and a held file. Confirm only eligible examples appear in the candidate list and nothing is removed during a preview.

**Recovery** · Disable the expiry job if the candidate set is unexpected. Preserve the audit record, review holds and follow the established recovery process for affected copies.

**Related skills** · [Job result retention after completion](../guides/lab-backend.md#job-result-retention-after-completion) · [Forecasting storage growth with retention](../guides/lab-production.md#forecasting-storage-growth-with-retention)

**Prompt** · Create a dry-run retention report for temporary data in this project. Use a configurable age and explicit hold exclusions. Account for derived copies and backup expiry. Include boundary tests and a review checklist. Do not delete real records or enable live expiry.

[Google Cloud · Data lifecycle](https://cloud.google.com/storage/docs/lifecycle) · [Commands and tests](../starters/production-data.md#data-08-apply-an-explicit-retention-schedule) · [↑ Index](#review-index)

## Request Safety and Privacy

### EDGE-01. Validate incoming data on the server

**Check** · Check the shape, allowed values and business meaning of every submitted field on the server.

**Why it matters** · A helpful form can still send an incomplete or outdated request. A second client may use a different screen. All writes need the same rules.

**How to implement**

1. Define allowed fields, types, lengths, ranges and cross-field requirements at the request boundary.
2. Validate before side effects. Map the validated fields explicitly to a command and apply the caller’s permissions separately.
3. Return safe field-level feedback with stable codes and cover missing, extra and inconsistent values in tests.

**Example** · A tool library lends between one and four drills at a time. A quantity of zero or five must leave stock unchanged.

**Expected result** · Accept request

**Verify** · Submit valid boundary values and invalid examples directly to the isolated handler. Verify the rejected cases never call the write function.

**Recovery** · Keep the last safe validation rules. If a new restriction rejects valid customers, restore the reviewed schema and reconcile any delayed writes through normal submission.

**Related skills** · [Rejecting unknown write fields](../guides/lab-backend.md#rejecting-unknown-write-fields) · [Validation errors with precise field paths](../guides/lab-backend.md#validation-errors-with-precise-field-paths)

**Prompt** · Add server-side schema and business validation to the relevant write route using the project’s validation library. Map only accepted fields, keep permission checks, and add a test double that proves invalid requests perform no writes. Return useful errors without exposing request data.

[OWASP · Input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) · [Commands and tests](../starters/production-edge.md#edge-01-validate-incoming-data-on-the-server) · [↑ Index](#review-index)

### EDGE-02. Limit the size of incoming requests

**Check** · Set a realistic body limit before loading an entire request into memory.

**Why it matters** · A single unusually large submission can slow unrelated requests. Limits protect service capacity and let clients correct the problem predictably.

**How to implement**

1. Measure normal payloads and set a documented limit for each route at both ingress and the application layer.
2. Reject an excessive declared length early. Bound the bytes actually read and the decoded size where relevant, including requests without a size header.
3. Return a clear size error, release temporary resources and count rejected requests without storing their contents.

**Example** · A feedback endpoint accepts up to 64 KiB. A large exported document belongs in the separate upload flow.

**Expected result** · 413 · body too large

**Verify** · Check below, at and above the size boundary with small local fixtures. A request without a length header must still respect the streaming limit.

**Recovery** · If legitimate uploads are blocked, route them through the approved bounded upload path and adjust only the affected route after reviewing memory headroom.

**Related skills** · [Array limits and distinct entries](../guides/lab-backend.md#array-limits-and-distinct-entries) · [Respecting writable stream backpressure](../guides/lab-backend.md#respecting-writable-stream-backpressure)

**Prompt** · Review the request body path in this application. Configure bounded parsing and streaming limits with separate allowances for legitimate uploads. Add safe boundary tests including a missing declared length, confirm cleanup after rejection and document the response callers should expect.

[OWASP · REST protections](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) · [Commands and tests](../starters/production-edge.md#edge-02-limit-the-size-of-incoming-requests) · [↑ Index](#review-index)

### EDGE-03. Keep uploaded files isolated until approved

**Check** · Hold incoming files in private storage until independent checks and access controls pass.

**Why it matters** · A filename and a browser-supplied type say little about the actual contents. Publishing immediately can expose an unreviewed file or another user’s document.

**How to implement**

1. Allow only required formats, cap size and generate storage names. Keep incoming objects private and separate from executable content.
2. Verify the file with maintained parsers and the appropriate scanning or review process. Leave uncertain results quarantined.
3. Serve approved objects through an access-checked path. Enforce ownership, expiry and safe download metadata on every retrieval.

**Example** · A portfolio accepts a sample image but keeps it private until type validation and content review are complete.

**Expected result** · File remains private

**Verify** · Use small benign fixtures for a valid image, unsupported type, pending review and unavailable scanner. Verify that a different account cannot retrieve a private upload.

**Recovery** · Pause publication and keep pending items isolated. Recheck the affected uploads through the approved pipeline before restoring availability.

**Related skills** · [Publishing complete files atomically](../guides/lab-backend.md#publishing-complete-files-atomically) · [Designing an asynchronous status resource](../guides/lab-backend.md#designing-an-asynchronous-status-resource)

**Prompt** · Design a private upload path in this app with generated keys, bounded size, verified types and a pending review state. Use existing storage and scanning integrations. Add tests with harmless mock results for pending, rejected and approved uploads and a separate download permission check.

[OWASP · File upload handling](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) · [Commands and tests](../starters/production-edge.md#edge-03-keep-uploaded-files-isolated-until-approved) · [↑ Index](#review-index)

### EDGE-04. Protect cookie-authenticated changes from CSRF

**Check** · Use the framework’s cross-site request forgery protection for state changes that rely on browser cookies.

**Why it matters** · A browser may attach a session cookie automatically. The server also needs evidence that a sensitive change came from an intended interaction.

**How to implement**

1. Identify state-changing routes that accept ambient browser credentials. Keep read-only methods free from side effects.
2. Use the framework’s maintained CSRF middleware for the application model and include the required proof in forms and application requests.
3. Use appropriate SameSite settings and origin checks as additional safeguards. Verify coverage across regular forms and asynchronous requests.

**Example** · A member editing the colour of a shared calendar submits a session-backed preferences form.

**Expected result** · Reject change

**Verify** · A local form with valid framework proof should save. A missing or invalid proof should reject the change before the write handler runs.

**Recovery** · Keep unverified writes blocked. Restore the last compatible form and middleware pair if valid clients lose the ability to submit.

**Related skills** · [Node request middleware](../guides/field-backend.md#node-request-middleware) · [Better Auth](../guides/identity.md#better-auth)

**Prompt** · Check this project’s cookie-authenticated mutations for existing CSRF middleware. Apply the supported framework mechanism to uncovered routes and form helpers. Keep authentication and authorisation in place. Add isolated tests using the framework test client and document the affected routes.

[OWASP · CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [Commands and tests](../starters/production-edge.md#edge-04-protect-cookie-authenticated-changes-from-csrf) · [↑ Index](#review-index)

### EDGE-05. Restrict cross-origin browser access

**Check** · Allow only the web origins, methods and headers a browser client actually needs.

**Why it matters** · A broad sharing policy can let unrelated pages read responses. Cross-origin rules control browser exposure and cannot replace user permissions.

**How to implement**

1. Inventory legitimate client origins by scheme, host and port for each environment. Default to same-origin access when possible.
2. Use a reviewed allowlist. For credentialed sharing use explicit allowed origins and vary dynamic responses by Origin where appropriate.
3. Test allowed and unapproved clients, preflight responses and the same server-side authorisation checks used by non-browser clients.

**Example** · A staff dashboard needs browser access to its reporting service while the public catalogue does not.

**Expected result** · Staff app can read

**Verify** · An allowed client should receive the expected sharing headers. No unrelated origin should receive a matching grant. A signed-out client must still fail permission checks.

**Recovery** · Remove the new sharing grant if it exposes an unexpected origin. Restore the reviewed client list and purge incorrect cached headers through the approved process.

**Related skills** · [Classifying fetch failures](../guides/lab-frontend.md#classifying-fetch-failures) · [Node request middleware](../guides/field-backend.md#node-request-middleware)

**Prompt** · Define the smallest cross-origin policy for the app’s actual web clients. Replace broad reflection with exact environment-specific origins. Check credential handling, preflight methods, origin-aware caching and independent server authorisation with local response tests.

[MDN · Cross-origin resource sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) · [Commands and tests](../starters/production-edge.md#edge-05-restrict-cross-origin-browser-access) · [↑ Index](#review-index)

### EDGE-06. Render untrusted content as data

**Check** · Use safe text rendering by default and restrict rich content to a reviewed format.

**Why it matters** · A comment or display name should appear as the person wrote it. Interpreting it as page markup can change the surrounding interface and create a security risk.

**How to implement**

1. Identify where external text reaches HTML, attributes, URLs and page scripts. Use the correct safe rendering API for each destination.
2. Use framework text interpolation for ordinary text. For required rich text, use a maintained allowlist sanitiser and restrict URL schemes.
3. Test literal punctuation, disallowed markup and approved formatting in local components. Keep dependencies maintained and avoid raw markup insertion.

**Example** · A reader leaves a comment containing angle brackets to describe a knitting pattern. The comment should stay text.

**Expected result** · Plain text · 30 code units

**Verify** · Render the harmless sample as text. Confirm the same characters are visible and no extra elements appear. Verify approved formatting separately if rich text is supported.

**Recovery** · Return the affected view to plain-text rendering if sanitised output is uncertain. Preserve the source data and re-enable only reviewed formatting.

**Related skills** · [Narrowing unknown input before use](../guides/lab-tools.md#narrowing-unknown-input-before-use) · [Escaping delimited export fields](../guides/lab-backend.md#escaping-delimited-export-fields)

**Prompt** · Review where user-supplied content is displayed. Prefer the project’s escaped text bindings and safe URL handling. Where rich content is required, reuse a maintained sanitiser with a small approved policy. Add local rendering tests for punctuation and literal formatting tags.

[OWASP · Output encoding](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) · [Commands and tests](../starters/production-edge.md#edge-06-render-untrusted-content-as-data) · [↑ Index](#review-index)

### EDGE-07. Use HTTPS throughout the user journey

**Check** · Serve pages, requests and embedded resources over a valid secure connection.

**Why it matters** · A secure page can still have broken content when an embedded file or request uses an insecure address. Certificate expiry can make the whole app unreachable.

**How to implement**

1. Inventory public routes, asset origins, redirects and API base URLs. Configure managed certificates and automatic renewal where supported.
2. Use secure resource URLs and redirect normal browser traffic to HTTPS. Ensure applications call secure endpoints directly for sensitive requests.
3. Monitor certificate validity and unexpected insecure references. Review long-lived transport policies only after validating all affected hosts.

**Example** · A release updates the main site to HTTPS but an old image setting still points to an insecure asset address.

**Expected result** · Review transport settings

**Verify** · Check a local build manifest for insecure production references and test the public redirect and certificate through approved deployment checks. Confirm a full page loads without mixed-content errors.

**Recovery** · Restore the last valid secure endpoint or certificate configuration. Avoid disabling certificate verification or sending users through insecure fallbacks.

**Related skills** · [NGINX](../guides/cloud-and-deployment.md#nginx) · [Reading a request timing breakdown](../guides/lab-tools.md#reading-a-request-timing-breakdown)

**Prompt** · Audit the application’s production URLs, asset configuration and public redirect settings. Remove insecure external dependencies or move them to verified HTTPS URLs. Add a build check and a certificate renewal alert plan. Document any host changes separately from the code patch.

[MDN · HTTPS](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/TLS) · [Commands and tests](../starters/production-edge.md#edge-07-use-https-throughout-the-user-journey) · [↑ Index](#review-index)

### EDGE-08. Prevent sensitive responses from entering shared caches

**Check** · Set explicit storage rules for personal pages, downloads and account-specific responses.

**Why it matters** · A shared cache can serve data to the wrong reader if an account response is treated like a public asset. Browser storage is a separate decision.

**How to implement**

1. Classify responses by sensitivity. Forbid storage where required and reserve private caching for user-specific content that may be stored locally.
2. Set appropriate response headers at the application and review proxy or CDN overrides. Keep public long-lived caching for deliberately shareable resources.
3. Use two synthetic identities to verify isolation through the full local caching path. Review existing cached copies when correcting a policy.

**Example** · A public museum logo can be reused by everyone while a personal ticket must stay out of storage.

**Expected result** · Storage policy · Ticket

**Verify** · Request the same account route as two test users. Confirm no shared hit, verify the selected header and check that the public logo still benefits from caching.

**Recovery** · Bypass shared caching for the affected route immediately through the approved configuration. Review and evict prior unsafe copies before allowing normal traffic through the cache.

**Related skills** · [Revalidation versus no storage](../guides/lab-backend.md#revalidation-versus-no-storage) · [Separate browser and shared cache lifetimes](../guides/lab-backend.md#separate-browser-and-shared-cache-lifetimes)

**Prompt** · Classify this app’s responses as public, private-cacheable or sensitive. Apply explicit Cache-Control headers and check proxy overrides. Use two synthetic users to verify isolation, and document how to handle existing cached objects without exposing data.

[MDN · Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) · [Commands and tests](../starters/production-edge.md#edge-08-prevent-sensitive-responses-from-entering-shared-caches) · [↑ Index](#review-index)

## Build and Release Safety

### SHIP-01. Rebuild from a committed dependency lock

**Check** · Make a clean machine install the same dependency versions used for testing.

**Why it matters** · A build that silently selects newer dependencies can fail even if the application code is unchanged. A clean install also exposes missing project declarations.

**How to implement**

1. Commit the correct lockfile and document the supported runtime, package manager and required non-secret install settings.
2. Use the package manager’s frozen or clean install in continuous integration. Fail when the manifest and lock disagree.
3. Build and test from a fresh checkout. Review intentional dependency updates separately and confirm that CI leaves tracked files unchanged.

**Example** · A handbook release builds on a laptop but fails on a clean worker because a new package was never added to the lockfile.

**Expected result** · Proceed with clean install

**Verify** · Change a fixture dependency without updating its lock. The clean install must fail. A reviewed matching pair should build in a fresh workspace.

**Recovery** · Restore the last reviewed manifest and lockfile together, then rebuild from a clean workspace. Investigate runtime differences before making further dependency changes.

**Related skills** · [Designing dependency cache keys](../guides/lab-deployment.md#designing-dependency-cache-keys) · [Inspecting an installed dependency tree](../guides/lab-tools.md#inspecting-an-installed-dependency-tree)

**Prompt** · Inspect this project’s package manager, runtime and lockfile. Configure a clean locked install in CI using the existing tooling, then build and test from an isolated checkout. Demonstrate how a lock mismatch fails without silently regenerating files.

[npm · Clean installs](https://docs.npmjs.com/cli/v11/commands/npm-ci/) · [Commands and tests](../starters/production-ship.md#ship-01-rebuild-from-a-committed-dependency-lock) · [↑ Index](#review-index)

### SHIP-02. Review changes to the dependency tree

**Check** · Check which direct and indirect packages a release adds or replaces.

**Why it matters** · A short manifest change can introduce many indirect packages. Reviewers need to see what changed and who owns unresolved findings.

**How to implement**

1. Compare the old and new dependency graphs including lockfile changes. Separate runtime dependencies from development tooling.
2. Use the project’s maintained review service to identify actionable advisories, unexpected sources and policy exceptions.
3. Require an owner and review date for accepted exceptions. Test compatible upgrades independently and avoid unreviewed bulk fixes.

**Example** · A new chart library adds one direct package and six indirect packages, including one that needs a maintainer decision.

**Expected result** · Hold candidate

**Verify** · Use a synthetic dependency report with a blocking finding. Verify it prevents promotion and that an expired exception cannot make the check pass.

**Recovery** · Hold the candidate release, revert the dependency change as a reviewed unit and rebuild the known-good dependency set while the finding is assessed.

**Related skills** · [Tracing why a package is installed](../guides/lab-tools.md#tracing-why-a-package-is-installed) · [Reading current, wanted and latest versions](../guides/lab-tools.md#reading-current-wanted-and-latest-versions)

**Prompt** · Add a dependency-change review for pull requests using the repository’s tooling. Report new direct and transitive dependencies, identify unresolved findings against the existing policy, and test a blocking example and an expired exception. Avoid unrelated upgrades.

[GitHub · Dependency review](https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/about-dependency-review) · [Commands and tests](../starters/production-ship.md#ship-02-review-changes-to-the-dependency-tree) · [↑ Index](#review-index)

### SHIP-03. Validate configuration before serving traffic

**Check** · Detect missing settings and wrong-environment connections before an instance becomes ready.

**Why it matters** · A process can start successfully and only fail on the first real request. A wrong destination can silently send test activity into a live service.

**How to implement**

1. Define required names, types, bounds and permitted destinations for each environment. Separate public build settings from private runtime values.
2. Validate on startup before accepting traffic. Fail with a safe description of the bad setting and keep the actual value out of logs.
3. Exercise missing, malformed and cross-environment cases using dummy values. Test the same configuration path used by production.

**Example** · A staging worker has a valid queue address but its destination belongs to the live environment.

**Expected result** · Do not accept traffic

**Verify** · A staging worker aimed at the live queue must stay unready. Missing and malformed settings should report the field name only. A correct setup should start.

**Recovery** · Keep the unready instance out of rotation and restore the last validated configuration revision. Confirm environment isolation before admitting traffic.

**Related skills** · [Separating configuration validation from planning](../guides/lab-deployment.md#separating-configuration-validation-from-planning) · [Validating configuration with satisfies](../guides/lab-tools.md#validating-configuration-with-satisfies)

**Prompt** · Add startup configuration checks using this stack’s existing validation approach. Verify required settings, allowed ranges and environment-specific destinations before readiness. Include safe diagnostics and local tests with dummy values, without logging secrets or connecting to real services.

[The Twelve-Factor App · Configuration](https://12factor.net/config) · [Commands and tests](../starters/production-ship.md#ship-03-validate-configuration-before-serving-traffic) · [↑ Index](#review-index)

### SHIP-04. Keep frontend assets compatible during deployment

**Check** · Publish versioned assets before the HTML that refers to them and retain files needed by open tabs.

**Why it matters** · A reader can leave a page open through a release. Loading a new section may fail if the old JavaScript file has already disappeared.

**How to implement**

1. Use content-versioned URLs for immutable assets and configure the entry document to revalidate appropriately.
2. Publish the complete asset set before promoting the new entry page. Keep older assets for the supported session and rollback window.
3. Exercise an old open tab and a fresh tab after deployment. Offer a safe reload action that protects unsaved work if a chunk is unavailable.

**Example** · A visitor opens a handbook lesson before a release and expands a previously unopened code example after it.

**Expected result** · Release gap detected

**Verify** · A fresh tab must request the new asset successfully. A supported old tab should still load its earlier section. A missing asset must yield a clear recovery path.

**Recovery** · Restore the last complete entry document with its matching asset set. Recover missing versioned files and verify both session types before retiring older assets.

**Related skills** · [A versioned service worker handover](../guides/lab-frontend.md#a-versioned-service-worker-handover) · [Checking compatibility across active client versions](../guides/lab-deployment.md#checking-compatibility-across-active-client-versions)

**Prompt** · Inspect this frontend’s asset naming, entry-page caching and deployment order. Keep content-addressed bundles available across the supported rollout window, test a lazy import in an old tab and a new tab, and add recovery that avoids reload loops and preserves drafts.

[MDN · HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) · [Commands and tests](../starters/production-ship.md#ship-04-keep-frontend-assets-compatible-during-deployment) · [↑ Index](#review-index)

### SHIP-05. Identify the running release

**Check** · Give each build a version and an immutable identifier that support staff can verify.

**Why it matters** · A branch name or a successful pipeline can hide a stale deployment. A visible version and a build identifier connect a user report to the files actually served.

**How to implement**

1. Choose one version source and attach a non-sensitive build identifier during packaging. Record the matching source revision and release notes.
2. Expose safe release metadata in the app and deployment evidence. Avoid private repository details or environment values in public metadata.
3. After deployment, open a feature in a fresh tab. Check the visible version and the files the browser loads against the build output. Allow for cached responses in older tabs.

**Example** · GitHub Pages lists the expected version and script in version.json. The reader shows the same version but loads a different script.

**Expected result** · Build mismatch

**Verify** · Compare the version and entry script in version.json with the build and the open reader. Keep the version unchanged and swap the script in a test fixture. The check should catch the mismatch.

**Recovery** · Pause promotion on disagreement. Identify the previous verified artifact and restore or republish that complete artifact according to the deployment process.

**Related skills** · [Using build metadata to distinguish artifacts](../guides/lab-deployment.md#using-build-metadata-to-distinguish-artifacts) · [Mapping release tags to commits](../guides/lab-deployment.md#mapping-release-tags-to-commits)

**Prompt** · Add versioning to this project using its existing package metadata as the source of truth. Include a safe build identifier, a visible version and a changelog. After deployment, compare the published metadata and the files the browser loads with the expected build. Add a test for identical version labels serving different assets.

[OpenTelemetry · Service attributes](https://opentelemetry.io/docs/specs/semconv/resource/service/) · [Commands and tests](../starters/production-ship.md#ship-05-identify-the-running-release) · [↑ Index](#review-index)

### SHIP-06. Roll out high-impact changes gradually

**Option** · Expose a risky release to a limited group before widening it when the platform supports a controlled rollout.

**Why it matters** · A small controlled release can reveal problems before the whole audience is affected. Very little traffic can also hide important failures.

**How to implement**

1. Choose a representative cohort, a stable baseline, the main user outcome and explicit safety limits. Decide the minimum sample and review window first.
2. Release the same candidate artifact to a small share and compare failures, latency and task outcomes against the baseline.
3. Pause when evidence is insufficient, stop on a material regression and widen only after an explicit review.

**Example** · A document converter tries a new renderer in one cohort. The team compares unsuccessful conversions with its usual one percent baseline.

**Expected result** · Stop expansion

**Verify** · Test a high failure rate, a small sample and a clean result. Each should lead to a different decision. Confirm an operator can halt the rollout.

**Recovery** · Stop expansion and route the sample cohort back to the known-good artifact. Check failure rates and reconcile any incomplete tasks before retrying.

**Related skills** · [Releasing features with Firebase Remote Config](../guides/field-deployment.md#releasing-features-with-firebase-remote-config) · [Combining latency and failure thresholds](../guides/lab-deployment.md#combining-latency-and-failure-thresholds)

**Prompt** · Assess whether this deployment supports a staged rollout. If justified, propose a limited cohort, comparable baseline, minimum evidence and stop criteria for a critical user outcome. Provide an isolated decision test and the exact pause and recovery procedure. Do not change live traffic.

[Google SRE · Canary releases](https://sre.google/workbook/canarying-releases/) · [Commands and tests](../starters/production-ship.md#ship-06-roll-out-high-impact-changes-gradually) · [↑ Index](#review-index)

### SHIP-07. Retire temporary feature flags

**Check** · Give each temporary switch an owner, fallback and review date.

**Why it matters** · A forgotten switch creates extra combinations to test. Old fallback code can quietly become incompatible with newer data and dependencies.

**How to implement**

1. Record the flag’s purpose, safe default, owner and review date. Distinguish release toggles from permanent operational controls.
2. Test enabled, disabled and configuration-unavailable behaviour. Monitor which paths are actually used and whether old clients still rely on them.
3. After rollout and rollback windows close, review dependencies and remove obsolete branches, tests and configuration in a safe order.

**Example** · A calendar redesign is fully released, but an old tablet still depends on the legacy view.

**Expected result** · Retain both paths

**Verify** · Exercise the unavailable flag service, both variants and an old client. The cleanup must remain blocked until dependencies and the rollback window are clear.

**Recovery** · Keep the flag definition and supported fallback until all dependent versions have retired. Restore the last compatible configuration if evaluation fails.

**Related skills** · [Retiring a deprecated public method](../guides/lab-deployment.md#retiring-a-deprecated-public-method) · [Checking compatibility across active client versions](../guides/lab-deployment.md#checking-compatibility-across-active-client-versions)

**Prompt** · Inventory temporary feature flags in the affected feature. Add ownership, review dates and explicit fallback behaviour. Test both paths and missing configuration. For expired flags propose a separate cleanup plan that accounts for older clients and recovery needs.

[Martin Fowler · Feature toggles](https://martinfowler.com/articles/feature-toggles.html) · [Commands and tests](../starters/production-ship.md#ship-07-retire-temporary-feature-flags) · [↑ Index](#review-index)

### SHIP-08. Test core journeys with a keyboard

**Check** · Verify that essential tasks can be completed using a keyboard alone before release.

**Why it matters** · A polished page can hide controls that cannot be reached or dismissed. Losing focus at a crucial step can prevent someone from finishing the task.

**How to implement**

1. List the critical path from entry to completion and recovery. Include dialogs, menus, form errors and any custom controls.
2. Use Tab, Shift plus Tab and the appropriate activation keys. Check visible focus, sensible order and escape routes without requiring a pointer.
3. Automate the repeatable keyboard sequence and manually check that focus is visible and announced in the intended context.

**Example** · A reader opens search, chooses a lesson, expands an example and closes it to resume reading.

**Expected result** · Blocked at Focus return

**Verify** · Complete the task without pointer input. Closing the expanded view must return focus to its trigger and the next Tab must continue in a sensible order.

**Recovery** · Revert the interaction that blocks keyboard access or restore the accessible path. Keep the regression test and verify the full journey again before promotion.

**Related skills** · [Testing focus behind a sticky bar](../guides/lab-deployment.md#testing-focus-behind-a-sticky-bar) · [Returning focus after a dialog](../guides/lab-ux-design.md#returning-focus-after-a-dialog)

**Prompt** · Test a core user journey in this app using only the keyboard. Repair unreachable actions, lost or hidden focus and dialogs without a keyboard exit using native controls where possible. Add a browser regression test and list the remaining manual accessibility checks.

[W3C · Keyboard access](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) · [Commands and tests](../starters/production-ship.md#ship-08-test-core-journeys-with-a-keyboard) · [↑ Index](#review-index)

## Live Service Operations

### CARE-01. Bound retries and spread them out

**Check** · Retry only safe, temporary failures within a fixed time and attempt budget.

**Why it matters** · When a dependency slows down, a crowd of clients retrying together can make the outage worse. Replaying an unsafe write can also duplicate work.

**How to implement**

1. Classify retryable outcomes and require a safe operation or an idempotency guarantee. Pick one layer to own retries.
2. Limit total attempts and elapsed time. Use a maintained backoff policy with jitter and honour server retry guidance within the remaining deadline.
3. Measure final outcomes and attempts per operation. Test transient failures, permanent errors, cancellation and a depleted time budget.

**Example** · A read-only timetable lookup gets a temporary service error. Three total attempts are allowed within the caller’s deadline.

**Expected result** · 2 total attempts

**Verify** · A permanent rejection should stop after one attempt. Temporary failures should stay within the configured attempt and time budgets. Cancellation must interrupt the wait.

**Recovery** · Reduce the attempt budget or turn off optional retries if they amplify load. Preserve deadlines and monitor recovery of the dependency and callers.

**Related skills** · [Retry delays in Python](../guides/field-backend.md#retry-delays-in-python) · [Avoiding retry multiplication across layers](../guides/lab-backend.md#avoiding-retry-multiplication-across-layers)

**Prompt** · Review retries in this service. Identify one owner, retry only safe transient outcomes, respect the caller deadline and server guidance, and use bounded backoff with jitter. Add deterministic tests with an injected clock and random source. Report total attempts including the first request.

[AWS · Timeouts, retries and jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) · [Commands and tests](../starters/production-care.md#care-01-bound-retries-and-spread-them-out) · [↑ Index](#review-index)

### CARE-02. Drain work before shutting down

**Check** · Stop accepting new work and give active operations a bounded chance to finish.

**Why it matters** · A process that exits immediately during a deploy can drop requests or leave a job half done. Waiting forever prevents replacement and recovery.

**How to implement**

1. Handle the platform’s termination signal. Stop intake and withdraw readiness while allowing for routing changes.
2. Track active operations and wait within the termination grace period. Cancel or safely requeue unfinished work according to its delivery guarantees.
3. Close resources after draining and report incomplete operations. Test repeated termination signals and a stuck task in isolation.

**Example** · An image processor is asked to stop while three thumbnails still have two, five and nine seconds of work remaining.

**Expected result** · 1 task needs handoff

**Verify** · Send a local termination signal during a controlled operation. Confirm no new jobs start, completed jobs are acknowledged once and unfinished work can resume without duplication.

**Recovery** · Restore the prior worker configuration if draining repeatedly times out. Reconcile in-flight operation IDs before replaying work and verify that capacity recovers.

**Related skills** · [Comparing shutdown time with a container grace period](../guides/lab-deployment.md#comparing-shutdown-time-with-a-container-grace-period) · [Restartable checkpoints for batch work](../guides/lab-backend.md#restartable-checkpoints-for-batch-work)

**Prompt** · Add graceful shutdown to this application using its server and worker lifecycle APIs. Stop intake, drain tracked work within the platform’s grace period, handle overdue tasks safely and close resources once. Add an isolated shutdown test including a stuck task.

[Kubernetes · Pod termination](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) · [Commands and tests](../starters/production-care.md#care-02-drain-work-before-shutting-down) · [↑ Index](#review-index)

### CARE-03. Watch queue age as well as depth

**Check** · Track how long work has waited alongside how much work remains.

**Why it matters** · Ten old jobs may mean a stalled consumer. A hundred new jobs may simply be a burst. Queue depth by itself cannot tell those situations apart.

**How to implement**

1. Define a waiting-time target for each job class and record a safe enqueue time or the broker’s documented age signal.
2. Compare the oldest eligible age, depth, completion rate, retry volume and consumer health. Account for intentionally delayed and quarantined work.
3. Test a burst and a stalled worker separately. Alert on sustained user impact and link to a recovery procedure.

**Example** · A caption service has only three queued files but its oldest file has waited 25 minutes against a ten-minute example target.

**Expected result** · Waiting time exceeds target

**Verify** · Pause a local worker and confirm age rises even with a low count. Resume it and verify completion and oldest age recover together.

**Recovery** · If work stalls, restore consumer health before increasing intake. Limit optional producers, preserve queued jobs and verify the oldest wait declines during recovery.

**Related skills** · [Estimating how long a backlog will take to drain](../guides/lab-production.md#estimating-how-long-a-backlog-will-take-to-drain) · [Queue prefetch and uneven work](../guides/lab-backend.md#queue-prefetch-and-uneven-work)

**Prompt** · Add queue observability to the relevant worker. Define waiting age and distinguish delayed jobs from eligible work. Show oldest age, depth and processing rate with low-cardinality labels. Demonstrate a burst and a stall using fictional jobs and document an actionable alert.

[Amazon SQS · Queue monitoring](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html) · [Commands and tests](../starters/production-care.md#care-03-watch-queue-age-as-well-as-depth) · [↑ Index](#review-index)

### CARE-04. Quarantine jobs that repeatedly fail

**Check** · Separate repeatedly failing work from healthy traffic and give it an owner.

**Why it matters** · One malformed item can consume workers indefinitely while valid jobs wait. Moving it aside preserves evidence and protects normal delivery.

**How to implement**

1. Set a reviewed delivery limit or permanent-failure policy. Route exhausted items to a restricted holding queue with safe diagnostic metadata.
2. Alert an owner on arrival and monitor the holding queue’s age and retention. Keep ordering requirements in mind before moving jobs.
3. Repair the cause, test a small replay in isolation and prevent duplicate side effects before any approved redrive.

**Example** · A label printer receives a job for a template that has been retired. Other labels must keep moving.

**Expected result** · Quarantine job

**Verify** · Use a harmless invalid template ID to reach the delivery limit. The job should leave the main queue, remain inspectable and never produce multiple labels after recovery.

**Recovery** · Pause replay if failures recur. Retain the quarantined records, correct the worker or mapping and reconcile completed operations before a smaller reviewed replay.

**Related skills** · [Acknowledging work after persistence](../guides/lab-backend.md#acknowledging-work-after-persistence) · [Retry delays in Python](../guides/field-backend.md#retry-delays-in-python)

**Prompt** · Define the failure policy for this queue consumer using the broker’s supported quarantine mechanism. Limit deliveries, preserve safe diagnostics, assign an alert owner and describe a guarded replay with deduplication. Test the policy locally without sending live messages.

[Amazon SQS · Dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) · [Commands and tests](../starters/production-care.md#care-04-quarantine-jobs-that-repeatedly-fail) · [↑ Index](#review-index)

### CARE-05. Alert on resource exhaustion before failure

**Check** · Use measured consumption and remaining capacity to identify resources likely to run out.

**Why it matters** · A fixed percentage can hide how fast a resource is filling. A nearly full but stable drive and a fast-growing drive need different responses.

**How to implement**

1. Track usable capacity, recent growth and the lead time needed to expand or reduce usage. Use consistent units and check for missing samples.
2. Estimate time to exhaustion from a representative trend. Pair forecasts with absolute headroom and sustained thresholds to handle bursts.
3. Test a steady workload, rapid growth and a flat series. Route alerts to an owner with a documented safe mitigation.

**Example** · A media worker has 60 GiB free and adds ten GiB per hour. Expanding storage usually takes eight hours.

**Expected result** · Review capacity now

**Verify** · Replay sample readings and verify the forecast changes with growth. Flat or falling usage must avoid division by zero and missing data must remain distinguishable.

**Recovery** · Limit optional intake or expand capacity through the approved procedure. Avoid unreviewed cleanup. Verify healthy headroom and investigate the growth source before clearing the alert.

**Related skills** · [Forecasting storage growth with retention](../guides/lab-production.md#forecasting-storage-growth-with-retention) · [Reading container memory limits](../guides/lab-deployment.md#reading-container-memory-limits)

**Prompt** · Add a capacity check for this app’s limiting resource. Define usable headroom, a defensible growth window and the mitigation lead time. Include absolute low-space protection and separate missing-data behaviour. Test positive, zero and decreasing growth with synthetic readings.

[Google SRE · Monitoring](https://sre.google/sre-book/monitoring-distributed-systems/) · [Commands and tests](../starters/production-care.md#care-05-alert-on-resource-exhaustion-before-failure) · [↑ Index](#review-index)

### CARE-06. Check a user journey from outside the service

**Option** · Use a controlled synthetic check for an important path that internal health signals cannot prove.

**Why it matters** · A process can respond normally while a broken script, DNS change or unavailable dependency stops people completing their task.

**How to implement**

1. Choose a short, stable journey and a meaningful final assertion. Prefer a read-only action with synthetic data and minimal permissions.
2. Use an approved external monitoring location with bounded frequency, timeouts and safe diagnostics. Keep test activity separate from real analytics.
3. Exercise a broken step in staging. Define sustained failure conditions, an owner and a route to distinguish monitor failure from customer impact.

**Example** · A handbook homepage returns 200 but its search result opens a missing lesson. A simple uptime check would pass.

**Expected result** · Journey failed

**Verify** · A successful response with missing lesson content should fail the journey. A healthy run must validate the actual title and working interaction.

**Recovery** · Pause a faulty monitor if it creates load or misleading alerts. Keep independent service checks running and repair the test data or selectors before re-enabling it.

**Related skills** · [Waiting for a visible outcome](../guides/lab-deployment.md#waiting-for-a-visible-outcome) · [Proving a rollback with a user journey](../guides/lab-production.md#proving-a-rollback-with-a-user-journey)

**Prompt** · Decide whether a synthetic journey adds coverage beyond current health checks. Create a local read-only browser check for one critical path with stable assertions, synthetic data, a deadline and safe diagnostics. Explain monitoring cost, frequency and failure ownership without enabling a live schedule.

[AWS · Synthetic monitoring](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html) · [Commands and tests](../starters/production-care.md#care-06-check-a-user-journey-from-outside-the-service) · [↑ Index](#review-index)

### CARE-07. Contain failures in optional interface sections

**Check** · Keep the main task usable when an independent widget fails to render.

**Why it matters** · A failed recommendations panel should not erase the basket or discard a partly completed order. A useful fallback can preserve the primary task.

**How to implement**

1. Identify independent failure regions. Put framework error boundaries around optional sections and handle network or event errors through their own paths.
2. Provide an accessible fallback with a bounded retry or alternative. Keep important draft state outside the failed subtree.
3. Report a sanitised diagnostic with the app version. Test an isolated render failure and confirm the main journey remains usable.

**Example** · A bookstore’s recommendations panel fails while the reader checks the contents of the basket.

**Expected result** · Basket remains usable

**Verify** · Trigger a harmless fixture failure. The basket must stay visible, its quantities unchanged and the optional panel should expose a recovery action without an infinite retry loop.

**Recovery** · Disable the faulty optional panel or restore its last working version while preserving the main task. Confirm the saved draft can be reopened before re-enabling the panel.

**Related skills** · [Designing a partial response](../guides/lab-backend.md#designing-a-partial-response) · [Discriminated unions for screen states](../guides/lab-tools.md#discriminated-unions-for-screen-states)

**Prompt** · Add a local error boundary around an optional section using the existing UI framework. Keep the primary task and draft state outside it. Handle asynchronous failures separately. Test a render failure, fallback and deliberate retry using an isolated fixture and safe diagnostics.

[React · Error boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary) · [Commands and tests](../starters/production-care.md#care-07-contain-failures-in-optional-interface-sections) · [↑ Index](#review-index)

### CARE-08. Assign ownership and communicate incident impact

**Check** · Give active incidents a coordinator, a shared record and a reliable next update time.

**Why it matters** · Without ownership several people can repeat the same work while users receive no useful information. A timestamped update reduces uncertainty even during investigation.

**How to implement**

1. Confirm the affected user journey, start time and scope. Assign coordination, mitigation and communication responsibilities appropriate to the incident.
2. Record facts and decisions in a shared timeline. Communicate known impact, a safe workaround if available and the next update time without speculating about cause.
3. Verify recovery against real user outcomes and monitoring. Record unresolved follow-ups with an owner and publish any closure through the approved process.

**Example** · A report export outage begins at 09:00 UTC. Viewing existing reports still works and an update is due in 20 minutes.

**Expected result** · Update due now

**Verify** · Run a tabletop drill. Check that someone owns the next update, the message describes user impact and resolution waits for verified recovery.

**Recovery** · Correct inaccurate statements through the approved channel and appoint a backup coordinator if ownership is lost. Continue updates until recovery is independently verified.

**Related skills** · [Writing a status update with an explicit next checkpoint](../guides/lab-production.md#writing-a-status-update-with-an-explicit-next-checkpoint) · [Estimating the reach of an outage](../guides/lab-production.md#estimating-the-reach-of-an-outage)

**Prompt** · Draft an incident communication playbook for this app’s most important journey. Include named roles, a factual status template, next-update cadence, escalation and measurable recovery checks. Demonstrate it with a fictional incident. Do not post or send messages.

[Google SRE · Incident response](https://sre.google/workbook/incident-response/) · [Commands and tests](../starters/production-care.md#care-08-assign-ownership-and-communicate-incident-impact) · [↑ Index](#review-index)

[Handbook](../README.md) · [Review index](#review-index)
