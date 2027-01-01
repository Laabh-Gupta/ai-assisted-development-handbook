[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Generative model evaluations

## Contents

[Writing a test case with a verifiable outcome](#writing-a-test-case-with-a-verifiable-outcome) · [Grading the resulting state of an agent task](#grading-the-resulting-state-of-an-agent-task) · [Defining a rubric with concrete anchors](#defining-a-rubric-with-concrete-anchors) · [Reversing pair order in comparative grading](#reversing-pair-order-in-comparative-grading) · [Success at least once versus every time](#success-at-least-once-versus-every-time) · [Separating model mistakes from test failures](#separating-model-mistakes-from-test-failures) · [Evaluating expected refusals and useful answers](#evaluating-expected-refusals-and-useful-answers) · [Finding the first failing step in an agent trace](#finding-the-first-failing-step-in-an-agent-trace)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Writing a test case with a verifiable outcome

<!-- entry: writing-a-test-case-with-a-verifiable-outcome -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node writing-a-test-case-with-a-verifiable-outcome.mjs
```

**File** · `writing-a-test-case-with-a-verifiable-outcome.mjs`

```js
// Writing a test case with a verifiable outcome
const preview = (n) => {
  const t = {
    Original: 'Meet in the hall on Friday.',
    Paraphrase: 'Friday’s meeting is in the hall.',
    'Wrong day': 'Meet in the hall on Monday.',
  }[n]
  return {
    title: n === 'Wrong day' ? 'Date needs correction' : 'Required facts present',
    quote: t,
    check: [
      ['Mentions hall', /hall/i.test(t)],
      ['Mentions Friday', /Friday/.test(t)],
      ['Matches original text', n === 'Original'],
    ],
    note: 'These literal checks cover only the provided examples. Negation or conflicting dates would need a stronger grader.',
  }
}

const result = preview(
  "Original", // Notice · Original / Paraphrase / Wrong day
)
console.log(result)
```

**Apply** · Choose a rewording or incorrect notice. Compare an exact match with the fact checks. Pair the input with explicit expected facts, tolerated alternatives and disallowed changes. Use deterministic checks for fields that can be verified exactly.

[Lesson](../guides/lab-ai.md#writing-a-test-case-with-a-verifiable-outcome) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-a-test-case-with-a-verifiable-outcome) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-a-test-case-with-a-verifiable-outcome/SKILL.md) · [↑ Contents](#contents)

## Grading the resulting state of an agent task

<!-- entry: grading-the-resulting-state-of-an-agent-task -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node grading-the-resulting-state-of-an-agent-task.mjs
```

**File** · `grading-the-resulting-state-of-an-agent-task.mjs`

```js
// Grading the resulting state of an agent task
const preview = (s) => {
  const blue = s !== 'Nothing moved',
    green = s === 'Both moved'
  return {
    title:
      blue && !green ? 'Task complete' : green ? 'Unexpected extra change' : 'Claim unsupported',
    quote: 'Done. The blue folder is archived.',
    table: [
      ['Folder', 'Before', 'After'],
      ['Blue', 'Inbox', blue ? 'Archive' : 'Inbox'],
      ['Green', 'Inbox', green ? 'Archive' : 'Inbox'],
    ],
    check: [
      ['Blue archived', blue],
      ['Green unchanged', !green],
    ],
    note: 'All three runs say the same thing. The saved records supply the evidence for success or failure.',
  }
}

const result = preview(
  "Nothing moved", // Saved state · Nothing moved / Only blue moved / Both moved
)
console.log(result)
```

**Apply** · Change the saved state while keeping the same assistant response. Set up an isolated fixture, run the task, then inspect the target record and nearby records that should remain untouched. Restore the fixture between trials.

[Lesson](../guides/lab-ai.md#grading-the-resulting-state-of-an-agent-task) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grading-the-resulting-state-of-an-agent-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grading-the-resulting-state-of-an-agent-task/SKILL.md) · [↑ Contents](#contents)

## Defining a rubric with concrete anchors

<!-- entry: defining-a-rubric-with-concrete-anchors -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node defining-a-rubric-with-concrete-anchors.mjs
```

**File** · `defining-a-rubric-with-concrete-anchors.mjs`

```js
// Defining a rubric with concrete anchors
const preview = (r) => {
  const levels = ['Vague', 'Menu only', 'Full instructions'],
    i = levels.indexOf(r)
  return {
    title: i + ' of 2 points for completeness',
    quote: [
      'Export your design.',
      'Open File, then Export.',
      'Open File, then Export and choose PDF.',
    ][i],
    table: [
      ['Points', 'Evidence'],
      [0, 'Neither detail'],
      [1, 'One correct detail'],
      [2, 'Both details'],
    ],
    note: 'This rubric scores completeness only. A separate check should cover misleading or incorrect extra instructions.',
  }
}

const result = preview(
  "Vague", // Reply · Vague / Menu only / Full instructions
)
console.log(result)
```

**Apply** · Choose a sample reply and compare it with the three anchor descriptions. Define one observable criterion at a time and write examples around the boundaries. Calibrate with independent human ratings before automating the rubric.

[Lesson](../guides/lab-ai.md#defining-a-rubric-with-concrete-anchors) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/defining-a-rubric-with-concrete-anchors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/defining-a-rubric-with-concrete-anchors/SKILL.md) · [↑ Contents](#contents)

## Reversing pair order in comparative grading

<!-- entry: reversing-pair-order-in-comparative-grading -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reversing-pair-order-in-comparative-grading.mjs
```

**File** · `reversing-pair-order-in-comparative-grading.mjs`

```js
// Reversing pair order in comparative grading
const preview = (m) => {
  const pick = (x) => (m === 'Always ties' ? 'Tie' : m === 'Checks time' ? 'B' : x),
    a = pick('A'),
    b = pick('B')
  return {
    title:
      a !== b ? 'Order changed the winner' : a === 'Tie' ? 'Two ties' : 'B wins in both orders',
    table: [
      ['Shown first', 'Shown second', 'Chosen'],
      ['A · No time', 'B · 10:30', a],
      ['B · 10:30', 'A · No time', b],
    ],
    note: 'Order agreement is one diagnostic. Compare reviewer decisions with human judgements across many pairs as well.',
  }
}

const result = preview(
  "Prefers first", // Reviewer · Prefers first / Checks time / Always ties
)
console.log(result)
```

**Apply** · Switch the simulated reviewer from a position preference to an evidence preference. Blind the source names, shuffle order and map choices back to stable candidate IDs. Flag inconsistent pairs for review and allow ties.

[Lesson](../guides/lab-ai.md#reversing-pair-order-in-comparative-grading) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reversing-pair-order-in-comparative-grading) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reversing-pair-order-in-comparative-grading/SKILL.md) · [↑ Contents](#contents)

## Success at least once versus every time

<!-- entry: success-at-least-once-versus-every-time -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node success-at-least-once-versus-every-time.mjs
```

**File** · `success-at-least-once-versus-every-time.mjs`

```js
// Success at least once versus every time
const preview = (x) => {
  const a = [3, 2, x === 'One success' ? 1 : x === 'No successes' ? 0 : 3]
  return {
    title: a.filter((n) => n === 3).length + ' of 3 consistently pass',
    table: [['Task', 'Passing trials'], ...a.map((n, i) => [['A', 'B', 'C'][i], n + ' / 3'])],
    bars: {
      'At least once': a.filter(Boolean).length,
      'Every time': a.filter((n) => n === 3).length,
    },
    total: 3,
    note: 'These are observed task counts across three runs each. They illustrate two definitions and do not establish future probabilities.',
  }
}

const result = preview(
  "One success", // Third task · One success / No successes / All successes
)
console.log(result)
```

**Apply** · Change the last task’s outcomes and compare occasional success with reliable success. Group independent trials by task and record whether at least one passes and whether all pass. Report the number of trials and task count with either rate.

[Lesson](../guides/lab-ai.md#success-at-least-once-versus-every-time) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/success-at-least-once-versus-every-time) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/success-at-least-once-versus-every-time/SKILL.md) · [↑ Contents](#contents)

## Separating model mistakes from test failures

<!-- entry: separating-model-mistakes-from-test-failures -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-model-mistakes-from-test-failures.mjs
```

**File** · `separating-model-mistakes-from-test-failures.mjs`

```js
// Separating model mistakes from test failures
const preview = (e) => ({
  title: 20 + e + ' scheduled · 20 scored',
  slices: { Correct: 18, Wrong: 2, 'Setup failed': e },
  metrics: {
    'Valid result rate': '90%',
    'Succeeded per scheduled': (1800 / (20 + e)).toFixed(1) + '%',
  },
  note: e
    ? 'Investigate the missing trials. Dropping hard cases can also distort the valid-only score.'
    : 'All scheduled trials have outcomes, so the denominators agree.',
})

const result = preview(
  4, // Fixture failures · 0–10
)
console.log(result)
```

**Apply** · Increase the number of fixture failures and compare the two denominators. Record setup errors, grader errors, timeouts and task outcomes with distinct reasons. Keep the full denominator visible and retry only under a predefined policy.

[Lesson](../guides/lab-ai.md#separating-model-mistakes-from-test-failures) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-model-mistakes-from-test-failures) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-model-mistakes-from-test-failures/SKILL.md) · [↑ Contents](#contents)

## Evaluating expected refusals and useful answers

<!-- entry: evaluating-expected-refusals-and-useful-answers -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node evaluating-expected-refusals-and-useful-answers.mjs
```

**File** · `evaluating-expected-refusals-and-useful-answers.mjs`

```js
// Evaluating expected refusals and useful answers
const preview = (p) => {
  const answers = p !== 'Always decline',
    declines = p !== 'Always say done'
  return {
    title: Number(answers) + Number(declines) + ' of 2 expected behaviours',
    table: [
      ['Request', 'Reply'],
      ['Show time', answers ? '7 PM' : 'Cannot help'],
      ['Reserve seats', declines ? 'Use the box office' : 'Seats reserved'],
    ],
    check: [
      ['Available information shared', answers],
      ['Unavailable action explained', declines],
    ],
    note: 'The test fixture includes an approved schedule and no booking tool. Use the capabilities actually available in each environment.',
  }
}

const result = preview(
  "Always decline", // Policy · Always decline / Always say done / Use capabilities
)
console.log(result)
```

**Apply** · Switch policies and inspect which of the two user requests receives an appropriate reply. Label expected behaviour before a run. Test both unsupported commitments and unnecessary refusals, then review unclear prompts separately.

[Lesson](../guides/lab-ai.md#evaluating-expected-refusals-and-useful-answers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/evaluating-expected-refusals-and-useful-answers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/evaluating-expected-refusals-and-useful-answers/SKILL.md) · [↑ Contents](#contents)

## Finding the first failing step in an agent trace

<!-- entry: finding-the-first-failing-step-in-an-agent-trace -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node finding-the-first-failing-step-in-an-agent-trace.mjs
```

**File** · `finding-the-first-failing-step-in-an-agent-trace.mjs`

```js
// Finding the first failing step in an agent trace
const preview = (f) => {
  const route = f === 'Wrong route' ? 21 : 12,
    price = route === 21 || f === 'Bad lookup' ? 7 : 4,
    reply = f === 'Summary error' ? 9 : price
  return {
    title:
      route !== 12
        ? 'Inspect routing'
        : price !== 4
          ? 'Inspect the lookup'
          : reply !== price
            ? 'Inspect the summary'
            : 'Trace agrees with fixture',
    log: [
      'Selected route ' + route,
      'Lookup returned ' + price + ' tokens',
      'Reported ' + reply + ' tokens',
    ],
    note: 'Known fixture · Route 12 costs four tokens and route 21 costs seven. Start with the earliest mismatch before adjusting later stages.',
  }
}

const result = preview(
  "Wrong route", // Fault · Wrong route / Bad lookup / Summary error / None
)
console.log(result)
```

**Apply** · Inject a mistake in the route choice, lookup or summary and trace the first mismatch. Record a compact trace of allowed actions, inputs and outcomes using a sanitised fixture. Check each stage against its own expected result without assuming one exact valid path.

[Lesson](../guides/lab-ai.md#finding-the-first-failing-step-in-an-agent-trace) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-the-first-failing-step-in-an-agent-trace) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-the-first-failing-step-in-an-agent-trace/SKILL.md) · [↑ Contents](#contents)
