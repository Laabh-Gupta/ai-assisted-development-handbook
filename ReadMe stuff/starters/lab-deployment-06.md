[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# CI job design

## Contents

[Expanding a CI build matrix](#expanding-a-ci-build-matrix) · [Finding the critical path in a build](#finding-the-critical-path-in-a-build) · [Designing dependency cache keys](#designing-dependency-cache-keys) · [Passing build artifacts between jobs](#passing-build-artifacts-between-jobs) · [Scoping cancellation to one branch](#scoping-cancellation-to-one-branch) · [Managing fail-fast behaviour in test matrices](#managing-fail-fast-behaviour-in-test-matrices) · [Propagating a job output into a later decision](#propagating-a-job-output-into-a-later-decision) · [Bounding job time for a stalled check](#bounding-job-time-for-a-stalled-check)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Expanding a CI build matrix

<!-- entry: expanding-a-ci-build-matrix -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node expanding-a-ci-build-matrix.mjs
```

**File** · `expanding-a-ci-build-matrix.mjs`

```js
// Expanding a CI build matrix
const preview = (mac, skip) => {
  const rows = ['Linux', 'Windows', ...(mac ? ['macOS'] : [])]
    .flatMap((os) => ['Previous', 'Current'].map((v) => [os, v]))
    .filter(([os, v]) => !(skip && os === 'Windows' && v === 'Previous'))
  return {
    title: rows.length + ' test jobs',
    table: [['Platform', 'Runtime'], ...rows],
    note: 'The runtime versions are illustrative support lines. Coverage changes whenever a combination is excluded.',
  }
}

const result = preview(
  false, // Include macOS
  false, // Exclude older Windows pair
)
console.log(result)
```

**Apply** · Add the third platform and exclude a single documented pair. Define each dimension once and exclude only documented unsupported combinations. Check the expanded job names against the project’s support policy.

[Lesson](../guides/lab-deployment.md#expanding-a-ci-build-matrix) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expanding-a-ci-build-matrix) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/expanding-a-ci-build-matrix/SKILL.md) · [↑ Contents](#contents)

## Finding the critical path in a build

<!-- entry: finding-the-critical-path-in-a-build -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node finding-the-critical-path-in-a-build.mjs
```

**File** · `finding-the-critical-path-in-a-build.mjs`

```js
// Finding the critical path in a build
const preview = (b, p) => ({
  title: 4 + (p ? Math.max(4, b) : 4 + b) + ' minutes to report',
  table: [
    ['Job', 'Start', 'End'],
    ['Build', 0, 3],
    ['Unit', 3, 7],
    ['Browser', p ? 3 : 7, (p ? 3 : 7) + b],
    ['Report', 3 + (p ? Math.max(4, b) : 4 + b), 4 + (p ? Math.max(4, b) : 4 + b)],
  ],
  metrics: { 'Runner minutes': 8 + b },
  note: 'The two suites are independent after the build. This ideal schedule assumes enough runners and no queue time.',
})

const result = preview(
  6, // Browser minutes · 2–10
  true, // Run in parallel
)
console.log(result)
```

**Apply** · Change the browser test duration and choose sequential or parallel checks. Sketch the job graph using explicit needs edges. Compare the longest path with actual timings and account for queue and startup delays separately.

[Lesson](../guides/lab-deployment.md#finding-the-critical-path-in-a-build) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-the-critical-path-in-a-build) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-the-critical-path-in-a-build/SKILL.md) · [↑ Contents](#contents)

## Designing dependency cache keys

<!-- entry: designing-dependency-cache-keys -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node designing-dependency-cache-keys.mjs
```

**File** · `designing-dependency-cache-keys.mjs`

```js
// Designing dependency cache keys
const preview = (r, os, v) => {
  const key = os + '-' + v + '-lock' + r
  return {
    title: key === 'Linux-A-lock7' ? 'Exact cache hit' : 'Exact key missed',
    before: 'Linux-A-lock7',
    after: key,
    steps: [
      key === 'Linux-A-lock7' ? 'Restore package data' : 'Start with empty data',
      'Run the locked installation',
      'Verify the build',
    ],
    note: 'This illustration omits fallback keys. A restored cache should only make rebuilding faster.',
  }
}

const result = preview(
  "7", // Lock revision · 7 / 8
  "Linux", // Runner · Linux / Windows
  "A", // Runtime · A / B
)
console.log(result)
```

**Apply** · Change one part of the environment and compare the requested key with the stored key. Include the operating system, relevant toolchain and lockfile identity in a versioned key. Cache suitable package data and keep the normal install and validation step.

[Lesson](../guides/lab-deployment.md#designing-dependency-cache-keys) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/designing-dependency-cache-keys) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/designing-dependency-cache-keys/SKILL.md) · [↑ Contents](#contents)

## Passing build artifacts between jobs

<!-- entry: passing-build-artifacts-between-jobs -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node passing-build-artifacts-between-jobs.mjs
```

**File** · `passing-build-artifacts-between-jobs.mjs`

```js
// Passing build artifacts between jobs
const preview = (a) => ({
  title:
    a === 'Current run'
      ? 'Ready to test run 42'
      : a === 'Previous run'
        ? 'Wrong build identity'
        : 'No build in test workspace',
  trail: [
    'Build site-42',
    a === 'Not transferred' ? 'No upload' : 'Artifact store',
    a === 'Current run' ? 'Fetch site-42' : a === 'Previous run' ? 'Fetch site-41' : 'Empty runner',
  ],
  check: [
    ['Build present', a !== 'Not transferred'],
    ['Matches expected run', a === 'Current run'],
  ],
  note: 'An artifact identifies an output to reuse. Rebuilding inside the test job could produce a different result.',
})

const result = preview(
  "Not transferred", // Artifact · Not transferred / Previous run / Current run
)
console.log(result)
```

**Apply** · Turn the transfer off or request an artifact from a different run. Give the artifact a unique build identity. Upload the prepared output, declare the dependent job and download the matching artifact before tests.

[Lesson](../guides/lab-deployment.md#passing-build-artifacts-between-jobs) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/passing-build-artifacts-between-jobs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/passing-build-artifacts-between-jobs/SKILL.md) · [↑ Contents](#contents)

## Scoping cancellation to one branch

<!-- entry: scoping-cancellation-to-one-branch -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node scoping-cancellation-to-one-branch.mjs
```

**File** · `scoping-cancellation-to-one-branch.mjs`

```js
// Scoping cancellation to one branch
const preview = (scope, b) => {
  const group = (x) => (scope === 'All previews' ? 'preview' : 'preview-' + x),
    replace = group('river') === group(b)
  return {
    title: replace ? 'Earlier river preview cancelled' : 'Independent previews',
    table: [
      ['Run', 'Concurrency group'],
      ['Existing', group('river')],
      ['Incoming', group(b)],
    ],
    note: 'The sample enables cancellation for disposable previews. Shared deployments and data changes need their own completion policy.',
  }
}

const result = preview(
  "All previews", // Group · All previews / By branch
  "hill", // Incoming branch · hill / river
)
console.log(result)
```

**Apply** · Compare a shared group with a branch-specific group and switch the incoming branch. Group replaceable preview runs by workflow and branch or pull request identity. Use cancellation only for work that is safe to abandon.

[Lesson](../guides/lab-deployment.md#scoping-cancellation-to-one-branch) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoping-cancellation-to-one-branch) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoping-cancellation-to-one-branch/SKILL.md) · [↑ Contents](#contents)

## Managing fail-fast behaviour in test matrices

<!-- entry: managing-fail-fast-behaviour-in-test-matrices -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node managing-fail-fast-behaviour-in-test-matrices.mjs
```

**File** · `managing-fail-fast-behaviour-in-test-matrices.mjs`

```js
// Managing fail-fast behaviour in test matrices
const preview = (fast, bug) => ({
  title: fast
    ? 'One failure observed'
    : bug
      ? 'Two failures observed'
      : 'One failure after full run',
  table: [
    ['Platform', 'Outcome'],
    ['Linux', 'Failed'],
    ['Windows', fast ? 'Cancelled' : bug ? 'Failed' : 'Passed'],
    ['macOS', fast ? 'Cancelled' : 'Passed'],
  ],
  note: 'The example assumes cancellation reaches both other jobs before completion. Actual timing can leave some siblings already finished.',
})

const result = preview(
  true, // Cancel siblings
  true, // Windows also broken
)
console.log(result)
```

**Apply** · Switch fail-fast and see which platform reports remain available. Set the matrix failure policy explicitly. Separate allowed experimental failures from required platforms and keep logs for completed and cancelled jobs.

[Lesson](../guides/lab-deployment.md#managing-fail-fast-behaviour-in-test-matrices) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/managing-fail-fast-behaviour-in-test-matrices) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/managing-fail-fast-behaviour-in-test-matrices/SKILL.md) · [↑ Contents](#contents)

## Propagating a job output into a later decision

<!-- entry: propagating-a-job-output-into-a-later-decision -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node propagating-a-job-output-into-a-later-decision.mjs
```

**File** · `propagating-a-job-output-into-a-later-decision.mjs`

```js
// Propagating a job output into a later decision
const preview = (d, pub) => {
  const x = pub ? String(d === 'Docs changed') : ''
  return {
    title: !pub ? 'Missing output mapping' : x === 'true' ? 'Build preview' : 'Skip preview',
    code: "needs.detect.outputs.docs == 'true'",
    trail: ['Detect changes', pub ? 'Output “' + x + '”' : 'No output', 'Explicit comparison'],
    note: 'A separate validation step in this design flags an absent output. Both true and false arrive as strings.',
  }
}

const result = preview(
  "Docs changed", // Detector · Docs changed / No docs changes
  true, // Publish output
)
console.log(result)
```

**Apply** · Choose the detected result or remove the output mapping. Inspect the consumer’s decision. Expose a step output as a named job output, depend on its producer and compare the received string explicitly. Never place sensitive data in ordinary outputs.

[Lesson](../guides/lab-deployment.md#propagating-a-job-output-into-a-later-decision) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/propagating-a-job-output-into-a-later-decision) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/propagating-a-job-output-into-a-later-decision/SKILL.md) · [↑ Contents](#contents)

## Bounding job time for a stalled check

<!-- entry: bounding-job-time-for-a-stalled-check -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node bounding-job-time-for-a-stalled-check.mjs
```

**File** · `bounding-job-time-for-a-stalled-check.mjs`

```js
// Bounding job time for a stalled check
const preview = (n) => {
  const time = Math.min(n, 10),
    remaining = 10 - time
  return {
    title: remaining + ' minutes remain for diagnostics',
    slices: { Setup: 2, Test: time, Remaining: remaining },
    unit: ' min',
    check: [['Room for two-minute log collection', remaining >= 2]],
    note: 'This assumes immediate cancellation and a diagnostic step that is allowed to run after failure. A hard job timeout can still prevent collection.',
  }
}

const result = preview(
  7, // Step limit · 4–12min
)
console.log(result)
```

**Apply** · Change the step timeout while the test remains stalled. Check the reserved diagnostic time. Set a realistic job limit and a smaller limit on the risky step. Arrange allowed failure diagnostics and measure actual time before tightening either limit.

[Lesson](../guides/lab-deployment.md#bounding-job-time-for-a-stalled-check) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bounding-job-time-for-a-stalled-check) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bounding-job-time-for-a-stalled-check/SKILL.md) · [↑ Contents](#contents)
