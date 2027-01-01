[All starters](README.md) · [Checklist](../checklists/production-readiness.md)

# Production Rules · Request Safety and Privacy

## Contents

[EDGE-01](#edge-01-validate-incoming-data-on-the-server) · [EDGE-02](#edge-02-limit-the-size-of-incoming-requests) · [EDGE-03](#edge-03-keep-uploaded-files-isolated-until-approved) · [EDGE-04](#edge-04-protect-cookie-authenticated-changes-from-csrf) · [EDGE-05](#edge-05-restrict-cross-origin-browser-access) · [EDGE-06](#edge-06-render-untrusted-content-as-data) · [EDGE-07](#edge-07-use-https-throughout-the-user-journey) · [EDGE-08](#edge-08-prevent-sensitive-responses-from-entering-shared-caches)

Each test demonstrates one decision with fictional data. Passing a model test does not establish that an application satisfies the rule. Verify the real integration separately.

## EDGE-01. Validate incoming data on the server

<!-- entry: edge-01 -->

**Setup** · Save the local decision example as edge-01.test.mjs in a scratch folder with Node.js 22 or later. A tool library lends between one and four drills at a time. A quantity of zero or five must leave stock unchanged. No live service is contacted.

```sh
node --test edge-01.test.mjs
```

**File** · `edge-01.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (n, t) => {
  const ok = t === 'Number' && n >= 1 && n <= 4
  return {
    title: ok ? 'Accept request' : 'Reject before write',
    code: JSON.stringify({ quantity: t === 'Number' ? n : String(n) }),
    check: [
      ['Numeric type', t === 'Number'],
      ['Quantity from 1 to 4', n >= 1 && n <= 4],
    ],
    metrics: { 'Write calls': Number(ok) },
    note: 'This contract requires a number. A quoted digit is text and needs an explicit conversion policy.',
  }
}

test("EDGE-01. Validate incoming data on the server", () => {
  const result = evaluate(
    3, // Quantity · 0–6
    "Number", // Supplied as · Number / Text
  )
  assert.equal(result.title, "Accept request")
  console.log(result)
})

test("EDGE-01 variation · Quantity · 3 → 6", () => {
  const other = evaluate(6, "Number")
  assert.equal(other.title, "Reject before write")
  console.log(other)
})
```

**Apply** · Define allowed fields, types, lengths, ranges and cross-field requirements at the request boundary. Validate before side effects. Map the validated fields explicitly to a command and apply the caller’s permissions separately. Return safe field-level feedback with stable codes and cover missing, extra and inconsistent values in tests. Adapt the check to the real implementation. Submit valid boundary values and invalid examples directly to the isolated handler. Verify the rejected cases never call the write function.

**Recovery** · Keep the last safe validation rules. If a new restriction rejects valid customers, restore the reviewed schema and reconcile any delayed writes through normal submission.

**Example prompt** · Add server-side schema and business validation to the relevant write route using the project’s validation library. Map only accepted fields, keep permission checks, and add a test double that proves invalid requests perform no writes. Return useful errors without exposing request data.

[Read rule](../checklists/production-readiness.md#edge-01-validate-incoming-data-on-the-server) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/edge-01) · [↑ Contents](#contents)

## EDGE-02. Limit the size of incoming requests

<!-- entry: edge-02 -->

**Setup** · Save the local decision example as edge-02.test.mjs in a scratch folder with Node.js 22 or later. A feedback endpoint accepts up to 64 KiB. A large exported document belongs in the separate upload flow. No live service is contacted.

```sh
node --test edge-02.test.mjs
```

**File** · `edge-02.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (size, known) => {
  const excess = size > 64
  return {
    title: excess ? '413 · body too large' : 'Within the limit',
    bars: { Submitted: size, Limit: 64 },
    unit: ' KiB',
    trail:
      excess && known
        ? ['Read length', 'Reject early']
        : ['Read bounded stream', excess ? 'Stop at limit' : 'Parse body'],
    note: 'The 64 KiB limit is illustrative. The stream is always bounded even if a length header is present.',
  }
}

test("EDGE-02. Limit the size of incoming requests", () => {
  const result = evaluate(
    80, // Body · 32–96KiB
    true, // Known length
  )
  assert.equal(result.title, "413 · body too large")
  console.log(result)
})

test("EDGE-02 variation · Body · 80KiB → 64KiB", () => {
  const other = evaluate(64, true)
  assert.equal(other.title, "Within the limit")
  console.log(other)
})
```

**Apply** · Measure normal payloads and set a documented limit for each route at both ingress and the application layer. Reject an excessive declared length early. Bound the bytes actually read and the decoded size where relevant, including requests without a size header. Return a clear size error, release temporary resources and count rejected requests without storing their contents. Adapt the check to the real implementation. Check below, at and above the size boundary with small local fixtures. A request without a length header must still respect the streaming limit.

**Recovery** · If legitimate uploads are blocked, route them through the approved bounded upload path and adjust only the affected route after reviewing memory headroom.

**Example prompt** · Review the request body path in this application. Configure bounded parsing and streaming limits with separate allowances for legitimate uploads. Add safe boundary tests including a missing declared length, confirm cleanup after rejection and document the response callers should expect.

[Read rule](../checklists/production-readiness.md#edge-02-limit-the-size-of-incoming-requests) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/edge-02) · [↑ Contents](#contents)

## EDGE-03. Keep uploaded files isolated until approved

<!-- entry: edge-03 -->

**Setup** · Save the local decision example as edge-03.test.mjs in a scratch folder with Node.js 22 or later. A portfolio accepts a sample image but keeps it private until type validation and content review are complete. No live service is contacted.

```sh
node --test edge-03.test.mjs
```

**File** · `edge-03.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (stage, format, who) => {
  const safe = format && stage === 'Approved',
    allow = safe && who === 'Owner'
  return {
    title: allow
      ? 'Owner download allowed'
      : !safe
        ? 'File remains private'
        : 'Viewer lacks permission',
    trail: [
      'Private intake',
      format ? 'Type accepted' : 'Unsupported',
      safe ? 'Reviewed' : format ? 'Review · ' + stage : 'Not published',
    ],
    check: [
      ['Accepted format', format],
      ['Review complete and approved', stage === 'Approved'],
      ['Viewer owns the file', who === 'Owner'],
    ],
    note: 'This example uses fictional review outcomes. No file is read or uploaded.',
  }
}

test("EDGE-03. Keep uploaded files isolated until approved", () => {
  const result = evaluate(
    "Pending", // Review · Pending / Rejected / Approved
    true, // Format allowed
    "Owner", // Viewer · Owner / Visitor
  )
  assert.equal(result.title, "File remains private")
  console.log(result)
})

test("EDGE-03 variation · Review · Pending → Approved", () => {
  const other = evaluate("Approved", true, "Owner")
  assert.equal(other.title, "Owner download allowed")
  console.log(other)
})
```

**Apply** · Allow only required formats, cap size and generate storage names. Keep incoming objects private and separate from executable content. Verify the file with maintained parsers and the appropriate scanning or review process. Leave uncertain results quarantined. Serve approved objects through an access-checked path. Enforce ownership, expiry and safe download metadata on every retrieval. Adapt the check to the real implementation. Use small benign fixtures for a valid image, unsupported type, pending review and unavailable scanner. Verify that a different account cannot retrieve a private upload.

**Recovery** · Pause publication and keep pending items isolated. Recheck the affected uploads through the approved pipeline before restoring availability.

**Example prompt** · Design a private upload path in this app with generated keys, bounded size, verified types and a pending review state. Use existing storage and scanning integrations. Add tests with harmless mock results for pending, rejected and approved uploads and a separate download permission check.

[Read rule](../checklists/production-readiness.md#edge-03-keep-uploaded-files-isolated-until-approved) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/edge-03) · [↑ Contents](#contents)

## EDGE-04. Protect cookie-authenticated changes from CSRF

<!-- entry: edge-04 -->

**Setup** · Save the local decision example as edge-04.test.mjs in a scratch folder with Node.js 22 or later. A member editing the colour of a shared calendar submits a session-backed preferences form. No live service is contacted.

```sh
node --test edge-04.test.mjs
```

**File** · `edge-04.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (session, proof) => ({
  title: !session
    ? 'Sign-in required'
    : proof === 'Valid'
      ? 'Continue to permission check'
      : 'Reject change',
  trail: [
    'Preferences request',
    session ? 'Session present' : 'No session',
    session && proof === 'Valid' ? 'Proof confirmed' : 'Stop',
  ],
  note: 'This is a decision diagram only. Let maintained framework middleware validate the request proof.',
})

test("EDGE-04. Protect cookie-authenticated changes from CSRF", () => {
  const result = evaluate(
    true, // Session present
    "Missing", // Framework proof · Missing / Valid / Invalid
  )
  assert.equal(result.title, "Reject change")
  console.log(result)
})

test("EDGE-04 variation · Framework proof · Missing → Valid", () => {
  const other = evaluate(true, "Valid")
  assert.equal(other.title, "Continue to permission check")
  console.log(other)
})
```

**Apply** · Identify state-changing routes that accept ambient browser credentials. Keep read-only methods free from side effects. Use the framework’s maintained CSRF middleware for the application model and include the required proof in forms and application requests. Use appropriate SameSite settings and origin checks as additional safeguards. Verify coverage across regular forms and asynchronous requests. Adapt the check to the real implementation. A local form with valid framework proof should save. A missing or invalid proof should reject the change before the write handler runs.

**Recovery** · Keep unverified writes blocked. Restore the last compatible form and middleware pair if valid clients lose the ability to submit.

**Example prompt** · Check this project’s cookie-authenticated mutations for existing CSRF middleware. Apply the supported framework mechanism to uncovered routes and form helpers. Keep authentication and authorisation in place. Add isolated tests using the framework test client and document the affected routes.

[Read rule](../checklists/production-readiness.md#edge-04-protect-cookie-authenticated-changes-from-csrf) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/edge-04) · [↑ Contents](#contents)

## EDGE-05. Restrict cross-origin browser access

<!-- entry: edge-05 -->

**Setup** · Save the local decision example as edge-05.test.mjs in a scratch folder with Node.js 22 or later. A staff dashboard needs browser access to its reporting service while the public catalogue does not. No live service is contacted.

```sh
node --test edge-05.test.mjs
```

**File** · `edge-05.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (client, auth) => {
  const staff = client === 'Staff'
  return {
    title: !auth
      ? 'Sign-in still required'
      : staff
        ? 'Staff app can read'
        : 'No cross-origin read grant',
    table: [
      ['Check', 'Decision'],
      ['Origin', staff ? 'Allowed' : 'Unlisted'],
      ['Account', auth ? 'Signed in' : 'Signed out'],
    ],
    code: staff
      ? 'Access-Control-Allow-Origin: https://staff.example\nVary: Origin'
      : 'No matching allow-origin header',
    note: 'This simplified example assumes an authorised staff account when signed in. The server evaluates access independently of browser sharing.',
  }
}

test("EDGE-05. Restrict cross-origin browser access", () => {
  const result = evaluate(
    "Staff", // Client · Staff / Catalogue
    true, // Signed in
  )
  assert.equal(result.title, "Staff app can read")
  console.log(result)
})

test("EDGE-05 variation · Client · Staff → Catalogue", () => {
  const other = evaluate("Catalogue", true)
  assert.equal(other.title, "No cross-origin read grant")
  console.log(other)
})
```

**Apply** · Inventory legitimate client origins by scheme, host and port for each environment. Default to same-origin access when possible. Use a reviewed allowlist. For credentialed sharing use explicit allowed origins and vary dynamic responses by Origin where appropriate. Test allowed and unapproved clients, preflight responses and the same server-side authorisation checks used by non-browser clients. Adapt the check to the real implementation. An allowed client should receive the expected sharing headers. No unrelated origin should receive a matching grant. A signed-out client must still fail permission checks.

**Recovery** · Remove the new sharing grant if it exposes an unexpected origin. Restore the reviewed client list and purge incorrect cached headers through the approved process.

**Example prompt** · Define the smallest cross-origin policy for the app’s actual web clients. Replace broad reflection with exact environment-specific origins. Check credential handling, preflight methods, origin-aware caching and independent server authorisation with local response tests.

[Read rule](../checklists/production-readiness.md#edge-05-restrict-cross-origin-browser-access) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/edge-05) · [↑ Contents](#contents)

## EDGE-06. Render untrusted content as data

<!-- entry: edge-06 -->

**Setup** · Save the local decision example as edge-06.test.mjs in a scratch folder with Node.js 22 or later. A reader leaves a comment containing angle brackets to describe a knitting pattern. The comment should stay text. No live service is contacted.

```sh
node --test edge-06.test.mjs
```

**File** · `edge-06.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (comment) => ({
  title: 'Plain text · ' + comment.length + ' code units',
  quote: comment || 'Empty comment',
  code: '<p>{comment}</p>',
  note: 'React renders this value as text in a paragraph. Angle brackets in the comment remain ordinary visible characters.',
})

test("EDGE-06. Render untrusted content as data", () => {
  const result = evaluate(
    "Two <blue> stitches & one loop", // Comment
  )
  assert.equal(result.title, "Plain text · 30 code units")
  console.log(result)
})

test("EDGE-06 variation · Comment · Two <blue> stitches & one loop → Save <draft> & review once", () => {
  const other = evaluate("Save <draft> & review once")
  assert.equal(other.title, "Plain text · 26 code units")
  console.log(other)
})
```

**Apply** · Identify where external text reaches HTML, attributes, URLs and page scripts. Use the correct safe rendering API for each destination. Use framework text interpolation for ordinary text. For required rich text, use a maintained allowlist sanitiser and restrict URL schemes. Test literal punctuation, disallowed markup and approved formatting in local components. Keep dependencies maintained and avoid raw markup insertion. Adapt the check to the real implementation. Render the harmless sample as text. Confirm the same characters are visible and no extra elements appear. Verify approved formatting separately if rich text is supported.

**Recovery** · Return the affected view to plain-text rendering if sanitised output is uncertain. Preserve the source data and re-enable only reviewed formatting.

**Example prompt** · Review where user-supplied content is displayed. Prefer the project’s escaped text bindings and safe URL handling. Where rich content is required, reuse a maintained sanitiser with a small approved policy. Add local rendering tests for punctuation and literal formatting tags.

[Read rule](../checklists/production-readiness.md#edge-06-render-untrusted-content-as-data) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/edge-06) · [↑ Contents](#contents)

## EDGE-07. Use HTTPS throughout the user journey

<!-- entry: edge-07 -->

**Setup** · Save the local decision example as edge-07.test.mjs in a scratch folder with Node.js 22 or later. A release updates the main site to HTTPS but an old image setting still points to an insecure asset address. No live service is contacted.

```sh
node --test edge-07.test.mjs
```

**File** · `edge-07.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (scheme, valid) => ({
  title: scheme === 'HTTPS' && valid ? 'Sample transport checks pass' : 'Review transport settings',
  check: [
    ['Page uses HTTPS', true],
    ['Asset uses HTTPS', scheme === 'HTTPS'],
    ['Certificate is current', valid],
  ],
  code: 'https://site.example\n' + scheme.toLowerCase() + '://images.example/cover.png',
  note: 'These are sample configuration values. The preview makes no network request and cannot inspect a real certificate.',
})

test("EDGE-07. Use HTTPS throughout the user journey", () => {
  const result = evaluate(
    "HTTP", // Asset scheme · HTTP / HTTPS
    true, // Certificate current
  )
  assert.equal(result.title, "Review transport settings")
  console.log(result)
})

test("EDGE-07 variation · Asset scheme · HTTP → HTTPS", () => {
  const other = evaluate("HTTPS", true)
  assert.equal(other.title, "Sample transport checks pass")
  console.log(other)
})
```

**Apply** · Inventory public routes, asset origins, redirects and API base URLs. Configure managed certificates and automatic renewal where supported. Use secure resource URLs and redirect normal browser traffic to HTTPS. Ensure applications call secure endpoints directly for sensitive requests. Monitor certificate validity and unexpected insecure references. Review long-lived transport policies only after validating all affected hosts. Adapt the check to the real implementation. Check a local build manifest for insecure production references and test the public redirect and certificate through approved deployment checks. Confirm a full page loads without mixed-content errors.

**Recovery** · Restore the last valid secure endpoint or certificate configuration. Avoid disabling certificate verification or sending users through insecure fallbacks.

**Example prompt** · Audit the application’s production URLs, asset configuration and public redirect settings. Remove insecure external dependencies or move them to verified HTTPS URLs. Add a build check and a certificate renewal alert plan. Document any host changes separately from the code patch.

[Read rule](../checklists/production-readiness.md#edge-07-use-https-throughout-the-user-journey) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/edge-07) · [↑ Contents](#contents)

## EDGE-08. Prevent sensitive responses from entering shared caches

<!-- entry: edge-08 -->

**Setup** · Save the local decision example as edge-08.test.mjs in a scratch folder with Node.js 22 or later. A public museum logo can be reused by everyone while a personal ticket must stay out of storage. No live service is contacted.

```sh
node --test edge-08.test.mjs
```

**File** · `edge-08.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (kind) => {
  const header = {
    Ticket: 'no-store',
    Preferences: 'private, max-age=60',
    'Public logo': 'public, max-age=3600',
  }[kind]
  return {
    title: 'Storage policy · ' + kind,
    code: 'Cache-Control: ' + header,
    table: [
      ['Location', 'Storage'],
      ['Browser', kind === 'Ticket' ? 'Disallowed' : 'Permitted'],
      ['Shared cache', kind === 'Public logo' ? 'Permitted' : 'Disallowed'],
    ],
    note: 'A corrected header controls future responses. Review any copies that may have been stored earlier.',
  }
}

test("EDGE-08. Prevent sensitive responses from entering shared caches", () => {
  const result = evaluate(
    "Ticket", // Content · Ticket / Preferences / Public logo
  )
  assert.equal(result.title, "Storage policy · Ticket")
  console.log(result)
})

test("EDGE-08 variation · Content · Ticket → Public logo", () => {
  const other = evaluate("Public logo")
  assert.equal(other.title, "Storage policy · Public logo")
  console.log(other)
})
```

**Apply** · Classify responses by sensitivity. Forbid storage where required and reserve private caching for user-specific content that may be stored locally. Set appropriate response headers at the application and review proxy or CDN overrides. Keep public long-lived caching for deliberately shareable resources. Use two synthetic identities to verify isolation through the full local caching path. Review existing cached copies when correcting a policy. Adapt the check to the real implementation. Request the same account route as two test users. Confirm no shared hit, verify the selected header and check that the public logo still benefits from caching.

**Recovery** · Bypass shared caching for the affected route immediately through the approved configuration. Review and evict prior unsafe copies before allowing normal traffic through the cache.

**Example prompt** · Classify this app’s responses as public, private-cacheable or sensitive. Apply explicit Cache-Control headers and check proxy overrides. Use two synthetic users to verify isolation, and document how to handle existing cached objects without exposing data.

[Read rule](../checklists/production-readiness.md#edge-08-prevent-sensitive-responses-from-entering-shared-caches) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/edge-08) · [↑ Contents](#contents)
