[All starters](README.md) · [Checklist](../checklists/production-readiness.md)

# Production Rules · Data Integrity and Safe Changes

## Contents

[DATA-01](#data-01-commit-dependent-writes-together) · [DATA-02](#data-02-enforce-uniqueness-in-the-database) · [DATA-03](#data-03-reject-overwrites-based-on-stale-edits) · [DATA-04](#data-04-roll-out-schema-changes-in-compatible-stages) · [DATA-05](#data-05-reconcile-imported-data-before-publishing) · [DATA-06](#data-06-store-timestamps-with-a-clear-time-basis) · [DATA-07](#data-07-keep-exact-quantities-and-units-through-calculations) · [DATA-08](#data-08-apply-an-explicit-retention-schedule)

Each test demonstrates one decision with fictional data. Passing a model test does not establish that an application satisfies the rule. Verify the real integration separately.

## DATA-01. Commit dependent writes together

<!-- entry: data-01 -->

**Setup** · Save the local decision example as data-01.test.mjs in a scratch folder with Node.js 22 or later. A repair shop takes one lens from stock and attaches it to a work order. No live service is contacted.

```sh
node --test data-01.test.mjs
```

**File** · `data-01.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (atomic, fail) => {
  const stock = fail && atomic ? 10 : 9,
    job = fail ? 0 : 1
  return {
    title: fail
      ? atomic
        ? 'Both writes rolled back'
        : 'One lens unaccounted for'
      : 'Work order committed',
    slices: { Stock: stock, Assigned: job, Unaccounted: 10 - stock - job },
    log: [
      'Start with ten',
      'Remove one from shelf',
      fail ? 'Assignment failed' : 'Attach lens to order',
      fail && atomic ? 'Restore shelf count' : 'Keep final count',
    ],
    note: 'Stock plus assigned should always equal ten. Here the total is ' + (stock + job) + '.',
  }
}

test("DATA-01. Commit dependent writes together", () => {
  const result = evaluate(
    true, // Transaction
    true, // Assignment fails
  )
  assert.equal(result.title, "Both writes rolled back")
  console.log(result)
})

test("DATA-01 variation · Transaction · on → off", () => {
  const other = evaluate(false, true)
  assert.equal(other.title, "One lens unaccounted for")
  console.log(other)
})
```

**Apply** · Name the records that must agree and document the condition that should always hold. Make the dependent writes through the same transaction and connection. Check that each expected row changed. Abort on a missing row or failed write. Defer external side effects until a successful commit or use an outbox. Adapt the check to the real implementation. Force the assignment to fail in an isolated test. Stock and work order must both stay unchanged. On success their combined total must be ten.

**Recovery** · Roll back the transaction. If prior partial records exist, pause the affected workflow and reconcile them against confirmed orders before resuming.

**Example prompt** · Find a multi-write operation in this app and make its database changes atomic using the existing transaction API. Include a test that fails the second write and proves the first was rolled back. Explain separately how you handle external side effects.

[Read rule](../checklists/production-readiness.md#data-01-commit-dependent-writes-together) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-01) · [↑ Contents](#contents)

## DATA-02. Enforce uniqueness in the database

<!-- entry: data-02 -->

**Setup** · Save the local decision example as data-02.test.mjs in a scratch folder with Node.js 22 or later. A campus reserves one locker per building and locker number. Two requests try to claim the same number. No live service is contacted.

```sh
node --test data-02.test.mjs
```

**File** · `data-02.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (same, unique) => {
  const conflict = same && unique
  return {
    title: conflict
      ? 'Second claim conflicts'
      : same
        ? 'Duplicate reservation'
        : 'Both lockers reserved',
    table: [
      ['Claim', 'Key', 'Result'],
      ['A', 'West / 12', 'Created'],
      ['B', (same ? 'West' : 'East') + ' / 12', conflict ? 'Conflict' : 'Created'],
    ],
    code: 'UNIQUE (building_id, locker_number)',
    note: 'Both callers checked before either write. The storage rule makes the final decision.',
  }
}

test("DATA-02. Enforce uniqueness in the database", () => {
  const result = evaluate(
    true, // Same building
    true, // Constraint
  )
  assert.equal(result.title, "Second claim conflicts")
  console.log(result)
})

test("DATA-02 variation · Constraint · on → off", () => {
  const other = evaluate(true, false)
  assert.equal(other.title, "Duplicate reservation")
  console.log(other)
})
```

**Apply** · Define the precise key including workspace scope, normalisation and how missing values are handled. Check for existing duplicates and resolve them with the owner before adding a reviewed uniqueness constraint. Handle a conflict as a known application outcome and test simultaneous submissions over separate connections. Adapt the check to the real implementation. Run two concurrent claims for the same locker. One wins, one gets a clear conflict and a locker with the same number in another building remains independent.

**Recovery** · Stop new conflicting writes and review duplicates before proceeding. Keep the constraint in place while reverting application handling if needed.

**Example prompt** · Identify the true uniqueness key for a contested resource in this project. Audit existing duplicates with a read-only query, propose a safe migration, handle conflicts and add a concurrent insert test. Preserve separate tenant scopes and document blank-value behaviour.

[Read rule](../checklists/production-readiness.md#data-02-enforce-uniqueness-in-the-database) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-02) · [↑ Contents](#contents)

## DATA-03. Reject overwrites based on stale edits

<!-- entry: data-03 -->

**Setup** · Save the local decision example as data-03.test.mjs in a scratch folder with Node.js 22 or later. An inventory editor opens revision 4 while a teammate corrects the shelf location to revision 5. No live service is contacted.

```sh
node --test data-03.test.mjs
```

**File** · `data-03.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (live, draft) => {
  const same = live === draft
  return {
    title: same ? '200 · saved' : '412 · precondition failed',
    code: 'If-Match: "rev-' + draft + '"',
    metrics: { 'Server revision': live, 'After request': same ? live + 1 : live },
    note: same
      ? 'The atomic comparison matched. The update advances one revision.'
      : 'The server version stays intact. Reload the current copy and offer a merge.',
  }
}

test("DATA-03. Reject overwrites based on stale edits", () => {
  const result = evaluate(
    5, // Live revision · 4–8
    4, // Draft revision · 4–8
  )
  assert.equal(result.title, "412 · precondition failed")
  console.log(result)
})

test("DATA-03 variation · Draft revision · 4 → 5", () => {
  const other = evaluate(5, 5)
  assert.equal(other.title, "200 · saved")
  console.log(other)
})
```

**Apply** · Return a strong entity tag or a record revision when loading the editable resource. Require that revision for the write. Compare and update in one atomic operation so another write cannot slip through. On a mismatch retain the draft, show the newer result and require an explicit resolution before retrying. Adapt the check to the real implementation. Submit the old revision after the newer save. Expect no overwritten values and a conflict path. A matching revision should save and advance the version.

**Recovery** · Keep the latest confirmed version and the unsaved draft. If the editor cannot merge, switch to read-only mode until the versions can be reconciled.

**Example prompt** · Implement optimistic concurrency for an editable record. Use the project’s version field or a strong ETag with If-Match. Prevent stale and missing preconditions from silently overwriting data. Preserve the draft and add tests with two independent editors.

[Read rule](../checklists/production-readiness.md#data-03-reject-overwrites-based-on-stale-edits) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-03) · [↑ Contents](#contents)

## DATA-04. Roll out schema changes in compatible stages

<!-- entry: data-04 -->

**Setup** · Save the local decision example as data-04.test.mjs in a scratch folder with Node.js 22 or later. A dispatch app replaces a single address label with structured pickup details while older scanner apps are still active. No live service is contacted.

```sh
node --test data-04.test.mjs
```

**File** · `data-04.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (pct, old, closed) => ({
  title: pct === 100 && !old && closed ? 'Ready for removal review' : 'Keep the old field',
  check: [
    ['All rows migrated', pct === 100],
    ['Old readers retired', !old],
    ['Rollback window closed', closed],
  ],
  trail: ['Add', 'Write both', 'Backfill ' + pct + '%', 'Switch', 'Retire'],
  note: 'A complete backfill alone cannot prove old clients have stopped reading the old field.',
})

test("DATA-04. Roll out schema changes in compatible stages", () => {
  const result = evaluate(
    90, // Coverage · 0–100%
    true, // Old readers active
    false, // Rollback window closed
  )
  assert.equal(result.title, "Keep the old field")
  console.log(result)
})

test("DATA-04 variation · Coverage · 90% → 100% / Old readers active · on → off / Rollback window closed · off → on", () => {
  const other = evaluate(100, false, true)
  assert.equal(other.title, "Ready for removal review")
  console.log(other)
})
```

**Apply** · Introduce the replacement field without removing the old one and deploy compatible writers first. Backfill historical rows in bounded batches, reconcile differences and switch readers after the coverage check passes. Wait until old readers and the agreed rollback window are gone. Review the final removal as a separate release. Adapt the check to the real implementation. Exercise both application versions on a staging database. Stop the backfill midway and verify that it resumes without losing changes. Block removal until the old readers retire.

**Recovery** · Keep both representations. Route reads back to the known compatible field while reconciling any divergence, then resume the reviewed backfill.

**Example prompt** · Plan an expand-and-contract migration for the schema change in this repository. Provide separate compatible patches, a restartable backfill, validation queries and a rollback window. Keep destructive cleanup separate and do not execute it.

[Read rule](../checklists/production-readiness.md#data-04-roll-out-schema-changes-in-compatible-stages) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-04) · [↑ Contents](#contents)

## DATA-05. Reconcile imported data before publishing

<!-- entry: data-05 -->

**Setup** · Save the local decision example as data-05.test.mjs in a scratch folder with Node.js 22 or later. A catalogue imports four editions. A duplicate edition slips in where a different title should have appeared. No live service is contacted.

```sh
node --test data-05.test.mjs
```

**File** · `data-05.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (kind) => {
  const ids = kind === 'Duplicate' ? ['A', 'B', 'B', 'D'] : ['A', 'B', 'C', 'D'],
    quantity = kind === 'Wrong total' ? 21 : 20
  return {
    title: kind === 'Clean' ? 'Batch passes' : 'Hold for review',
    tokens: ids,
    table: [
      ['Measure', 'Expected', 'Imported'],
      ['Rows', 4, ids.length],
      ['Unique editions', 4, new Set(ids).size],
      ['Copies', 20, quantity],
    ],
    note:
      kind === 'Duplicate'
        ? 'Edition C is missing and B appears twice. Count alone would miss this.'
        : 'The edition set and the total number of copies are checked separately.',
  }
}

test("DATA-05. Reconcile imported data before publishing", () => {
  const result = evaluate(
    "Duplicate", // Batch · Duplicate / Wrong total / Clean
  )
  assert.equal(result.title, "Hold for review")
  console.log(result)
})

test("DATA-05 variation · Batch · Duplicate → Clean", () => {
  const other = evaluate("Clean")
  assert.equal(other.title, "Batch passes")
  console.log(other)
})
```

**Apply** · Stage imports under a batch identifier. Record input counts, rejected lines and an expected set of identifiers. Compare missing, duplicated and unexpected keys, then reconcile at least one meaningful total or representative value. Keep a failed batch isolated with a clear report. Promote a validated batch atomically and keep the previous one recoverable. Adapt the check to the real implementation. Test a duplicate, a missing edition and a changed quantity with unchanged row counts. Only a matching batch should be eligible to publish.

**Recovery** · Leave readers on the previous validated batch. Quarantine the mismatched staging data, correct the mapping and rerun validation with the same source snapshot.

**Example prompt** · Add an import validation gate to the existing pipeline. Compare stable keys and a business total, report rejected rows without private values, and keep the live batch untouched on mismatch. Add equal-count failure fixtures and show how to rerun a corrected batch.

[Read rule](../checklists/production-readiness.md#data-05-reconcile-imported-data-before-publishing) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-05) · [↑ Contents](#contents)

## DATA-06. Store timestamps with a clear time basis

<!-- entry: data-06 -->

**Setup** · Save the local decision example as data-06.test.mjs in a scratch folder with Node.js 22 or later. A workshop begins at 00:30 UTC on 2 April and a participant on the west coast sees the evening of 1 April. No live service is contacted.

```sh
node --test data-06.test.mjs
```

**File** · `data-06.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (zone) => {
  const event = new Date('2027-04-02T00:30:00Z')
  return {
    title: 'One instant in ' + zone,
    metrics: {
      UTC: event.toISOString(),
      Displayed: new Intl.DateTimeFormat('en-GB', {
        timeZone: zone,
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(event),
      'Epoch seconds': event.getTime() / 1000,
    },
    note: 'The display date can move across midnight. The epoch seconds stay identical.',
  }
}

test("DATA-06. Store timestamps with a clear time basis", () => {
  const result = evaluate(
    "America/Los_Angeles", // Zone · America/Los_Angeles / Asia/Kolkata / UTC
  )
  assert.equal(result.title, "One instant in America/Los_Angeles")
  console.log(result)
})

test("DATA-06 variation · Zone · America/Los_Angeles → UTC", () => {
  const other = evaluate("UTC")
  assert.equal(other.title, "One instant in UTC")
  console.log(other)
})
```

**Apply** · Classify each field as a calendar date, an instant or a future local schedule. Keep date-only data as dates. Use an explicit offset or UTC for instants. Retain the named zone and wall-clock intent for scheduled work. Define how to handle skipped or repeated times. Test round trips across a date boundary and a daylight-saving transition. Adapt the check to the real implementation. Compare the same instant in two named zones. Its epoch value must stay constant and a separate birthday field must not shift dates.

**Recovery** · Revert the display conversion if dates shift incorrectly. Preserve raw inputs and isolate records of uncertain origin for reconciliation before any migration.

**Example prompt** · Audit timestamp handling in the app. Distinguish date-only fields, exact instants and future local schedules. Normalise instants with the project’s standard time library, handle ambiguous inputs explicitly and add cross-zone round-trip tests without rewriting historical data.

[Read rule](../checklists/production-readiness.md#data-06-store-timestamps-with-a-clear-time-basis) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-06) · [↑ Contents](#contents)

## DATA-07. Keep exact quantities and units through calculations

<!-- entry: data-07 -->

**Setup** · Save the local decision example as data-07.test.mjs in a scratch folder with Node.js 22 or later. A print lab divides a fixed number of credit units among three departments and must allocate every remaining unit. No live service is contacted.

```sh
node --test data-07.test.mjs
```

**File** · `data-07.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (n, k) => {
  const base = Math.floor(n / k),
    extra = n % k,
    rows = Array.from({ length: k }, (_, i) => ['Department ' + (i + 1), base + Number(i < extra)])
  return {
    title: extra + (extra === 1 ? ' remainder unit distributed' : ' remainder units distributed'),
    slices: rows,
    metrics: { Input: n, Allocated: rows.reduce((sum, r) => sum + r[1], 0) },
    note: 'This sample gives one extra unit to the first few departments in a stable order. Choose the appropriate policy for your project.',
  }
}

test("DATA-07. Keep exact quantities and units through calculations", () => {
  const result = evaluate(
    100, // Units · 0–200
    3, // Departments · 2–6
  )
  assert.equal(result.title, "1 remainder unit distributed")
  console.log(result)
})

test("DATA-07 variation · Departments · 3 → 4", () => {
  const other = evaluate(100, 4)
  assert.equal(other.title, "0 remainder units distributed")
  console.log(other)
})
```

**Apply** · Define the unit, allowed precision, rounding direction and where rounding happens. Agree on them across clients and storage. Use integer subunits within safe bounds or an exact decimal library. Reject mixed units unless an explicit conversion is defined. Add fixtures for fractions, negative corrections, large values and reconciliation of the displayed parts to the stored total. Adapt the check to the real implementation. Distribute 100 units among three recipients and check that the shares add to exactly 100. Try a divisible total, zero and more recipients than units.

**Recovery** · Stop finalising any mismatched batch. Retain the original quantities, restore the previous calculation path and compare affected totals before reprocessing.

**Example prompt** · Find where exact quantities are rounded or converted. Implement explicit units and a documented remainder policy with integer subunits or an exact decimal type. Add tests showing that parts recombine to the original total, including a zero and an uneven split.

[Read rule](../checklists/production-readiness.md#data-07-keep-exact-quantities-and-units-through-calculations) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-07) · [↑ Contents](#contents)

## DATA-08. Apply an explicit retention schedule

<!-- entry: data-08 -->

**Setup** · Save the local decision example as data-08.test.mjs in a scratch folder with Node.js 22 or later. A report service keeps temporary exports for 14 days unless a record is on an approved hold. No live service is contacted.

```sh
node --test data-08.test.mjs
```

**File** · `data-08.test.mjs`

```js
import test from 'node:test'
import assert from 'node:assert/strict'

// Pure training model. Replace its inputs and check the actual application in an integration test.
const evaluate = (days, held) => {
  const rows = [
      ['A', 5, false],
      ['B', 14, false],
      ['C', 31, held],
    ],
    eligible = rows.filter(([, age, hold]) => !hold && age >= days)
  return {
    title: 'Dry run · ' + eligible.length + ' eligible',
    table: [
      ['Report', 'Age', 'Decision'],
      ...rows.map(([id, age, hold]) => [
        id,
        age + ' days',
        hold ? 'Hold' : age >= days ? 'Review expiry' : 'Keep',
      ]),
    ],
    note: 'No files are changed. A hold takes priority over the sample ' + days + ' day threshold.',
  }
}

test("DATA-08. Apply an explicit retention schedule", () => {
  const result = evaluate(
    14, // Keep days · 7–30
    true, // Protect report C
  )
  assert.equal(result.title, "Dry run · 1 eligible")
  console.log(result)
})

test("DATA-08 variation · Protect report C · on → off", () => {
  const other = evaluate(14, false)
  assert.equal(other.title, "Dry run · 2 eligible")
  console.log(other)
})
```

**Apply** · Inventory the primary copy, replicas, derived files and backup handling. Agree on retention, exceptions and ownership for each class. Implement expiry using a managed lifecycle rule or bounded job with a preview mode and an explicit hold check. Verify the candidate list on synthetic records before any approved deletion and monitor overdue data without logging content. Adapt the check to the real implementation. Preview a new file, an expired file, an exact-boundary file and a held file. Confirm only eligible examples appear in the candidate list and nothing is removed during a preview.

**Recovery** · Disable the expiry job if the candidate set is unexpected. Preserve the audit record, review holds and follow the established recovery process for affected copies.

**Example prompt** · Create a dry-run retention report for temporary data in this project. Use a configurable age and explicit hold exclusions. Account for derived copies and backup expiry. Include boundary tests and a review checklist. Do not delete real records or enable live expiry.

[Read rule](../checklists/production-readiness.md#data-08-apply-an-explicit-retention-schedule) · [Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-08) · [↑ Contents](#contents)
