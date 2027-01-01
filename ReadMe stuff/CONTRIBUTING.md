[Handbook](README.md) · [Production checklist](checklists/production-readiness.md)

# Contributing to the handbook

A good contribution helps someone decide **when to use a technique, how to try it and what would count as success**. Use a small, reproducible example that works outside your project. A clear correction with a source is welcome too.

## Check for an existing lesson

Paste a 21st.dev component link or a GitHub `SKILL.md` URL into the [full skill index](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skills). To check a candidate from a local checkout, run one of these commands from the repository root.

```sh
npm run skills:check -- "https://21st.dev/@minhxthanh/components/image-comparison-slider"
npm run skills:check -- "https://github.com/obra/superpowers/tree/main/skills/test-driven-development"
npm run skills:check -- "Image Comparison Slider" "drag a line between two snapshots"
```

The checker looks up existing names, IDs, GitHub skill paths and 21st.dev component addresses in the local book. It also suggests related lessons to inspect. It ignores URL query strings, GitHub revisions and common 21st.dev preview suffixes. It never opens the URL, spends a copy, installs code or publishes changes. A missing exact match can still mean that another lesson already teaches the idea.

For a new selection, look at recent or popular entries and choose one that solves a concrete problem missing from the book. Respect the service’s copy limits and each author’s licence. Credit the source and write original examples. If the terms are unclear, link to the source and avoid reproducing protected code or artwork.

## Add a handbook workshop

Start with a problem a reader can reproduce. A useful workshop lets the reader change an input, predict what will happen and check the result. Compare [cropping a photograph](guides/lab-ui-design.md#focal-points-in-image-crops) with [estimating queue time](guides/lab-production.md#estimating-how-long-a-backlog-will-take-to-drain) for examples of a live interface and a model.

1. Add the lesson and contents link to the appropriate `guides/lab-*.md` file. Include an everyday question in **Find it**, a primary reference, and a **Workshop** identifier matching the starter group. Follow the [typography example](guides/lab-ui-design.md#balanced-headlines). Keep the page ID stable, lowercase, hyphenated and at most 63 characters. The [builder](../scripts/workshops.mjs) uses it for the optional skill file.
2. In the [directory](../src/demos/workshops/directory.js), map that ID to the group, export number, live preview flag and a specific instruction. Add the labelled controls, scenario and check in [inputs](../src/demos/workshops/inputs.js). Use sample data only.
3. Implement an independent numbered export in [content](../src/demos/workshops/content/). A live example takes the current values, setter and unique ID. A model takes the input values as separate arguments and returns a named result and supporting evidence. Keep each export self-contained so a single example can run outside the book.
4. Run `npm run workshops` to regenerate the sample Markdown. Avoid hand-editing the generated workshop files. Add a link to any new group in the [starter index](starters/README.md), update the handbook indexes and verify the [workshop checks](../tests/workshops.test.mjs). Test each control, the focused task, the reset state, a narrow screen and at least one edge case.

## Add a GitHub skill lesson

1. Check the repository, licence, intended task and dependencies. Link the reviewed revision of its `SKILL.md` and licence. A downloadable file can include scripts that need separate review.
2. Follow the [hybrid search entry](guides/field-ai.md#hybrid-search) and [its starter](starters/field-ai.md#hybrid-search). Use the exact upstream name in **Source skill** and a plain-language heading for readers. Keep installation optional.
3. Write a small exercise with fictional inputs and a deterministic result. Register it under [exercises](../src/demos/exercises/), give it a [hint](../src/demos/practiceHints.js), and include the same worked calculation in the standalone sample. Use a dedicated component for ideas that call for a visual interaction.
4. Add [search phrases](../src/search/fieldTasks.js), [related lessons](../src/search/fieldTopics.js), links in both indexes and the project in [the source table](README.md#github-skill-sources). Check the article, ZIP and copy buttons. Run the unit tests, production build and browser tests below.

If a visual helps, add a [figure](../src/demos/figures/) that changes with the inputs. Put the same information in the text result for screen readers. Confirm the [preview builder](../scripts/preview-projects.mjs) includes the figure and its styles in the example ZIP.

## Choose a home

| Contribution | Location | Example |
| --- | --- | --- |
| Skill, component, tool or practice | One primary file under [guides](README.md#topic-guides) | [A tool with an example and a check](guides/testing.md#playwright) |
| Release requirement or conditional optimisation | [Production checklist](checklists/production-readiness.md) | [Performance and Efficiency](checklists/production-readiness.md#performance-and-efficiency) |
| Walkthrough with trade-offs and failure cases | [Recipes](README.md#implementation-recipes) | [Cache repeated reads](recipes/redis-cache-aside.md) |
| Runnable sample and tests | [Examples](examples/) | [Inventory job](examples/idempotent_job.py) |
| Original diagram | [Assets](assets/) | [Cache read path](assets/cache.svg) |

Link related topics to one canonical entry. A database guide can explain when caching helps, the checklist can ask whether it is justified and a recipe can show how to test it.

## Add a guide entry

Use a descriptive heading. Preserve the upstream name of a tool or skill so readers can find the source. Name the actual resource type, such as library, workflow, language or design pattern.

```markdown
### Resource name

**Resource type** · Describe what someone can do with it in one plain sentence.

**How it works** · Walk through an everyday task. Say what changes, what the reader sees and why that helps.

**Technical detail** · Name the underlying technique, requirements and important limits.

**Example** · Describe a real task with inputs and an observable outcome.

**Verify** · Give the reader a way to check the outcome or reproduce a failure.

[Reference](https://example.org/) · [↑ Contents](#contents)
```

Add the heading to the guide’s contents table. Include the upstream source where one exists. Use an original illustration with meaningful alternative text when a visual explains the idea better. Identify any installation or external access a reader would need before running a workflow.

## Add an interactive example

Use the entry’s page ID throughout. The [example catalogue](../src/demos/catalog.js) supplies one short instruction describing what to change and what to watch. Provide a React example through the [registry](../src/demos/registry.js) or a [local simulation](../src/demos/cases/). Label simulations and use fictional inputs. Every skill and rule has an example. For a production rule, give the reader a decision to make and show how the evidence changes.

Check the gallery, article and expanded view on a phone and a desktop. Confirm keyboard access, reset and the three reading modes. Scope control and label IDs to each instance with React’s `useId` so thumbnails can sit beside an open example. Check the [project packager](../scripts/preview-projects.mjs) and build the downloaded ZIP outside the handbook.

## Add a production item

Keep existing IDs stable. Select the next free number in the appropriate section. Use `PERF` for performance, `UX` for interface quality, `SEC` for security, `SCALE` for resilience, `OPS` for operations, `DATA` for data integrity, `EDGE` for request handling, `SHIP` for release safety and `CARE` for running services. Add the item to the review index.

- **Check** means verify the outcome whenever the feature is present.
- **Option** means choose the technique only when the project benefits from it.

Include the reason, concrete steps, an example, specific evidence and a prompt readers can use. Follow the [dependent writes rule](checklists/production-readiness.md#data-01-commit-dependent-writes-together). Match **Expected result** to the initial state of its model and include a practical **Recovery** step. Between **Recovery** and **Prompt**, include **Related skills** with one or two relative links to lesson headings. Use the exact skill title as each link’s text. The reader adds the return links and search suggestions automatically. Check that both prompts stand on their own when copied. For generated rule groups, add the corresponding model and inputs. Set `variationResult` to the outcome of the second case and optionally supply a `variation` array for a specific boundary. Run `npm run workshops` to update both sample tests. Mention the relevant preconditions, likely failure mode and a reliable source for security guidance. Label illustrative thresholds as examples.

## Add a recipe

Start with the problem, who benefits and who should skip it. Include prerequisites, the smallest steps, a failure test and how to disable or reverse the change. Link the related checks and give readers a prompt they can adapt. Keep live credentials, personal records and production endpoints out of examples.

## Add commands and code

Every skill, rule and walkthrough has an entry in [starters](starters/README.md). Copy the structure of [Progress Ring](starters/ui-design.md#progress-ring) or [the Redis rule](starters/production-perf.md#perf-01-cache-repeated-reads-with-redis-when-justified). The HTML comment after the heading carries the page ID from its web address. Keep that ID unique.

- Describe the prerequisites and the right directory in **Setup**. Use one `sh` block for commands.
- Give the **File** name and one fenced code block labelled with its language. Use an original example that a reader can understand with the setup alone.
- When a component needs a host page, add an optional **Usage** filename and a third fenced block. Show the import, sample inputs and a way to try it locally.
- Write **Apply** for the project-specific decisions. Include **Recovery** for rules and walkthroughs. Keep each prose field on one line.
- Add both links to the [starter index](starters/README.md). The reader combines these fields with the original guide or checklist when building the prompt. Test copying from each tab and check that the prompt can stand alone.

## Help readers find a page

For a new page, add at least two short, plain-language examples of what a reader might want to do. Use the page ID in [skill descriptions](../src/search/skillTasks.js) or [rule and walkthrough descriptions](../src/search/ruleTasks.js). Each sentence can appear under a search result. For example, someone looking for idempotency might ask how to stop a customer being charged twice.

Link closely related pages in [related topics](../src/search/nearby.js) where helpful. Run `node --test tests/search.test.mjs` and try a question phrased differently from your examples. When fixing a missed result, add the question to the test.

## Review before sending a pull request

- [ ] I opened the changed Markdown in a preview and followed the contents links, source links and image paths.
- [ ] I checked the counts in the main README, the Markdown edition, the source table and the starter index against the built reader.
- [ ] I verified technical claims against primary references and identified any untested assumptions.
- [ ] My examples use fictional data. The change contains no private paths, tokens, customer data or copied third-party assets.
- [ ] I included test instructions and checked both the expected result and a failure case.
- [ ] I have permission to contribute this work under the [applicable licences](../LICENSE).

For the reader, run `npm run workshops -- --check`, `npm test`, `npm run build` and `npm run test:browser`. See [Build and verify](../README.md#build-and-verify) for prerequisites.

For Python samples run `python -m unittest discover -s "ReadMe stuff/examples" -v` from the root. Include the command and result in the pull request. Describe any outside dependency you could not test. For a documentation-only change, describe how you checked the example and links.

Use one focused pull request. Explain the problem, your change, the evidence and any open question. If you used an AI assistant, review each change yourself before submitting it.
