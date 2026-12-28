# The AI-Assisted Development Handbook

Practical guides for **building and shipping apps with an AI coding assistant**. Pick a task, give the assistant a focused brief and check its work with a concrete example.

![Describe the change, choose a pattern, test the failure path and verify the release.](assets/handbook.svg)

[116 entries in 13 guides](#topic-guides) · [32 production checks](checklists/production-readiness.md) · [4 worked recipes](#implementation-recipes) · [Commands and code](starters/README.md) · [Run the examples](#run-the-examples) · [Licence](#licence)

[Find the commands, example file and full prompt for any page](starters/README.md). In the web reader, **Copy prompt** includes the setup and code as well as the task and acceptance checks.

## Start with a task

| I want to… | Read first | Try next |
| --- | --- | --- |
| Plan a feature | [AI workflow](guides/workflows.md) | [Write a brief](#a-brief-you-can-reuse) |
| Design a screen | [UI design](guides/ui-design.md) | [Test the tabs](guides/ux-design.md#animated-tabs) |
| Speed up a list | [Query count](checklists/production-readiness.md#perf-06-remove-n1-database-queries) | [Consider Redis](recipes/redis-cache-aside.md) |
| Add AI search | [AI features](guides/ai-features.md) | [Check sources](guides/ai-features.md#rag) |
| Run a slow task | [Job queues](checklists/production-readiness.md#scale-02-move-slow-work-to-a-background-queue) | [Test a retry](recipes/background-jobs.md) |
| Review a release | [Checklist](checklists/production-readiness.md) | [Test a restore](recipes/database-backups.md) |

## Topic guides

Every entry includes a description, an example and a verification step. The collection includes AI skills, interface components, programming languages, services and engineering practices. Each guide has a linked contents table and a prompt tailored to the topic.

| Guide | Entries | What you will find |
| --- | ---: | --- |
| [AI Coding and Team Workflows](guides/workflows.md) | 6 | Agent skills, debugging workflows and team delivery |
| [UI Design and Components](guides/ui-design.md) | 13 | Design references, component libraries and visual examples |
| [UX and Accessibility](guides/ux-design.md) | 9 | Navigation, usability reviews and input alternatives |
| [Motion and 3D](guides/motion-and-3d.md) | 15 | Illustration, animation, modelling and fallbacks |
| [Frontend Engineering](guides/frontend.md) | 6 | HTML, CSS, React, build tools and dashboards |
| [Backend and APIs](guides/backend.md) | 9 | HTTP contracts, application frameworks and servers |
| [Authentication and Access Control](guides/identity.md) | 3 | Sessions, permissions and token verification |
| [Databases and Caching](guides/databases.md) | 5 | Data models, consistency, query design and a link to Redis |
| [AI Features and Speech](guides/ai-features.md) | 10 | Model calls, tools, retrieval, streaming and transcription |
| [Data Engineering and Machine Learning](guides/data-and-ml.md) | 15 | Analysis, training, evaluation and serving |
| [Cloud Infrastructure and Deployment](guides/cloud-and-deployment.md) | 11 | Containers, hosting, networks and automated releases |
| [Testing and Quality](guides/testing.md) | 3 | Unit, integration and browser tests |
| [Languages and Developer Tools](guides/developer-tools.md) | 11 | Languages, version control, runtimes and editors |

## A brief you can reuse

Start in read-only mode. Choose a guide and describe the outcome in terms the user would recognise. Replace the bracketed text before sending the prompt.

> I want [specific outcome] for [user] in [part of the app]. Read [guide] and the relevant project files. Identify the current behaviour and cite the code that controls it. Propose the smallest change compatible with our stack. Give one success test, one failure test and a way to reverse the change. Separate observed facts from assumptions. Return a plan first.

**Example** · A customer types a new search while an older request is still running. The list must show the latest query even when the older request finishes last. Pair [JavaScript](guides/developer-tools.md#javascript) with [request debouncing](checklists/production-readiness.md#perf-02-debounce-requests-triggered-by-typing) and a [browser test](guides/testing.md#playwright).

## Production readiness

Use the [full checklist](checklists/production-readiness.md) to record evidence before release. Checks apply when the feature exists. Options such as Redis and horizontal scaling require a reason to adopt them.

- [Performance and Efficiency](checklists/production-readiness.md#performance-and-efficiency) · 7 items
- [Interface Quality and User Experience](checklists/production-readiness.md#interface-quality-and-user-experience) · 6 items
- [Security and Access Control](checklists/production-readiness.md#security-and-access-control) · 6 items
- [Scalability and Resilience](checklists/production-readiness.md#scalability-and-resilience) · 6 items
- [Reliability, Monitoring and Releases](checklists/production-readiness.md#reliability-monitoring-and-releases) · 7 items

## Implementation recipes

- **[Cache Repeated Reads with Redis](recipes/redis-cache-aside.md)** · Decide whether a shared cache helps, then test freshness and failure.
- **[Rate-Limit an Expensive Endpoint](recipes/rate-limiting.md)** · Protect a shared resource while giving legitimate users a clear retry path.
- **[Run Background Jobs Safely](recipes/background-jobs.md)** · Make a retry safe even if a worker stops after committing its result.
- **[Test a Database Restore](recipes/database-backups.md)** · Measure recoverability using an isolated restore and a real application check.

## Run the examples

With Python 3.10 or newer, run the following from the repository root. The [tests](examples/test_examples.py) use a deterministic cache double and an in-memory SQLite database. They need no cloud account, external service or third-party package.

```sh
python -m unittest discover -s "ReadMe stuff/examples" -v
```

[Cache-aside example](examples/cache_aside.py) · [Idempotent job example](examples/idempotent_job.py)

## Contribute

Have a useful tool, failure case or release check? See [how to contribute](CONTRIBUTING.md) for entry templates, examples and the review process.

## Licence

Original handbook text, prompts and illustrations are available under [CC BY 4.0](../LICENSES/CC-BY-4.0.txt). Original code samples and test code use the [MIT licence](../LICENSES/MIT.txt). See [licensing and attribution](../LICENSE) for scope and an attribution example. Linked projects retain their own terms.
