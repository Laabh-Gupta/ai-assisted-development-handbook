# The AI-Assisted Development Handbook

Practical guides for **building and shipping apps with an AI coding assistant**. Pick a task, give the assistant a focused brief and check its work with a concrete example.

![Describe the change, choose a pattern, test the failure path and verify the release.](assets/handbook.svg)

[Read online on GitHub Pages](https://laabh-gupta.github.io/ai-assisted-development-handbook/) · [1043 entries in 30 guides](#topic-guides) · [New skills](#new-skills) · [64 production rules](checklists/production-readiness.md) · [4 worked recipes](#implementation-recipes) · [Commands and code](starters/README.md) · [Run the examples](#run-the-examples) · [Licence](#licence) · [v1.0.3](../CHANGELOG.md)

[Find the commands, example file and full prompt for any page](starters/README.md). In the web reader, **Copy prompt** includes the setup and code as well as the task and acceptance checks. On a production rule, **Copy example prompt** gives a shorter request with a concrete case and a recovery plan.

## Start with a task

| I want to… | Read first | Try next |
| --- | --- | --- |
| Plan a feature | [AI workflow](guides/workflows.md) | [Write a brief](#a-brief-you-can-reuse) |
| Design a screen | [UI design](guides/ui-design.md) | [Test the tabs](guides/ux-design.md#animated-tabs) |
| Speed up a list | [Query count](checklists/production-readiness.md#perf-06-remove-n1-database-queries) | [Consider Redis](recipes/redis-cache-aside.md) |
| Add AI search | [AI features](guides/ai-features.md) | [Check sources](guides/ai-features.md#rag) |
| Run a slow task | [Job queues](checklists/production-readiness.md#scale-02-move-slow-work-to-a-background-queue) | [Test a retry](recipes/background-jobs.md) |
| Try a database migration | [Neon branches](guides/field-databases.md#neon-database-branches) | [Prisma workflow](guides/field-databases.md#prisma-cli-workflow) |
| Plan a checkout | [Checkout flow](guides/field-backend.md#planning-a-stripe-checkout) | [Test environments](guides/field-backend.md#stripe-sandbox-testing) |
| Review a release | [Checklist](checklists/production-readiness.md) | [Test a restore](recipes/database-backups.md) |

## Topic guides

The 13 introductory guides cover the first 116 skills. Jump to [hands-on workshops](#hands-on-workshops) or [lessons from other projects](#lessons-from-other-projects) for the remaining guides.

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

## New skills

[Browse by chapter or source](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new) or use the tables below. Each lesson has a local exercise, a source reference and a link to commands, example code and a prompt.

### Hands-on workshops

The nine workshop guides add 720 original skills. Change a control, inspect the result and use the verification step to check your understanding. Each lesson links to an optional `SKILL.md` for compatible coding assistants. The 40 production skills below are separate from the [64 production rules](#production-readiness).

| Guide | Skills | Inside |
| --- | ---: | --- |
| [UI Design](guides/lab-ui-design.md) | 96 | Typography, colour, responsive cards, tables and maps |
| [User Experience](guides/lab-ux-design.md) | 88 | Keyboard navigation, forms, permissions, recovery and usability research |
| [Frontend & Motion](guides/lab-frontend.md) | 88 | Native HTML, CSS, responsive media, React, motion and offline behaviour |
| [Backend & APIs](guides/lab-backend.md) | 88 | HTTP caching, validation, background jobs, time zones and GraphQL |
| [Databases & Data](guides/lab-databases.md) | 88 | Constraints, joins, indexes, transactions, SQLite and warehouse design |
| [AI & Data Science](guides/lab-ai.md) | 80 | Data preparation, predictions, retrieval, tool calls and model evaluation |
| [Tools & Workflows](guides/lab-tools.md) | 72 | Git history, the command line, package maintenance and project planning |
| [Testing & Release](guides/lab-deployment.md) | 80 | Boundary cases, browser tests, API contracts, CI and load testing |
| [Production Rules](guides/lab-production.md) | 40 | Capacity, service health, monitoring, recovery and incident response |

### Lessons from other projects

These eight guides add 207 lessons to the first 116. They cover GitHub skills and the image comparison component from 21st.dev.

| Chapter | Lessons | Inside |
| --- | ---: | --- |
| [UI Design](guides/field-ui-design.md) | 12 | Before and after · Visual systems · Design briefs and handoff |
| [User Experience](guides/field-ux-design.md) | 8 | Accessibility in practice · Interface reviews and feedback |
| [Frontend & Motion](guides/field-frontend.md) | 34 | React and layout · Vue applications · Mobile interfaces · Expo projects · Loading and discovery · Svelte components |
| [Backend & APIs](guides/field-backend.md) | 33 | API design and documentation · Services and event flows · Concurrent work and cleanup · Cloudflare services · Identity and server boundaries · Stripe integrations |
| [Databases & Data](guides/field-databases.md) | 27 | Postgres and query planning · Changes and dependencies · Pipelines and data quality · Redis data and operations · Neon branches and live data · Working with Prisma · Firebase data modelling |
| [AI & Data Science](guides/field-ai.md) | 21 | Search and ranking · Model quality and evaluation · Assistant instructions and tools · Agent memory and routing |
| [Tools & Workflows](guides/field-tools.md) | 40 | From idea to plan · Code structure and maintenance · Working with coding assistants · Branches and code reviews · Project documentation · Build tools and scripts · Development environments |
| [Testing & Release](guides/field-deployment.md) | 32 | Testing strategy · Framework tests · Pipelines and infrastructure · Mobile delivery · Production insights · Incident response · Firebase releases and monitoring |

The [Image Comparison Slider](guides/field-ui-design.md#image-comparison-slider) uses an original illustration and implementation inspired by [Le Thanh on 21st.dev](https://21st.dev/@minhxthanh/components/image-comparison-slider). Try it with a mouse, a touch screen or arrow keys.

### GitHub skill sources

These 206 lessons teach a concrete idea from each skill. Their exercises use original examples with fictional data. Each link below opens the revision reviewed for this edition. Individual guides link directly to the corresponding `SKILL.md` and licence. The authors of the linked projects retain their rights. Separate tools and services can have their own costs.

| Project | Skills | Topics | Upstream licence |
| --- | ---: | --- | --- |
| [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00) | 6 | Accessibility, performance and search visibility | MIT |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97) | 6 | React, mobile development and interface reviews | MIT |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills/tree/5f0a59a4b58fd4e1eac60b95447bfb8005412902) | 6 | From a design brief to interface components | Apache-2.0 |
| [cloudflare/skills](https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad) | 7 | Edge services, state and agents | Apache-2.0 |
| [supabase/agent-skills](https://github.com/supabase/agent-skills/tree/c9be0e931b7930f7d02126d04774d904c381e7d7) | 1 | Postgres query and schema checks | MIT |
| [obra/superpowers](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195) | 11 | Planning, testing, debugging and review | MIT |
| [mattpocock/skills](https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470) | 12 | Architecture, research, specifications and handoffs | MIT |
| [expo/skills](https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621) | 14 | Native design, Expo and app delivery | MIT |
| [vuejs-ai/skills](https://github.com/vuejs-ai/skills/tree/198f0cd8f7f9c0a3d9b566ccc16de6677519ee78) | 6 | Vue components, state and testing | MIT |
| [getsentry/skills](https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd) | 8 | Project instructions, code review and prompts | Apache-2.0 |
| [github/awesome-copilot](https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74) | 16 | Documentation, testing, interfaces and tooling | MIT |
| [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045) | 74 | Backend design, data, AI, delivery and reliability | MIT |
| [redis/agent-skills](https://github.com/redis/agent-skills/tree/74708dab4b3f81a9845803c3f642a4f7d443af69) | 11 | Data structures, performance, agent memory and search | MIT |
| [neondatabase/agent-skills](https://github.com/neondatabase/agent-skills/tree/7fe7e4b6a1f8782c4c7f479f26c61bba45707fbb) | 6 | Database branches, authentication, functions and live updates | Apache-2.0 |
| [prisma/skills](https://github.com/prisma/skills/tree/2e495ae6e31ccd7cbca4433ef0a15b823653ca9a) | 4 | ORM setup, connections, migrations and queries | MIT |
| [firebase/agent-skills](https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820) | 13 | Identity, data, hosting, analytics and monitoring | Apache-2.0 |
| [sveltejs/ai-tools](https://github.com/sveltejs/ai-tools/tree/0b1b4fca5d3000b15ca0c05ae6528b419f3f108b) | 2 | Svelte component checks and derived values | MIT |
| [stripe/ai](https://github.com/stripe/ai/tree/335fe82ee80360ef58431ed621446dcc5ecad105) | 3 | Dashboard apps, checkout planning and sandbox tests | MIT |

## A brief you can reuse

Start in read-only mode. Choose a guide and describe the outcome in terms the user would recognise. Replace the bracketed text before sending the prompt.

> I want [specific outcome] for [user] in [part of the app]. Read [guide] and the relevant project files. Identify the current behaviour and cite the code that controls it. Propose the smallest change compatible with our stack. Give one success test, one failure test and a way to reverse the change. Separate observed facts from assumptions. Return a plan first.

**Example** · A customer types a new search while an older request is still running. The list must show the latest query even when the older request finishes last. Pair [JavaScript](guides/developer-tools.md#javascript) with [request debouncing](checklists/production-readiness.md#perf-02-debounce-requests-triggered-by-typing) and a [browser test](guides/testing.md#playwright).

## Production readiness

Use the [full checklist](checklists/production-readiness.md) to record evidence before release. Checks apply when the feature exists. Options such as Redis and horizontal scaling require a reason to adopt them. For an example of an implementation request, open [DATA-03](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-03) and try saving an outdated edit. Each rule’s **Related skills** links lead to exercises such as [resolving conflicting edits](guides/lab-ux-design.md#resolving-conflicting-edits).

- [Performance and Efficiency](checklists/production-readiness.md#performance-and-efficiency) · 7 items
- [Interface Quality and User Experience](checklists/production-readiness.md#interface-quality-and-user-experience) · 6 items
- [Security and Access Control](checklists/production-readiness.md#security-and-access-control) · 6 items
- [Scalability and Resilience](checklists/production-readiness.md#scalability-and-resilience) · 6 items
- [Reliability, Monitoring and Releases](checklists/production-readiness.md#reliability-monitoring-and-releases) · 7 items
- [Data Integrity and Safe Changes](checklists/production-readiness.md#data-integrity-and-safe-changes) · 8 items
- [Request Safety and Privacy](checklists/production-readiness.md#request-safety-and-privacy) · 8 items
- [Build and Release Safety](checklists/production-readiness.md#build-and-release-safety) · 8 items
- [Live Service Operations](checklists/production-readiness.md#live-service-operations) · 8 items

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
