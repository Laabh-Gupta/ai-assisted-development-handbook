[All starters](README.md) · [Checklist](../checklists/production-readiness.md)

# Production Rules · Build and Release Safety

## Contents

[SHIP-01](#ship-01-rebuild-from-a-committed-dependency-lock) · [SHIP-02](#ship-02-review-changes-to-the-dependency-tree) · [SHIP-03](#ship-03-validate-configuration-before-serving-traffic) · [SHIP-04](#ship-04-keep-frontend-assets-compatible-during-deployment) · [SHIP-05](#ship-05-identify-the-running-release) · [SHIP-06](#ship-06-roll-out-high-impact-changes-gradually) · [SHIP-07](#ship-07-retire-temporary-feature-flags) · [SHIP-08](#ship-08-test-core-journeys-with-a-keyboard)

Each test demonstrates one decision with fictional data. Passing a model test does not establish that an application satisfies the rule. Verify the real integration separately.

## SHIP-01. Rebuild from a committed dependency lock

<!-- entry: ship-01 -->

**Setup** · Save the local decision example as ship-01.test.mjs in a scratch folder with Node.js 22 or later. A handbook release builds on a laptop but fails on a clean worker because a new package was never added to the lockfile. No live service is contacted.

```sh
node --test ship-01.test.mjs
```

**File** · `ship-01.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (lock, runtime) => ({
  title: lock === 'Matches' && runtime ? 'Proceed with clean install' : 'Stop before build',
  trail: [
    'Checkout',
    runtime ? 'Runtime ready' : 'Wrong runtime',
    lock === 'Matches' ? 'Lock agrees' : 'Check lockfile',
  ],
  code: 'npm ci\nnpm test\nnpm run build',
  note: 'This example shows the npm path. CI should stop on the first failure. A lockfile does not pin the operating system or runtime.',
})

test("SHIP-01. Rebuild from a committed dependency lock", () => {
  const result = evaluate(
    "Matches", // Lock · Matches / Out of date / Missing
    true, // Supported runtime
  )
  assert.equal(result.title, "Proceed with clean install")
  console.log(result)
})

test("SHIP-01 variation · Lock · Matches → Missing", () => {
  const other = evaluate("Missing", true)
  assert.equal(other.title, "Stop before build")
  console.log(other)
})
```

**Apply** · Commit the correct lockfile and document the supported runtime, package manager and required non-secret install settings. Use the package manager’s frozen or clean install in continuous integration. Fail when the manifest and lock disagree. Build and test from a fresh checkout. Review intentional dependency updates separately and confirm that CI leaves tracked files unchanged. Adapt the check to the real implementation. Change a fixture dependency without updating its lock. The clean install must fail. A reviewed matching pair should build in a fresh workspace.

**Recovery** · Restore the last reviewed manifest and lockfile together, then rebuild from a clean workspace. Investigate runtime differences before making further dependency changes.

**Example prompt** · Inspect this project’s package manager, runtime and lockfile. Configure a clean locked install in CI using the existing tooling, then build and test from an isolated checkout. Demonstrate how a lock mismatch fails without silently regenerating files.

[Read rule](../checklists/production-readiness.md#ship-01-rebuild-from-a-committed-dependency-lock) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-01) · [↑ Contents](#contents)

## SHIP-02. Review changes to the dependency tree

<!-- entry: ship-02 -->

**Setup** · Save the local decision example as ship-02.test.mjs in a scratch folder with Node.js 22 or later. A new chart library adds one direct package and six indirect packages, including one that needs a maintainer decision. No live service is contacted.

```sh
node --test ship-02.test.mjs
```

**File** · `ship-02.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (n, result) => ({
  title: result === 'Approved' ? 'Review satisfied' : 'Hold candidate',
  slices: { Direct: 1, Indirect: n },
  metrics: { 'New packages': 1 + n, Review: result },
  note: 'The number of packages describes review scope. The unresolved finding or expired exception determines this sample policy decision.',
})

test("SHIP-02. Review changes to the dependency tree", () => {
  const result = evaluate(
    6, // Indirect packages · 0–12
    "Open finding", // Review · Open finding / Approved / Expired exception
  )
  assert.equal(result.title, "Hold candidate")
  console.log(result)
})

test("SHIP-02 variation · Review · Open finding → Approved", () => {
  const other = evaluate(6, "Approved")
  assert.equal(other.title, "Review satisfied")
  console.log(other)
})
```

**Apply** · Compare the old and new dependency graphs including lockfile changes. Separate runtime dependencies from development tooling. Use the project’s maintained review service to identify actionable advisories, unexpected sources and policy exceptions. Require an owner and review date for accepted exceptions. Test compatible upgrades independently and avoid unreviewed bulk fixes. Adapt the check to the real implementation. Use a synthetic dependency report with a blocking finding. Verify it prevents promotion and that an expired exception cannot make the check pass.

**Recovery** · Hold the candidate release, revert the dependency change as a reviewed unit and rebuild the known-good dependency set while the finding is assessed.

**Example prompt** · Add a dependency-change review for pull requests using the repository’s tooling. Report new direct and transitive dependencies, identify unresolved findings against the existing policy, and test a blocking example and an expired exception. Avoid unrelated upgrades.

[Read rule](../checklists/production-readiness.md#ship-02-review-changes-to-the-dependency-tree) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-02) · [↑ Contents](#contents)

## SHIP-03. Validate configuration before serving traffic

<!-- entry: ship-03 -->

**Setup** · Save the local decision example as ship-03.test.mjs in a scratch folder with Node.js 22 or later. A staging worker has a valid queue address but its destination belongs to the live environment. No live service is contacted.

```sh
node --test ship-03.test.mjs
```

**File** · `ship-03.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (worker, queue, present) => ({
  title: present && worker === queue ? 'Ready for startup' : 'Do not accept traffic',
  check: [
    ['Required setting present', present],
    ['Queue belongs to this environment', worker === queue],
  ],
  metrics: { Worker: worker, Destination: queue },
  note: 'These labels stand in for validated configuration. Error messages should name the setting without printing credentials.',
})

test("SHIP-03. Validate configuration before serving traffic", () => {
  const result = evaluate(
    "Staging", // Worker · Staging / Live
    "Live", // Queue · Live / Staging
    true, // Required setting present
  )
  assert.equal(result.title, "Do not accept traffic")
  console.log(result)
})

test("SHIP-03 variation · Worker · Staging → Live", () => {
  const other = evaluate("Live", "Live", true)
  assert.equal(other.title, "Ready for startup")
  console.log(other)
})
```

**Apply** · Define required names, types, bounds and permitted destinations for each environment. Separate public build settings from private runtime values. Validate on startup before accepting traffic. Fail with a safe description of the bad setting and keep the actual value out of logs. Exercise missing, malformed and cross-environment cases using dummy values. Test the same configuration path used by production. Adapt the check to the real implementation. A staging worker aimed at the live queue must stay unready. Missing and malformed settings should report the field name only. A correct setup should start.

**Recovery** · Keep the unready instance out of rotation and restore the last validated configuration revision. Confirm environment isolation before admitting traffic.

**Example prompt** · Add startup configuration checks using this stack’s existing validation approach. Verify required settings, allowed ranges and environment-specific destinations before readiness. Include safe diagnostics and local tests with dummy values, without logging secrets or connecting to real services.

[Read rule](../checklists/production-readiness.md#ship-03-validate-configuration-before-serving-traffic) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-03) · [↑ Contents](#contents)

## SHIP-04. Keep frontend assets compatible during deployment

<!-- entry: ship-04 -->

**Setup** · Save the local decision example as ship-04.test.mjs in a scratch folder with Node.js 22 or later. A visitor opens a handbook lesson before a release and expands a previously unopened code example after it. No live service is contacted.

```sh
node --test ship-04.test.mjs
```

**File** · `ship-04.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (old, next) => ({
  title: old && next ? 'Both tabs can load' : 'Release gap detected',
  table: [
    ['Tab', 'Requested asset', 'Result'],
    ['Already open', 'notes-a.js', old ? '200' : 'Missing'],
    ['Fresh', 'notes-b.js', next ? '200' : 'Missing'],
  ],
  note: 'New HTML points at the new bundle. An earlier open tab may still import the previous file on demand.',
})

test("SHIP-04. Keep frontend assets compatible during deployment", () => {
  const result = evaluate(
    false, // Retain old bundle
    true, // New bundle ready
  )
  assert.equal(result.title, "Release gap detected")
  console.log(result)
})

test("SHIP-04 variation · Retain old bundle · off → on", () => {
  const other = evaluate(true, true)
  assert.equal(other.title, "Both tabs can load")
  console.log(other)
})
```

**Apply** · Use content-versioned URLs for immutable assets and configure the entry document to revalidate appropriately. Publish the complete asset set before promoting the new entry page. Keep older assets for the supported session and rollback window. Exercise an old open tab and a fresh tab after deployment. Offer a safe reload action that protects unsaved work if a chunk is unavailable. Adapt the check to the real implementation. A fresh tab must request the new asset successfully. A supported old tab should still load its earlier section. A missing asset must yield a clear recovery path.

**Recovery** · Restore the last complete entry document with its matching asset set. Recover missing versioned files and verify both session types before retiring older assets.

**Example prompt** · Inspect this frontend’s asset naming, entry-page caching and deployment order. Keep content-addressed bundles available across the supported rollout window, test a lazy import in an old tab and a new tab, and add recovery that avoids reload loops and preserves drafts.

[Read rule](../checklists/production-readiness.md#ship-04-keep-frontend-assets-compatible-during-deployment) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-04) · [↑ Contents](#contents)

## SHIP-05. Identify the running release

<!-- entry: ship-05 -->

**Setup** · Save the local decision example as ship-05.test.mjs in a scratch folder with Node.js 22 or later. GitHub Pages lists the expected version and script in version.json. The reader shows the same version but loads a different script. No live service is contacted.

```sh
node --test ship-05.test.mjs
```

**File** · `ship-05.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (metadata, reader) => {
  const row = (source, state) => [
    source,
    state === 'Older' ? '1.0.0' : '1.0.3',
    state === 'Current' ? 'app-b.js' : state === 'Older' ? 'app-a.js' : 'app-c.js',
  ]
  const expected = row('Build', 'Current')
  const observed = [row('version.json', metadata), row('Reader', reader)]
  const matches = observed.every(
    ([, version, script]) => version === expected[1] && script === expected[2],
  )
  return {
    title: matches ? 'Release verified' : 'Build mismatch',
    table: [['Source', 'Version', 'Script'], expected, ...observed],
    note: 'These sample filenames stand in for hashed entry scripts. Two builds can share a version and still serve different files.',
  }
}

test("SHIP-05. Identify the running release", () => {
  const result = evaluate(
    "Current", // version.json · Current / Older / Wrong asset
    "Wrong asset", // Reader · Wrong asset / Older / Current
  )
  assert.equal(result.title, "Build mismatch")
  console.log(result)
})

test("SHIP-05 variation · Reader · Wrong asset → Current", () => {
  const other = evaluate("Current", "Current")
  assert.equal(other.title, "Release verified")
  console.log(other)
})
```

**Apply** · Choose one version source and attach a non-sensitive build identifier during packaging. Record the matching source revision and release notes. Expose safe release metadata in the app and deployment evidence. Avoid private repository details or environment values in public metadata. After deployment, open a feature in a fresh tab. Check the visible version and the files the browser loads against the build output. Allow for cached responses in older tabs. Adapt the check to the real implementation. Compare the version and entry script in version.json with the build and the open reader. Keep the version unchanged and swap the script in a test fixture. The check should catch the mismatch.

**Recovery** · Pause promotion on disagreement. Identify the previous verified artifact and restore or republish that complete artifact according to the deployment process.

**Example prompt** · Add versioning to this project using its existing package metadata as the source of truth. Include a safe build identifier, a visible version and a changelog. After deployment, compare the published metadata and the files the browser loads with the expected build. Add a test for identical version labels serving different assets.

[Read rule](../checklists/production-readiness.md#ship-05-identify-the-running-release) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-05) · [↑ Contents](#contents)

## SHIP-06. Roll out high-impact changes gradually

<!-- entry: ship-06 -->

**Setup** · Save the local decision example as ship-06.test.mjs in a scratch folder with Node.js 22 or later. A document converter tries a new renderer in one cohort. The team compares unsuccessful conversions with its usual one percent baseline. No live service is contacted.

```sh
node --test ship-06.test.mjs
```

**File** · `ship-06.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (n, f) => {
  const pct = (f / n) * 100
  return {
    title: pct > 3 ? 'Stop expansion' : n < 100 ? 'Wait for more evidence' : 'Eligible for review',
    bars: { Baseline: 1, Candidate: +pct.toFixed(2), 'Illustrative stop line': 3 },
    unit: '%',
    metrics: { Attempts: n, Failures: f },
    note: 'This toy gate stops above 3% and waits below 100 attempts. Real limits need an appropriate time window and uncertainty analysis.',
  }
}

test("SHIP-06. Roll out high-impact changes gradually", () => {
  const result = evaluate(
    200, // Requests · 20–500
    8, // Failures · 0–20
  )
  assert.equal(result.title, "Stop expansion")
  console.log(result)
})

test("SHIP-06 variation · Failures · 8 → 3", () => {
  const other = evaluate(200, 3)
  assert.equal(other.title, "Eligible for review")
  console.log(other)
})
```

**Apply** · Choose a representative cohort, a stable baseline, the main user outcome and explicit safety limits. Decide the minimum sample and review window first. Release the same candidate artifact to a small share and compare failures, latency and task outcomes against the baseline. Pause when evidence is insufficient, stop on a material regression and widen only after an explicit review. Adapt the check to the real implementation. Test a high failure rate, a small sample and a clean result. Each should lead to a different decision. Confirm an operator can halt the rollout.

**Recovery** · Stop expansion and route the sample cohort back to the known-good artifact. Check failure rates and reconcile any incomplete tasks before retrying.

**Example prompt** · Assess whether this deployment supports a staged rollout. If justified, propose a limited cohort, comparable baseline, minimum evidence and stop criteria for a critical user outcome. Provide an isolated decision test and the exact pause and recovery procedure. Do not change live traffic.

[Read rule](../checklists/production-readiness.md#ship-06-roll-out-high-impact-changes-gradually) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-06) · [↑ Contents](#contents)

## SHIP-07. Retire temporary feature flags

<!-- entry: ship-07 -->

**Setup** · Save the local decision example as ship-07.test.mjs in a scratch folder with Node.js 22 or later. A calendar redesign is fully released, but an old tablet still depends on the legacy view. No live service is contacted.

```sh
node --test ship-07.test.mjs
```

**File** · `ship-07.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (due, clients, rollback) => ({
  title: !due
    ? 'Keep scheduled review'
    : clients || rollback
      ? 'Retain both paths'
      : 'Review flag removal',
  check: [
    ['Review date reached', due],
    ['Dependent clients retired', !clients],
    ['Fallback no longer required', !rollback],
  ],
  note: 'A due date prompts a review. It never deletes the flag automatically.',
})

test("SHIP-07. Retire temporary feature flags", () => {
  const result = evaluate(
    true, // Review due
    true, // Old clients
    false, // Rollback still needed
  )
  assert.equal(result.title, "Retain both paths")
  console.log(result)
})

test("SHIP-07 variation · Old clients · on → off", () => {
  const other = evaluate(true, false, false)
  assert.equal(other.title, "Review flag removal")
  console.log(other)
})
```

**Apply** · Record the flag’s purpose, safe default, owner and review date. Distinguish release toggles from permanent operational controls. Test enabled, disabled and configuration-unavailable behaviour. Monitor which paths are actually used and whether old clients still rely on them. After rollout and rollback windows close, review dependencies and remove obsolete branches, tests and configuration in a safe order. Adapt the check to the real implementation. Exercise the unavailable flag service, both variants and an old client. The cleanup must remain blocked until dependencies and the rollback window are clear.

**Recovery** · Keep the flag definition and supported fallback until all dependent versions have retired. Restore the last compatible configuration if evaluation fails.

**Example prompt** · Inventory temporary feature flags in the affected feature. Add ownership, review dates and explicit fallback behaviour. Test both paths and missing configuration. For expired flags propose a separate cleanup plan that accounts for older clients and recovery needs.

[Read rule](../checklists/production-readiness.md#ship-07-retire-temporary-feature-flags) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-07) · [↑ Contents](#contents)

## SHIP-08. Test core journeys with a keyboard

<!-- entry: ship-08 -->

**Setup** · Save the local decision example as ship-08.test.mjs in a scratch folder with Node.js 22 or later. A reader opens search, chooses a lesson, expands an example and closes it to resume reading. No live service is contacted.

```sh
node --test ship-08.test.mjs
```

**File** · `ship-08.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (broken) => {
  const all = ['Open search', 'Choose lesson', 'Read example', 'Focus return'],
    i = all.indexOf(broken)
  return {
    title: i < 0 ? 'Journey completed' : 'Blocked at ' + broken,
    log: all.slice(0, i < 0 ? 4 : i + 1).map((s, j) => s + (j === i ? ' · failed' : ' · passed')),
    note:
      i < 0
        ? 'Also check visual focus and assistive technology manually.'
        : 'The journey stops at the first failed action. Test the whole sequence again after repair.',
  }
}

test("SHIP-08. Test core journeys with a keyboard", () => {
  const result = evaluate(
    "Focus return", // Failure · Focus return / Open search / Choose lesson / No failure
  )
  assert.equal(result.title, "Blocked at Focus return")
  console.log(result)
})

test("SHIP-08 variation · Failure · Focus return → No failure", () => {
  const other = evaluate("No failure")
  assert.equal(other.title, "Journey completed")
  console.log(other)
})
```

**Apply** · List the critical path from entry to completion and recovery. Include dialogs, menus, form errors and any custom controls. Use Tab, Shift plus Tab and the appropriate activation keys. Check visible focus, sensible order and escape routes without requiring a pointer. Automate the repeatable keyboard sequence and manually check that focus is visible and announced in the intended context. Adapt the check to the real implementation. Complete the task without pointer input. Closing the expanded view must return focus to its trigger and the next Tab must continue in a sensible order.

**Recovery** · Revert the interaction that blocks keyboard access or restore the accessible path. Keep the regression test and verify the full journey again before promotion.

**Example prompt** · Test a core user journey in this app using only the keyboard. Repair unreachable actions, lost or hidden focus and dialogs without a keyboard exit using native controls where possible. Add a browser regression test and list the remaining manual accessibility checks.

[Read rule](../checklists/production-readiness.md#ship-08-test-core-journeys-with-a-keyboard) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-08) · [↑ Contents](#contents)
