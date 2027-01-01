[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Context and grounded responses

## Contents

[Planning a context window](#planning-a-context-window) · [Locating citations beside claims](#locating-citations-beside-claims) · [Resolving conflicting source versions](#resolving-conflicting-source-versions) · [Checking whether all parts can be answered](#checking-whether-all-parts-can-be-answered) · [Rewriting follow-up questions for search](#rewriting-follow-up-questions-for-search) · [Keeping headings with extracted passages](#keeping-headings-with-extracted-passages) · [Building a compact conversation memory](#building-a-compact-conversation-memory) · [Verifying a numeric claim against a source](#verifying-a-numeric-claim-against-a-source)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Planning a context window

<!-- entry: planning-a-context-window -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node planning-a-context-window.mjs
```

**File** · `planning-a-context-window.mjs`

```js
// Planning a context window
const preview = (n) => {
  const cap = 3300 - n,
    k = Math.floor(cap / 550)
  return {
    title: k + ' complete passages fit',
    slices: { Fixed: 700, Passages: 550 * k, Reply: n, Unused: cap - 550 * k },
    unit: ' tokens',
    note: 'This is a shared-window example. Confirm input, output and any additional reasoning limits for the model you use.',
  }
}

const result = preview(
  1100, // Reply reserve · 550–2200
)
console.log(result)
```

**Apply** · Increase the reply allowance and see how many complete 550-token passages still fit. Count tokens with the chosen model’s tokenizer, include tool definitions and formatting overhead, then pack ranked passages within a documented limit.

[Lesson](../guides/lab-ai.md#planning-a-context-window) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/planning-a-context-window) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/planning-a-context-window/SKILL.md) · [↑ Contents](#contents)

## Locating citations beside claims

<!-- entry: locating-citations-beside-claims -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node locating-citations-beside-claims.mjs
```

**File** · `locating-citations-beside-claims.mjs`

```js
// Locating citations beside claims
const preview = (m, b) => {
  const inline = m === 'Inline'
  return {
    title: b ? 'Two supported facts' : 'Locker location unconfirmed',
    quote:
      'Doors open at 10' +
      (inline ? ' [A]' : '') +
      '.' +
      (b ? ' Lockers are upstairs' + (inline ? ' [B]' : '') + '.' : '') +
      (inline ? '' : ' Sources [A]' + (b ? ' [B]' : '')),
    list: [
      '[A] Entrance notice · Open from 10',
      ...(b ? ['[B] Floor plan · Lockers on level 2'] : []),
    ],
    note: 'The mapping is written out here to illustrate the contract. Real claims still need a check against the source text.',
  }
}

const result = preview(
  "End list", // References · End list / Inline
  true, // Locker notice available
)
console.log(result)
```

**Apply** · Change the citation placement, then remove the locker notice to see what can still be said. Assign stable passage IDs during retrieval. Validate the returned references against the available IDs and inspect whether each passage supports its claim.

[Lesson](../guides/lab-ai.md#locating-citations-beside-claims) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/locating-citations-beside-claims) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/locating-citations-beside-claims/SKILL.md) · [↑ Contents](#contents)

## Resolving conflicting source versions

<!-- entry: resolving-conflicting-source-versions -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node resolving-conflicting-source-versions.mjs
```

**File** · `resolving-conflicting-source-versions.mjs`

```js
// Resolving conflicting source versions
const preview = (m, approved) => {
  const current = m === 'July' && approved
  return {
    title: current ? 'Use revision 2 · 8 seats' : 'Use revision 1 · 6 seats',
    table: [
      ['Document', 'Status', 'Eligible'],
      ['Rev 1', 'Approved', current ? 'Superseded' : 'Yes'],
      ['Rev 2', approved ? 'Effective July' : 'Draft', current ? 'Yes' : 'No'],
    ],
    note: 'This theatre keeps the previous approved policy active until an approved replacement takes effect.',
  }
}

const result = preview(
  "June", // Booking month · June / July
  true, // July revision approved
)
console.log(result)
```

**Apply** · Change the booking month and the approval state of the revised policy. Attach owner, approval status and effective interval to source records. Filter by the requested date before resolving conflicts or declining to choose.

[Lesson](../guides/lab-ai.md#resolving-conflicting-source-versions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resolving-conflicting-source-versions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resolving-conflicting-source-versions/SKILL.md) · [↑ Contents](#contents)

## Checking whether all parts can be answered

<!-- entry: checking-whether-all-parts-can-be-answered -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-whether-all-parts-can-be-answered.mjs
```

**File** · `checking-whether-all-parts-can-be-answered.mjs`

```js
// Checking whether all parts can be answered
const preview = (wheel, hours) => ({
  title: Number(wheel) + Number(hours) + ' of 2 questions supported',
  quote:
    (wheel ? 'A pottery wheel is listed.' : 'I could not confirm equipment.') +
    ' ' +
    (hours ? 'Sunday hours are 11–3.' : 'Sunday opening is unconfirmed.'),
  check: [
    ['Equipment evidence', wheel],
    ['Opening hours evidence', hours],
  ],
  note: 'The missing details can be sent back to the studio. An unconfirmed Sunday is different from a closed Sunday.',
})

const result = preview(
  true, // Equipment list
  false, // Sunday hours
)
console.log(result)
```

**Apply** · Remove one source at a time and see how the answer changes. Split a request into independent questions, map evidence to each and include an explicit unknown state. Never infer a negative answer from silence.

[Lesson](../guides/lab-ai.md#checking-whether-all-parts-can-be-answered) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-whether-all-parts-can-be-answered) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-whether-all-parts-can-be-answered/SKILL.md) · [↑ Contents](#contents)

## Rewriting follow-up questions for search

<!-- entry: rewriting-follow-up-questions-for-search -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node rewriting-follow-up-questions-for-search.mjs
```

**File** · `rewriting-follow-up-questions-for-search.mjs`

```js
// Rewriting follow-up questions for search
const preview = (topic) => ({
  title: topic === 'Both' ? 'Clarify the subject' : 'Search with context',
  before: 'What about weekends?',
  after:
    topic === 'Both'
      ? 'Do you mean the pool or the cafe?'
      : topic + ' opening hours on Saturday and Sunday',
  tokens: topic === 'Both' ? ['Pool', 'Cafe', 'Weekend'] : [topic, 'Weekend'],
  note: 'The rewrite adds an established topic. It leaves the actual opening hours for the source to establish.',
})

const result = preview(
  "Pool", // Previous topic · Pool / Cafe / Both
)
console.log(result)
```

**Apply** · Change the recent topic and inspect the rewritten query or clarification. Extract the active entity and time from recent messages. Preserve the user’s original wording separately and ask for clarification if several entities fit.

[Lesson](../guides/lab-ai.md#rewriting-follow-up-questions-for-search) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rewriting-follow-up-questions-for-search) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rewriting-follow-up-questions-for-search/SKILL.md) · [↑ Contents](#contents)

## Keeping headings with extracted passages

<!-- entry: keeping-headings-with-extracted-passages -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node keeping-headings-with-extracted-passages.mjs
```

**File** · `keeping-headings-with-extracted-passages.mjs`

```js
// Keeping headings with extracted passages
const preview = (h, p) => ({
  title: h ? p + ' turnaround' : 'Unlabelled fragment',
  tree: (h ? 'Orders\n└─ ' + p + ' paper\n   └─ ' : '') + 'Allow five days.',
  code: '/guide/orders#' + p.toLowerCase(),
  note: 'The anchor records where the text came from. Including the heading in the retrieved text explains which item needs five days.',
})

const result = preview(
  true, // Include heading
  "Cotton", // Paper · Cotton / Recycled
)
console.log(result)
```

**Apply** · Add the section path and change which paper the passage came from. Parse heading levels and attach the active hierarchy and section anchor to each chunk. Do not join text across unrelated headings merely to fill a token quota.

[Lesson](../guides/lab-ai.md#keeping-headings-with-extracted-passages) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-headings-with-extracted-passages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-headings-with-extracted-passages/SKILL.md) · [↑ Contents](#contents)

## Building a compact conversation memory

<!-- entry: building-a-compact-conversation-memory -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node building-a-compact-conversation-memory.mjs
```

**File** · `building-a-compact-conversation-memory.mjs`

```js
// Building a compact conversation memory
const preview = (size, blue) => ({
  title: 'Current brief · ' + (size ? 'A3' : 'A4'),
  log: [
    '1 · Set A4',
    '2 · ' + (blue ? 'Use blue' : 'Maybe blue'),
    '3 · ' + (size ? 'Change to A3' : 'Could A3 work?'),
  ],
  table: [
    ['Field', 'Confirmed', 'Evidence'],
    ['Size', size ? 'A3' : 'A4', size ? 'Turn 3' : 'Turn 1'],
    ['Colour', blue ? 'Blue' : 'Open', blue ? 'Turn 2' : '—'],
  ],
  note: 'The compact brief records decisions. A suggestion can remain a question until someone confirms it.',
})

const result = preview(
  true, // Accept size change
  false, // Blue confirmed
)
console.log(result)
```

**Apply** · Confirm the size change and choose whether the colour idea is a decision or a suggestion. Record the value, supporting turn and whether a decision was replaced. Keep unresolved questions separate and expire memory when the task ends.

[Lesson](../guides/lab-ai.md#building-a-compact-conversation-memory) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/building-a-compact-conversation-memory) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/building-a-compact-conversation-memory/SKILL.md) · [↑ Contents](#contents)

## Verifying a numeric claim against a source

<!-- entry: verifying-a-numeric-claim-against-a-source -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node verifying-a-numeric-claim-against-a-source.mjs
```

**File** · `verifying-a-numeric-claim-against-a-source.mjs`

```js
// Verifying a numeric claim against a source
const preview = (claim) => {
  const grams = claim.startsWith('250') ? 250 : claim.startsWith('1') ? 1000 : 4000
  return {
    title: grams === 1000 ? 'Weight supported' : 'Check the box total',
    quote: claim,
    code: '4 packets × 250 g = 1000 g',
    metrics: { 'Claim in grams': grams, 'Expected grams': 1000 },
    note: 'This small example checks predefined claims for one product. Real documents also need item, date and scope checks.',
  }
}

const result = preview(
  "250 g per box", // Claim · 250 g per box / 1 kg per box / 4 kg per box
)
console.log(result)
```

**Apply** · Choose the proposed box weight and inspect how it compares with the source arithmetic. Extract quantity, unit and scope as separate fields. Convert compatible units deterministically and route unmatched claims for review.

[Lesson](../guides/lab-ai.md#verifying-a-numeric-claim-against-a-source) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/verifying-a-numeric-claim-against-a-source) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/verifying-a-numeric-claim-against-a-source/SKILL.md) · [↑ Contents](#contents)
