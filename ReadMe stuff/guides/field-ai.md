[Handbook](../README.md) · [New skills](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new)

# AI & Data Science · Skill exercises

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Contents

| Section | Lessons |
| --- | --- |
| [Search and ranking](#search-and-ranking) | [Embedding and chunk design](#embedding-and-chunk-design) · [Similarity search](#similarity-search) · [Hybrid search](#hybrid-search) · [Vector index tuning](#vector-index-tuning) · [Recommendation feed ranking](#recommendation-feed-ranking) |
| [Model quality and evaluation](#model-quality-and-evaluation) | [LLM answer evaluation](#llm-answer-evaluation) · [Training dataset curation](#training-dataset-curation) · [Model evaluation harness](#model-evaluation-harness) · [Machine learning pipeline](#machine-learning-pipeline) |
| [Assistant instructions and tools](#assistant-instructions-and-tools) | [Reusable prompt patterns](#reusable-prompt-patterns) · [Prompt improvement workshop](#prompt-improvement-workshop) · [TypeScript MCP tools](#typescript-mcp-tools) · [Stateful Cloudflare agents](#stateful-cloudflare-agents) · [Authoring an agent skill](#authoring-an-agent-skill) |

## Search and ranking

### Embedding and chunk design

**GitHub agent skill** · Help search find one useful paragraph inside a long document.

**Source skill** · `embedding-strategies`

**How it works** · An embedding is a list of numbers that represents a passage. Splitting a guide into small overlapping sections helps a search return the right section while keeping nearby context.

**Technical detail** · Choose a model and section size together. Measure how often a known answer appears in the top results. Use the same model to encode your search and the stored passages.

**Example** · A support guide has 2,400 tokens. A question about a refund spans two sections, so the index repeats part of the previous section.

**Verify** · Test questions near section boundaries. Look for missing context, repeated results and the storage cost of overlapping sections.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/embedding-strategies/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#embedding-and-chunk-design) · [↑ Contents](#contents)

### Similarity search

**GitHub agent skill** · Find the closest matches even when a reader uses different words.

**Source skill** · `similarity-search-patterns`

**How it works** · Give each result a score for how closely its meaning matches the question. A minimum score can keep unrelated suggestions out, and a result limit keeps the list short.

**Technical detail** · Use a similarity measure suited to the embedding model. Pick a threshold against real examples, since scores from different models need separate calibration.

**Example** · For a question about changing an order, three help articles score 95, 78 and 43 on a fictional 100-point scale.

**Verify** · Check a close paraphrase and a question with no related article. The latter should have a useful empty state.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/similarity-search-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#similarity-search) · [↑ Contents](#contents)

### Hybrid search

**GitHub agent skill** · Let people find a result by its exact name or by describing what they need.

**Source skill** · `hybrid-search-implementation`

**How it works** · A word match is good at product codes. A meaning match can connect a phrase like money back to refunds. Blend the two ranked lists so either kind of question can work.

**Technical detail** · Normalize both score ranges before weighting them, or combine ranks if the measures differ. Keep exact IDs easy to reach and check the results against a list of real queries.

**Example** · A help desk indexes an error called E14 and a guide about card payments. The same two articles compete for a search about a declined card.

**Verify** · Try the product code, a phrase without the code and a mixed query. Check whether the right guide stays among the first three results.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/hybrid-search-implementation/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#hybrid-search) · [↑ Contents](#contents)

### Vector index tuning

**GitHub agent skill** · Measure how often a fast search misses the closest results.

**Source skill** · `vector-index-tuning`

**How it works** · An index lets a search skip many comparisons. Checking more candidates can improve the answer, but it also takes time. A small set of exact results gives you something to compare against.

**Technical detail** · Benchmark an approximate nearest-neighbour index against an exact top-k search. Track recall, memory and tail latency for the same workload.

**Example** · A test compares the ten closest recipes with three saved index runs. Each wider search finds more of the reference set.

**Verify** · Repeat with different kinds of queries. Confirm that the slowest common queries and the memory cost still fit your target.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/vector-index-tuning/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#vector-index-tuning) · [↑ Contents](#contents)

### Recommendation feed ranking

**GitHub agent skill** · Pick a handful of suggestions from a large pool of possibilities.

**Source skill** · `recsys-pipeline-architect`

**How it works** · Start with likely candidates and fill in details such as availability. Remove anything the reader should not see, score what remains and decide how much variety to show.

**Technical detail** · Keep eligibility checks separate from ranking. Record which items were actually displayed so later feedback can be interpreted in context.

**Example** · A reading app has two popular design essays and one database guide. A reader may prefer a mix or may have already read the most popular item.

**Verify** · Check that hidden and unavailable items never reappear. Try an empty set, ties and a reader with no history.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/machine-learning-ops/skills/recsys-pipeline-architect/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#recommendation-feed-ranking) · [↑ Contents](#contents)

## Model quality and evaluation

### LLM answer evaluation

**GitHub agent skill** · Check whether an AI gives useful answers across a collection of questions.

**Source skill** · `llm-evaluation`

**How it works** · Save examples of good answers and agree on what a failure looks like. Give each version the same questions and mark accuracy, helpfulness and missing information separately.

**Technical detail** · Report per-category scores alongside the average. Use deterministic checks for structure and human review for disputed or open-ended answers.

**Example** · A support bot answers twenty questions. One answer invents a refund policy, which blocks release even if the total score looks good.

**Verify** · Run a known bad answer through the checks. Make sure a serious error cannot disappear inside an average.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/llm-evaluation/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#llm-answer-evaluation) · [↑ Contents](#contents)

### Training dataset curation

**GitHub agent skill** · Turn a pile of examples into a reliable set of lessons for a model.

**Source skill** · `dataset-curation`

**How it works** · Start by removing duplicates, missing answers and records that should stay private. Reserve some complete examples for evaluation before doing any training.

**Technical detail** · Validate the message order and formatting expected by the selected model. Group examples from the same conversation or source in a single split to prevent leakage.

**Example** · A collection of 200 support threads includes repeated questions and unfinished replies. Only the remaining approved threads can be split.

**Verify** · Check that no conversation appears on both sides of the split and that important topics are represented in each part.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-finetuning/skills/dataset-curation/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#training-dataset-curation) · [↑ Contents](#contents)

### Model evaluation harness

**GitHub agent skill** · Set up a repeatable test before spending time training a new model.

**Source skill** · `eval-harness-first`

**How it works** · A saved reference set helps you spot a gain in one area and a setback in another. Run the original model first, then use the same graders and examples on each candidate.

**Technical detail** · Calibrate automated graders against human decisions. Define a separate gate for each important failure mode and keep the final test set out of prompt tuning.

**Example** · A model already passes 16 of 20 easy questions and 9 of 10 tricky ones. A candidate can improve the total while becoming worse at the tricky cases.

**Verify** · Try a candidate that improves easy answers and loses one hard answer. Check that the report names the regression.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-finetuning/skills/eval-harness-first/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#model-evaluation-harness) · [↑ Contents](#contents)

### Machine learning pipeline

**GitHub agent skill** · Make the path from a data file to a tested model repeatable.

**Source skill** · `ml-pipeline-workflow`

**How it works** · A pipeline separates preparation, training, evaluation and release. When a check fails, the team can see where it stopped and which earlier result is safe to use again.

**Technical detail** · Record the dataset version, settings, code revision and model artifact together. Use a validation gate before proposing a release and preserve the previous version for rollback.

**Example** · A shop trains a weekly demand forecast. A missing date field should stop the run before training, and high prediction error should stop a release.

**Verify** · Replay a known dataset, then remove a required column and inject an inaccurate forecast. Confirm the live model stays unchanged on either failure.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/machine-learning-ops/skills/ml-pipeline-workflow/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#machine-learning-pipeline) · [↑ Contents](#contents)

## Assistant instructions and tools

### Reusable prompt patterns

**GitHub agent skill** · Turn a recurring request into a clear template with room for new inputs.

**Source skill** · `prompt-engineering-patterns`

**How it works** · A template gives a model a job, the information it may use and the form of the answer. Include one good example when a short description leaves room for interpretation.

**Technical detail** · Keep instructions separate from variable text. Set a fallback for missing information and validate the response shape in the application before using it.

**Example** · A team summarizes bug reports. Every summary should name the symptom and a next check, even when the device is unknown.

**Verify** · Try a blank report and one that contains unrelated commands. The response should stay within the requested task and avoid inventing missing facts.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/prompt-engineering-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ai.md#reusable-prompt-patterns) · [↑ Contents](#contents)

### Prompt improvement workshop

**GitHub agent skill** · Find the part of an instruction that makes an assistant guess.

**Source skill** · `prompt-optimizer`

**How it works** · Replace loose requests with a concrete result and a way to check it. Try one change at a time so you can tell which edit made the answer easier to use.

**Technical detail** · Keep a small test set with a normal request, an ambiguous one and an exception. Compare the revised prompt against the same inputs before keeping the edit.

**Example** · A release manager wants a short update from a list of merged fixes. The original request only says to make it better.

**Verify** · Check that the new instruction names the audience, defines a length and says what to do if the list is empty.

[getsentry/skills · SKILL.md](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/skills/prompt-optimizer/SKILL.md) · [Apache-2.0 licence](https://github.com/getsentry/skills/blob/6bc9c0e69772c3511c424a063e78f396566927dd/LICENSE) · [Commands and code](../starters/field-ai.md#prompt-improvement-workshop) · [↑ Contents](#contents)

### TypeScript MCP tools

**GitHub agent skill** · Give an assistant a small, clearly defined way to look something up in your app.

**Source skill** · `typescript-mcp-server-generator`

**How it works** · A Model Context Protocol server describes the tools it offers and the inputs each one expects. Start with a read-only lookup and return just the fields the caller needs.

**Technical detail** · Validate arguments at runtime as well as declaring TypeScript types. Check access on the server before reading data and return a predictable response for unknown IDs.

**Example** · An assistant can look up the status of an order by number. Only the owner can read it, and the response leaves out addresses and payment data.

**Verify** · Test a malformed ID, an unavailable order and a valid request. Check that an unauthorised caller cannot learn whether a particular order exists.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/typescript-mcp-server-generator/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-ai.md#typescript-mcp-tools) · [↑ Contents](#contents)

### Stateful Cloudflare agents

**GitHub agent skill** · Let an assistant remember the progress of one task across several visits.

**Source skill** · `agents-sdk`

**How it works** · Each agent instance can have its own saved state. Choose a key that belongs to the right person and task so reopening a conversation restores the appropriate draft.

**Technical detail** · Use the Agents SDK to scope state to an authorized instance. Check persisted progress before replaying a step and make repeated events safe to process.

**Example** · A reading coach remembers a learner’s place in a book. Reconnecting to a different authorized book should open its own saved page.

**Verify** · Reconnect twice to the same book, then switch books. Verify that a repeated event does not advance the page twice or expose another learner’s notes.

[cloudflare/skills · SKILL.md](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/agents-sdk/SKILL.md) · [Apache-2.0 licence](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/LICENSE) · [Commands and code](../starters/field-ai.md#stateful-cloudflare-agents) · [↑ Contents](#contents)

### Authoring an agent skill

**GitHub agent skill** · Write a reusable guide that an assistant can find when the right task comes up.

**Source skill** · `writing-skills`

**How it works** · Describe when the skill is useful and give it a short procedure with a clear finish. Check a task before and after adding the guide to see what changed.

**Technical detail** · Keep discovery information in SKILL.md, move long references into linked files and test both a matching request and a nearby request that should stay out of scope.

**Example** · A team documents how to check a release note. A request to review a note should use the guide, while a request to design an icon should leave it alone.

**Verify** · Try both examples in a fresh session. Confirm that the assistant finds the skill, follows the useful steps and shows evidence of completion.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-ai.md#authoring-an-agent-skill) · [↑ Contents](#contents)
