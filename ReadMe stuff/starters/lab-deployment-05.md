[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# State, time and test data

## Contents

[Freezing the clock for date-sensitive tests](#freezing-the-clock-for-date-sensitive-tests) · [Advancing timers to test scheduled callbacks](#advancing-timers-to-test-scheduled-callbacks) · [Checking interval cleanup when a view closes](#checking-interval-cleanup-when-a-view-closes) · [Checking a spy’s call arguments](#checking-a-spys-call-arguments) · [Sequencing test double responses](#sequencing-test-double-responses) · [Choosing clear, reset or restore for a mock](#choosing-clear-reset-or-restore-for-a-mock) · [Using a factory for independent test records](#using-a-factory-for-independent-test-records) · [Isolating a module that reads settings on import](#isolating-a-module-that-reads-settings-on-import)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Freezing the clock for date-sensitive tests

<!-- entry: freezing-the-clock-for-date-sensitive-tests -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node freezing-the-clock-for-date-sensitive-tests.mjs
```

**File** · `freezing-the-clock-for-date-sensitive-tests.mjs`

```js
// Freezing the clock for date-sensitive tests
const preview = (s) => {
  const d = Number(s.slice(4, 6))
  return {
    title: d === 15 ? 'Due today' : d > 15 ? 'Overdue' : 'Due tomorrow',
    code:
      "vi.useFakeTimers()\nvi.setSystemTime(new Date('2027-04-" + d + 'T' + s.slice(7) + ":00Z'))",
    trail: [s + ' UTC', 'Compare calendar day', 'Due Apr 15'],
    note: 'The example uses UTC calendar days. If the library uses local dates, set and test that time zone separately.',
  }
}

const result = preview(
  "Apr 15 23:59", // UTC clock · Apr 15 23:59 / Apr 16 00:00 / Apr 14 12:00
)
console.log(result)
```

**Apply** · Choose a frozen clock just before and after midnight UTC. Use fake timers with an explicit UTC instant and restore real timers during teardown. Test instants on both sides of the day boundary.

[Lesson](../guides/lab-deployment.md#freezing-the-clock-for-date-sensitive-tests) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/freezing-the-clock-for-date-sensitive-tests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/freezing-the-clock-for-date-sensitive-tests/SKILL.md) · [↑ Contents](#contents)

## Advancing timers to test scheduled callbacks

<!-- entry: advancing-timers-to-test-scheduled-callbacks -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node advancing-timers-to-test-scheduled-callbacks.mjs
```

**File** · `advancing-timers-to-test-scheduled-callbacks.mjs`

```js
// Advancing timers to test scheduled callbacks
const preview = (n) => ({
  title: n >= 750 ? 'Tip visible' : 'Tip still hidden',
  bars: { Elapsed: n, Deadline: 750 },
  unit: ' ms',
  metrics: { 'Callback count': Number(n >= 750) },
  code: 'vi.advanceTimersByTime(' + n + ')',
  note: 'The example assumes a single scheduled callback. Use the async timer helpers when the callback also queues promises.',
})

const result = preview(
  749, // Elapsed · 0–1200ms
)
console.log(result)
```

**Apply** · Advance the test clock to just below the threshold, then one millisecond further. Install fake timers before scheduling the callback. Advance by explicit durations, assert the observed effect and restore real timers even after a failed assertion.

[Lesson](../guides/lab-deployment.md#advancing-timers-to-test-scheduled-callbacks) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/advancing-timers-to-test-scheduled-callbacks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/advancing-timers-to-test-scheduled-callbacks/SKILL.md) · [↑ Contents](#contents)

## Checking interval cleanup when a view closes

<!-- entry: checking-interval-cleanup-when-a-view-closes -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-interval-cleanup-when-a-view-closes.mjs
```

**File** · `checking-interval-cleanup-when-a-view-closes.mjs`

```js
// Checking interval cleanup when a view closes
const preview = (cancel, t) => ({
  title: (cancel ? 2 : t) + ' total updates',
  log: [
    '1s · Update',
    '2s · Update and close',
    ...(cancel
      ? ['Timer cleared']
      : Array.from({ length: t - 2 }, (_, i) => i + 3 + 's · Unexpected update')),
  ],
  check: [['No calls after close', cancel]],
  note: 'Dispose of the real interval when the view leaves. Clearing it only in the test harness would hide the defect.',
})

const result = preview(
  true, // Cancel on close
  6, // Observe until · 3–8s
)
console.log(result)
```

**Apply** · Disable cancellation and move the test clock past the close event. Start with a controlled timer, advance through several ticks, unmount and advance again. Assert that no new calls reach the dependency and dispose of remaining timers.

[Lesson](../guides/lab-deployment.md#checking-interval-cleanup-when-a-view-closes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-interval-cleanup-when-a-view-closes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-interval-cleanup-when-a-view-closes/SKILL.md) · [↑ Contents](#contents)

## Checking a spy’s call arguments

<!-- entry: checking-a-spys-call-arguments -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-a-spys-call-arguments.mjs
```

**File** · `checking-a-spys-call-arguments.mjs`

```js
// Checking a spy’s call arguments
const preview = (v) => {
  const id = v === 'Wrong chapter' ? 'A' : 'B',
    n = v === 'Duplicate' ? 2 : 1
  return {
    title: v === 'Correct' ? 'One correct bookmark' : 'Inspect the recorded calls',
    log: Array.from({ length: n }, (_, i) => 'Call ' + (i + 1) + ' · save(' + id + ', 42)'),
    check: [
      ['Called exactly once', n === 1],
      ['Expected chapter and time', id === 'B'],
    ],
    code: "expect(save).toHaveBeenCalledWith('B', 42)",
    note: 'Checking arguments and checking call count are separate assertions. One matching call can coexist with an extra write.',
  }
}

const result = preview(
  "Correct", // Behaviour · Correct / Wrong chapter / Duplicate
)
console.log(result)
```

**Apply** · Introduce an incorrect chapter or a duplicate save and inspect the recorded calls. Spy on the smallest observable collaborator, trigger the public action and inspect meaningful arguments and call count. Restore the original function afterwards.

[Lesson](../guides/lab-deployment.md#checking-a-spys-call-arguments) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-a-spys-call-arguments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-a-spys-call-arguments/SKILL.md) · [↑ Contents](#contents)

## Sequencing test double responses

<!-- entry: sequencing-test-double-responses -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sequencing-test-double-responses.mjs
```

**File** · `sequencing-test-double-responses.mjs`

```js
// Sequencing test double responses
const preview = (twice, next) => {
  const ok = twice && next === 'Forecast'
  return {
    title: ok ? 'Forecast available' : 'Show temporary failure',
    log: ['Read 1 · rejected', ...(twice ? ['Read 2 · ' + next] : [])],
    code:
      "read.mockRejectedValueOnce(new Error('busy'))" +
      (twice
        ? ok
          ? "\n    .mockResolvedValueOnce({ sky: 'clear' })"
          : "\n    .mockRejectedValueOnce(new Error('busy'))"
        : ''),
    note: 'This sequence models a bounded retry of a read. A second write would require separate safety guarantees.',
  }
}

const result = preview(
  true, // Permit second read
  "Forecast", // Second reply · Forecast / Error
)
console.log(result)
```

**Apply** · Disable the second attempt or make the second response fail. Inspect the visible result. Use a one-time rejected promise followed by a resolved value on a read-only dependency. Await the public operation and assert the final state and number of attempts.

[Lesson](../guides/lab-deployment.md#sequencing-test-double-responses) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sequencing-test-double-responses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sequencing-test-double-responses/SKILL.md) · [↑ Contents](#contents)

## Choosing clear, reset or restore for a mock

<!-- entry: choosing-clear-reset-or-restore-for-a-mock -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-clear-reset-or-restore-for-a-mock.mjs
```

**File** · `choosing-clear-reset-or-restore-for-a-mock.mjs`

```js
// Choosing clear, reset or restore for a mock
const preview = (method) => ({
  title: method === 'mockClear' ? 'Fake greeting still active' : 'Original greeting active',
  table: [
    ['Property', 'After cleanup'],
    ['Previous calls', 0],
    ['Next greeting', method === 'mockClear' ? 'Test hello' : 'Hello'],
    ['Spy attached', method === 'mockRestore' ? 'No' : 'Yes'],
  ],
  code: 'greetingSpy.' + method + '()',
  note: 'This illustration uses a Vitest spy on an existing object method. A standalone fake function has no original object property to restore.',
})

const result = preview(
  "mockClear", // Cleanup · mockClear / mockReset / mockRestore
)
console.log(result)
```

**Apply** · Choose a cleanup method and compare the next greeting and whether the spy remains attached. Distinguish clearing history, resetting the implementation and restoring a spied property. Check the behaviour for the installed runner and the kind of mock in use.

[Lesson](../guides/lab-deployment.md#choosing-clear-reset-or-restore-for-a-mock) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-clear-reset-or-restore-for-a-mock) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-clear-reset-or-restore-for-a-mock/SKILL.md) · [↑ Contents](#contents)

## Using a factory for independent test records

<!-- entry: using-a-factory-for-independent-test-records -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node using-a-factory-for-independent-test-records.mjs
```

**File** · `using-a-factory-for-independent-test-records.mjs`

```js
// Using a factory for independent test records
const preview = (choice) => {
  const base = { tags: [] },
    build = () => (choice === 'Shared nested list' ? { ...base } : { tags: [] }),
    a = build(),
    b = build()
  a.tags.push('review')
  return {
    title: b.tags.length ? 'Shared reference leaked' : 'Records are independent',
    code:
      choice === 'Shared nested list'
        ? 'const build = () => ({ ...template })'
        : 'const build = () => ({ tags: [] })',
    table: [
      ['Record', 'Tags'],
      ['A', a.tags.join(', ')],
      ['B', b.tags.join(', ') || 'None'],
    ],
    note: 'Object spread copies top-level references. A nested list needs its own construction when tests mutate it.',
  }
}

const result = preview(
  "Shared nested list", // Tags · Shared nested list / Fresh each time
)
console.log(result)
```

**Apply** · Change whether tags are shared and inspect the untouched second record. Return new objects and fresh nested arrays on every invocation. Name required overrides and choose stable IDs when comparing events.

[Lesson](../guides/lab-deployment.md#using-a-factory-for-independent-test-records) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-a-factory-for-independent-test-records) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-a-factory-for-independent-test-records/SKILL.md) · [↑ Contents](#contents)

## Isolating a module that reads settings on import

<!-- entry: isolating-a-module-that-reads-settings-on-import -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node isolating-a-module-that-reads-settings-on-import.mjs
```

**File** · `isolating-a-module-that-reads-settings-on-import.mjs`

```js
// Isolating a module that reads settings on import
const preview = (mode) => ({
  title: mode === 'Reuse module' ? 'Week still starts Monday' : 'Week starts Sunday',
  trail: ['Load Monday', 'Set Sunday', mode],
  code:
    mode === 'Factory input'
      ? "makeCalendar({ weekStart: 'Sunday' })"
      : (mode === 'Fresh import' ? 'vi.resetModules()\n' : '') +
        "const calendar = await import('./calendar')",
  note: 'Existing references keep their old value. Resetting the module registry affects subsequent imports and is separate from resetting mock call history.',
})

const result = preview(
  "Reuse module", // Load mode · Reuse module / Fresh import / Factory input
)
console.log(result)
```

**Apply** · Compare a cached import with a fresh evaluation after the setting changes. Prefer a configuration factory that accepts inputs. If testing a module-level read, reset the module cache and dynamically import after arranging the new environment.

[Lesson](../guides/lab-deployment.md#isolating-a-module-that-reads-settings-on-import) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/isolating-a-module-that-reads-settings-on-import) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/isolating-a-module-that-reads-settings-on-import/SKILL.md) · [↑ Contents](#contents)
