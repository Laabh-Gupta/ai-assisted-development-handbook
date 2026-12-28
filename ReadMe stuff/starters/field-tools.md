[All starters](README.md) · [Guide](../guides/field-tools.md)

# Tools & Workflows · New examples

## Contents

[Feature brainstorming](#feature-brainstorming) · [Stress-test a product idea](#stress-test-a-product-idea) · [Technical research notes](#technical-research-notes) · [Feature specifications](#feature-specifications) · [Breaking a spec into tickets](#breaking-a-spec-into-tickets) · [Implementation planning](#implementation-planning) · [Working through a plan](#working-through-a-plan) · [Domain modelling](#domain-modelling) · [Designing module boundaries](#designing-module-boundaries) · [Architecture improvement review](#architecture-improvement-review) · [Simplifying existing code](#simplifying-existing-code) · [Dependency upgrade planning](#dependency-upgrade-planning) · [Advanced TypeScript types](#advanced-typescript-types) · [Project instructions with AGENTS.md](#project-instructions-with-agentsmd) · [Writing instructions for coding agents](#writing-instructions-for-coding-agents) · [Coding session handoff](#coding-session-handoff) · [Coding session retrospective](#coding-session-retrospective) · [Parallel work with Git worktrees](#parallel-work-with-git-worktrees) · [Writing clear Git commits](#writing-clear-git-commits) · [Pull request descriptions](#pull-request-descriptions) · [Requesting a code review](#requesting-a-code-review) · [Handling code review feedback](#handling-code-review-feedback) · [Finishing a development branch](#finishing-a-development-branch) · [Before and after PR screenshots](#before-and-after-pr-screenshots) · [Issue triage](#issue-triage) · [Writing a project README](#writing-a-project-readme) · [Co-writing documentation](#co-writing-documentation) · [Excalidraw system diagrams](#excalidraw-system-diagrams) · [Architecture decision records](#architecture-decision-records) · [Changelog generation](#changelog-generation) · [Monorepo workspaces](#monorepo-workspaces) · [Turborepo build caching](#turborepo-build-caching) · [Python environments with uv](#python-environments-with-uv) · [Packaging a Python project](#packaging-a-python-project) · [Type-safe Python interfaces](#type-safe-python-interfaces) · [Profiling Python performance](#profiling-python-performance) · [Reliable Bash scripts](#reliable-bash-scripts) · [ShellCheck configuration](#shellcheck-configuration) · [Finding Redis documentation with MCP](#finding-redis-documentation-with-mcp) · [Adding Swift packages in Xcode](#adding-swift-packages-in-xcode)

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Feature brainstorming

<!-- entry: feature-brainstorming -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use brainstorming with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node feature-brainstorming.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming
```

**File** · `feature-brainstorming.mjs`

```js
// Feature brainstorming · local teaching model
// Pick a reading need and a time budget. Compare two options with sample effort estimates.
const preview = (need, days) => {
  const sync = need === 'Several devices'
  const effort = sync ? 5 : 1
  return {
    Idea: sync ? 'Account-based sync' : 'Save a local position',
    Estimate: effort + ' days',
    'Time remaining': days - effort + ' days',
    Experiment:
      days < effort
        ? 'Prototype the handoff first'
        : sync
          ? 'Reopen on a second phone'
          : 'Reopen the tab',
  }
}

const result = preview(
  'Same browser', // Need (Same browser / Several devices)
  3, // Days available (1–8)
)
console.table(result)
```

**Apply** · Pick a reading need and a time budget. Compare two options with sample effort estimates. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#feature-brainstorming) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/feature-brainstorming) · [↑ Contents](#contents)

## Stress-test a product idea

<!-- entry: stress-test-a-product-idea -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use grilling with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node stress-test-a-product-idea.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/productivity/grilling
```

**File** · `stress-test-a-product-idea.mjs`

```js
// Stress-test a product idea · local teaching model
// Make two decisions for shared folders and see which question should come next.
const preview = (invites, exit) => ({
  Resolved: Number(invites !== 'Undecided') + Number(exit !== 'Undecided') + ' of 2',
  'Next question':
    invites === 'Undecided'
      ? 'Who can invite someone?'
      : exit === 'Undecided'
        ? 'What happens to files when a member leaves?'
        : 'How will a member know what changed?',
  Policy: invites + ' · ' + exit,
})

const result = preview(
  'Undecided', // Invites (Undecided / Owner only / All editors)
  'Undecided', // Leaving the team (Undecided / Remove access / Transfer files first)
)
console.table(result)
```

**Apply** · Make two decisions for shared folders and see which question should come next. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#stress-test-a-product-idea) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stress-test-a-product-idea) · [↑ Contents](#contents)

## Technical research notes

<!-- entry: technical-research-notes -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use research with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node technical-research-notes.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/research
```

**File** · `technical-research-notes.mjs`

```js
// Technical research notes · local teaching model
// Build the evidence for a file import decision. Compare the documented release with a test on the installed one.
const preview = (docs, test) => ({
  Reference: docs,
  Observation: test,
  Next:
    test === 'Failed'
      ? 'Record the failing file'
      : test === 'Not tested'
        ? 'Run the small import'
        : docs === 'Other version'
          ? 'Check the matching release notes'
          : 'Document the verified case',
})

const result = preview(
  'Same version', // Docs (Same version / Other version)
  'Not tested', // Fixture (Not tested / Passed / Failed)
)
console.table(result)
```

**Apply** · Build the evidence for a file import decision. Compare the documented release with a test on the installed one. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#technical-research-notes) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/technical-research-notes) · [↑ Contents](#contents)

## Feature specifications

<!-- entry: feature-specifications -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use to-spec with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node feature-specifications.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/to-spec
```

**File** · `feature-specifications.mjs`

```js
// Feature specifications · local teaching model
// Write a rule for exporting 12 orders. A filter normally leaves three rows visible.
const preview = (scope, none, header) => {
  const rows = scope === 'All orders' ? 12 : none ? 0 : 3
  return {
    Requirement:
      'Export ' + scope.toLowerCase() + (header ? ' with' : ' without') + ' a header.',
    Orders: rows,
    'File lines': rows + Number(header),
    'Empty result': rows ? 'Has orders' : header ? 'Header only' : 'Empty file',
  }
}

const result = preview(
  'Visible orders', // Scope (Visible orders / All orders)
  false, // Filter matches nothing
  true, // Include header
)
console.table(result)
```

**Apply** · Write a rule for exporting 12 orders. A filter normally leaves three rows visible. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#feature-specifications) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/feature-specifications) · [↑ Contents](#contents)

## Breaking a spec into tickets

<!-- entry: breaking-a-spec-into-tickets -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use to-tickets with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node breaking-a-spec-into-tickets.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/to-tickets
```

**File** · `breaking-a-spec-into-tickets.mjs`

```js
// Breaking a spec into tickets · local teaching model
// Complete the first download and choose whether preferences are in scope. Watch which tasks can begin.
const preview = (basic, prefs, docs) => {
  const next = [
    !basic && 'Download',
    basic && prefs && 'Preferences',
    basic && !docs && 'Help article',
  ].filter(Boolean)
  return {
    'In scope': 2 + Number(prefs),
    'Ready to work on': next.join(' · ') || 'Nothing left',
    'Blocked by download': basic ? 0 : Number(prefs) + Number(!docs),
  }
}

const result = preview(
  false, // Basic download ready
  true, // Include saved preferences
  false, // Help article written
)
console.table(result)
```

**Apply** · Complete the first download and choose whether preferences are in scope. Watch which tasks can begin. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#breaking-a-spec-into-tickets) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/breaking-a-spec-into-tickets) · [↑ Contents](#contents)

## Implementation planning

<!-- entry: implementation-planning -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use writing-plans with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node implementation-planning.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans
```

**File** · `implementation-planning.mjs`

```js
// Implementation planning · local teaching model
// Move through a small search feature plan. Choose whether the feature also needs a saved preference.
const preview = (step, save) => {
  const steps = [
    ['fixtures.json', 'Add two categories', 'Check fixture loads'],
    ['filter.js', 'Select matching entries', 'Run filter tests'],
    [
      'Search.jsx',
      save ? 'Wire controls and save choice' : 'Wire controls',
      'Try both categories',
    ],
  ]
  const [file, task, test] = steps[step - 1]
  return {
    File: file,
    Action: task,
    Check: test,
    'Final check': save ? 'Reload and confirm selection' : 'Clear and show all',
  }
}

const result = preview(
  1, // Step (1–3)
  true, // Remember the choice
)
console.table(result)
```

**Apply** · Move through a small search feature plan. Choose whether the feature also needs a saved preference. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#implementation-planning) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/implementation-planning) · [↑ Contents](#contents)

## Working through a plan

<!-- entry: working-through-a-plan -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use executing-plans with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node working-through-a-plan.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans
```

**File** · `working-through-a-plan.mjs`

```js
// Working through a plan · local teaching model
// Set the current step and its latest check. The plan has five steps in order.
const preview = (step, check) => {
  const done = step - 1 + Number(check === 'Passed')
  return {
    Verified: done + ' of 5',
    Remaining: 5 - done,
    Next:
      done === 5
        ? 'Review the completed change'
        : check === 'Failed'
          ? 'Investigate step ' + step
          : check === 'Waiting'
            ? 'Run check ' + step
            : 'Start step ' + (step + 1),
  }
}

const result = preview(
  3, // Current step (1–5)
  'Passed', // Latest check (Passed / Failed / Waiting)
)
console.table(result)
```

**Apply** · Set the current step and its latest check. The plan has five steps in order. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#working-through-a-plan) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/working-through-a-plan) · [↑ Contents](#contents)

## Domain modelling

<!-- entry: domain-modelling -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use domain-modeling with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node domain-modelling.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/domain-modeling
```

**File** · `domain-modelling.mjs`

```js
// Domain modelling · local teaching model
// Explore a library with three copies of one title. A waiting list gets first choice of available copies.
const preview = (loans, waiting) => {
  const onShelf = 3 - loans
  const reserved = Math.min(onShelf, waiting)
  return {
    'On shelf': onShelf,
    'Held for readers': reserved,
    'Free to borrow': onShelf - reserved,
    'Still waiting': waiting - reserved,
  }
}

const result = preview(
  2, // Active loans (0–3)
  1, // Readers waiting (0–4)
)
console.table(result)
```

**Apply** · Explore a library with three copies of one title. A waiting list gets first choice of available copies. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#domain-modelling) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/domain-modelling) · [↑ Contents](#contents)

## Designing module boundaries

<!-- entry: designing-module-boundaries -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use codebase-design with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node designing-module-boundaries.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/codebase-design
```

**File** · `designing-module-boundaries.mjs`

```js
// Designing module boundaries · local teaching model
// Choose where shipping rules live. See how many places need to know how to call a carrier.
const preview = (pages, style) => {
  const shared = style === 'Shared module'
  return {
    'Carrier integrations': shared ? 1 : pages,
    'Page call': shared ? 'getQuote(cart)' : 'lookup + adjust + round',
    'Places to change provider': shared ? 1 : pages,
  }
}

const result = preview(
  5, // Pages using quotes (2–12)
  'Each page', // Boundary (Shared module / Each page)
)
console.table(result)
```

**Apply** · Choose where shipping rules live. See how many places need to know how to call a carrier. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#designing-module-boundaries) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/designing-module-boundaries) · [↑ Contents](#contents)

## Architecture improvement review

<!-- entry: architecture-improvement-review -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use improve-codebase-architecture with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node architecture-improvement-review.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/improve-codebase-architecture
```

**File** · `architecture-improvement-review.mjs`

```js
// Architecture improvement review · local teaching model
// Move validation from eight separate callers into one shared module. A partially finished migration still has old rules.
const preview = (moved, changes) => {
  const sites = 8 - moved + Number(moved > 0)
  return {
    'Legacy checks': 8 - moved,
    'Rule locations': sites,
    'Estimated edits per year': sites * changes,
    'Edits avoided': (8 - sites) * changes,
  }
}

const result = preview(
  4, // Callers migrated (0–8)
  4, // Rule changes per year (1–12)
)
console.table(result)
```

**Apply** · Move validation from eight separate callers into one shared module. A partially finished migration still has old rules. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#architecture-improvement-review) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/architecture-improvement-review) · [↑ Contents](#contents)

## Simplifying existing code

<!-- entry: simplifying-existing-code -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use code-simplifier with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node simplifying-existing-code.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/code-simplifier
```

**File** · `simplifying-existing-code.mjs`

```js
// Simplifying existing code · local teaching model
// A member earns 10% off from 50 units. Compare a faithful rewrite with one that overlooks the exact boundary.
const preview = (amount, member, rule) => {
  const old = member && amount >= 50 ? amount * 10 : 0
  const revised =
    !member || amount < 50 || (amount === 50 && rule === 'Over 50') ? 0 : amount * 10
  return {
    'Original discount': old + ' cents',
    'New discount': revised + ' cents',
    Comparison: old === revised ? 'Same result' : 'Changed behaviour',
  }
}

const result = preview(
  50, // Basket (40–60)
  true, // Member
  'At least 50', // Rewrite (At least 50 / Over 50)
)
console.table(result)
```

**Apply** · A member earns 10% off from 50 units. Compare a faithful rewrite with one that overlooks the exact boundary. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#simplifying-existing-code) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/simplifying-existing-code) · [↑ Contents](#contents)

## Dependency upgrade planning

<!-- entry: dependency-upgrade-planning -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use dependency-upgrade with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node dependency-upgrade-planning.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/framework-migration/skills/dependency-upgrade
```

**File** · `dependency-upgrade-planning.mjs`

```js
// Dependency upgrade planning · local teaching model
// Plan a fictional migration from framework 2 to 3. Check what the other packages accept.
const preview = (target, chart, theme) => {
  const n = target.slice(-1)
  const blockers = [!chart.includes(n) && 'Charts', !theme.includes(n) && 'Theme'].filter(
    Boolean,
  )
  return {
    Target: target,
    Incompatible: blockers.join(' · ') || 'None',
    Next: blockers.length ? 'Find compatible packages' : 'Try a clean build and tests',
  }
}

const result = preview(
  'Version 3', // Target (Version 3 / Version 2)
  'Only 2', // Chart support (Only 2 / 2 and 3)
  '2 and 3', // Theme support (2 and 3 / Only 3)
)
console.table(result)
```

**Apply** · Plan a fictional migration from framework 2 to 3. Check what the other packages accept. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#dependency-upgrade-planning) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/dependency-upgrade-planning) · [↑ Contents](#contents)

## Advanced TypeScript types

<!-- entry: advanced-typescript-types -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use typescript-advanced-types with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node advanced-typescript-types.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/javascript-typescript/skills/typescript-advanced-types
```

**File** · `advanced-typescript-types.mjs`

```js
// Advanced TypeScript types · local teaching model
// Inspect the data for each request state. This local model illustrates a type guard without running the compiler.
const preview = (state, field) => {
  const value =
    state === 'Ready'
      ? { state, rows: 12 }
      : state === 'Failed'
        ? { state, message: 'Offline' }
        : { state }
  return {
    Shape: JSON.stringify(value),
    'Field available': Object.hasOwn(value, field) ? 'Yes' : 'No',
    Read: value[field] ?? 'Handle this state first',
  }
}

const result = preview(
  'Ready', // State (Ready / Loading / Failed)
  'rows', // Requested field (rows / message)
)
console.table(result)
```

**Apply** · Inspect the data for each request state. This local model illustrates a type guard without running the compiler. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#advanced-typescript-types) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/advanced-typescript-types) · [↑ Contents](#contents)

## Project instructions with AGENTS.md

<!-- entry: project-instructions-with-agentsmd -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use agents-md with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node project-instructions-with-agentsmd.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/agents-md
```

**File** · `project-instructions-with-agentsmd.mjs`

```js
// Project instructions with AGENTS.md · local teaching model
// Arrange a sample project guide. The root covers all work and a local note can add a focused check.
const preview = (folder, local) => ({
  Guide:
    folder === 'Root' || !local
      ? 'AGENTS.md'
      : 'AGENTS.md + ' + folder.toLowerCase() + '/AGENTS.md',
  'Shared check': 'npm run build',
  'Focused check':
    !local || folder === 'Root'
      ? 'Consult project test guide'
      : folder === 'Web'
        ? 'npm run test:web'
        : 'npm run test:api',
  'Local notes': local ? 'Available' : 'Missing',
})

const result = preview(
  'Web', // Directory (Web / API / Root)
  true, // Local notes available
)
console.table(result)
```

**Apply** · Arrange a sample project guide. The root covers all work and a local note can add a focused check. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#project-instructions-with-agentsmd) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/project-instructions-with-agentsmd) · [↑ Contents](#contents)

## Writing instructions for coding agents

<!-- entry: writing-instructions-for-coding-agents -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use writing-for-agents with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node writing-instructions-for-coding-agents.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/productivity/writing-for-agents
```

**File** · `writing-instructions-for-coding-agents.mjs`

```js
// Writing instructions for coding agents · local teaching model
// Choose an area and add an observable outcome. Read the instruction a new agent would receive.
const preview = (area, test, outcome) => {
  const form = area === 'Checkout'
  return {
    Scope: area,
    Action: test
      ? form
        ? 'Submit an invalid postcode.'
        : 'Search for an unknown item.'
      : 'Check this page.',
    Evidence: outcome
      ? form
        ? 'Entered values stay visible.'
        : 'Show a clear empty state.'
      : 'Unspecified',
    'Ready to try': test && outcome ? 'Yes' : 'Clarify this note',
  }
}

const result = preview(
  'Checkout', // Area (Checkout / Search)
  true, // Name a test case
  false, // Include expected outcome
)
console.table(result)
```

**Apply** · Choose an area and add an observable outcome. Read the instruction a new agent would receive. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#writing-instructions-for-coding-agents) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-instructions-for-coding-agents) · [↑ Contents](#contents)

## Coding session handoff

<!-- entry: coding-session-handoff -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use handoff with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node coding-session-handoff.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/productivity/handoff
```

**File** · `coding-session-handoff.mjs`

```js
// Coding session handoff · local teaching model
// Prepare a handoff for a CSV parser. Choose the last verified case and whether work is saved in a commit.
const preview = (result, saved) => ({
  'Changed file': 'src/csv.js',
  Work: saved ? 'See the shared commit' : 'Local working tree only',
  Evidence: result,
  Next:
    result === 'Newline failed'
      ? 'Reproduce fixtures/newline.csv'
      : result === 'Not tested'
        ? 'Run the parser suite'
        : saved
          ? 'Review the commit'
          : 'Review the local diff',
})

const result = preview(
  'Newline failed', // Last result (Newline failed / All passed / Not tested)
  false, // Changes committed
)
console.table(result)
```

**Apply** · Prepare a handoff for a CSV parser. Choose the last verified case and whether work is saved in a commit. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#coding-session-handoff) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/coding-session-handoff) · [↑ Contents](#contents)

## Coding session retrospective

<!-- entry: coding-session-retrospective -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use retro with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node coding-session-retrospective.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/retro
```

**File** · `coding-session-retrospective.mjs`

```js
// Coding session retrospective · local teaching model
// Compare two equally long sessions. Each repeat of the wrong test run costs four minutes in this example.
const preview = (before, after) => ({
  'Earlier time lost': before * 4 + ' min',
  'Later time lost': after * 4 + ' min',
  'Minutes recovered': (before - after) * 4,
  Followup:
    after < before
      ? 'Repeat the experiment'
      : after === before
        ? 'Look for another cause'
        : 'Check what changed',
})

const result = preview(
  5, // Repeats before (0–10)
  2, // Repeats after (0–10)
)
console.table(result)
```

**Apply** · Compare two equally long sessions. Each repeat of the wrong test run costs four minutes in this example. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#coding-session-retrospective) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/coding-session-retrospective) · [↑ Contents](#contents)

## Parallel work with Git worktrees

<!-- entry: parallel-work-with-git-worktrees -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use using-git-worktrees with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node parallel-work-with-git-worktrees.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-git-worktrees
```

**File** · `parallel-work-with-git-worktrees.mjs`

```js
// Parallel work with Git worktrees · local teaching model
// A folder already has the search branch open on port 5173. Check a second folder for branch and server conflicts.
const preview = (branch, port) => ({
  Branch: branch === 'search' ? 'Already checked out' : 'Available',
  Server: port === 5173 ? 'Port in use' : 'Port ' + port,
  Next:
    branch === 'search'
      ? 'Choose another branch'
      : port === 5173
        ? 'Choose another port'
        : 'Prepare the second folder',
})

const result = preview(
  'hotfix', // Second branch (hotfix / search)
  5173, // Second port (5173–5176)
)
console.table(result)
```

**Apply** · A folder already has the search branch open on port 5173. Check a second folder for branch and server conflicts. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#parallel-work-with-git-worktrees) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/parallel-work-with-git-worktrees) · [↑ Contents](#contents)

## Writing clear Git commits

<!-- entry: writing-clear-git-commits -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use commit with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node writing-clear-git-commits.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/commit
```

**File** · `writing-clear-git-commits.mjs`

```js
// Writing clear Git commits · local teaching model
// Draft a subject line from a sample change and decide whether all staged files belong together.
const preview = (change, extra) => {
  const subject = {
    'Timeout fix': 'fix(cart): retain items after a timeout',
    'Cart feature': 'feat(cart): let shoppers save a basket',
    'Cart tests': 'test(cart): cover empty baskets',
  }[change]
  return {
    Subject: subject,
    'Topics staged': extra ? 2 : 1,
    Review: extra ? 'Separate the documentation' : 'Review the focused patch',
  }
}

const result = preview(
  'Timeout fix', // Change (Timeout fix / Cart feature / Cart tests)
  true, // Include unrelated docs
)
console.table(result)
```

**Apply** · Draft a subject line from a sample change and decide whether all staged files belong together. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#writing-clear-git-commits) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-clear-git-commits) · [↑ Contents](#contents)

## Pull request descriptions

<!-- entry: pull-request-descriptions -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use pr-writer with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node pull-request-descriptions.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/pr-writer
```

**File** · `pull-request-descriptions.mjs`

```js
// Pull request descriptions · local teaching model
// Draft a review note from a sample branch. Change the scope and the evidence you can report.
const preview = (branch, check, image) => {
  const dialog = branch === 'Dialog fix'
  return {
    Title: dialog
      ? 'Return focus after closing the dialog'
      : 'Keep the selected filter on reload',
    Review: dialog ? 'Close with Escape and inspect focus' : 'Set a filter and refresh',
    Testing: 'Browser check · ' + check,
    Attachment: image ? 'Screenshot attached' : 'No screenshot',
  }
}

const result = preview(
  'Dialog fix', // Branch (Dialog fix / Filter change)
  'Not run', // Browser check (Not run / Passed / Failed)
  false, // Screenshot available
)
console.table(result)
```

**Apply** · Draft a review note from a sample branch. Change the scope and the evidence you can report. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#pull-request-descriptions) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pull-request-descriptions) · [↑ Contents](#contents)

## Requesting a code review

<!-- entry: requesting-a-code-review -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use requesting-code-review with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node requesting-a-code-review.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review
```

**File** · `requesting-a-code-review.mjs`

```js
// Requesting a code review · local teaching model
// Choose a change, then decide whether a reviewer can reach the right comparison and see your results.
const preview = (risk, range, tests) => ({
  Question:
    risk === 'Money rounding'
      ? 'Do two discounts round the same way?'
      : 'Where does focus go after closing?',
  Compare: range ? 'base…feature' : 'Missing branch range',
  Verification: tests ? 'Linked test result' : 'Add the latest test result',
  Prepared: range && tests ? 'Ready for review' : 'Add context',
})

const result = preview(
  'Money rounding', // Risk (Money rounding / Keyboard focus)
  true, // Revision range included
  false, // Checks included
)
console.table(result)
```

**Apply** · Choose a change, then decide whether a reviewer can reach the right comparison and see your results. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#requesting-a-code-review) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/requesting-a-code-review) · [↑ Contents](#contents)

## Handling code review feedback

<!-- entry: handling-code-review-feedback -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use receiving-code-review with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node handling-code-review-feedback.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review
```

**File** · `handling-code-review-feedback.mjs`

```js
// Handling code review feedback · local teaching model
// Assess a proposal to remove a legacy fallback using the support policy and a test of an old record.
const preview = (policy, test) => {
  const status =
    policy === 'Unknown'
      ? 'Clarify support policy'
      : test === 'Not tested'
        ? 'Run a fixture'
        : test === 'Record fails' && policy === 'Still supported'
          ? 'Keep support and share the failure'
          : 'Review remaining callers'
  return { Policy: policy, Evidence: test, Recommendation: status }
}

const result = preview(
  'Still supported', // Old records (Still supported / Retired / Unknown)
  'Record fails', // Without fallback (Record fails / Record opens / Not tested)
)
console.table(result)
```

**Apply** · Assess a proposal to remove a legacy fallback using the support policy and a test of an old record. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#handling-code-review-feedback) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-code-review-feedback) · [↑ Contents](#contents)

## Finishing a development branch

<!-- entry: finishing-a-development-branch -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use finishing-a-development-branch with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node finishing-a-development-branch.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/finishing-a-development-branch
```

**File** · `finishing-a-development-branch.mjs`

```js
// Finishing a development branch · local teaching model
// Choose the branch status and the intended destination. This rehearsal makes no Git changes.
const preview = (checks, edits, action) => ({
  Checks: checks,
  'Working tree': edits ? 'Uncommitted work' : 'Clean',
  Target: action,
  Next: edits
    ? 'Review and preserve edits'
    : checks !== 'Passed'
      ? 'Resolve outstanding checks'
      : action === 'Pull request'
        ? 'Prepare the review'
        : action === 'Keep for later'
          ? 'Record the branch and next step'
          : 'Test against the target branch',
})

const result = preview(
  'Passed', // Checks (Passed / Failed / Unverified)
  false, // Pending local edits
  'Pull request', // Destination (Pull request / Local integration / Keep for later)
)
console.table(result)
```

**Apply** · Choose the branch status and the intended destination. This rehearsal makes no Git changes. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#finishing-a-development-branch) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finishing-a-development-branch) · [↑ Contents](#contents)

## Before and after PR screenshots

<!-- entry: before-and-after-pr-screenshots -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use pr-screenshots with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node before-and-after-pr-screenshots.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/pr-screenshots
```

**File** · `before-and-after-pr-screenshots.mjs`

```js
// Before and after PR screenshots · local teaching model
// Match the original 390-pixel dark view and confirm the new screenshot only contains sample data.
const preview = (width, theme, safe) => {
  const mismatch = [width !== '390 px' && 'width', theme !== 'Dark' && 'theme'].filter(
    Boolean,
  )
  return {
    Original: '390 px · Dark',
    After: width + ' · ' + theme,
    Reshoot: mismatch.join(' and ') || 'Views match',
    Sharing: safe ? 'Review sample image' : 'Replace private data first',
  }
}

const result = preview(
  '390 px', // New width (390 px / 768 px)
  'Dark', // Theme (Dark / Light)
  true, // Sample data
)
console.table(result)
```

**Apply** · Match the original 390-pixel dark view and confirm the new screenshot only contains sample data. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#before-and-after-pr-screenshots) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/before-and-after-pr-screenshots) · [↑ Contents](#contents)

## Issue triage

<!-- entry: issue-triage -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use triage with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node issue-triage.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/triage
```

**File** · `issue-triage.mjs`

```js
// Issue triage · local teaching model
// Route a sample report according to its type, evidence and impact on users.
const preview = (type, example, impact) => ({
  Label: type,
  Impact: impact,
  Evidence: example ? 'Example attached' : 'Details missing',
  Next:
    type === 'Confirmed duplicate'
      ? 'Link the earlier issue'
      : !example
        ? 'Request a concrete example'
        : type === 'Feature'
          ? 'Review with product'
          : impact === 'Blocks work'
            ? 'Escalate for investigation'
            : 'Schedule a bug review',
})

const result = preview(
  'Bug', // Report (Bug / Feature / Confirmed duplicate)
  true, // Clear example
  'Minor', // Impact (Minor / Blocks work)
)
console.table(result)
```

**Apply** · Route a sample report according to its type, evidence and impact on users. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#issue-triage) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/issue-triage) · [↑ Contents](#contents)

## Writing a project README

<!-- entry: writing-a-project-readme -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use create-readme with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node writing-a-project-readme.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/create-readme
```

**File** · `writing-a-project-readme.mjs`

```js
// Writing a project README · local teaching model
// Outline the quick start for a fictional project and see whether readers can verify a successful run.
const preview = (project, requirements, result) => {
  const web = project === 'Web app'
  return {
    Prerequisites: requirements
      ? web
        ? 'Node.js and npm'
        : 'Python with pip'
      : 'Add required versions',
    Example: web ? 'npm run dev' : 'python -m reports --help',
    Success: result
      ? web
        ? 'Welcome page appears'
        : 'Usage text appears'
      : 'Describe expected output',
    Gaps: Number(!requirements) + Number(!result),
  }
}

const result = preview(
  'Web app', // Project (Web app / Python CLI)
  true, // Prerequisites listed
  false, // Expected result shown
)
console.table(result)
```

**Apply** · Outline the quick start for a fictional project and see whether readers can verify a successful run. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#writing-a-project-readme) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-a-project-readme) · [↑ Contents](#contents)

## Co-writing documentation

<!-- entry: co-writing-documentation -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use doc-coauthoring with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node co-writing-documentation.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/doc-coauthoring
```

**File** · `co-writing-documentation.mjs`

```js
// Co-writing documentation · local teaching model
// Pick an audience and record what happened in the first independent reading test.
const preview = (audience, test, open) => ({
  Goal: audience === 'New contributor' ? 'Run the first test' : 'Find a sample order',
  'Reader test': test,
  Unresolved: open,
  Next:
    test === 'Blocked'
      ? 'Rewrite the first unclear step'
      : test === 'Not tried'
        ? 'Arrange a fresh reading'
        : open
          ? 'Resolve remaining questions'
          : 'Review for publication',
})

const result = preview(
  'New contributor', // Audience (New contributor / Support staff)
  'Blocked', // Reader test (Blocked / Finished / Not tried)
  2, // Open questions (0–5)
)
console.table(result)
```

**Apply** · Pick an audience and record what happened in the first independent reading test. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#co-writing-documentation) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/co-writing-documentation) · [↑ Contents](#contents)

## Excalidraw system diagrams

<!-- entry: excalidraw-system-diagrams -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use excalidraw-diagram-generator with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node excalidraw-system-diagrams.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/excalidraw-diagram-generator
```

**File** · `excalidraw-system-diagrams.mjs`

```js
// Excalidraw system diagrams · local teaching model
// Sketch a checkout path as a list of connections. Decide whether to show storage and queued delivery.
const preview = (route, store) => {
  const queue = route === 'Through queue'
  return {
    Path: queue ? 'Shop → API → Queue → Mail' : 'Shop → API → Mail',
    Storage: store ? 'API → Orders' : 'Hidden at this level',
    Shapes: 3 + Number(queue) + Number(store),
    Arrows: 2 + Number(queue) + Number(store),
  }
}

const result = preview(
  'Through queue', // Receipt route (Through queue / Direct)
  true, // Show storage
)
console.table(result)
```

**Apply** · Sketch a checkout path as a list of connections. Decide whether to show storage and queued delivery. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#excalidraw-system-diagrams) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/excalidraw-system-diagrams) · [↑ Contents](#contents)

## Architecture decision records

<!-- entry: architecture-decision-records -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use architecture-decision-records with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node architecture-decision-records.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/documentation-generation/skills/architecture-decision-records
```

**File** · `architecture-decision-records.mjs`

```js
// Architecture decision records · local teaching model
// Draft the decision for delivering receipts. Change the approach and mark what the team has agreed to.
const preview = (choice, status) => ({
  Status: status,
  Choice: choice === 'Queue' ? 'Send receipts in the background' : 'Send during checkout',
  Consequence:
    choice === 'Queue' ? 'Monitor lag and retry failures' : 'Checkout waits for mail',
  Next:
    status === 'Proposed'
      ? 'Collect feedback'
      : status === 'Accepted'
        ? 'Link implementation'
        : 'Link the replacement record',
})

const result = preview(
  'Queue', // Approach (Queue / Direct)
  'Proposed', // Status (Proposed / Accepted / Superseded)
)
console.table(result)
```

**Apply** · Draft the decision for delivering receipts. Change the approach and mark what the team has agreed to. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#architecture-decision-records) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/architecture-decision-records) · [↑ Contents](#contents)

## Changelog generation

<!-- entry: changelog-generation -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use changelog-automation with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node changelog-generation.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/documentation-generation/skills/changelog-automation
```

**File** · `changelog-generation.mjs`

```js
// Changelog generation · local teaching model
// Build a release summary by including selected changes. The renamed setting requires an upgrade note.
const preview = (add, fix, rename) => {
  const changes = [
    add && 'Added PDF export',
    fix && 'Fixed blank titles',
    rename && 'Changed page setting',
  ].filter(Boolean)
  return {
    Entries: changes.length,
    Summary: changes.join(' · ') || 'No user-facing changes',
    Upgrade: rename ? 'Rename pageSize to rowsPerPage' : 'No migration in this sample',
  }
}

const result = preview(
  true, // Include PDF export
  true, // Fix missing title
  false, // Rename setting
)
console.table(result)
```

**Apply** · Build a release summary by including selected changes. The renamed setting requires an upgrade note. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#changelog-generation) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/changelog-generation) · [↑ Contents](#contents)

## Monorepo workspaces

<!-- entry: monorepo-workspaces -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use monorepo-management with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node monorepo-workspaces.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/monorepo-management
```

**File** · `monorepo-workspaces.mjs`

```js
// Monorepo workspaces · local teaching model
// Trace an edit through two apps and a shared UI package. Shared build settings apply to all three.
const preview = (edited, config) => {
  const jobs = config || edited === 'UI' ? ['UI', 'Store', 'Admin'] : [edited]
  return {
    Changed: edited,
    Checks: jobs.join(' → '),
    'Tasks to run': jobs.length,
    Skipped: 3 - jobs.length,
  }
}

const result = preview(
  'Admin', // Edited package (UI / Store / Admin)
  false, // Build settings changed
)
console.table(result)
```

**Apply** · Trace an edit through two apps and a shared UI package. Shared build settings apply to all three. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#monorepo-workspaces) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/monorepo-workspaces) · [↑ Contents](#contents)

## Turborepo build caching

<!-- entry: turborepo-build-caching -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use turborepo-caching with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node turborepo-build-caching.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/turborepo-caching
```

**File** · `turborepo-build-caching.mjs`

```js
// Turborepo build caching · local teaching model
// The cache holds a preview build. Change its inputs and check whether the saved files are safe to reuse.
const preview = (edited, channel, tracked) => {
  const changed = channel === 'Production'
  const hit = !edited && !(changed && tracked)
  return {
    'Cache key': tracked ? 'Source + channel' : 'Source only',
    Status: hit ? 'Hit' : 'Miss',
    Output: hit ? 'Preview' : channel,
    Check: hit && changed ? 'Stale result' : 'Matches request',
  }
}

const result = preview(
  false, // Source edited
  'Production', // Channel (Production / Preview)
  false, // Channel in cache key
)
console.table(result)
```

**Apply** · The cache holds a preview build. Change its inputs and check whether the saved files are safe to reuse. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#turborepo-build-caching) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/turborepo-build-caching) · [↑ Contents](#contents)

## Python environments with uv

<!-- entry: python-environments-with-uv -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use uv-package-manager with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node python-environments-with-uv.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/uv-package-manager
```

**File** · `python-environments-with-uv.mjs`

```js
// Python environments with uv · local teaching model
// Check whether a project expecting a particular version matches its saved lock and local environment.
const preview = (required, lock, env) => ({
  Required: required,
  Locked: lock,
  Installed: env,
  Next:
    required !== lock
      ? 'Review a lockfile update'
      : env !== lock
        ? 'Sync the environment'
        : 'Run the project checks',
})

const result = preview(
  'Version 2', // Required package (Version 2 / Version 1)
  'Version 1', // Locked package (Version 1 / Version 2)
  'Empty', // Environment (Empty / Version 1 / Version 2)
)
console.table(result)
```

**Apply** · Check whether a project expecting a particular version matches its saved lock and local environment. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#python-environments-with-uv) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/python-environments-with-uv) · [↑ Contents](#contents)

## Packaging a Python project

<!-- entry: packaging-a-python-project -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use python-packaging with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node packaging-a-python-project.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-packaging
```

**File** · `packaging-a-python-project.mjs`

```js
// Packaging a Python project · local teaching model
// Build a sample file list and inspect what an installed date formatter would be able to use.
const preview = (module, locale, place) => {
  const local = place === 'Source folder'
  return {
    'Archive files': Number(module) + Number(locale) + ' of 2',
    Import: local || module ? 'Works' : 'Missing module',
    Formatter:
      !local && !module
        ? 'Cannot import'
        : local || locale
          ? 'Loads locale'
          : 'Locale missing',
    Confidence: local ? 'Source can hide missing files' : 'Tests packaged files',
  }
}

const result = preview(
  true, // Include module
  false, // Include locale file
  'Clean environment', // Test location (Clean environment / Source folder)
)
console.table(result)
```

**Apply** · Build a sample file list and inspect what an installed date formatter would be able to use. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#packaging-a-python-project) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/packaging-a-python-project) · [↑ Contents](#contents)

## Type-safe Python interfaces

<!-- entry: type-safe-python-interfaces -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use python-type-safety with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node type-safe-python-interfaces.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-type-safety
```

**File** · `type-safe-python-interfaces.mjs`

```js
// Type-safe Python interfaces · local teaching model
// Inspect a sample writer contract and different values. The model checks two requirements in a local example.
const preview = (dest, value) => {
  const writer = dest !== 'Read only'
  const valid = value === 'Text'
  return {
    'Write method': writer ? 'Available' : 'Missing',
    'Text value': valid
      ? 'Valid'
      : value === 'Missing'
        ? 'Handle None'
        : 'Expected a string',
    Decision: writer && valid ? 'Call write' : 'Resolve the mismatch',
  }
}

const result = preview(
  'File', // Destination (File / Buffer / Read only)
  'Text', // Value (Text / Missing / Number)
)
console.table(result)
```

**Apply** · Inspect a sample writer contract and different values. The model checks two requirements in a local example. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#type-safe-python-interfaces) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/type-safe-python-interfaces) · [↑ Contents](#contents)

## Profiling Python performance

<!-- entry: profiling-python-performance -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use python-performance-optimization with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node profiling-python-performance.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-performance-optimization
```

**File** · `profiling-python-performance.mjs`

```js
// Profiling Python performance · local teaching model
// Speed up one part of a ten-second import. Reading costs two seconds and parsing costs eight.
const preview = (task, factor) => {
  const affected = task === 'Parsing' ? 8 : 2
  const seconds = 10 - affected + affected / factor
  return {
    Original: '10 s',
    'New time': seconds.toFixed(2) + ' s',
    Saved: (10 - seconds).toFixed(2) + ' s',
    'Overall speed': (10 / seconds).toFixed(2) + '×',
  }
}

const result = preview(
  'Parsing', // Optimize (Parsing / Reading)
  2, // Speed multiplier (1–8)
)
console.table(result)
```

**Apply** · Speed up one part of a ten-second import. Reading costs two seconds and parsing costs eight. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#profiling-python-performance) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/profiling-python-performance) · [↑ Contents](#contents)

## Reliable Bash scripts

<!-- entry: reliable-bash-scripts -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use bash-defensive-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node reliable-bash-scripts.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/shell-scripting/skills/bash-defensive-patterns
```

**File** · `reliable-bash-scripts.mjs`

```js
// Reliable Bash scripts · local teaching model
// Simulate expanding one simple path into arguments. This exercise never runs a shell command.
const preview = (input, quote) => {
  const missing = input === 'Missing'
  const args = missing ? [] : quote ? [input] : input.split(' ')
  return {
    Arguments: args.length,
    Received: args.join(' · ') || 'No input',
    Action: missing
      ? 'Stop with a useful message'
      : args.length === 1
        ? 'Read one file'
        : 'Quote the path',
  }
}

const result = preview(
  'April sales.csv', // Input (April sales.csv / report.csv / Missing)
  false, // Quote the variable
)
console.table(result)
```

**Apply** · Simulate expanding one simple path into arguments. This exercise never runs a shell command. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#reliable-bash-scripts) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reliable-bash-scripts) · [↑ Contents](#contents)

## ShellCheck configuration

<!-- entry: shellcheck-configuration -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use shellcheck-configuration with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node shellcheck-configuration.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/shell-scripting/skills/shellcheck-configuration
```

**File** · `shellcheck-configuration.mjs`

```js
// ShellCheck configuration · local teaching model
// Inspect two illustrative checks for a sample file. The real ShellCheck tool provides more diagnostics.
const preview = (shell, array, unquoted) => {
  const issues = [
    shell === 'POSIX sh' && array && 'Array syntax',
    unquoted && 'Unquoted path',
  ].filter(Boolean)
  return {
    Target: shell,
    Warnings: issues.length,
    Review: issues.join(' · ') || 'Both sample checks pass',
  }
}

const result = preview(
  'POSIX sh', // Shell (POSIX sh / Bash)
  true, // Array syntax
  true, // Unquoted path
)
console.table(result)
```

**Apply** · Inspect two illustrative checks for a sample file. The real ShellCheck tool provides more diagnostics. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#shellcheck-configuration) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/shellcheck-configuration) · [↑ Contents](#contents)

## Finding Redis documentation with MCP

<!-- entry: finding-redis-documentation-with-mcp -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use redis-docs-mcp with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node finding-redis-documentation-with-mcp.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/redis/agent-skills/tree/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-docs-mcp
```

**File** · `finding-redis-documentation-with-mcp.mjs`

```js
// Finding Redis documentation with MCP · local teaching model
// Pick a question and inspect the matches in this miniature offline index. Some matches share a page.
const preview = (goal, section) => {
  const cmd = {
    'Set a lifetime': 'EXPIRE',
    'Read time left': 'TTL',
    'Cancel expiry': 'PERSIST',
  }[goal]
  const sample = { EXPIRE: 'EXPIRE draft 60', TTL: 'TTL draft', PERSIST: 'PERSIST draft' }[
    cmd
  ]
  return {
    Page: '/commands/' + cmd.toLowerCase() + '/',
    Section: section,
    Excerpt:
      section === 'Example'
        ? sample
        : section === 'Syntax'
          ? cmd + ' key' + (cmd === 'EXPIRE' ? ' seconds' : '')
          : goal,
  }
}

const result = preview(
  'Set a lifetime', // Goal (Set a lifetime / Read time left / Cancel expiry)
  'Syntax', // Result (Syntax / Example / Overview)
)
console.table(result)
```

**Apply** · Pick a question and inspect the matches in this miniature offline index. Some matches share a page. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#finding-redis-documentation-with-mcp) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-redis-documentation-with-mcp) · [↑ Contents](#contents)

## Adding Swift packages in Xcode

<!-- entry: adding-swift-packages-in-xcode -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use xcode-project-setup with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node adding-swift-packages-in-xcode.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/xcode-project-setup
```

**File** · `adding-swift-packages-in-xcode.mjs`

```js
// Adding Swift packages in Xcode · local teaching model
// Choose which target imports a library. Check which product is linked and whether the package resolved.
const preview = (target, linked, resolved) => {
  const attached = linked === target || linked === 'Both'
  return {
    Target: target,
    Product: attached ? 'Linked' : 'Missing link',
    Next: !resolved
      ? 'Resolve package'
      : !attached
        ? 'Link product to ' + target
        : 'Build the ' + target + ' target',
  }
}

const result = preview(
  'App', // Importing target (App / Tests)
  'Tests', // Product linked to (Tests / App / Both)
  true, // Resolved
)
console.table(result)
```

**Apply** · Choose which target imports a library. Check which product is linked and whether the package resolved. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-tools.md#adding-swift-packages-in-xcode) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/adding-swift-packages-in-xcode) · [↑ Contents](#contents)
