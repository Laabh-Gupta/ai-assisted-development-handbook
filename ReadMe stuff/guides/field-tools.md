[Handbook](../README.md) · [New skills](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new)

# Tools & Workflows · Skill exercises

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Contents

| Section | Lessons |
| --- | --- |
| [From idea to plan](#from-idea-to-plan) | [Feature brainstorming](#feature-brainstorming) · [Stress-test a product idea](#stress-test-a-product-idea) · [Technical research notes](#technical-research-notes) · [Feature specifications](#feature-specifications) · [Breaking a spec into tickets](#breaking-a-spec-into-tickets) · [Implementation planning](#implementation-planning) · [Working through a plan](#working-through-a-plan) |
| [Code structure and maintenance](#code-structure-and-maintenance) | [Domain modelling](#domain-modelling) · [Designing module boundaries](#designing-module-boundaries) · [Architecture improvement review](#architecture-improvement-review) · [Simplifying existing code](#simplifying-existing-code) · [Dependency upgrade planning](#dependency-upgrade-planning) · [Advanced TypeScript types](#advanced-typescript-types) |
| [Working with coding assistants](#working-with-coding-assistants) | [Project instructions with AGENTS.md](#project-instructions-with-agentsmd) · [Writing instructions for coding agents](#writing-instructions-for-coding-agents) · [Coding session handoff](#coding-session-handoff) · [Coding session retrospective](#coding-session-retrospective) |
| [Branches and code reviews](#branches-and-code-reviews) | [Parallel work with Git worktrees](#parallel-work-with-git-worktrees) · [Writing clear Git commits](#writing-clear-git-commits) · [Pull request descriptions](#pull-request-descriptions) · [Requesting a code review](#requesting-a-code-review) · [Handling code review feedback](#handling-code-review-feedback) · [Finishing a development branch](#finishing-a-development-branch) · [Before and after PR screenshots](#before-and-after-pr-screenshots) · [Issue triage](#issue-triage) |
| [Project documentation](#project-documentation) | [Writing a project README](#writing-a-project-readme) · [Co-writing documentation](#co-writing-documentation) · [Excalidraw system diagrams](#excalidraw-system-diagrams) · [Architecture decision records](#architecture-decision-records) · [Changelog generation](#changelog-generation) |
| [Build tools and scripts](#build-tools-and-scripts) | [Monorepo workspaces](#monorepo-workspaces) · [Turborepo build caching](#turborepo-build-caching) · [Python environments with uv](#python-environments-with-uv) · [Packaging a Python project](#packaging-a-python-project) · [Type-safe Python interfaces](#type-safe-python-interfaces) · [Profiling Python performance](#profiling-python-performance) · [Reliable Bash scripts](#reliable-bash-scripts) · [ShellCheck configuration](#shellcheck-configuration) |
| [Development environments](#development-environments) | [Finding Redis documentation with MCP](#finding-redis-documentation-with-mcp) · [Adding Swift packages in Xcode](#adding-swift-packages-in-xcode) |

## From idea to plan

### Feature brainstorming

**GitHub agent skill** · Explore a few ways to solve the same problem before picking a design.

**Source skill** · `brainstorming`

**How it works** · Begin with the person who needs help and the difficulty they face. Compare ideas by the same constraints and pick a small experiment that can show which approach works.

**Technical detail** · Capture the leading option, its main trade-off and an observable sign of success. Check the proposal with a real user before committing to the full build.

**Example** · Readers lose their place in a handbook. A saved page number is cheap to test, while syncing several devices needs a different design.

**Verify** · Try reopening the same book under the proposed conditions. Record whether a reader finds the right paragraph without help.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-tools.md#feature-brainstorming) · [↑ Contents](#contents)

### Stress-test a product idea

**GitHub agent skill** · Find the unanswered question most likely to change a plan.

**Source skill** · `grilling`

**How it works** · Ask what must be true for the feature to work. Follow one important uncertainty through to an answer, then record the decision or the evidence still needed.

**Technical detail** · Use existing code or documentation to settle factual questions. Reserve design questions for decisions that affect scope, user expectations or cost.

**Example** · A team wants shared folders. Before adding an invite button, decide who can invite others and what happens when membership ends.

**Verify** · Walk through a new member, an existing member and someone who leaves. Each path should have an unambiguous outcome.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/productivity/grilling/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#stress-test-a-product-idea) · [↑ Contents](#contents)

### Technical research notes

**GitHub agent skill** · Keep a decision and the evidence behind it together for the next reader.

**Source skill** · `research`

**How it works** · Write a narrow question and look for the source that can answer it. Record the version you checked and flag any difference between the documentation and your own test.

**Technical detail** · Use a small reproducible experiment for uncertain behaviour. Link primary documentation and separate observations from recommendations in a Markdown note.

**Example** · A library claims to support importing a file type. A small fixture can show whether the exact version in the project opens it correctly.

**Verify** · Have a teammate reproduce the result from the note. They should be able to see the version, sample file and remaining uncertainty.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/research/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#technical-research-notes) · [↑ Contents](#contents)

### Feature specifications

**GitHub agent skill** · Turn an informal conversation into a short, testable description of a feature.

**Source skill** · `to-spec`

**How it works** · Separate the problem, the intended behaviour and the things that can wait. Add an example that makes the expected outcome clear to a person building or testing the feature.

**Technical detail** · Write acceptance criteria as observable conditions. Keep open decisions visible and link the source discussion when sharing a specification.

**Example** · A customer can export the visible parts of an order list. The spec needs to settle whether hidden rows and empty results belong in the export.

**Verify** · Give the spec to someone new and ask them to predict what the exported file contains for a filtered and an empty list.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/to-spec/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#feature-specifications) · [↑ Contents](#contents)

### Breaking a spec into tickets

**GitHub agent skill** · Split a feature into small pieces that each deliver something a person can try.

**Source skill** · `to-tickets`

**How it works** · Start with one thin path through the interface and the data behind it. Add follow-up tickets that improve the result, and show which earlier pieces they depend on.

**Technical detail** · Give each ticket an outcome, an acceptance check and explicit blockers. Keep independent work available while one dependency is waiting.

**Example** · Ship a basic CSV export before adding saved export preferences. Documentation for the working download can move alongside the preferences.

**Verify** · Remove the first ticket from the done list and confirm dependent work is marked as blocked. Review each ticket for a usable end result.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/to-tickets/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#breaking-a-spec-into-tickets) · [↑ Contents](#contents)

### Implementation planning

**GitHub agent skill** · Give a multi-step change a sequence of small actions with checks between them.

**Source skill** · `writing-plans`

**How it works** · Name the files involved and the result each step should produce. Put a quick check next to every change so someone can stop and diagnose a failure early.

**Technical detail** · Plan in dependency order. Include test commands, expected output and a safe point to pause if the implementation reveals a missing decision.

**Example** · A new search filter needs example data, a filtering function and controls on the page. Each step can be tested separately.

**Verify** · Read the plan from a clean checkout. Each action should say what to change and how to tell whether it worked.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-tools.md#implementation-planning) · [↑ Contents](#contents)

### Working through a plan

**GitHub agent skill** · Follow an agreed plan and stop at the first step that needs a decision.

**Source skill** · `executing-plans`

**How it works** · Read the whole plan once and identify dependencies. After each piece of work, compare the actual result with the promised check before moving on.

**Technical detail** · Track completed, blocked and remaining steps separately. When a test fails, preserve the evidence and resolve the cause before continuing dependent work.

**Example** · A five-step import plan is ready. The parser succeeds but validation rejects the sample file, so later publishing steps stay on hold.

**Verify** · Simulate a failed check midway and a clean final check. Confirm that only verified work is counted as complete.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-tools.md#working-through-a-plan) · [↑ Contents](#contents)

## Code structure and maintenance

### Domain modelling

**GitHub agent skill** · Make the words in the code mean the same thing to everyone using the product.

**Source skill** · `domain-modeling`

**How it works** · List the important people, things and events in the business. Define the words that sound similar and show which changes are allowed as a real task moves forward.

**Technical detail** · Maintain a glossary beside the code and express important invariants in tests. Ask a domain expert to walk through the exceptions.

**Example** · A library distinguishes a book title from a physical copy. A hold reserves a place in line, while a loan takes a particular copy off the shelf.

**Verify** · Use a title with two copies, a returned loan and a waiting reader. Check the glossary and program agree on what is available.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/domain-modeling/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#domain-modelling) · [↑ Contents](#contents)

### Designing module boundaries

**GitHub agent skill** · Make a common operation easy to use even when its internal steps are complicated.

**Source skill** · `codebase-design`

**How it works** · Think about what the caller needs to accomplish. Put details that tend to change together behind one small interface so each caller can ask for the result in the same way.

**Technical detail** · Define the public contract, errors and ownership of state. Keep implementation choices private when callers have no reason to depend on them.

**Example** · Three pages calculate delivery estimates. A single quote function can hide the carrier lookup and the weekend rules from each page.

**Verify** · Swap the carrier in a test implementation. Check that the same public input and output still work on every page.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/codebase-design/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#designing-module-boundaries) · [↑ Contents](#contents)

### Architecture improvement review

**GitHub agent skill** · Look for a change that would make many future edits easier.

**Source skill** · `improve-codebase-architecture`

**How it works** · Find the places that always change together or repeat a decision. Trace one ordinary task through them and ask which boundary could hide the repeated work.

**Technical detail** · Map dependencies and call sites before proposing a refactor. Protect current behaviour with tests and compare the before and after impact of a representative change.

**Example** · An address format is checked in six screens and two jobs. A common validator would put a new postcode rule in one place.

**Verify** · Run the same valid and invalid addresses through old and new paths. Verify every caller follows the shared rule before retiring a copy.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/improve-codebase-architecture/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#architecture-improvement-review) · [↑ Contents](#contents)

### Simplifying existing code

**GitHub agent skill** · Make code easier to read while keeping its results the same.

**Source skill** · `code-simplifier`

**How it works** · Look for repeated checks, unclear names and conditions nested inside other conditions. Try the smallest edit that makes the normal path easier to follow.

**Technical detail** · Capture representative cases and edge cases before refactoring. Compare values, errors and side effects so a shorter function preserves its contract.

**Example** · A discount calculation checks membership and a minimum spend. An early return can express the same rule with less nesting.

**Verify** · Test carts just below, exactly at and above the threshold. A different result at the boundary means the rewrite changed the rule.

[getsentry/skills · SKILL.md](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/skills/code-simplifier/SKILL.md) · [Apache-2.0 licence](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/LICENSE) · [Commands and code](../starters/field-tools.md#simplifying-existing-code) · [↑ Contents](#contents)

### Dependency upgrade planning

**GitHub agent skill** · Update a library in steps that make problems easy to trace.

**Source skill** · `dependency-upgrade`

**How it works** · Read the release notes for the versions you cross. Group compatible changes and run a focused check after each group so you can tell which update caused a break.

**Technical detail** · Inspect direct and transitive dependencies, supported runtimes and peer ranges. Keep the manifest and lockfile together and test the clean install.

**Example** · A UI library needs a new framework version. A chart plugin still requires the old one, so the plugin needs a compatible release first.

**Verify** · Install in a clean workspace, exercise the affected screens and confirm the lockfile resolves to a supported combination.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/framework-migration/skills/dependency-upgrade/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#dependency-upgrade-planning) · [↑ Contents](#contents)

### Advanced TypeScript types

**GitHub agent skill** · Let the editor show which values belong together before the code runs.

**Source skill** · `typescript-advanced-types`

**How it works** · Some fields make sense only after a request succeeds or fails. Give each state its own shape so the code must check the state before it uses a field.

**Technical detail** · Use a discriminated union for mutually exclusive states. Mapped or conditional types can preserve relationships between data shapes. Validate unknown runtime values separately.

**Example** · A request can be loading, successful or failed. Only a success has rows and only a failure has an error message.

**Verify** · Try accessing rows while loading in a type-checked example. Confirm the compiler requires a state check and that malformed input is rejected at runtime.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/javascript-typescript/skills/typescript-advanced-types/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#advanced-typescript-types) · [↑ Contents](#contents)

## Working with coding assistants

### Project instructions with AGENTS.md

**GitHub agent skill** · Give coding assistants the local details they need to work in a repository.

**Source skill** · `agents-md`

**How it works** · Put essential setup, checks and unusual project rules near the code they affect. Keep common guidance in one place and explain the exceptions in the relevant folder.

**Technical detail** · Use commands verified against the repository. Document the scope of instructions and link to longer guides. File discovery and precedence depend on the agent in use.

**Example** · A project has one build command but different tests for the API and the web client. A short file in each folder can point to the right check.

**Verify** · Open each directory from a fresh agent session. Confirm the correct checks are selected and no stale or conflicting advice remains.

[getsentry/skills · SKILL.md](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/skills/agents-md/SKILL.md) · [Apache-2.0 licence](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/LICENSE) · [Commands and code](../starters/field-tools.md#project-instructions-with-agentsmd) · [↑ Contents](#contents)

### Writing instructions for coding agents

**GitHub agent skill** · Turn vague advice into a task an assistant can follow and verify.

**Source skill** · `writing-for-agents`

**How it works** · State when the instruction applies, what to do and how to know it worked. Include a short example for any step that is easy to misunderstand.

**Technical detail** · Keep the actionable rule near the decision. Link detailed references and avoid duplicating material that can drift across files.

**Example** · Replace an instruction to be careful with forms with a specific requirement to test a failed submission and keep the entered values.

**Verify** · Give the instruction to a new reader. Ask which files it applies to, which action to take and what evidence to return.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/productivity/writing-for-agents/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#writing-instructions-for-coding-agents) · [↑ Contents](#contents)

### Coding session handoff

**GitHub agent skill** · Give the next person enough context to resume without repeating the investigation.

**Source skill** · `handoff`

**How it works** · Write down the goal, the changed files and the last result you actually saw. Separate verified progress from a hunch and finish with a small next action.

**Technical detail** · Link the current revision and commands used for validation. Keep private credentials and irrelevant conversation history out of shared notes.

**Example** · A CSV reader now handles quotes. The newline case still fails, so the next session should start from one failing fixture.

**Verify** · Start from the handoff alone. Check that a teammate can locate the file, reproduce the last result and continue at the right point.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/productivity/handoff/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#coding-session-handoff) · [↑ Contents](#contents)

### Coding session retrospective

**GitHub agent skill** · Learn from a difficult development session while the details are fresh.

**Source skill** · `retro`

**How it works** · Pick a moment that cost the team time and trace what happened. Turn one recurring problem into a small experiment the next session can check.

**Technical detail** · Separate symptoms from contributing factors. Give the improvement an owner, a measurable outcome and a date to revisit it.

**Example** · A team ran the wrong tests several times. A short command guide could reduce the number of restarts next week.

**Verify** · Compare the number of repeated mistakes before and after the experiment and ask whether another cause explains the difference.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/retro/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#coding-session-retrospective) · [↑ Contents](#contents)

## Branches and code reviews

### Parallel work with Git worktrees

**GitHub agent skill** · Keep a feature open while you work on a fix in a second folder.

**Source skill** · `using-git-worktrees`

**How it works** · Git can check out a different branch in another directory while both folders share the same history. Each folder keeps its own files and pending changes.

**Technical detail** · Choose a distinct path and branch. Run the project setup for each worktree and inspect its status before removing it. Shared services and ports may need separate settings.

**Example** · A half-finished search redesign stays open. A separate checkout lets you verify a small typo fix against the stable branch.

**Verify** · List the worktrees and check the current branch in each. A local edit in the feature folder should leave the fix folder unchanged.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-git-worktrees/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-tools.md#parallel-work-with-git-worktrees) · [↑ Contents](#contents)

### Writing clear Git commits

**GitHub agent skill** · Give a change a short name that explains why it belongs in the history.

**Source skill** · `commit`

**How it works** · Keep each commit focused on a single change. A useful subject names the effect on the product and a body explains the reason when it is hard to infer from the diff.

**Technical detail** · Review the staged patch for unrelated files and sensitive data. Follow the project’s subject convention and add issue references only when they are relevant.

**Example** · A fix keeps a cart visible after a timeout. The same working folder also has a draft documentation edit that can be reviewed separately.

**Verify** · Read the message without seeing the code. Check that it describes the exact staged change and that a later reader can find the affected area.

[getsentry/skills · SKILL.md](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/skills/commit/SKILL.md) · [Apache-2.0 licence](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/LICENSE) · [Commands and code](../starters/field-tools.md#writing-clear-git-commits) · [↑ Contents](#contents)

### Pull request descriptions

**GitHub agent skill** · Help a reviewer understand the change and know where to start looking.

**Source skill** · `pr-writer`

**How it works** · Lead with the user-visible effect. Describe the reason, mention any areas that deserve extra attention and explain exactly how you checked the work.

**Technical detail** · Base the summary on the full branch diff. Record test commands and results accurately, and include screenshots for visual changes when appropriate.

**Example** · A new keyboard shortcut closes a dialog. The reviewer should see why it matters, how focus behaves and which browsers were checked.

**Verify** · Read the description beside the diff. Every claim about behaviour and tests should point to a real change or an observed result.

[getsentry/skills · SKILL.md](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/skills/pr-writer/SKILL.md) · [Apache-2.0 licence](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/LICENSE) · [Commands and code](../starters/field-tools.md#pull-request-descriptions) · [↑ Contents](#contents)

### Requesting a code review

**GitHub agent skill** · Give reviewers a clear question and a manageable change to inspect.

**Source skill** · `requesting-code-review`

**How it works** · State what changed, where the branch starts and where it ends. Point to the riskiest behaviour and let the reviewer know which checks you have already run.

**Technical detail** · Share the relevant revision range and an acceptance criterion. Ask for focused feedback on unresolved trade-offs before merging dependent work.

**Example** · An edit changes how a shopping basket is priced. The reviewer needs to check rounding when several discounts apply to the same line.

**Verify** · Open the comparison as a reviewer. Verify it contains only the intended commits and that the described example reproduces the behaviour.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-tools.md#requesting-a-code-review) · [↑ Contents](#contents)

### Handling code review feedback

**GitHub agent skill** · Check a suggestion against the project before deciding what to change.

**Source skill** · `receiving-code-review`

**How it works** · Restate the concern and try to reproduce it. If the suggestion is unclear, ask for an example. Explain the evidence behind any change or disagreement.

**Technical detail** · Check the affected requirements and call sites, then make a focused edit with a regression test. Keep unresolved decisions visible in the review.

**Example** · A reviewer suggests removing a fallback for old data. A test with an archived record shows whether anyone still relies on it.

**Verify** · Compare the saved and current data formats. Confirm the proposed change works for all supported records and document the result.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-tools.md#handling-code-review-feedback) · [↑ Contents](#contents)

### Finishing a development branch

**GitHub agent skill** · Decide what to do with a branch once the feature works.

**Source skill** · `finishing-a-development-branch`

**How it works** · Check the latest tests and the entire change before choosing a pull request, local integration or a pause. Keep unfinished work available until its owner decides what to do.

**Technical detail** · Check for local changes and the intended base branch. Verify the integrated result before any cleanup and keep the original work when a conflict remains.

**Example** · A patch passes on its own branch but the target branch changed yesterday. The combined result still needs a test before release.

**Verify** · Try the decision with failed tests, pending local edits and a clean integration. Confirm the plan preserves unfinished work in each case.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/finishing-a-development-branch/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-tools.md#finishing-a-development-branch) · [↑ Contents](#contents)

### Before and after PR screenshots

**GitHub agent skill** · Show reviewers exactly what changed on a screen.

**Source skill** · `pr-screenshots`

**How it works** · Capture the original view and the new view under the same conditions. Put them side by side with a short caption explaining where the reviewer should look.

**Technical detail** · Match device size, theme, test data and scroll position. Inspect captures for personal data or credentials before attaching anything to a shared review.

**Example** · A navigation bar wraps at phone width. Two screenshots of the same page at 390 pixels show whether the fix keeps the last link visible.

**Verify** · Compare the pair at full size. Check that the example is reproducible, the caption explains the change and both captures use safe fixtures.

[getsentry/skills · SKILL.md](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/skills/pr-screenshots/SKILL.md) · [Apache-2.0 licence](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/LICENSE) · [Commands and code](../starters/field-tools.md#before-and-after-pr-screenshots) · [↑ Contents](#contents)

### Issue triage

**GitHub agent skill** · Turn a crowded issue list into a set of clear next actions.

**Source skill** · `triage`

**How it works** · Decide whether a report is a bug, a request or a duplicate. Gather enough detail for someone else to reproduce it, then route it to the right person.

**Technical detail** · Separate severity from priority. Link related reports, preserve evidence and state what is missing before assigning or closing anything.

**Example** · A user reports a blank export. One earlier issue describes the same data and browser, so the maintainer can link the new reproduction to it.

**Verify** · Have a second person follow the report. Check that unclear steps trigger a request for details and that a real duplicate keeps its evidence.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/triage/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-tools.md#issue-triage) · [↑ Contents](#contents)

## Project documentation

### Writing a project README

**GitHub agent skill** · Help someone decide what a project does and reach a first working result.

**Source skill** · `create-readme`

**How it works** · Open with the problem the project solves. Give a small example, prerequisites and a short route through setup. Link details for people who want to go further.

**Technical detail** · Use commands verified in a clean checkout. Document configuration with safe placeholders, expected output, troubleshooting links and reuse terms.

**Example** · A new contributor opens a small command-line tool. They should be able to install it, run a sample and recognize the output without searching the source.

**Verify** · Have someone follow the README on a clean machine. Note the first step where they need outside knowledge and repair that gap.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/create-readme/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-tools.md#writing-a-project-readme) · [↑ Contents](#contents)

### Co-writing documentation

**GitHub agent skill** · Turn the knowledge in someone’s head into a guide another person can follow.

**Source skill** · `doc-coauthoring`

**How it works** · Agree on the reader and the decision they need to make. Draft one section at a time, ask for concrete feedback and let a fresh reader try the instructions.

**Technical detail** · Track open questions separately from settled facts. Test the document without coaching the reader and revise the first ambiguous step.

**Example** · A team writes an onboarding guide for support staff. The first trial reveals that the guide never says where to find the sample order.

**Verify** · Ask a new reader to complete the task using only the guide. Capture their first question and test the revision with someone else.

[getsentry/skills · SKILL.md](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/skills/doc-coauthoring/SKILL.md) · [Apache-2.0 licence](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/LICENSE) · [Commands and code](../starters/field-tools.md#co-writing-documentation) · [↑ Contents](#contents)

### Excalidraw system diagrams

**GitHub agent skill** · Explain a system with a few labelled boxes and arrows that people can edit.

**Source skill** · `excalidraw-diagram-generator`

**How it works** · Choose the question the drawing should answer. Include only the parts involved, give each arrow a verb and make the starting point easy to find.

**Technical detail** · Use stable element IDs and connect arrows to their shapes in the editable Excalidraw file. Check label wrapping, reading order and the exported image.

**Example** · A checkout calls an API which stores an order. A receipt can go straight to a mail service or pass through a queue first.

**Verify** · Follow the arrows from a button click to a receipt. Ask someone outside the project to explain where the order is saved.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/excalidraw-diagram-generator/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-tools.md#excalidraw-system-diagrams) · [↑ Contents](#contents)

### Architecture decision records

**GitHub agent skill** · Save the reason behind a technical choice so the team can revisit it later.

**Source skill** · `architecture-decision-records`

**How it works** · An architecture decision record describes a problem, the options considered and what the choice will cost. Keep the original reasoning available when a later decision replaces it.

**Technical detail** · Give each record a stable number, date and status. Link the superseding decision and state what would justify reconsidering the choice.

**Example** · A team chooses a queue for receipts because mail can be slow. The record explains the extra monitoring and retry work this introduces.

**Verify** · Ask a teammate to find the active choice, the rejected alternative and the conditions that could change the decision.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/documentation-generation/skills/architecture-decision-records/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#architecture-decision-records) · [↑ Contents](#contents)

### Changelog generation

**GitHub agent skill** · Turn a list of changes into release notes people can scan.

**Source skill** · `changelog-automation`

**How it works** · Collect merged work since the last release. Group it by what a user can now do, what changed and what was fixed, then edit the language for the people who will read it.

**Technical detail** · Map commit or pull request labels to release sections and review the result against the final diff. Highlight breaking changes and include migration instructions.

**Example** · A release adds PDF export, fixes a missing title and renames a setting. The last change needs a short upgrade note for existing customers.

**Verify** · Compare the draft against the release range. Confirm no change appears twice and check that renamed settings have an exact replacement.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/documentation-generation/skills/changelog-automation/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#changelog-generation) · [↑ Contents](#contents)

## Build tools and scripts

### Monorepo workspaces

**GitHub agent skill** · Keep related apps and shared packages together while building only the parts that changed.

**Source skill** · `monorepo-management`

**How it works** · A workspace describes the packages that belong to a repository. A dependency map tells the build system which other projects rely on the code you edited.

**Technical detail** · Use explicit package boundaries, a consistent lockfile and a task graph. Track shared configuration as an input so broad changes trigger the right checks.

**Example** · A shared button library feeds a store and an admin console. A change to the button affects both apps, while an admin-only edit leaves the store alone.

**Verify** · Edit each package in turn and check the affected task list. Confirm that a shared configuration change runs all relevant checks.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/monorepo-management/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#monorepo-workspaces) · [↑ Contents](#contents)

### Turborepo build caching

**GitHub agent skill** · Reuse the result of a previous build when its inputs are unchanged.

**Source skill** · `turborepo-caching`

**How it works** · A build tool can keep outputs under a key made from the task inputs. A matching key can avoid repeated work, but an important missing input can also restore the wrong result.

**Technical detail** · List output paths and environment variables that affect the build. Keep private values out of shared artifacts and check cache access before enabling remote reuse.

**Example** · A site includes the release channel in its generated files. Switching from preview to production should invalidate the saved preview build.

**Verify** · Run a build twice, change a declared input and run it again. Verify the second run reuses work and the changed run rebuilds with correct output.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/turborepo-caching/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#turborepo-build-caching) · [↑ Contents](#contents)

### Python environments with uv

**GitHub agent skill** · Give every contributor the same starting set of Python packages.

**Source skill** · `uv-package-manager`

**How it works** · A project file describes what your application needs. A lockfile records resolved versions, and a virtual environment holds the packages for one project.

**Technical detail** · Use uv to keep project metadata, a reviewed lockfile and the local environment in sync. A locked check in CI can surface changes that would rewrite the lockfile.

**Example** · A developer adds a date library and commits the project file. A teammate needs the matching lockfile to reproduce that update.

**Verify** · Start with an empty virtual environment and check the locked installation. Change the requirements and confirm an out-of-date lockfile is caught.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/uv-package-manager/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#python-environments-with-uv) · [↑ Contents](#contents)

### Packaging a Python project

**GitHub agent skill** · Make a Python library someone else can install and import from a clean folder.

**Source skill** · `python-packaging`

**How it works** · A package needs metadata, the right source files and a way to build a distribution. A wheel is an installable archive. A source distribution contains the files needed to build it.

**Technical detail** · Declare the build backend and project details in pyproject.toml. Inspect the distribution contents and test installation outside the source checkout before publishing.

**Example** · A date formatting package uses a small locale file. Importing it from the source works even if the file is missing from the built wheel.

**Verify** · Install the built package into a clean environment, run its public import and load the locale data. Check the version shown to the caller.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-packaging/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#packaging-a-python-project) · [↑ Contents](#contents)

### Type-safe Python interfaces

**GitHub agent skill** · Catch a mismatched input before it turns into a confusing failure.

**Source skill** · `python-type-safety`

**How it works** · Type hints tell a checker what a function takes and returns. A protocol describes the behaviour a caller depends on, even when several different classes provide it.

**Technical detail** · Model optional data explicitly and narrow it before use. Add runtime checks where external input enters the program, since annotations alone do not validate a request.

**Example** · A reporting function needs an object with a write method. A file and an in-memory buffer can both satisfy that contract.

**Verify** · Run a type checker against a missing method and an optional value. Add a runtime test for malformed input arriving from a file.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-type-safety/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#type-safe-python-interfaces) · [↑ Contents](#contents)

### Profiling Python performance

**GitHub agent skill** · Find the part of a Python program that actually takes the most time.

**Source skill** · `python-performance-optimization`

**How it works** · Measure a representative run before editing anything. A profile shows which calls are expensive and which small costs add up because they happen often.

**Technical detail** · Use a profiler such as cProfile for call costs and a memory profiler when allocations are the issue. Re-run the same input and check that the answer stays the same.

**Example** · An import takes ten seconds. Reading the file takes two and parsing takes eight, so doubling parsing speed saves four seconds overall.

**Verify** · Benchmark several runs with the same file. Compare total time, peak memory and the parsed result before keeping an optimization.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-performance-optimization/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#profiling-python-performance) · [↑ Contents](#contents)

### Reliable Bash scripts

**GitHub agent skill** · Make a shell script handle missing files and unexpected names predictably.

**Source skill** · `bash-defensive-patterns`

**How it works** · Check required arguments before using them and quote paths so a name with spaces stays together. Decide what each failed step should do before the next command runs.

**Technical detail** · Handle expected nonzero exit codes explicitly. Test pipelines and cleanup paths in a temporary directory and keep failure messages clear enough for CI logs.

**Example** · A report script reads a file called April sales.csv. Unquoted expansion can pass two arguments for the same path.

**Verify** · Test a missing input, a path with spaces and a normal file. Verify that a failure stops downstream work and preserves the original data.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/shell-scripting/skills/bash-defensive-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#reliable-bash-scripts) · [↑ Contents](#contents)

### ShellCheck configuration

**GitHub agent skill** · Catch common mistakes in shell scripts before a job runs.

**Source skill** · `shellcheck-configuration`

**How it works** · A shell linter reads a script and points out questionable patterns. Select the right shell language so the advice matches the environment that will run it.

**Technical detail** · Keep ShellCheck configuration in version control. Limit suppressions to a specific line and rule with a reason, then exercise behaviour in the real target shell.

**Example** · A script written for a basic POSIX shell uses an array available in Bash. A second line expands a path without quotes.

**Verify** · Lint a small file with each mistake and then fix them one by one. Check that warnings from unrelated lines still appear.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/shell-scripting/skills/shellcheck-configuration/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-tools.md#shellcheck-configuration) · [↑ Contents](#contents)

## Development environments

### Finding Redis documentation with MCP

**GitHub agent skill** · Find the section that explains a Redis command and check its surrounding context.

**Source skill** · `redis-docs-mcp`

**How it works** · An assistant can use the Model Context Protocol (MCP) to search the manual. Several results can point to headings on one page. Open the matching section and read nearby conditions before using the command.

**Technical detail** · The Redis docs MCP server offers search, fetch and ask. Keep the returned identifier for each hit so a tool can fetch the exact passage. Verify the version and command details in the linked documentation.

**Example** · A developer wants to know how long a key survives. The syntax for setting its lifetime and the command for reading the remaining time answer different questions.

**Verify** · Search for an exact command and a loose phrase. Confirm that the passage addresses the question and includes any conditions before you quote it.

[redis/agent-skills · SKILL.md](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/skills/redis-docs-mcp/SKILL.md) · [MIT licence](https://github.com/redis/agent-skills/blob/74708dab4b3f81a9845803c3f642a4f7d443af69/LICENSE) · [Commands and code](../starters/field-tools.md#finding-redis-documentation-with-mcp) · [↑ Contents](#contents)

### Adding Swift packages in Xcode

**GitHub agent skill** · Check that a library is available to the part of an iOS app that actually uses it.

**Source skill** · `xcode-project-setup`

**How it works** · A library can appear in the project list while the app still fails to import it. The app and its tests are separate build targets. Each needs the right product linked where it is used.

**Technical detail** · Check package resolution, the product selected in the target and source file membership. Review project and lockfile changes, then build the intended scheme with Xcode on macOS.

**Example** · A test target can import an analytics library but a screen in the app cannot. The project has the package and only the test target has its product.

**Verify** · Inspect the change, build the app, then run its tests on a simulator. Repeat from a clean checkout to catch a dependency present only on your machine.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/xcode-project-setup/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Xcode dependencies](https://developer.apple.com/documentation/xcode/adding-package-dependencies-to-your-app) · [Commands and code](../starters/field-tools.md#adding-swift-packages-in-xcode) · [↑ Contents](#contents)
