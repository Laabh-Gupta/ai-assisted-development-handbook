# Handbook release notes

[Open the handbook](https://laabh-gupta.github.io/ai-assisted-development-handbook/) · [Table of contents](README.md#table-of-contents) · [Production checklist](ReadMe%20stuff/checklists/production-readiness.md)

## v1.0.3

### Publishing on GitHub Pages

- [GitHub Pages](https://laabh-gupta.github.io/ai-assisted-development-handbook/) is now the only production site. Pushes to `main` publish automatically through the [Pages workflow](.github/workflows/pages.yml). We removed the redundant Netlify build configuration.
- Old Netlify bookmarks forward to the same page on GitHub Pages, keeping the query string and fragment.
- [SHIP-05](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-05) now compares the release with [version.json](https://laabh-gupta.github.io/ai-assisted-development-handbook/version.json) and the script the reader loaded. Its example shows how a matching version can hide a stale file.

The catalogue still contains **1,043 skills** and **64 production rules** across **9 chapters**. The licences are unchanged.

## v1.0.2

**1,043 skills** across **9 chapters** · **64 production rules** · **1,107 interactive examples** · **4 walkthroughs**

### Practice in every chapter

- Added [720 original hands-on lessons](ReadMe%20stuff/README.md#hands-on-workshops) to the existing 323 skills. Each includes an everyday question, a worked example, a reference, a verification step and a downloadable `SKILL.md`.
- Try [keeping a lighthouse in the frame](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focal-points-in-image-crops), [recovering keyboard focus after a removal](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/focus-after-removing-an-item) or [estimating queue drain time](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-how-long-a-backlog-will-take-to-drain). Live interfaces and local simulations use different controls and fictional inputs.
- Separated earlier examples that shared the same interaction. Compare [a delayed translation](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/streaming-ai), [controlling a chair in 3D](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pointer-touch-and-keyboard-rotation) and [inspecting a pump with motion off](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/static-fallback-and-motion-preferences).
- The [new skills index](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new) now filters by chapter and source, including **Handbook originals**. Search uses the questions from the lessons and prioritises closer spelling matches.

### Production readiness

The [production chapter](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/chapter/production) now includes 40 practice skills and 64 rules. The 32 new checks cover four areas.

| Area | Example |
| --- | --- |
| [Data integrity and safe changes](ReadMe%20stuff/checklists/production-readiness.md#data-integrity-and-safe-changes) | [Stop a stale form from overwriting an edit](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/data-03) |
| [Request safety and privacy](ReadMe%20stuff/checklists/production-readiness.md#request-safety-and-privacy) | [Keep private responses out of shared caches](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/edge-08) |
| [Build and release safety](ReadMe%20stuff/checklists/production-readiness.md#build-and-release-safety) | [Keep older browser tabs working during a release](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/ship-04) |
| [Live service operations](ReadMe%20stuff/checklists/production-readiness.md#live-service-operations) | [Spot a queue that has stopped moving](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/rule/care-03) |

The 32 new rules each include a pair of runnable tests. **Try a variation** changes the scenario and shows which inputs changed. **Back to start** restores the original.

Each rule now links directly to one or two related skills. The lessons link back to the rule. Search also recognises problems like “two people edited the same item” or “jobs stuck in the queue”.

All 64 rules now have a preview and two prompts. **Copy example prompt** gives a focused request. **Copy prompt** includes project context, setup commands, a sample file, implementation steps, verification and recovery. An optional example ZIP contains both prompts without personal project details.

### Running and verifying the reader

The reader displays its package version. Each build produces [version.json](https://laabh-gupta.github.io/ai-assisted-development-handbook/version.json) with the entry asset and content totals. The [build guide](README.md#build-and-verify) explains the checks for generated samples, example packages, mobile layouts and reading modes.
