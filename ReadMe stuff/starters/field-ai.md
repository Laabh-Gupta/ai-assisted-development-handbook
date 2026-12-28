[All starters](README.md) · [Guide](../guides/field-ai.md)

# AI & Data Science · New examples

## Contents

[Embedding and chunk design](#embedding-and-chunk-design) · [Similarity search](#similarity-search) · [Hybrid search](#hybrid-search) · [Vector index tuning](#vector-index-tuning) · [Recommendation feed ranking](#recommendation-feed-ranking) · [LLM answer evaluation](#llm-answer-evaluation) · [Training dataset curation](#training-dataset-curation) · [Model evaluation harness](#model-evaluation-harness) · [Machine learning pipeline](#machine-learning-pipeline) · [Reusable prompt patterns](#reusable-prompt-patterns) · [Prompt improvement workshop](#prompt-improvement-workshop) · [TypeScript MCP tools](#typescript-mcp-tools) · [Stateful Cloudflare agents](#stateful-cloudflare-agents) · [Authoring an agent skill](#authoring-an-agent-skill)

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Embedding and chunk design

<!-- entry: embedding-and-chunk-design -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use embedding-strategies with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node embedding-and-chunk-design.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/embedding-strategies
```

**File** · `embedding-and-chunk-design.mjs`

```js
// Embedding and chunk design · local teaching model
// Adjust the passage length and overlap for a 2,400-token guide. Repeated text also needs to be embedded.
const preview = (length, overlap) => {
  const count = 1 + Math.ceil((2400 - length) / (length - overlap))
  return {
    Passages: count,
    'Repeated tokens': (count - 1) * overlap,
    'Tokens to encode': 2400 + (count - 1) * overlap,
  }
}

const result = preview(
  400, // Passage length (200–800 tokens)
  50, // Overlap (0–150 tokens)
)
console.table(result)
```

**Apply** · Adjust the passage length and overlap for a 2,400-token guide. Repeated text also needs to be embedded. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#embedding-and-chunk-design) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/embedding-and-chunk-design) · [↑ Contents](#contents)

## Similarity search

<!-- entry: similarity-search -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use similarity-search-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node similarity-search.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/similarity-search-patterns
```

**File** · `similarity-search.mjs`

```js
// Similarity search · local teaching model
// Change the cut-off and result limit for a shopper asking how to edit an order.
const preview = (min, limit) => {
  const hits = [
    ['Edit order', 95],
    ['Cancel order', 78],
    ['Gift wrap', 43],
  ]
    .filter(([, score]) => score >= min)
    .slice(0, limit)
  return {
    Matches: hits.length,
    Articles: hits.map(([title]) => title).join(' · ') || 'No close match',
    'Lowest score': hits.at(-1)?.[1] ?? 'None',
  }
}

const result = preview(
  60, // Minimum score (0–100)
  3, // Result limit (1–3)
)
console.table(result)
```

**Apply** · Change the cut-off and result limit for a shopper asking how to edit an order. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#similarity-search) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/similarity-search) · [↑ Contents](#contents)

## Hybrid search

<!-- entry: hybrid-search -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use hybrid-search-implementation with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node hybrid-search.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/hybrid-search-implementation
```

**File** · `hybrid-search.mjs`

```js
// Hybrid search · local teaching model
// Blend two sample rankings and see when the best article changes. The scores are precomputed for each question.
const preview = (query, weight) => {
  const scores =
    query === 'E14'
      ? [100, 80, 0, 55]
      : query === 'E14 card refused'
        ? [96, 70, 36, 94]
        : [0, 68, 35, 96]
  const blend = (i) =>
    Math.round((scores[i] * weight + scores[i + 1] * (100 - weight)) / 100)
  const a = blend(0),
    b = blend(2)
  return {
    'Error E14': a,
    'Payment help': b,
    'First result': a === b ? 'Tied' : a > b ? 'Error E14' : 'Payment help',
  }
}

const result = preview(
  'E14 card refused', // Search (E14 card refused / Why did payment fail? / E14)
  50, // Keyword weight (0–100 %)
)
console.table(result)
```

**Apply** · Blend two sample rankings and see when the best article changes. The scores are precomputed for each question. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#hybrid-search) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/hybrid-search) · [↑ Contents](#contents)

## Vector index tuning

<!-- entry: vector-index-tuning -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use vector-index-tuning with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node vector-index-tuning.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/vector-index-tuning
```

**File** · `vector-index-tuning.mjs`

```js
// Vector index tuning · local teaching model
// Explore three fictional benchmark runs. Set a time budget and see which runs retrieve at least nine of ten reference matches.
const preview = (size, budget) => {
  const [found, ms] = { Small: [7, 8], Medium: [9, 21], Large: [10, 47] }[size]
  return {
    'Recall at ten': found * 10 + '%',
    'Run time': ms + ' ms',
    'Within both targets':
      found >= 9 && ms <= budget ? 'Yes' : ms > budget ? 'Too slow' : 'Too few matches',
  }
}

const result = preview(
  'Small', // Candidates checked (Small / Medium / Large)
  25, // Time budget (5–60 ms)
)
console.table(result)
```

**Apply** · Explore three fictional benchmark runs. Set a time budget and see which runs retrieve at least nine of ten reference matches. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#vector-index-tuning) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/vector-index-tuning) · [↑ Contents](#contents)

## Recommendation feed ranking

<!-- entry: recommendation-feed-ranking -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use recsys-pipeline-architect with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node recommendation-feed-ranking.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/machine-learning-ops/skills/recsys-pipeline-architect
```

**File** · `recommendation-feed-ranking.mjs`

```js
// Recommendation feed ranking · local teaching model
// Choose a feed policy and remove the most popular article. There are two places in the feed.
const preview = (policy, read) => {
  const pool = [
    ['Colour', 96, 'Design'],
    ['Spacing', 88, 'Design'],
    ['SQL', 81, 'Data'],
  ].filter((_, i) => !read || i > 0)
  const selected = pool
    .filter((item, i) => i === 0 || policy === 'Highest score' || item[2] !== pool[0][2])
    .slice(0, 2)
  return {
    Eligible: pool.length,
    Feed: selected.map((p) => p[0]).join(' → '),
    Topics: new Set(selected.map((p) => p[2])).size,
  }
}

const result = preview(
  'Highest score', // Feed policy (Highest score / Mix topics)
  false, // Already read the top essay
)
console.table(result)
```

**Apply** · Choose a feed policy and remove the most popular article. There are two places in the feed. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#recommendation-feed-ranking) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recommendation-feed-ranking) · [↑ Contents](#contents)

## LLM answer evaluation

<!-- entry: llm-answer-evaluation -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use llm-evaluation with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node llm-answer-evaluation.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/llm-evaluation
```

**File** · `llm-answer-evaluation.mjs`

```js
// LLM answer evaluation · local teaching model
// Score a set of twenty answers. In this example a critical error always needs review, even when the pass rate reaches 90%.
const preview = (misses, critical) => {
  const passed = 20 - misses - Number(critical)
  return {
    Passed: passed + ' of 20',
    'Pass rate': passed * 5 + '%',
    Decision: critical
      ? 'Review critical answer'
      : passed >= 18
        ? 'Meets sample target'
        : 'Review misses',
  }
}

const result = preview(
  1, // Ordinary misses (0–10)
  true, // One critical error
)
console.table(result)
```

**Apply** · Score a set of twenty answers. In this example a critical error always needs review, even when the pass rate reaches 90%. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#llm-answer-evaluation) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/llm-answer-evaluation) · [↑ Contents](#contents)

## Training dataset curation

<!-- entry: training-dataset-curation -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use dataset-curation with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node training-dataset-curation.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-finetuning/skills/dataset-curation
```

**File** · `training-dataset-curation.mjs`

```js
// Training dataset curation · local teaching model
// Clean 200 approved threads with 12 incomplete records and a separate group of repeats. Adjust how many clean threads to reserve.
const preview = (repeats, share) => {
  const unique = 200 - 12 - repeats
  const held = Math.round((unique * share) / 100)
  return { Kept: unique, Training: unique - held, Evaluation: held, Excluded: 200 - unique }
}

const result = preview(
  24, // Repeated threads (0–60)
  20, // Evaluation share (10–40 %)
)
console.table(result)
```

**Apply** · Clean 200 approved threads with 12 incomplete records and a separate group of repeats. Adjust how many clean threads to reserve. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#training-dataset-curation) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/training-dataset-curation) · [↑ Contents](#contents)

## Model evaluation harness

<!-- entry: model-evaluation-harness -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use eval-harness-first with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node model-evaluation-harness.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-finetuning/skills/eval-harness-first
```

**File** · `model-evaluation-harness.mjs`

```js
// Model evaluation harness · local teaching model
// Match or beat the original 16 easy passes and 9 hard passes. Compare the total with the result for each group.
const preview = (easy, hard) => ({
  Total: easy + hard + ' / 30',
  'Change from baseline': easy + hard - 25,
  'Easy change': easy - 16,
  'Hard change': hard - 9,
  Decision:
    hard < 9
      ? 'Hard cases regressed'
      : easy < 16
        ? 'Easy cases regressed'
        : 'Both targets met',
})

const result = preview(
  19, // Easy passes (0–20)
  8, // Hard passes (0–10)
)
console.table(result)
```

**Apply** · Match or beat the original 16 easy passes and 9 hard passes. Compare the total with the result for each group. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#model-evaluation-harness) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/model-evaluation-harness) · [↑ Contents](#contents)

## Machine learning pipeline

<!-- entry: machine-learning-pipeline -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use ml-pipeline-workflow with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node machine-learning-pipeline.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/machine-learning-ops/skills/ml-pipeline-workflow
```

**File** · `machine-learning-pipeline.mjs`

```js
// Machine learning pipeline · local teaching model
// Walk a fictional forecast through validation, training and review. This team accepts mean error up to ten units.
const preview = (valid, error, approved) => ({
  Training: valid ? 'Completed' : 'Blocked by schema',
  Evaluation: !valid ? 'Skipped' : error > 10 ? 'Error too high' : 'Passed',
  Release:
    !valid || error > 10
      ? 'Keep previous model'
      : approved
        ? 'Ready to release'
        : 'Waiting for review',
})

const result = preview(
  true, // Date column present
  8, // Mean error (0–25 units)
  false, // Review approved
)
console.table(result)
```

**Apply** · Walk a fictional forecast through validation, training and review. This team accepts mean error up to ten units. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#machine-learning-pipeline) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/machine-learning-pipeline) · [↑ Contents](#contents)

## Reusable prompt patterns

<!-- entry: reusable-prompt-patterns -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use prompt-engineering-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node reusable-prompt-patterns.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/prompt-engineering-patterns
```

**File** · `reusable-prompt-patterns.mjs`

```js
// Reusable prompt patterns · local teaching model
// Build the instruction for a bug report. Switch who will read it and how the answer should be structured.
const preview = (reader, format, example) => ({
  Task: 'Summarize the report for a ' + reader.toLowerCase() + '.',
  Return:
    format === 'JSON'
      ? 'JSON with symptom and nextCheck'
      : 'Two bullets for symptom and next check',
  Example: example
    ? format === 'JSON'
      ? JSON.stringify({ symptom: 'Blank page', nextCheck: 'Check logs' })
      : 'Blank page · Check logs'
    : 'No example',
  Fallback: 'Mark missing facts as unknown.',
})

const result = preview(
  'Support lead', // Reader (Support lead / Engineer)
  'Two bullets', // Format (Two bullets / JSON)
  true, // Example included
)
console.table(result)
```

**Apply** · Build the instruction for a bug report. Switch who will read it and how the answer should be structured. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#reusable-prompt-patterns) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reusable-prompt-patterns) · [↑ Contents](#contents)

## Prompt improvement workshop

<!-- entry: prompt-improvement-workshop -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use prompt-optimizer with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node prompt-improvement-workshop.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/prompt-optimizer
```

**File** · `prompt-improvement-workshop.mjs`

```js
// Prompt improvement workshop · local teaching model
// Add constraints to the request and read the resulting prompt. These checks inspect the wording locally.
const preview = (audience, words, empty) => ({
  Prompt:
    'Summarize the merged fixes' +
    (audience ? ' for customers' : '') +
    ' in at most ' +
    words +
    ' words.' +
    (empty ? ' If none are listed, say no fixes were supplied.' : ''),
  Specified: [audience && 'reader', 'length', empty && 'fallback']
    .filter(Boolean)
    .join(' · '),
  'Still missing':
    [!audience && 'reader', !empty && 'fallback'].filter(Boolean).join(' · ') ||
    'All three covered',
})

const result = preview(
  true, // Specify audience
  60, // Maximum words (20–120)
  false, // Handle missing input
)
console.table(result)
```

**Apply** · Add constraints to the request and read the resulting prompt. These checks inspect the wording locally. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#prompt-improvement-workshop) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prompt-improvement-workshop) · [↑ Contents](#contents)

## TypeScript MCP tools

<!-- entry: typescript-mcp-tools -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use typescript-mcp-server-generator with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node typescript-mcp-tools.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/typescript-mcp-server-generator
```

**File** · `typescript-mcp-tools.mjs`

```js
// TypeScript MCP tools · local teaching model
// Send a simulated request to a read-only order tool. Two unavailable cases share one response to protect order details.
const preview = (id, allowed) => {
  const valid = /^ORD-\d+$/.test(id)
  const visible = valid && allowed && id === 'ORD-42'
  return {
    Tool: 'lookup_order',
    Input: valid ? 'Valid ID' : 'Invalid format',
    Response: !valid
      ? 'Use ORD and a number'
      : visible
        ? 'Dispatched'
        : 'Order unavailable',
    'Fields returned': visible ? 'status' : 'None',
  }
}

const result = preview(
  'ORD-42', // Order number (ORD-42 / ORD-99 / Malformed)
  true, // Caller owns order
)
console.table(result)
```

**Apply** · Send a simulated request to a read-only order tool. Two unavailable cases share one response to protect order details. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#typescript-mcp-tools) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/typescript-mcp-tools) · [↑ Contents](#contents)

## Stateful Cloudflare agents

<!-- entry: stateful-cloudflare-agents -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use agents-sdk with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node stateful-cloudflare-agents.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/agents-sdk
```

**File** · `stateful-cloudflare-agents.mjs`

```js
// Stateful Cloudflare agents · local teaching model
// Choose a saved book and replay a page-turn event. A previously handled event should leave the page alone.
const preview = (book, event, step) => {
  const page = book === 'Wildlife' ? 12 : 41
  return {
    Instance: 'reader-7 / ' + book,
    'Saved page': page,
    'Resume on': page + (event === 'New event' ? step : 0),
    Event: event === 'New event' ? 'Applied once' : 'Already handled',
  }
}

const result = preview(
  'Wildlife', // Book (Wildlife / Space)
  'New event', // Page turn (New event / Repeated event)
  2, // Pages to advance (1–8)
)
console.table(result)
```

**Apply** · Choose a saved book and replay a page-turn event. A previously handled event should leave the page alone. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#stateful-cloudflare-agents) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stateful-cloudflare-agents) · [↑ Contents](#contents)

## Authoring an agent skill

<!-- entry: authoring-an-agent-skill -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use writing-skills with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node authoring-an-agent-skill.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills
```

**File** · `authoring-an-agent-skill.mjs`

```js
// Authoring an agent skill · local teaching model
// Try a simple phrase matcher against two tasks. It illustrates how a vague trigger can select the wrong work.
const preview = (scope, request, check) => {
  const match = scope === 'Review anything' || scope === request
  return {
    Selected: match ? 'Yes' : 'No',
    Routing: match === (request === 'Review release notes') ? 'As intended' : 'Too broad',
    'Completion rule': check ? 'Check each change against a merged fix' : 'Missing',
  }
}

const result = preview(
  'Review release notes', // Description (Review release notes / Review anything)
  'Review an icon', // Request (Review an icon / Review release notes)
  true, // Finish check present
)
console.table(result)
```

**Apply** · Try a simple phrase matcher against two tasks. It illustrates how a vague trigger can select the wrong work. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-ai.md#authoring-an-agent-skill) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/authoring-an-agent-skill) · [↑ Contents](#contents)
