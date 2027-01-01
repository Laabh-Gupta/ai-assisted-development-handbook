# The AI-Assisted Development Handbook

By [Laabh Gupta](https://laabh-portfolio.netlify.app/) · [v1.0.3 release notes](CHANGELOG.md)

A practical, illustrated guide to building software with AI. Read a chapter, try a working example, then take a prompt and a verification step back to your project.

**9 chapters** · **1043 skills** · **1107 interactive examples** · **64 production rules** · **4 walkthroughs**

**[Read online on GitHub Pages](https://laabh-gupta.github.io/ai-assisted-development-handbook/)**

[Table of contents](#table-of-contents) · [New skills](#new-skills) · [Read the Markdown edition](ReadMe%20stuff/README.md) · [Use a rule](#take-a-prompt-back-to-your-project) · [Production checklist](ReadMe%20stuff/checklists/production-readiness.md) · [Commands and code](ReadMe%20stuff/starters/README.md) · [Run the website](#run-the-website) · [Contribute](#add-to-the-handbook)

[![Try the image comparison slider. A sailboat on the same lake in daylight and moonlight.](ReadMe%20stuff/assets/comparison.svg)](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/image-comparison-slider)

## New skills

The [expanded collection](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new) includes **720 original hands-on lessons** across all nine chapters. Try a live interface or change inputs in a local simulation. Every new lesson includes a worked example, a way to check it and an optional `SKILL.md` file for a coding assistant. Select **Handbook originals** in the source filter to see just these lessons.

| Chapter | New skills | Try one now |
| --- | ---: | --- |
| UI Design | 96 | [Move the crop](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focal-points-in-image-crops) · Keep a lighthouse in view as a postcard becomes a narrow phone card. |
| User Experience | 88 | [Edit a queue](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focus-after-removing-an-item) · Remove a podcast with the keyboard and check where focus moves. |
| Frontend & Motion | 88 | [Read a meter](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/meters-for-bounded-measurements) · Drain an ink tank and watch its label and meter change together. |
| Backend & APIs | 88 | [Compare HEAD and GET](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/head-requests-for-metadata) · Check a map file’s size before transferring its contents. |
| Databases & Data | 88 | [Test a reservation](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/exclusion-constraints-for-overlapping-reservations) · Book a studio at noon and compare it with an overlapping slot. |
| AI & Data Science | 80 | [Try an unseen category](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/one-hot-encoding-with-unseen-categories) · Introduce a colour the model never saw during training. |
| Tools & Workflows | 72 | [Stage part of a file](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/staging-individual-changes-in-a-file) · Commit a spelling fix while leaving an unfinished footer out. |
| Testing & Release | 80 | [Check the cutoff](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/parameterising-boundary-tests) · Find the bug that charges a group of ten for free entry. |
| Production Rules | 40 | [Drain a backlog](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-how-long-a-backlog-will-take-to-drain) · Work out whether a queue of 600 messages can clear in an hour. |

### Earlier additions

The collection also keeps the previous 207 additions. Drag the divider on the [Image Comparison Slider](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/image-comparison-slider) to compare an original lake illustration at two times of day. The idea comes from [Le Thanh’s component on 21st.dev](https://21st.dev/@minhxthanh/components/image-comparison-slider).

A further 206 lessons introduce open-source agent skills from [18 GitHub projects](ReadMe%20stuff/README.md#github-skill-sources). Each lesson includes a local exercise, the reviewed source file and its licence. Try these six starting points.

| What you want to do | Try it in the reader |
| --- | --- |
| Speed up a page that reads 24 counters | [Group Redis requests](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/redis-connection-reuse-and-pipelining) and measure how many network trips you save. |
| Test a database change safely | [Add rows to a Neon preview branch](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/neon-database-branches) and compare it with its parent. |
| Show the newest published articles | [Filter and sort with Prisma](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filtering-with-prisma-client) and change how many results come back. |
| Release a feature gradually | [Change a Firebase rollout](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/releasing-features-with-firebase-remote-config) and see when the new toolbar becomes visible. |
| Fix a basket total that stops updating | [Compare a Svelte derived value with a saved total](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/derived-values-in-svelte) as the basket changes. |
| Test checkout without a real purchase | [Match Stripe sandbox settings](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stripe-sandbox-testing) before you try a payment flow. |

You can also try [hybrid search](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/hybrid-search), [KPI dashboard design](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/kpi-dashboard-design) or [an on-call handover](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/on-call-shift-handover).

Paste a 21st.dev component URL or GitHub `SKILL.md` link into the [skill index](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skills) to check for an existing lesson. Contributors can also [check a candidate locally](ReadMe%20stuff/CONTRIBUTING.md#check-for-an-existing-lesson).

## Table of contents

The 30 Markdown guides map to nine chapters. Chapter 9 has two parts. Its 40 skills let you practise production decisions, and its 64 rules help you check a real change. Each skill counts once. The rules and walkthroughs have separate totals.

| Chapter | Count | Inside | Source pages |
| --- | ---: | --- | --- |
| 01 · UI Design | 121 skills | Choose a visual direction, compare components, and try a message composer or progress display. | [UI design](ReadMe%20stuff/guides/ui-design.md) · [Exercises](ReadMe%20stuff/guides/field-ui-design.md) · [96 hands-on skills](ReadMe%20stuff/guides/lab-ui-design.md) |
| 02 · User Experience | 105 skills | Review a workflow, plan recovery from mistakes, and provide keyboard and touch alternatives. | [UX and accessibility](ReadMe%20stuff/guides/ux-design.md) · [Exercises](ReadMe%20stuff/guides/field-ux-design.md) · [88 hands-on skills](ReadMe%20stuff/guides/lab-ux-design.md) |
| 03 · Frontend & Motion | 143 skills | Build responsive pages in React, Vue and Svelte, then explore motion and 3D. | [Frontend](ReadMe%20stuff/guides/frontend.md) · [Motion and 3D](ReadMe%20stuff/guides/motion-and-3d.md) · [Exercises](ReadMe%20stuff/guides/field-frontend.md) · [88 hands-on skills](ReadMe%20stuff/guides/lab-frontend.md) |
| 04 · Backend & APIs | 133 skills | Design an API, check who can read data and plan a test checkout. | [Backend](ReadMe%20stuff/guides/backend.md) · [Identity](ReadMe%20stuff/guides/identity.md) · [Exercises](ReadMe%20stuff/guides/field-backend.md) · [88 hands-on skills](ReadMe%20stuff/guides/lab-backend.md) |
| 05 · Databases & Data | 126 skills | Write queries, explore Redis, Neon, Prisma and Firestore, and prepare data pipelines. | [Databases](ReadMe%20stuff/guides/databases.md) · [Data engineering](ReadMe%20stuff/guides/data-and-ml.md#data-pipelines) · [Exercises](ReadMe%20stuff/guides/field-databases.md) · [88 hands-on skills](ReadMe%20stuff/guides/lab-databases.md) |
| 06 · AI & Data Science | 120 skills | Integrate models, retrieve supporting documents, and evaluate predictions. | [AI features](ReadMe%20stuff/guides/ai-features.md) · [Model development](ReadMe%20stuff/guides/data-and-ml.md) · [Exercises](ReadMe%20stuff/guides/field-ai.md) · [80 hands-on skills](ReadMe%20stuff/guides/lab-ai.md) |
| 07 · Tools & Workflows | 129 skills | Choose a language, brief a coding assistant, and deliver a change with a team. | [Tools](ReadMe%20stuff/guides/developer-tools.md) · [Workflows](ReadMe%20stuff/guides/workflows.md) · [Exercises](ReadMe%20stuff/guides/field-tools.md) · [72 hands-on skills](ReadMe%20stuff/guides/lab-tools.md) |
| 08 · Testing & Release | 126 skills | Test critical behaviour, package services, try staged rollouts and interpret crash reports. | [Testing](ReadMe%20stuff/guides/testing.md) · [Cloud and deployment](ReadMe%20stuff/guides/cloud-and-deployment.md) · [Exercises](ReadMe%20stuff/guides/field-deployment.md) · [80 hands-on skills](ReadMe%20stuff/guides/lab-deployment.md) |
| 09 · Production Rules | 64 rules · 40 skills | Check performance, UX, security, scale, and operations. Each rule includes a reason, implementation steps, a prompt, and a way to verify the result. | [Production checklist](ReadMe%20stuff/checklists/production-readiness.md) · [40 hands-on skills](ReadMe%20stuff/guides/lab-production.md) |

### Practical walkthroughs

- [Cache repeated reads with Redis](ReadMe%20stuff/recipes/redis-cache-aside.md) and measure what happens when the cache fails.
- [Limit an expensive operation](ReadMe%20stuff/recipes/rate-limiting.md) and test independent customer budgets.
- [Run a background job](ReadMe%20stuff/recipes/background-jobs.md) and check what happens after a lost acknowledgement.
- [Test a database restore](ReadMe%20stuff/recipes/database-backups.md) and record time to recovery.

## Try the examples

[Browse the illustrated gallery](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/examples) in grid or list view. Every skill and every production rule has a working preview.

- **Open a title** to try the example inside the article. Read its plain-language explanation or expand **Technical details** for the terminology.
- **Try example** in the gallery opens the larger view. **Expand** on an article moves your current example into that view and keeps your work when you return. Switch between full and phone widths on larger screens. **Reset preview** restores the starting state.
- **Try a variation** changes an input and shows what changed. For example, [the stale-edit check](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-03) starts with an old draft and then demonstrates a save with a matching revision. **Back to start** restores the original case.
- **Download example** is optional. The handbook builds one ZIP from its own React source for each preview. Only the example you choose downloads to your device. Each ZIP includes styles, a README and a small project you can run with `npm install` and `npm run dev` after extracting it.
- **Local simulation** means you can change inputs and see what would happen with sample data. The example makes no real bookings, sends no messages and runs no external services.
- **SKILL.md** on a handbook original gives the task, example, references and acceptance check in a text file. Review it before using it with a compatible coding assistant. It is also included in that example’s ZIP.

The GitHub lessons also include a standalone Node.js sample under **Code**. Running that sample is separate from installing the linked agent skill. The optional installation command is commented out. Read the upstream instructions, scripts and licence before using it.

Try adjusting [a file import](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/progress-ring), switching [a 3D display](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/display-modes), or handling [a double booking](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/fastapi).

## Take a prompt back to your project

The [example index](ReadMe%20stuff/starters/README.md) pairs every skill, production rule and walkthrough with its commands and sample file. For a component, start with [Progress Ring](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/progress-ring). For a production decision, try [protecting two people’s edits](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-03).

1. In **Use in your project**, open **Commands** for prerequisites or **Code** for a named sample. Copy either part on its own.
2. Optionally add your stack, target file and constraints. This note stays on the current page until you leave it. Keep sensitive information out.
3. On a rule, **Copy example prompt** gives a short request with a scenario, acceptance criteria and recovery steps. Choose **Copy prompt** on any page for the full brief, including commands, code, checks and available references.
4. Review any suggested changes before running commands. Some examples run independently, while others need the project files, tools or assets listed beside them.

Each rule has **Related skills**. Follow a link to try a technique, then open **Related production rules** on the lesson to return to the check. You can also type a rule code or describe the problem in your own words in the reader’s search.

For example, [DATA-03](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-03) shows what happens if someone submits an old inventory form. A short request for an assistant could read like this.

> Inspect how this app saves inventory changes. Two editors open revision 4. One saves a new shelf location as revision 5. Preserve the other editor’s draft and prevent it from replacing revision 5. Add a test for the conflict and a second test for a clean save. Show which files changed, how to run the tests and how to recover if the change fails. Work locally with fictional records.

The [production checklist](ReadMe%20stuff/checklists/production-readiness.md) distinguishes checks for existing features from optional improvements that need measurement. Both prompts are also in each rule’s download as `EXAMPLE-PROMPT.md` and `IMPLEMENTATION.md`. Project notes stay in the current reader session and are excluded from the download.

## Run the website

Use Node.js 22.12 or newer and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The app runs entirely in the browser. It needs no backend, API keys, or cloud account.

- **Change reading mode** using the header button. New readers start in dark mode. Cycle through light, paper and dark. The browser remembers your choice.
- **Find a page** with `/`, `Ctrl K` or `⌘ K`. Describe the problem in your own words, such as “stop charging a customer twice” or “cards that glow under the mouse”. You can also enter a name or a rule code like `SEC 5`.
- **Narrow the results** to skills, rules or walkthroughs. Use the arrow keys and Enter to open a match. Related topics appear below close matches. From a chapter or collection, **Search whole handbook** keeps your question and widens the search.
- **Search runs in your browser.** It uses the handbook text, everyday descriptions and spelling matches. Your questions stay on your device.
- **Press Escape** to leave a full-size example and return to the page.
- **Save your place** with bookmarks and “Mark as read”. The browser stores your progress, last page, and display preferences locally.
- **Share a page** with “Copy link”. The router uses fragments, so a shared page can open directly on a static host.

<details>
<summary>See an interactive example</summary>

![The same torus can be inspected in solid, wireframe and point modes without changing the viewing angle.](ReadMe%20stuff/assets/example.webp)

</details>

## Build and verify

```sh
npm run build
npm run preview
```

The production build creates the static `dist/` folder and the downloadable examples from [the preview builder](scripts/preview-projects.mjs). Relative assets support a project subdirectory. The preview command serves the build on your machine. When you open an article, the reader loads the code samples for that section. Articles in the same section share the file. If a file fails to load, the article offers a direct link to the Markdown on GitHub.

Run these checks from the repository root. The browser tests serve the production build at `/ai-assisted-development-handbook/`. They use installed Chrome on Windows if available. For other setups, install Playwright’s browser with `npx playwright install chromium` or set `BROWSER_CHANNEL` to an installed Chrome channel.

```sh
npm run workshops -- --check
npm test
npm run build
npm run test:browser
python -m unittest discover -s "ReadMe stuff/examples" -v
```

The Python examples require Python 3.10 or newer. Their tests use a local cache double and SQLite in memory. The workshop check compares the published sample files against the lesson sources. After changing a workshop, run `npm run workshops` to refresh those files.

## Publishing

[Laabh-Gupta/ai-assisted-development-handbook on `main`](https://github.com/Laabh-Gupta/ai-assisted-development-handbook/tree/main) contains the reader, handbook content, examples and release workflow. [GitHub Pages](https://laabh-gupta.github.io/ai-assisted-development-handbook/) is the handbook’s only production site. Each push to `main` starts the [Pages workflow](.github/workflows/pages.yml). It runs the Node.js and Python tests, builds the reader and publishes `dist/` under `/ai-assisted-development-handbook/`.

Existing Netlify bookmarks still work. The old page forwards the browser to GitHub Pages and keeps the query string and fragment, so a link ending in `?from=bookmark#/skill/hybrid-search` opens [Hybrid search](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/hybrid-search). The redirect has no Git integration. Keep Netlify builds disabled. Reader, article and example changes go through Pages alone.

To verify a release, find the commit in the [Pages workflow runs](https://github.com/Laabh-Gupta/ai-assisted-development-handbook/actions/workflows/pages.yml) and check that both jobs passed. Compare the version in [package.json](package.json) with the reader and [version.json](https://laabh-gupta.github.io/ai-assisted-development-handbook/version.json). Check the catalogue totals and confirm that the browser loaded the script named by `entry`. The downloadable examples use the same package version.

## Add to the handbook

1. Follow the [contribution guide](ReadMe%20stuff/CONTRIBUTING.md). The Markdown inside [ReadMe stuff](ReadMe%20stuff/) is the source of the articles. The [content reader](scripts/handbook.mjs) assigns each entry to a chapter at build time.
2. Give each skill a short plain-language introduction, a concrete explanation, a hands-on example and a way to check it. For a visual example, add an [instruction](src/demos/catalog.js) and register the component in [registry.js](src/demos/registry.js). For a GitHub skill, follow [the exercise guide](ReadMe%20stuff/CONTRIBUTING.md#add-a-github-skill-lesson). Other local simulations use a [case](src/demos/cases/) and [workflow steps](src/flows.js). Check the [download builder](scripts/preview-projects.mjs) includes every file your example needs. For an original lesson, use the [workshop guide](ReadMe%20stuff/CONTRIBUTING.md#add-a-handbook-workshop).
3. Keep production rule IDs stable. Follow the [data integrity example](ReadMe%20stuff/checklists/production-readiness.md#data-03-reject-overwrites-based-on-stale-edits) for the scope, reason, implementation steps, worked case, check, recovery and prompt.
4. Add a matching entry to [commands and code](ReadMe%20stuff/starters/) using its stable page ID. Each entry needs a setup note, commands, a named file and an integration note. Include recovery steps for production rules and walkthroughs.
5. Update the source indexes, collection counts, and expected totals in [the content tests](tests/content.test.mjs) and [the collection checks](tests/field.test.mjs). Run the checks above before sending a change.

## Credits and licences

Original handbook text, prompts and illustrations use [CC BY 4.0](LICENSES/CC-BY-4.0.txt). Code samples and their tests use [MIT](LICENSES/MIT.txt). See [licensing and attribution](LICENSE) and the [illustration notes](ReadMe%20stuff/assets/illustrations.md).

The website uses React, Vite, Lucide, Newsreader, DM Sans, and IBM Plex Mono. Build output includes dependency and font notices. Linked projects retain their own licences.
