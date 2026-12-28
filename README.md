# The AI-Assisted Development Handbook

A practical, illustrated guide to building software with AI. Read a chapter, try a working example, then take a prompt and a verification step back to your project.

**9 chapters** · **116 skills** · **52 interactive examples** · **32 production rules** · **4 walkthroughs**

**[Read online on GitHub Pages](https://laabh-gupta.github.io/ai-assisted-development-handbook/)** · [Open the Netlify app](https://ai-assisted-development-handbook.netlify.app/)

[Read the Markdown edition](ReadMe%20stuff/README.md) · [Open the production checklist](ReadMe%20stuff/checklists/production-readiness.md) · [Run the website](#run-the-website) · [Contribute](#add-to-the-handbook)

![The handbook’s illustrated cover, search bar, and chapter cards](ReadMe%20stuff/assets/website.webp)

## Table of contents

The reader groups the 13 source guides into eight skill chapters. The ninth chapter is a field checklist for shipping a change. These links open the Markdown sources directly on GitHub.

| Chapter | Inside | Source pages |
| --- | --- | --- |
| 01 · UI Design | Choose a visual direction, compare components, and try a message composer or progress display. | [UI design](ReadMe%20stuff/guides/ui-design.md) |
| 02 · User Experience | Review a workflow, plan recovery from mistakes, and provide keyboard and touch alternatives. | [UX and accessibility](ReadMe%20stuff/guides/ux-design.md) |
| 03 · Frontend & Motion | Build responsive pages and explore timing, animation, and spatial interaction. | [Frontend](ReadMe%20stuff/guides/frontend.md) · [Motion and 3D](ReadMe%20stuff/guides/motion-and-3d.md) |
| 04 · Backend & APIs | Design a contract, process a request, and check access to each resource. | [Backend](ReadMe%20stuff/guides/backend.md) · [Identity](ReadMe%20stuff/guides/identity.md) |
| 05 · Databases & Data | Write queries, model records, and prepare datasets and pipelines. | [Databases](ReadMe%20stuff/guides/databases.md) · [Data engineering](ReadMe%20stuff/guides/data-and-ml.md#data-pipelines) |
| 06 · AI & Data Science | Integrate models, retrieve supporting documents, and evaluate predictions. | [AI features](ReadMe%20stuff/guides/ai-features.md) · [Model development](ReadMe%20stuff/guides/data-and-ml.md) |
| 07 · Tools & Workflows | Choose a language, brief a coding assistant, and deliver a change with a team. | [Tools](ReadMe%20stuff/guides/developer-tools.md) · [Workflows](ReadMe%20stuff/guides/workflows.md) |
| 08 · Testing & Release | Test critical behaviour, package services, and plan a deployment. | [Testing](ReadMe%20stuff/guides/testing.md) · [Cloud and deployment](ReadMe%20stuff/guides/cloud-and-deployment.md) |
| 09 · Production Rules | Check performance, UX, security, scale, and operations. Each rule includes a reason, implementation steps, a prompt, and a way to verify the result. | [Production checklist](ReadMe%20stuff/checklists/production-readiness.md) |

### Practical walkthroughs

- [Cache repeated reads with Redis](ReadMe%20stuff/recipes/redis-cache-aside.md) and measure what happens when the cache fails.
- [Limit an expensive operation](ReadMe%20stuff/recipes/rate-limiting.md) and test independent customer budgets.
- [Run a background job](ReadMe%20stuff/recipes/background-jobs.md) and check what happens after a lost acknowledgement.
- [Test a database restore](ReadMe%20stuff/recipes/database-backups.md) and record time to recovery.

## Run the website

Use Node.js 22.12 or newer and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The app runs entirely in the browser. It needs no backend, API keys, or cloud account.

- **Find a page** with `/`, `Ctrl K` or `⌘ K`. Move through the results with the arrow keys and open a page with Enter.
- **Try an example** to open a focused interactive demonstration. Press Escape to return to the page. The examples use synthetic data. Simulations of model, database and network behaviour make no live calls.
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

The production build is a static `dist/` folder. Relative assets support a project subdirectory. The preview command serves the build on your machine.

Run these checks from the repository root. The browser tests serve the production build at `/ai-assisted-development-handbook/`. They use installed Chrome on Windows if available. For other setups, install Playwright’s browser with `npx playwright install chromium` or set `BROWSER_CHANNEL` to an installed Chrome channel.

```sh
npm test
npm run build
npm run test:browser
python -m unittest discover -s "ReadMe stuff/examples" -v
```

The Python examples require Python 3.10 or newer. Their tests use a local cache double and SQLite in memory.

## Publishing

[GitHub Pages](https://laabh-gupta.github.io/ai-assisted-development-handbook/) builds the reader from `main`. The [Pages workflow](.github/workflows/pages.yml) checks the content and examples before it uploads the static `dist/` output. The project uses relative asset URLs and hash-based navigation for both hosting paths.

The [Netlify deployment](https://ai-assisted-development-handbook.netlify.app/) serves the same frontend at the site root. The [Netlify configuration](netlify.toml) defines the build command and publish directory. For a manual update from a checkout linked to this Netlify project, verify the selected site with `netlify status`, run the build and tests, and then run `netlify deploy --prod --no-build --dir dist`. No backend deployment or API credentials are needed for the reader.

## Add to the handbook

1. Follow the [contribution guide](ReadMe%20stuff/CONTRIBUTING.md). The Markdown inside [ReadMe stuff](ReadMe%20stuff/) is the source of the articles. The [content reader](scripts/handbook.mjs) assigns each entry to a chapter at build time.
2. Give a new skill an example and a way to check it. For a visual idea, add a short [demo description](src/demos/catalog.js) and register its React component in [Demo.jsx](src/demos/Demo.jsx). For an idea best explained as a process, add three meaningful steps to [flows.js](src/flows.js).
3. Keep production rule IDs stable. Follow the [Redis example](ReadMe%20stuff/checklists/production-readiness.md#perf-01-cache-repeated-reads-with-redis-when-justified) for the field names and headings.
4. Update the source indexes, collection counts, and expected totals in [the content tests](tests/content.test.mjs). Run the checks above before sending a change.

## Credits and licences

Original handbook text, prompts and illustrations use [CC BY 4.0](LICENSES/CC-BY-4.0.txt). Code samples and their tests use [MIT](LICENSES/MIT.txt). See [licensing and attribution](LICENSE) and the [illustration notes](ReadMe%20stuff/assets/illustrations.md).

The website uses React, Vite, Lucide, Newsreader, DM Sans, and IBM Plex Mono. Build output includes dependency and font notices. Linked projects retain their own licences.
