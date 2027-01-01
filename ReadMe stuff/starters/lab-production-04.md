[All examples](README.md) · [Chapter](../guides/lab-production.md)

# Recovery exercises

## Contents

[Testing a recovery time objective](#testing-a-recovery-time-objective) · [Testing a recovery point objective](#testing-a-recovery-point-objective) · [Verifying restored data beyond row counts](#verifying-restored-data-beyond-row-counts) · [Separating a restore rehearsal from live integrations](#separating-a-restore-rehearsal-from-live-integrations) · [Estimating recovery transfer time](#estimating-recovery-transfer-time) · [Ordering recovery by dependencies](#ordering-recovery-by-dependencies) · [Checking replica freshness before a recovery decision](#checking-replica-freshness-before-a-recovery-decision) · [Proving a rollback with a user journey](#proving-a-rollback-with-a-user-journey)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Testing a recovery time objective

<!-- entry: testing-a-recovery-time-objective -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node testing-a-recovery-time-objective.mjs
```

**File** · `testing-a-recovery-time-objective.mjs`

```js
// Testing a recovery time objective
const preview = (r, v) => {
  const elapsed = 10 + r + v
  return {
    title: elapsed + ' min · ' + (elapsed <= 45 ? 'within target' : 'target exceeded'),
    slices: { Detection: 5, Restore: r, Reconnect: 5, Validation: v },
    unit: ' min',
    metrics: { Target: '45 min', 'Time margin': 45 - elapsed + ' min' },
    note: 'This rehearsal uses sequential phases and a service-level end condition. Database restore time alone would miss the surrounding work.',
  }
}

const result = preview(
  25, // Restore · 10–60min
  10, // Validation · 5–20min
)
console.log(result)
```

**Apply** · Adjust restore duration and validation time. See which part makes the target slip. Define the starting event and the end-to-end success check before a controlled rehearsal. Record detection, restore, reconnection and validation intervals separately.

[Lesson](../guides/lab-production.md#testing-a-recovery-time-objective) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-a-recovery-time-objective) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-a-recovery-time-objective/SKILL.md) · [↑ Contents](#contents)

## Testing a recovery point objective

<!-- entry: testing-a-recovery-point-objective -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node testing-a-recovery-point-objective.mjs
```

**File** · `testing-a-recovery-point-objective.mjs`

```js
// Testing a recovery point objective
const preview = (latest) => ({
  title: (latest ? 5 : 30) + ' minute recovery gap',
  trail: [latest ? '11:55 verified' : '11:30 verified', '12:00 interruption'],
  check: [['Within ten-minute objective', latest]],
  note: 'The rehearsal assumes no log replay. A time window describes potential exposure, while the actual number of missing records depends on writes in that period.',
})

const result = preview(
  true, // Latest copy verified
)
console.log(result)
```

**Apply** · Mark the latest copy usable or unavailable and inspect the resulting time gap. Confirm the latest consistent recoverable timestamp using a known test marker. Compare its age with the permitted recovery point and account for any replay logs.

[Lesson](../guides/lab-production.md#testing-a-recovery-point-objective) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-a-recovery-point-objective) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-a-recovery-point-objective/SKILL.md) · [↑ Contents](#contents)

## Verifying restored data beyond row counts

<!-- entry: verifying-restored-data-beyond-row-counts -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node verifying-restored-data-beyond-row-counts.mjs
```

**File** · `verifying-restored-data-beyond-row-counts.mjs`

```js
// Verifying restored data beyond row counts
const preview = (v) => {
  const loans = [
      ['A', 7],
      ['B', 14],
      [v === 'Broken link' ? 'Z' : 'C', v === 'Changed duration' ? 9 : 7],
    ],
    total = loans.reduce((s, x) => s + x[1], 0)
  return {
    title: v === 'Clean' ? 'Fixture checks agree' : 'Restore needs review',
    table: [['Book ID', 'Days'], ...loans],
    check: [
      ['Three loan records', loans.length === 3],
      ['All books exist', loans.every(([x]) => ['A', 'B', 'C'].includes(x))],
      ['Expected 28 days', total === 28],
    ],
    note: 'The fixture has only books A, B and C. In a real drill, include checks that exercise the application’s own read path.',
  }
}

const result = preview(
  "Clean", // Recovered data · Clean / Broken link / Changed duration
)
console.log(result)
```

**Apply** · Choose a defect and inspect the checks that detect it despite a matching row count. Use a known isolated dataset with stable identifiers and expected totals. Verify relationships, read a sample through the application and compare meaningful aggregates.

[Lesson](../guides/lab-production.md#verifying-restored-data-beyond-row-counts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/verifying-restored-data-beyond-row-counts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/verifying-restored-data-beyond-row-counts/SKILL.md) · [↑ Contents](#contents)

## Separating a restore rehearsal from live integrations

<!-- entry: separating-a-restore-rehearsal-from-live-integrations -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-a-restore-rehearsal-from-live-integrations.mjs
```

**File** · `separating-a-restore-rehearsal-from-live-integrations.mjs`

```js
// Separating a restore rehearsal from live integrations
const preview = (d, blocked) => {
  const ok = d === 'Local capture' && blocked
  return {
    title: ok ? 'Ready for sandbox rehearsal' : 'Keep rehearsal paused',
    check: [
      ['Local capture selected', d === 'Local capture'],
      ['Live destinations blocked', blocked],
    ],
    trail: ['12 synthetic reminders', ok ? 'Isolated capture' : 'No execution'],
    note: 'The preview never sends messages. Verify all external integrations, including callbacks and scheduled jobs, before a real drill.',
  }
}

const result = preview(
  "Unverified", // Destination · Unverified / Local capture
  true, // Outbound isolation confirmed
)
console.log(result)
```

**Apply** · Select an isolated capture destination or an unverified connection. Inspect whether rehearsal is allowed. Use an isolated environment, substitute local capture tools, disable unneeded workers and verify outbound restrictions before opening the restored application.

[Lesson](../guides/lab-production.md#separating-a-restore-rehearsal-from-live-integrations) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-a-restore-rehearsal-from-live-integrations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-a-restore-rehearsal-from-live-integrations/SKILL.md) · [↑ Contents](#contents)

## Estimating recovery transfer time

<!-- entry: estimating-recovery-transfer-time -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-recovery-transfer-time.mjs
```

**File** · `estimating-recovery-transfer-time.mjs`

```js
// Estimating recovery transfer time
const preview = (net) => {
  const rate = Math.min(200, net, 150)
  return {
    title: (1000 / rate).toFixed(1) + ' min minimum transfer time',
    bars: { Read: 200, Network: net, Write: 150 },
    unit: ' MB/s',
    code: '60,000 MB / ' + rate + ' MB/s = ' + (60000 / rate).toFixed(1) + ' s',
    note: 'The model assumes overlapping pipeline stages and decimal megabytes. Decompression, startup and integrity checks take additional time.',
  }
}

const result = preview(
  100, // Network · 25–300MB/s
)
console.log(result)
```

**Apply** · Change the network speed past the destination rate and inspect the time estimate. Use consistent units and measured sustained rates. Estimate transfer time from the slowest pipeline stage, then add measured startup and verification time.

[Lesson](../guides/lab-production.md#estimating-recovery-transfer-time) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-recovery-transfer-time) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-recovery-transfer-time/SKILL.md) · [↑ Contents](#contents)

## Ordering recovery by dependencies

<!-- entry: ordering-recovery-by-dependencies -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node ordering-recovery-by-dependencies.mjs
```

**File** · `ordering-recovery-by-dependencies.mjs`

```js
// Ordering recovery by dependencies
const preview = (db, api, opt) => ({
  title: !db
    ? 'Restore the catalogue first'
    : !api
      ? 'Restore the API next'
      : 'Verify a complete book lookup',
  trail: [
    'Catalogue ' + (db ? 'ready' : 'down'),
    'API ' + (api ? 'ready' : 'down'),
    db && api ? 'Read book' : 'Blocked',
  ],
  metrics: { Suggestions: opt ? 'Available' : 'Degraded' },
  note: 'This archive has an independent suggestions panel. Recovery still needs a successful representative lookup through the full required path.',
})

const result = preview(
  false, // Database ready
  true, // API ready
  false, // Suggestions ready
)
console.log(result)
```

**Apply** · Change which services are available and inspect the first action needed to restore reading. Draw the dependencies for a critical journey. Mark required and optional nodes and use a functional check at each stage before declaring recovery.

[Lesson](../guides/lab-production.md#ordering-recovery-by-dependencies) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ordering-recovery-by-dependencies) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ordering-recovery-by-dependencies/SKILL.md) · [↑ Contents](#contents)

## Checking replica freshness before a recovery decision

<!-- entry: checking-replica-freshness-before-a-recovery-decision -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-replica-freshness-before-a-recovery-decision.mjs
```

**File** · `checking-replica-freshness-before-a-recovery-decision.mjs`

```js
// Checking replica freshness before a recovery decision
const preview = (n, same) => ({
  title: !same
    ? 'Positions cannot be compared'
    : n === 500
      ? 'Marker 500 confirmed'
      : 500 - n + ' events unconfirmed',
  table: [
    ['Stream', 'Last known marker'],
    ['Original', 500],
    ['Recovery copy', n],
  ],
  check: [
    ['Comparable history', same],
    ['Expected marker present', same && n === 500],
  ],
  note: 'Only this gap-free event sequence supports subtraction as a count. Database log positions often measure something else, and a marker alone never authorises promotion.',
})

const result = preview(
  493, // Confirmed sequence · 480–500
  true, // Same history
)
console.log(result)
```

**Apply** · Move the confirmed position and mark whether the copy shares the same history. Use comparable replication positions from the same history and trusted service-specific health checks. Investigate any missing writes before considering a traffic change.

[Lesson](../guides/lab-production.md#checking-replica-freshness-before-a-recovery-decision) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-replica-freshness-before-a-recovery-decision) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-replica-freshness-before-a-recovery-decision/SKILL.md) · [↑ Contents](#contents)

## Proving a rollback with a user journey

<!-- entry: proving-a-rollback-with-a-user-journey -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node proving-a-rollback-with-a-user-journey.mjs
```

**File** · `proving-a-rollback-with-a-user-journey.mjs`

```js
// Proving a rollback with a user journey
const preview = (version, format) => {
  const prev = version === 'Previous',
    opens = !prev || format === 'Version 1'
  return {
    title:
      prev && opens
        ? 'Rollback verified on this fixture'
        : !prev
          ? 'Earlier version not running'
          : 'Reader cannot open the document',
    check: [
      ['Expected release active', prev],
      ['Book opens', opens],
    ],
    trail: [version + ' reader', format, opens ? 'Text visible' : 'Unsupported format'],
    note: 'This example never rewrites stored data. Incompatibility calls for the reviewed recovery plan, which may require a forward fix.',
  }
}

const result = preview(
  "Previous", // Running version · Previous / Current
  "Version 2", // Document format · Version 2 / Version 1
)
console.log(result)
```

**Apply** · Choose the revision and document format. Check whether the previous reader actually opens the book. Rehearse in isolation with compatible sample data. Verify the running revision, its supported data format and the end-to-end result, and record a recovery alternative for incompatible changes.

[Lesson](../guides/lab-production.md#proving-a-rollback-with-a-user-journey) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/proving-a-rollback-with-a-user-journey) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/proving-a-rollback-with-a-user-journey/SKILL.md) · [↑ Contents](#contents)
