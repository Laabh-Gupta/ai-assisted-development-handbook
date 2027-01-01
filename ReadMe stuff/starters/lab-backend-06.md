[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# Background job behaviour

## Contents

[Designing an asynchronous status resource](#designing-an-asynchronous-status-resource) · [Choosing a polling interval](#choosing-a-polling-interval) · [Cooperative job cancellation](#cooperative-job-cancellation) · [Restartable checkpoints for batch work](#restartable-checkpoints-for-batch-work) · [Worker leases with an expiry](#worker-leases-with-an-expiry) · [Fair scheduling across workspaces](#fair-scheduling-across-workspaces) · [Preventing overlapping scheduled runs](#preventing-overlapping-scheduled-runs) · [Job result retention after completion](#job-result-retention-after-completion)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Designing an asynchronous status resource

<!-- entry: designing-an-asynchronous-status-resource -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node designing-an-asynchronous-status-resource.mjs
```

**File** · `designing-an-asynchronous-status-resource.mjs`

```js
// Designing an asynchronous status resource
const preview = (id, stage) => ({
  title: 'Operation ' + id + ' · ' + stage,
  code:
    '202 Accepted\nLocation: /operations/' +
    id +
    '\n\nGET /operations/' +
    id +
    '\n' +
    JSON.stringify({
      stage,
      ...(stage === 'Ready'
        ? { result: '/models/' + id }
        : stage === 'Failed'
          ? { reason: 'Invalid dimensions' }
          : {}),
    }),
  note: 'The first response acknowledges the task. The monitor resource reports the outcome separately.',
})

const result = preview(
  512, // Job · 501–530
  "Preparing", // Stage · Preparing / Ready / Failed
)
console.log(result)
```

**Apply** · Change the job number and response stage. Follow the status address through to its final result. Return an operation identifier and monitor URL with the acceptance response. Keep status reads authorised and include a result reference only after completion.

[Lesson](../guides/lab-backend.md#designing-an-asynchronous-status-resource) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/designing-an-asynchronous-status-resource) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/designing-an-asynchronous-status-resource/SKILL.md) · [↑ Contents](#contents)

## Choosing a polling interval

<!-- entry: choosing-a-polling-interval -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-a-polling-interval.mjs
```

**File** · `choosing-a-polling-interval.mjs`

```js
// Choosing a polling interval
const preview = (gap, duration) => {
  const polls = Math.ceil(duration / gap),
    last = polls * gap
  return {
    title: polls + ' status checks',
    metrics: {
      Finished: duration + ' s',
      Observed: last + ' s',
      'Extra wait': last - duration + ' s',
    },
    code: 'Retry-After: ' + gap,
    note: 'Checks start after one interval. This model assumes negligible network time and stops when the completed status is observed.',
  }
}

const result = preview(
  5, // Interval · 1–15s
  37, // Job duration · 20–60s
)
console.log(result)
```

**Apply** · Increase the interval and compare request count with the delay in discovering completion. Honour a server-provided polling hint where available. Stop at terminal states or a caller deadline and vary timings across clients to avoid bursts.

[Lesson](../guides/lab-backend.md#choosing-a-polling-interval) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-polling-interval) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-polling-interval/SKILL.md) · [↑ Contents](#contents)

## Cooperative job cancellation

<!-- entry: cooperative-job-cancellation -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node cooperative-job-cancellation.mjs
```

**File** · `cooperative-job-cancellation.mjs`

```js
// Cooperative job cancellation
const preview = (time) => {
  const done = Math.min(5, Math.ceil(time / 10)),
    finished = done === 5
  return {
    title: finished
      ? 'Completed before cancellation took effect'
      : 'Cancelled at ' + done * 10 + ' s',
    tokens: Array.from({ length: 5 }, (_, i) => 'Part ' + (i + 1) + (i < done ? ' ✓' : ' skipped')),
    metrics: { Requested: time + ' s', 'Parts complete': done },
    note: 'Each part takes ten seconds. This example lets the last completed part win a race with cancellation.',
  }
}

const result = preview(
  23, // Cancel at · 0–55s
)
console.log(result)
```

**Apply** · Move the request time across section boundaries and inspect the completed sections. Record a cancellation request, check it between units and release resources before marking the terminal state. Define how completion races are resolved.

[Lesson](../guides/lab-backend.md#cooperative-job-cancellation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cooperative-job-cancellation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cooperative-job-cancellation/SKILL.md) · [↑ Contents](#contents)

## Restartable checkpoints for batch work

<!-- entry: restartable-checkpoints-for-batch-work -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node restartable-checkpoints-for-batch-work.mjs
```

**File** · `restartable-checkpoints-for-batch-work.mjs`

```js
// Restartable checkpoints for batch work
const preview = (n, size) => {
  const committed = n === 120 ? 120 : Math.floor(n / size) * size
  return {
    title: committed === 120 ? 'Already complete' : 'Resume at glyph ' + (committed + 1),
    slices: { Checkpointed: committed, 'Replay safely': n - committed, Unstarted: 120 - n },
    note: 'Only a full committed group or the final completed batch advances the checkpoint. Protect replayed writes from duplication.',
  }
}

const result = preview(
  73, // Completed · 0–120
  20, // Batch size · 5–30
)
console.log(result)
```

**Apply** · Move the crash position and change how often the checkpoint is saved. Store the last safe position with the effects it represents or use replay-safe writes. Advance only after successful processing and verify source ordering is stable.

[Lesson](../guides/lab-backend.md#restartable-checkpoints-for-batch-work) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/restartable-checkpoints-for-batch-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/restartable-checkpoints-for-batch-work/SKILL.md) · [↑ Contents](#contents)

## Worker leases with an expiry

<!-- entry: worker-leases-with-an-expiry -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node worker-leases-with-an-expiry.mjs
```

**File** · `worker-leases-with-an-expiry.mjs`

```js
// Worker leases with an expiry
const preview = (time, claim, writer) => {
  const owner = time < 30 ? 'A' : claim ? 'B' : 'None'
  return {
    title: owner === writer ? 'Write accepted' : 'Stale or absent claim',
    table: [
      ['Worker', 'Claim', 'Status'],
      ['A', '41', owner === 'A' ? 'Current' : 'Expired'],
      ['B', '42', owner === 'B' ? 'Current' : 'Inactive'],
    ],
    metrics: { Writer: writer, Owner: owner },
    note: 'A owns the first 30 seconds. B can acquire the next lease only when A has expired. The store checks ownership at write time.',
  }
}

const result = preview(
  25, // Elapsed · 0–50s
  true, // Takeover
  "A", // Writer · A / B
)
console.log(result)
```

**Apply** · Advance past expiry, simulate a takeover and try saving with the original token. Use an atomic claim, an authoritative clock and a changing ownership token. Require the current token and valid lease on progress and completion writes.

[Lesson](../guides/lab-backend.md#worker-leases-with-an-expiry) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/worker-leases-with-an-expiry) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/worker-leases-with-an-expiry/SKILL.md) · [↑ Contents](#contents)

## Fair scheduling across workspaces

<!-- entry: fair-scheduling-across-workspaces -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node fair-scheduling-across-workspaces.mjs
```

**File** · `fair-scheduling-across-workspaces.mjs`

```js
// Fair scheduling across workspaces
const preview = (mode, n) => {
  const a = Array.from({ length: n }, (_, i) => 'A' + (i + 1)),
    b = ['B1', 'B2'],
    order = mode === 'First in' ? [...a, ...b] : a.flatMap((v, i) => (i < 2 ? [v, b[i]] : [v]))
  return {
    title: 'First B job · slot ' + (1 + order.indexOf('B1')),
    tokens: order,
    note: 'Studio A arrived first. This comparison assumes equal work per job and preserves order within each studio.',
  }
}

const result = preview(
  "First in", // Policy · First in / Alternate
  7, // Studio A jobs · 2–12
)
console.log(result)
```

**Apply** · Switch the policy and count how many jobs run before B gets its first slot. Use a round-robin or weighted policy with per-workspace limits. Document whether fairness is measured in requests, time or resource cost.

[Lesson](../guides/lab-backend.md#fair-scheduling-across-workspaces) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/fair-scheduling-across-workspaces) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/fair-scheduling-across-workspaces/SKILL.md) · [↑ Contents](#contents)

## Preventing overlapping scheduled runs

<!-- entry: preventing-overlapping-scheduled-runs -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node preventing-overlapping-scheduled-runs.mjs
```

**File** · `preventing-overlapping-scheduled-runs.mjs`

```js
// Preventing overlapping scheduled runs
const preview = (duration, mode) => {
  let free = 0
  const rows = [0, 15, 30, 45].map((t) => {
    if (mode === 'Skip' && t < free) return [t, 'Skipped', '—']
    const start = Math.max(free, t)
    free = start + duration
    return [t, start, free]
  })
  return {
    title: 'Four scheduled refreshes · ' + mode,
    table: [['Due min', 'Start', 'Finish'], ...rows],
    note: 'A run ending exactly at the next start frees the slot. This example uses a single owner for the entire refresh.',
  }
}

const result = preview(
  20, // Runtime · 5–35min
  "Skip", // Policy · Skip / Wait
)
console.log(result)
```

**Apply** · Increase runtime beyond the interval and compare skipping with sequential waiting. Define overlap semantics and acquire ownership in shared storage for multiple schedulers. Track skipped starts or queue delays so missed work is visible.

[Lesson](../guides/lab-backend.md#preventing-overlapping-scheduled-runs) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preventing-overlapping-scheduled-runs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preventing-overlapping-scheduled-runs/SKILL.md) · [↑ Contents](#contents)

## Job result retention after completion

<!-- entry: job-result-retention-after-completion -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node job-result-retention-after-completion.mjs
```

**File** · `job-result-retention-after-completion.mjs`

```js
// Job result retention after completion
const preview = (age, life) => {
  const ok = age < life
  return {
    title: ok ? 'Download available' : 'Result expired',
    metrics: {
      Job: 'Completed',
      File: ok ? 'Available' : 'Expired',
      'Hours left': Math.max(0, life - age),
    },
    trail: [
      'Generated',
      'Stored for ' + life + 'h',
      ok ? 'Authorised download' : 'Request new pack',
    ],
    note: 'The job history records a past success. The file follows its own retention policy.',
  }
}

const result = preview(
  4, // Hours since finish · 0–12
  6, // Lifetime · 2–10h
)
console.log(result)
```

**Apply** · Move the clock past expiry and compare the stored job history with file availability. Store the result expiry separately from job status and authorise each read. Remove expired artifacts according to policy and offer regeneration where appropriate.

[Lesson](../guides/lab-backend.md#job-result-retention-after-completion) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/job-result-retention-after-completion) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/job-result-retention-after-completion/SKILL.md) · [↑ Contents](#contents)
