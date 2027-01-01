[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Tool-calling workflows

## Contents

[Separating similar tool descriptions](#separating-similar-tool-descriptions) · [Repairing invalid tool arguments](#repairing-invalid-tool-arguments) · [Matching tool replies to their calls](#matching-tool-replies-to-their-calls) · [Sequencing dependent tool calls](#sequencing-dependent-tool-calls) · [Using structured tool results](#using-structured-tool-results) · [Reviewing a proposed action before execution](#reviewing-a-proposed-action-before-execution) · [Stopping a repeated tool loop](#stopping-a-repeated-tool-loop) · [Handling tool failures without false success](#handling-tool-failures-without-false-success)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Separating similar tool descriptions

<!-- entry: separating-similar-tool-descriptions -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-similar-tool-descriptions.mjs
```

**File** · `separating-similar-tool-descriptions.mjs`

```js
// Separating similar tool descriptions
const preview = (q) => ({
  title: q.startsWith('Show')
    ? 'list_slots'
    : q.startsWith('Draft')
      ? 'draft_reservation'
      : 'Ask what the person needs',
  quote: q,
  table: [
    ['Tool', 'Purpose'],
    ['list_slots', 'Read availability'],
    ['draft_reservation', 'Prepare an unsent draft'],
  ],
  note: 'The route is scripted for three example phrases. Clear descriptions help a model choose, while the application still enforces allowed actions.',
})

const result = preview(
  "Show free times", // Request · Show free times / Draft a reservation / Help with Friday
)
console.log(result)
```

**Apply** · Switch the request and inspect the suggested action or clarification. Use action-specific tool names and descriptions with clear exclusions. Test ordinary requests, ambiguous requests and requests that need no tool.

[Lesson](../guides/lab-ai.md#separating-similar-tool-descriptions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-similar-tool-descriptions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-similar-tool-descriptions/SKILL.md) · [↑ Contents](#contents)

## Repairing invalid tool arguments

<!-- entry: repairing-invalid-tool-arguments -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node repairing-invalid-tool-arguments.mjs
```

**File** · `repairing-invalid-tool-arguments.mjs`

```js
// Repairing invalid tool arguments
const preview = (x) => {
  const value = x.trim(),
    error = !value
      ? 'Required'
      : !/^\d+$/.test(value)
        ? 'Use whole pixels'
        : Number(value) < 100 || Number(value) > 2000
          ? 'Choose 100–2000 pixels'
          : ''
  return {
    title: error ? 'Return field error' : 'Ready to render',
    code: JSON.stringify(
      error ? { field: 'width', issue: error } : { width: Number(value) },
      null,
      2,
    ),
    check: [
      ['Present', !!value],
      ['Whole pixels', /^\d+$/.test(value)],
      ['Within accepted range', !error],
    ],
    note: 'This form parses a numeric string before validation. The output shows the proposed tool input without performing an export.',
  }
}

const result = preview(
  "800", // Width
)
console.log(result)
```

**Apply** · Try an empty, decimal or excessive width before entering an accepted value. Validate arguments against a strict input schema. Return a small structured error with the field and expected value and limit correction attempts.

[Lesson](../guides/lab-ai.md#repairing-invalid-tool-arguments) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/repairing-invalid-tool-arguments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/repairing-invalid-tool-arguments/SKILL.md) · [↑ Contents](#contents)

## Matching tool replies to their calls

<!-- entry: matching-tool-replies-to-their-calls -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node matching-tool-replies-to-their-calls.mjs
```

**File** · `matching-tool-replies-to-their-calls.mjs`

```js
// Matching tool replies to their calls
const preview = (mode, blue) => {
  const calls = [
      ['r7', 'Red', 2],
      ['b4', 'Blue', 9],
    ],
    done = blue ? [calls[1], calls[0]] : calls
  return {
    title: blue && mode === 'Arrival' ? 'Stock assigned to wrong colour' : 'Both lookups match',
    trail: done.map(([id, , v]) => id + ' → ' + v),
    table: [
      ['Call', 'Paint', 'Shown stock'],
      ...calls.map(([id, c], i) => [
        id,
        c,
        (mode === 'Arrival' ? done[i] : done.find((r) => r[0] === id))[2],
      ]),
    ],
    note: 'Each reply carries the ID supplied with the request. Completion order alone has no connection to paint colour.',
  }
}

const result = preview(
  "Arrival", // Match by · Arrival / Call ID
  true, // Blue finishes first
)
console.log(result)
```

**Apply** · Make blue finish first and compare matching by arrival with matching by ID. Associate outstanding calls with unique IDs, resolve by ID and check for unknown or duplicate responses before updating the conversation.

[Lesson](../guides/lab-ai.md#matching-tool-replies-to-their-calls) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-tool-replies-to-their-calls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-tool-replies-to-their-calls/SKILL.md) · [↑ Contents](#contents)

## Sequencing dependent tool calls

<!-- entry: sequencing-dependent-tool-calls -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sequencing-dependent-tool-calls.mjs
```

**File** · `sequencing-dependent-tool-calls.mjs`

```js
// Sequencing dependent tool calls
const preview = (m) => {
  const serial = m === 'Sequential'
  return {
    title: (serial ? 350 : 200) + ' ms to complete',
    table: [
      ['Lookup', 'Start ms', 'End ms'],
      ['Station ID', 0, 80],
      ['Timetable', 80, 200],
      ['Weather', serial ? 200 : 0, serial ? 350 : 150],
    ],
    trail: ['City', 'Station ID', 'Timetable'],
    note: 'The first two steps share a required value. Weather needs only the city, so its wait can overlap the other work.',
  }
}

const result = preview(
  "Sequential", // Schedule · Sequential / Independent reads together
)
console.log(result)
```

**Apply** · Change the schedule and inspect which task has to wait for a station ID. Describe dependencies explicitly. Run independent reads together, validate the station result and pass its returned identifier to the timetable lookup.

[Lesson](../guides/lab-ai.md#sequencing-dependent-tool-calls) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sequencing-dependent-tool-calls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sequencing-dependent-tool-calls/SKILL.md) · [↑ Contents](#contents)

## Using structured tool results

<!-- entry: using-structured-tool-results -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node using-structured-tool-results.mjs
```

**File** · `using-structured-tool-results.mjs`

```js
// Using structured tool results
const preview = (lang, g) => ({
  title: lang === 'English' ? 'Parcel weight' : 'Poids du colis',
  quote:
    lang === 'English' ? 'The parcel weighs ' + g + ' grams.' : 'Le colis pèse ' + g + ' grammes.',
  code: JSON.stringify({ structuredContent: { mass: g, unit: 'g' } }, null, 2),
  note: 'The next tool can read mass and unit directly. The translated sentence is available to the person using the app.',
})

const result = preview(
  "English", // Language · English / French
  1250, // Weight · 250–2000g
)
console.log(result)
```

**Apply** · Switch language and then change the parcel weight. Compare the text with the machine fields. Define the result schema and validate it before handing data to the next tool. Include a human-readable summary for clients that need text.

[Lesson](../guides/lab-ai.md#using-structured-tool-results) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-structured-tool-results) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-structured-tool-results/SKILL.md) · [↑ Contents](#contents)

## Reviewing a proposed action before execution

<!-- entry: reviewing-a-proposed-action-before-execution -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reviewing-a-proposed-action-before-execution.mjs
```

**File** · `reviewing-a-proposed-action-before-execution.mjs`

```js
// Reviewing a proposed action before execution
const preview = (approved, day) => ({
  title: approved && day === 'Tuesday' ? 'Ready for authorised dispatch' : 'Review required',
  before: 'Writing club · Monday',
  after: 'Writing club · ' + day,
  check: [
    ['Tuesday proposal confirmed', approved],
    ['Arguments still match Tuesday', day === 'Tuesday'],
  ],
  note: 'This is a dry run. No calendar is connected. The app must enforce permissions and verify the current proposal on the server.',
})

const result = preview(
  false, // Tuesday approved
  "Tuesday", // Current proposal · Tuesday / Wednesday
)
console.log(result)
```

**Apply** · Approve the Tuesday proposal, then switch the requested day and check the gate again. Store the reviewed arguments with a proposal ID. Recheck permission, confirmation and the exact proposed change before dispatching a side effect.

[Lesson](../guides/lab-ai.md#reviewing-a-proposed-action-before-execution) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reviewing-a-proposed-action-before-execution) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reviewing-a-proposed-action-before-execution/SKILL.md) · [↑ Contents](#contents)

## Stopping a repeated tool loop

<!-- entry: stopping-a-repeated-tool-loop -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node stopping-a-repeated-tool-loop.mjs
```

**File** · `stopping-a-repeated-tool-loop.mjs`

```js
// Stopping a repeated tool loop
const preview = (mode, max) => {
  const pages = mode === 'Normal' ? ['A', 'B', 'C'] : ['A', 'B', 'A'],
    seen = []
  let reason = 'End of results'
  for (const p of pages) {
    if (seen.includes(p)) {
      reason = 'Repeated page ' + p
      break
    }
    if (seen.length === max) {
      reason = 'Call budget reached'
      break
    }
    seen.push(p)
  }
  return {
    title: reason,
    log: seen.map((p, i) => 'Call ' + (i + 1) + ' · page ' + p),
    metrics: { Calls: seen.length, Limit: max },
    note: 'This catalogue is fixed for one search. A tool that intentionally polls for changing data needs a separate bounded policy.',
  }
}

const result = preview(
  "Circular", // Pagination · Circular / Normal
  4, // Call limit · 1–5
)
console.log(result)
```

**Apply** · Try a circular page token, then change the maximum call count. Track tool name, normalised arguments and relevant result state within a run. Add a hard call limit and stop earlier when repeated reads cannot make progress.

[Lesson](../guides/lab-ai.md#stopping-a-repeated-tool-loop) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stopping-a-repeated-tool-loop) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stopping-a-repeated-tool-loop/SKILL.md) · [↑ Contents](#contents)

## Handling tool failures without false success

<!-- entry: handling-tool-failures-without-false-success -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node handling-tool-failures-without-false-success.mjs
```

**File** · `handling-tool-failures-without-false-success.mjs`

```js
// Handling tool failures without false success
const preview = (mode) => {
  const ok = mode === 'Created',
    lost = mode === 'Lost reply'
  return {
    title: ok ? 'Draft confirmed' : lost ? 'Outcome unknown' : 'Request needs correction',
    code: lost
      ? 'No response received'
      : JSON.stringify(
          ok ? { isError: false, draftId: 'D12' } : { isError: true, reason: 'Template missing' },
        ),
    steps: ok
      ? ['Show draft D12']
      : lost
        ? ['Look up the request status', 'Retry only if safe']
        : ['Choose an available template', 'Validate the corrected request'],
    note: 'A received reply can describe a failure. A missing reply cannot establish whether the service completed the work.',
  }
}

const result = preview(
  "Created", // Outcome · Created / Missing template / Lost reply
)
console.log(result)
```

**Apply** · Select a missing template or a lost connection and compare the next safe step. Check the transport outcome, protocol errors and the tool’s error flag before reading successful content. Represent an uncertain outcome explicitly before trying a change again.

[Lesson](../guides/lab-ai.md#handling-tool-failures-without-false-success) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-tool-failures-without-false-success) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-tool-failures-without-false-success/SKILL.md) · [↑ Contents](#contents)
