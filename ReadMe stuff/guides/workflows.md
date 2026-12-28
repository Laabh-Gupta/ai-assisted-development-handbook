[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# AI Coding and Team Workflows

**How should a team brief an assistant, review its work and organise delivery?**

A good brief names the user-visible result, the files or systems in scope and one way to show that the result works. Treat generated changes as a proposal that a teammate can inspect.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [AI skills and workflows](#ai-skills-and-workflows) | [Anthropic Skills](#anthropic-skills) · [pstack](#pstack) · [ECC](#ecc) |
| [Planning and delivery methods](#planning-and-delivery-methods) | [Agile](#agile) · [Scrum](#scrum) · [Waterfall](#waterfall) |

> **Try this with a coding assistant**
>
> Read the issue and relevant files first. Summarise the current behaviour with file references. Propose the smallest change and a test that fails today. List assumptions and wait for review before editing.

## AI skills and workflows

### Anthropic Skills

**Skill collection** · Give an AI assistant a reusable set of instructions for a job you do often.

**How it works** · Imagine asking someone to check a shopping basket each time the website changes. A skill can describe the steps, show what a good result looks like and name the tools the assistant can use. For the next check you only need to supply what is different about this project.

**Technical detail** · Anthropic publishes reusable instructions and resources for specific tasks. Pick a single skill such as `frontend-design`, `webapp-testing` or `skill-creator` when a task benefits from a repeatable method.

**Example** · Give a browser-testing skill the expected behaviour of a shopping basket. Ask it to cover adding a second item, removing both and reloading an empty basket.

**Verify** · Read the skill and any bundled scripts first. Run the resulting test against a known broken case to see if it catches the regression.

[Anthropic Skills](https://github.com/anthropics/skills) · [Frontend design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) · [Web app testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) · [Skill creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) · [↑ Contents](#contents)

### pstack

**Coding workflow collection** · Use pstack to give a coding assistant a routine for investigating a problem, making a change or reviewing work.

**How it works** · Suppose a page keeps jumping while someone is reading. Start by showing exactly when it happens. Find the smallest part responsible and write a check that catches the jump. Only then make the change and run the check again. The routine keeps both the cause and the result visible.

**Technical detail** · Lauren Tan’s pstack packages task-specific workflows in Cursor’s plugin collection. Its `poteto-mode` skill helps select a workflow for investigation, implementation or review.

**Example** · A live log viewer jumps to the bottom as someone reads an older line. Start by reproducing the jump, isolate the scroll handler and write a regression test before adjusting it.

**Verify** · Check both readers. Someone already at the bottom should follow new events, while someone reading history should keep their place.

[pstack](https://github.com/cursor/plugins/tree/main/pstack) · [Workflow guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/README.md) · [↑ Contents](#contents)

### ECC

**Engineering toolkit** · Choose reusable rules, skills and checks for the parts of development your team repeats.

**How it works** · A new invoice filter touches the screen, the service and the database. Everything Claude Code offers guidance for different jobs. Start with only the pieces you need. Read any automatic actions and their permissions before enabling them, especially if they run commands or handle project files.

**Technical detail** · Everything Claude Code (ECC) groups skills, agents, rules and optional hooks for recurring development work. Select only the parts that fit the project and inspect their permissions.

**Example** · For a new invoice filter, use API design guidance to define empty results, database guidance to review the query and browser testing to exercise the filter.

**Verify** · Compare the resulting contract with the client. Inspect any proposed hook for shell commands or external calls before enabling it.

[Source repository](https://github.com/affaan-m/ECC) · [↑ Contents](#contents)

## Planning and delivery methods

### Agile

**Delivery approach** · Build a small useful part of an idea, watch people try it and use what you learn to choose the next change.

**How it works** · You might expect a calendar to need a week view. A quick test with organisers could show that finding a free room is the bigger problem. A working first version gives you a way to choose between those changes before spending weeks building both.

**Technical detail** · Agile teams work in short feedback cycles. Each iteration delivers something people can try, allowing the next decision to use observed behaviour.

**Example** · Release a read-only calendar to five organisers. Watch how they locate a free slot before deciding whether to add a week view or better filters.

**Verify** · Record one decision that changed because of feedback and one observable goal for the next iteration.

[Reference](https://agilemanifesto.org/) · [↑ Contents](#contents)

### Scrum

**Delivery framework** · Bring a team together around one useful result for a short period called a sprint.

**How it works** · If the goal is to let customers move a booking, the date picker, availability check and confirmation all need to work together. Review progress as a team, show the working result at the end and choose one way to improve how you work next time.

**Technical detail** · Scrum gives a team a shared product backlog, a sprint goal and regular opportunities to inspect progress and adapt. It works best when the team can demonstrate a usable increment.

**Example** · Choose “customers can reschedule a booking” as a sprint goal. Build the date picker, availability check and confirmation together, then demonstrate a slot conflict at the review.

**Verify** · Compare the result with the team’s definition of done. Use the retrospective to agree on one improvement to the next sprint.

[Reference](https://scrumguides.org/scrum-guide.html) · [↑ Contents](#contents)

### Waterfall

**Delivery model** · Plan work in a sequence, agreeing on the result of one stage before starting the next.

**How it works** · A supplier may already have a strict file format. Agree on the fields and an example file, build the writer and check the output against the sample. This approach is easier when the requirements are stable. A later change may require revisiting several completed stages.

**Technical detail** · Waterfall organises requirements, design, implementation and verification into successive phases. It fits a stable specification with clear handoffs, but late changes can require revisiting earlier work.

**Example** · A supplier requires a fixed-width export. Agree on the field layout, approve a sample file, implement the writer and run the supplier’s acceptance examples.

**Verify** · Trace each field to a requirement and a passing test. Document how a later change to the file format would be approved.

[↑ Contents](#contents)

## Before release

- [OPS-05 · Test critical integrations](../checklists/production-readiness.md#ops-05-test-critical-integrations)
- [OPS-06 · Prepare rollback and automate it where safe](../checklists/production-readiness.md#ops-06-prepare-rollback-and-automate-it-where-safe)

[Handbook](../README.md) · [Testing and Quality](testing.md) · [Languages and Developer Tools](developer-tools.md)
