[All examples](README.md) · [Chapter](../guides/lab-production.md)

# Responding to an outage

## Contents

[Estimating the reach of an outage](#estimating-the-reach-of-an-outage) · [Classifying incident impact and urgency](#classifying-incident-impact-and-urgency) · [Separating observations from incident hypotheses](#separating-observations-from-incident-hypotheses) · [Choosing a reversible mitigation](#choosing-a-reversible-mitigation) · [Maintaining an incident timeline across time zones](#maintaining-an-incident-timeline-across-time-zones) · [Writing a status update with an explicit next checkpoint](#writing-a-status-update-with-an-explicit-next-checkpoint) · [Checking that a mitigation helped](#checking-that-a-mitigation-helped) · [Turning a post-incident idea into a verifiable action](#turning-a-post-incident-idea-into-a-verifiable-action)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Estimating the reach of an outage

<!-- entry: estimating-the-reach-of-an-outage -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node estimating-the-reach-of-an-outage.mjs
```

**File** · `estimating-the-reach-of-an-outage.mjs`

```js
// Estimating the reach of an outage
const preview = (n, u) => ({
  title: u + (u === 1 ? ' affected attendee' : ' affected attendees'),
  bars: { People: u, 'Failed attempts': (n + 1) * u },
  code: u + ' × (1 initial + ' + n + ' retries)',
  note: 'Everyone in this synthetic group retries equally. When only request counts are available, report attempts and make the uncertainty about people explicit.',
})

const result = preview(
  2, // Retries per person · 0–6
  5, // Affected attendees · 1–20
)
console.log(result)
```

**Apply** · Increase retries and compare failed attempts with the number of affected attendees. Define the affected journey and time window. Use permitted, aggregated counts and label estimates clearly when unique reach is unavailable.

[Lesson](../guides/lab-production.md#estimating-the-reach-of-an-outage) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-the-reach-of-an-outage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-the-reach-of-an-outage/SKILL.md) · [↑ Contents](#contents)

## Classifying incident impact and urgency

<!-- entry: classifying-incident-impact-and-urgency -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node classifying-incident-impact-and-urgency.mjs
```

**File** · `classifying-incident-impact-and-urgency.mjs`

```js
// Classifying incident impact and urgency
const preview = (feature, backup) => ({
  title:
    feature === 'Registration'
      ? backup
        ? 'Coordinate with event support'
        : 'Start immediate coordination'
      : 'Route to the feature team',
  table: [
    ['Signal', 'Observation'],
    ['Affected task', feature],
    ['Alternative', backup ? 'Confirmed' : 'Unavailable'],
    ['Timing', 'Event in progress'],
  ],
  note: 'This fictional club uses registration as its core journey. Adapt the decision to your own impact, support coverage and escalation agreement.',
})

const result = preview(
  "Registration", // Feature · Registration / Profile decoration
  false, // Workaround available
)
console.log(result)
```

**Apply** · Change the affected feature and the availability of a workaround. Read the example response policy. Create a local severity matrix with clear examples, a decision owner and a path to revise it. Consider impact and urgency separately from the suspected cause.

[Lesson](../guides/lab-production.md#classifying-incident-impact-and-urgency) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/classifying-incident-impact-and-urgency) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/classifying-incident-impact-and-urgency/SKILL.md) · [↑ Contents](#contents)

## Separating observations from incident hypotheses

<!-- entry: separating-observations-from-incident-hypotheses -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-observations-from-incident-hypotheses.mjs
```

**File** · `separating-observations-from-incident-hypotheses.mjs`

```js
// Separating observations from incident hypotheses
const preview = (v) => ({
  title:
    v === 'Not checked'
      ? 'Cause unconfirmed'
      : v === 'Both versions'
        ? 'Check shared dependencies'
        : 'Investigate version differences',
  log: ['10:00 · Release starts', '10:07 · Save latency rises', '10:12 · ' + v],
  quote: 'Hypothesis · The new editor slowed saves.',
  note:
    v === 'Only new version'
      ? 'This pattern supports the hypothesis. Check whether both groups received comparable traffic before claiming causation.'
      : 'The timeline alone cannot establish the cause. Keep alternative explanations open.',
})

const result = preview(
  "Not checked", // Comparison · Not checked / Only new version / Both versions
)
console.log(result)
```

**Apply** · Choose the comparison result and inspect what it supports and which check comes next. Maintain an evidence log with timestamps, alternative explanations, a proposed check and an owner. Record outcomes that weaken an idea as carefully as those that support it.

[Lesson](../guides/lab-production.md#separating-observations-from-incident-hypotheses) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-observations-from-incident-hypotheses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-observations-from-incident-hypotheses/SKILL.md) · [↑ Contents](#contents)

## Choosing a reversible mitigation

<!-- entry: choosing-a-reversible-mitigation -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-a-reversible-mitigation.mjs
```

**File** · `choosing-a-reversible-mitigation.mjs`

```js
// Choosing a reversible mitigation
const preview = (action, undo) => {
  const narrow = action === 'Pause recommendations'
  return {
    title: !undo
      ? 'Define recovery first'
      : narrow
        ? 'Review the narrower option'
        : 'Review wider customer impact',
    check: [
      ['Core catalogue remains available', narrow],
      ['Undo steps identified', undo],
    ],
    steps: [
      action,
      'Observe catalogue success and response time',
      'Reassess at the agreed checkpoint',
    ],
    note: 'The panel compares a fictional decision. It changes no service. A real action needs an authorised owner and a monitored recovery plan.',
  }
}

const result = preview(
  "Pause recommendations", // Proposal · Pause recommendations / Pause entire store
  true, // Reversal documented
)
console.log(result)
```

**Apply** · Choose a response and check whether the example team has a documented way to reverse it. Record the symptom, intended effect, decision owner, scope, observation period and stop signal. Check that a recovery path is available before using a live control.

[Lesson](../guides/lab-production.md#choosing-a-reversible-mitigation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-reversible-mitigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-reversible-mitigation/SKILL.md) · [↑ Contents](#contents)

## Maintaining an incident timeline across time zones

<!-- entry: maintaining-an-incident-timeline-across-time-zones -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node maintaining-an-incident-timeline-across-time-zones.mjs
```

**File** · `maintaining-an-incident-timeline-across-time-zones.mjs`

```js
// Maintaining an incident timeline across time zones
const preview = (label) => {
  const delta = Number(label.at(-1)),
    action = 750 - delta * 60,
    alert = 620,
    fmt = (n) => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0')
  return {
    title: Math.abs(action - alert) + ' min ' + (action >= alert ? 'after' : 'before') + ' alert',
    log: [
      [alert, 'Alert'],
      [action, 'Reported action'],
    ]
      .sort((a, b) => a[0] - b[0])
      .map(([t, k]) => fmt(t) + ' UTC · ' + k),
    code: '12:30 ' + label + ' → ' + fmt(action) + ' UTC',
    note: 'The example uses a single calendar day and explicit offsets. In real logs keep the date as well to handle midnight correctly.',
  }
}

const result = preview(
  "UTC +2", // Second team offset · UTC +2 / UTC +3 / UTC +1
)
console.log(result)
```

**Apply** · Switch the second team’s offset and inspect the actual UTC sequence. Preserve original timestamps and offsets alongside a normalised UTC timestamp. Note any clock uncertainty and distinguish observation time from the time an entry was written.

[Lesson](../guides/lab-production.md#maintaining-an-incident-timeline-across-time-zones) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/maintaining-an-incident-timeline-across-time-zones) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/maintaining-an-incident-timeline-across-time-zones/SKILL.md) · [↑ Contents](#contents)

## Writing a status update with an explicit next checkpoint

<!-- entry: writing-a-status-update-with-an-explicit-next-checkpoint -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node writing-a-status-update-with-an-explicit-next-checkpoint.mjs
```

**File** · `writing-a-status-update-with-an-explicit-next-checkpoint.mjs`

```js
// Writing a status update with an explicit next checkpoint
const preview = (p, t) => ({
  title: 'Draft update · 14:00 UTC',
  quote:
    (p === 'Investigating'
      ? 'Photo exports are delayed. We are checking the processing queue.'
      : 'Exports are completing again. We are checking that older requests also finish.') +
    ' You can still view saved photos. We will update you by 14:' +
    String(t).padStart(2, '0') +
    ' UTC.',
  metrics: { Phase: p, 'Next check': '14:' + t + ' UTC' },
  note: 'This fictional message is a local draft. The time is a commitment to communicate again, separate from any estimate of repair.',
})

const result = preview(
  "Investigating", // Phase · Investigating / Watching recovery
  20, // Update in · 10–45min
)
console.log(result)
```

**Apply** · Choose the current phase and set the next update interval. Inspect the draft people would read. Use confirmed facts, user-facing terms and an agreed next-update time with its time zone. Avoid unverified cause and recovery claims.

[Lesson](../guides/lab-production.md#writing-a-status-update-with-an-explicit-next-checkpoint) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-a-status-update-with-an-explicit-next-checkpoint) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-a-status-update-with-an-explicit-next-checkpoint/SKILL.md) · [↑ Contents](#contents)

## Checking that a mitigation helped

<!-- entry: checking-that-a-mitigation-helped -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-that-a-mitigation-helped.mjs
```

**File** · `checking-that-a-mitigation-helped.mjs`

```js
// Checking that a mitigation helped
const preview = (n) => {
  const rate = 2000 / n
  return {
    title:
      rate < 10
        ? 'Lower observed error rate'
        : rate === 10
          ? 'Failure rate unchanged'
          : 'Higher observed error rate',
    table: [
      ['Window', 'Errors', 'Attempts', 'Rate'],
      ['Before', 40, 400, '10%'],
      ['After', 20, n, rate.toFixed(1) + '%'],
    ],
    bars: { Before: 10, After: Number(rate.toFixed(2)) },
    unit: '%',
    note: 'These are comparable-duration intervals. Check user mix, sample size and other changes before assigning credit to the mitigation.',
  }
}

const result = preview(
  200, // Requests after · 100–800
)
console.log(result)
```

**Apply** · Change the second interval’s request count and compare raw failures with the actual rate. Define the success signal and accompanying guardrail before changing anything. Compare equivalent traffic, confirm the intended user action and note other concurrent changes.

[Lesson](../guides/lab-production.md#checking-that-a-mitigation-helped) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-that-a-mitigation-helped) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-that-a-mitigation-helped/SKILL.md) · [↑ Contents](#contents)

## Turning a post-incident idea into a verifiable action

<!-- entry: turning-a-post-incident-idea-into-a-verifiable-action -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node turning-a-post-incident-idea-into-a-verifiable-action.mjs
```

**File** · `turning-a-post-incident-idea-into-a-verifiable-action.mjs`

```js
// Turning a post-incident idea into a verifiable action
const preview = (owner, evidence) => ({
  title: !owner
    ? 'Assign responsibility'
    : evidence === 'Replay passed'
      ? 'Ready for closure review'
      : 'Verification outstanding',
  quote: 'Detect a stalled export queue in the rehearsal and route the alert to the duty team.',
  check: [
    ['Owner assigned', owner],
    ['Change recorded', evidence !== 'Idea'],
    ['Controlled replay reached duty team', evidence === 'Replay passed'],
  ],
  metrics: { Owner: owner ? 'Export team' : 'Unassigned', Review: 'Next service review' },
  note: 'The verification step should leave a traceable result. Release completion and proof that the action works are separate milestones.',
})

const result = preview(
  false, // Owner assigned
  "Idea", // Evidence · Idea / Code merged / Replay passed
)
console.log(result)
```

**Apply** · Assign the follow-up, then choose whether a controlled replay has proved that the alert reaches the owner. Assign an accountable owner and review date, describe the change and link evidence from a controlled exercise. Keep unfinished verification visible even after code merges.

[Lesson](../guides/lab-production.md#turning-a-post-incident-idea-into-a-verifiable-action) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/turning-a-post-incident-idea-into-a-verifiable-action) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/turning-a-post-incident-idea-into-a-verifiable-action/SKILL.md) · [↑ Contents](#contents)
