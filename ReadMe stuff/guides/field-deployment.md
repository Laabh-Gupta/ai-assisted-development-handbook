[Handbook](../README.md) · [New skills](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new)

# Testing & Release · Skill exercises

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Contents

| Section | Lessons |
| --- | --- |
| [Testing strategy](#testing-strategy) | [Test-driven development](#test-driven-development) · [Systematic debugging](#systematic-debugging) · [Verification before completion](#verification-before-completion) · [Finding gaps in test coverage](#finding-gaps-in-test-coverage) · [Website quality audit](#website-quality-audit) · [Capturing UI states](#capturing-ui-states) · [Reliable end-to-end tests](#reliable-end-to-end-tests) |
| [Framework tests](#framework-tests) | [Python testing with pytest](#python-testing-with-pytest) · [JavaScript component tests](#javascript-component-tests) · [Spring Boot testing choices](#spring-boot-testing-choices) · [Testing Temporal workflows in Python](#testing-temporal-workflows-in-python) |
| [Pipelines and infrastructure](#pipelines-and-infrastructure) | [Multi-stage Docker builds](#multi-stage-docker-builds) · [GitLab CI pipelines](#gitlab-ci-pipelines) · [GitOps deployment workflow](#gitops-deployment-workflow) · [Reusable Helm charts](#reusable-helm-charts) · [Reusable Terraform modules](#reusable-terraform-modules) · [Cloud cost review](#cloud-cost-review) |
| [Mobile delivery](#mobile-delivery) | [Expo EAS Workflows](#expo-eas-workflows) · [Over-the-air Expo updates](#over-the-air-expo-updates) · [Mobile store submissions with EAS](#mobile-store-submissions-with-eas) |
| [Production insights](#production-insights) | [Prometheus metric collection](#prometheus-metric-collection) · [Grafana service dashboards](#grafana-service-dashboards) · [Service reliability targets](#service-reliability-targets) · [Service mesh observability](#service-mesh-observability) |
| [Incident response](#incident-response) | [Incident response runbooks](#incident-response-runbooks) · [On-call shift handover](#on-call-shift-handover) · [Blameless postmortems](#blameless-postmortems) |
| [Firebase releases and monitoring](#firebase-releases-and-monitoring) | [Static sites on Firebase Hosting](#static-sites-on-firebase-hosting) · [Firebase App Hosting for server rendering](#firebase-app-hosting-for-server-rendering) · [Releasing features with Firebase Remote Config](#releasing-features-with-firebase-remote-config) · [Analytics events in Firebase](#analytics-events-in-firebase) · [Reading Firebase Crashlytics reports](#reading-firebase-crashlytics-reports) |

## Testing strategy

### Test-driven development

**GitHub agent skill** · Pin down a behaviour with a failing example before you change the code.

**Source skill** · `test-driven-development`

**How it works** · Start with a small test and see it fail for the expected reason. Make the smallest change that passes it, then improve the structure while the check stays green.

**Technical detail** · Keep each cycle focused on one observable rule. A test that already passes may be covering an existing behaviour or missing the defect entirely.

**Example** · A basket should qualify for free shipping at exactly 50 units. An older comparison excludes the boundary and the first failing test shows it.

**Verify** · Run the test on both versions. Add examples just above and below the minimum so an always-true shortcut cannot pass the suite.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-deployment.md#test-driven-development) · [↑ Contents](#contents)

### Systematic debugging

**GitHub agent skill** · Find the first place a result goes wrong before trying fixes.

**Source skill** · `systematic-debugging`

**How it works** · Reproduce the problem with a small example. Follow the value through each step until it stops matching expectations. Test one explanation at a time so the evidence is clear.

**Technical detail** · Record expected and actual values at meaningful boundaries. Add a failing regression test, repair the cause and rerun the original reproduction.

**Example** · A five-dollar order is shown as five cents. The stored amount, the API response and the display formatter each offer a point to check the units.

**Verify** · Move the fault between the API and the display. The final symptom can look the same, but the first incorrect intermediate value should move.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-deployment.md#systematic-debugging) · [↑ Contents](#contents)

### Verification before completion

**GitHub agent skill** · Make sure the evidence for a completed task matches the actual version you are shipping.

**Source skill** · `verification-before-completion`

**How it works** · Choose the check that directly proves the claim. Run it on the latest code, read the whole result and say plainly which parts remain unverified.

**Technical detail** · Track the tested revision, command, exit status and skipped cases. Distinguish a successful build from tests that exercise the changed behaviour.

**Example** · A form worked in an earlier browser run, but the submit handler changed afterward. A fresh build alone cannot prove the form still submits.

**Verify** · Try a failed run, an old passing result and a run that skipped the target case. Only a current passing result for the target proves the claim.

[obra/superpowers · SKILL.md](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md) · [MIT licence](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE) · [Commands and code](../starters/field-deployment.md#verification-before-completion) · [↑ Contents](#contents)

### Finding gaps in test coverage

**GitHub agent skill** · Identify the user actions a test suite could miss even when every test passes.

**Source skill** · `test-gap-audit`

**How it works** · List the important outcomes and match each one to an assertion that would catch a failure. A test that opens a page may never check the action that matters.

**Technical detail** · Review failure paths, boundaries and stale expectations. Rank gaps by user impact and whether another test already covers that risk at a better level.

**Example** · A checkout test loads a payment page. It still says nothing about rejected cards or repeated clicks creating duplicate orders.

**Verify** · Break one outcome in a disposable fixture. Confirm the mapped test fails for the right reason and catches the restored behaviour.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/test-gap-audit/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-deployment.md#finding-gaps-in-test-coverage) · [↑ Contents](#contents)

### Website quality audit

**GitHub agent skill** · Check speed, accessibility and discoverability together and choose a useful first fix.

**Source skill** · `web-quality-audit`

**How it works** · Start with the pages people rely on most. Try real tasks with a keyboard and a phone, look at load measurements and check what search engines can understand about the pages.

**Technical detail** · Pair automated reports with manual checks. Keep the page, device, conditions and evidence for each finding and retest after one focused change.

**Example** · A store opens quickly but keyboard users cannot reach checkout. A missing product title also makes results hard to recognize in a search engine.

**Verify** · Repeat the same journey after the fix. Record what improved and list the checks that still require hands-on review.

[addyosmani/web-quality-skills · SKILL.md](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/web-quality-audit/SKILL.md) · [MIT licence](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/LICENSE) · [Commands and code](../starters/field-deployment.md#website-quality-audit) · [↑ Contents](#contents)

### Capturing UI states

**GitHub agent skill** · Save a clear picture of an interface at the moment you want to explain.

**Source skill** · `ui-screenshots`

**How it works** · Decide whether the reader needs the whole page, a specific component or a state that only appears after an action. Use stable sample data and wait until the right view is visible.

**Technical detail** · Use a reproducible browser viewport and an explicit state check before capture. Keep the original when cropping so the same evidence can support another view.

**Example** · A help page needs a screenshot of a dropdown with the second option selected. Capturing only the initial page would hide the feature.

**Verify** · Repeat the capture at phone and desktop sizes. Confirm the target and its label remain visible and that the screenshot contains only sample information.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/ui-screenshots/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-deployment.md#capturing-ui-states) · [↑ Contents](#contents)

### Reliable end-to-end tests

**GitHub agent skill** · Make browser tests wait for the result a user expects to see.

**Source skill** · `e2e-testing-patterns`

**How it works** · Follow the same actions a user takes. Locate controls by their names and check a visible result after each important action so a slow page can still finish correctly.

**Technical detail** · Keep data isolated and use auto-retrying assertions with bounded timeouts. Retain a trace for failed runs so intermittent failures can be reproduced.

**Example** · An order confirmation appears after a variable network delay. A fixed pause can finish too early or waste time on a fast request.

**Verify** · Run the test with quick, slow and missing responses. It should pass when the result appears in time and fail with an understandable message otherwise.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/e2e-testing-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#reliable-end-to-end-tests) · [↑ Contents](#contents)

## Framework tests

### Python testing with pytest

**GitHub agent skill** · Turn variations of the same bug into clear, repeatable Python tests.

**Source skill** · `python-testing-patterns`

**How it works** · A fixture supplies the starting data for a test. Parameterized cases let the same check run over a short table of inputs and expected results without copying the whole test.

**Technical detail** · Keep fixtures isolated and mock external boundaries only where needed. Use descriptive case names so the failing row is easy to identify in the report.

**Example** · A shipping function must handle light, heavy and empty packages. A shared fixture supplies the rates and each row checks a different weight.

**Verify** · Run the cases in a different order. Mutating data in one test should never change the expected result of the next.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-testing-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#python-testing-with-pytest) · [↑ Contents](#contents)

### JavaScript component tests

**GitHub agent skill** · Check what people can do with a component, including when a request fails.

**Source skill** · `javascript-testing-patterns`

**How it works** · Render a small part of the interface, find the control by its accessible name and interact with it as a reader would. Assert on the result the reader can observe.

**Technical detail** · Use a test runner such as Vitest or Jest with Testing Library. Stub the network at a clear boundary and wait for the final state before asserting on asynchronous updates.

**Example** · A Save button shows progress, then a success message or a retry option. Checking only whether a callback fired misses those transitions.

**Verify** · Try a failed save and a delayed response. The component should prevent duplicate saves and offer a useful way to recover.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/javascript-typescript/skills/javascript-testing-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#javascript-component-tests) · [↑ Contents](#contents)

### Spring Boot testing choices

**GitHub agent skill** · Choose how much of a Java app needs to run to test a change.

**Source skill** · `spring-boot-testing`

**How it works** · A calculation can run by itself. A controller test needs web behaviour and a database query needs real storage behaviour. Starting only the relevant pieces can keep feedback quick.

**Technical detail** · Use a focused Spring test slice for a layer and a full application test for wiring across layers. Testcontainers can supply a disposable database for vendor-specific queries.

**Example** · An orders team changes a rounding function, a controller response and a Postgres query. Each change calls for a different check.

**Verify** · Make the important behaviour fail on purpose in a fixture. Confirm the chosen test detects it and a full flow covers the integration points.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/spring-boot-testing/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-deployment.md#spring-boot-testing-choices) · [↑ Contents](#contents)

### Testing Temporal workflows in Python

**GitHub agent skill** · Check a workflow with long waits without spending hours waiting for a test.

**Source skill** · `temporal-python-testing`

**How it works** · A test environment can advance a workflow clock while it is waiting on a timer. Replace slow external work with controlled responses, then check the order of operations.

**Technical detail** · Use Temporal’s time-skipping environment for timers, activity doubles for external effects and replay tests for compatibility with recorded histories. Real activity work still takes time.

**Example** · A reminder is due 24 hours after a booking. A cancellation before the deadline should prevent the reminder from being sent.

**Verify** · Run a case just before the deadline and one just after it. Verify the activity runs once when due and never for a cancelled booking.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/temporal-python-testing/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#testing-temporal-workflows-in-python) · [↑ Contents](#contents)

## Pipelines and infrastructure

### Multi-stage Docker builds

**GitHub agent skill** · Leave compilers and temporary build files out of the image that runs your app.

**Source skill** · `multi-stage-dockerfile`

**How it works** · Use one build stage to produce the application and a smaller final stage to hold the files it needs at runtime. Copy only the selected output between them.

**Technical detail** · Keep build credentials out of layers and make runtime dependencies explicit. Verify compatible system libraries, the startup command and permissions in the final stage.

**Example** · A static site uses Node to build files. The running server needs those files and its own runtime, without the full development toolchain.

**Verify** · Start the final image by itself and request a page. Check both the image contents and the output size so a smaller image still works.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/multi-stage-dockerfile/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-deployment.md#multi-stage-docker-builds) · [↑ Contents](#contents)

### GitLab CI pipelines

**GitHub agent skill** · Plan which checks can run together and which jobs must wait.

**Source skill** · `gitlab-ci-patterns`

**How it works** · A pipeline turns a change into jobs such as building, testing and packaging. Independent jobs can share a stage, while a job that needs a file should wait for its producer.

**Technical detail** · Use explicit job dependencies and artifacts for required outputs. Caches speed up repeated work but should be safe to miss. Restrict deployment jobs to intended environments.

**Example** · A build takes four minutes. Two test jobs take three and six minutes, and a final package needs two more minutes after both pass.

**Verify** · Compare the pipeline timeline with the expected dependencies. Deliberately fail one test and check that packaging or deployment is blocked as intended.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/cicd-automation/skills/gitlab-ci-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#gitlab-ci-pipelines) · [↑ Contents](#contents)

### GitOps deployment workflow

**GitHub agent skill** · Use a reviewed description of the environment to keep a running app in sync.

**Source skill** · `gitops-workflow`

**How it works** · A controller compares the version stored in Git with what is running. If they differ, the team can review the difference and decide when to apply the desired version.

**Technical detail** · Keep desired state in version control, scope controller access and set an explicit sync policy. Observe health after reconciliation and record a rollback as a reviewed revision.

**Example** · A staging environment runs revision 11. An approved change requests 12, or a rollback requests 10. The controller reports the difference before a sync.

**Verify** · Introduce a controlled mismatch in a test environment. Check that the reported difference and the result of a permitted sync match the repository.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/kubernetes-operations/skills/gitops-workflow/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#gitops-deployment-workflow) · [↑ Contents](#contents)

### Reusable Helm charts

**GitHub agent skill** · Use a shared template to describe the same Kubernetes app in several environments.

**Source skill** · `helm-chart-scaffolding`

**How it works** · Keep the resource structure in a chart and put settings such as the image tag or replica count in values files. Preview the combined result before applying it.

**Technical detail** · Define safe defaults and a values schema. Render and lint the chart for each supported environment, then inspect selectors, resources and upgrade behaviour.

**Example** · A test service needs one copy of the app while production needs three. A shared template keeps the service name and port consistent.

**Verify** · Render both values files without contacting the cluster. Check the replica counts and confirm the service selects the expected pods.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/kubernetes-operations/skills/helm-chart-scaffolding/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#reusable-helm-charts) · [↑ Contents](#contents)

### Reusable Terraform modules

**GitHub agent skill** · Describe a repeatable piece of infrastructure once and give each project a few clear inputs.

**Source skill** · `terraform-module-library`

**How it works** · A module groups related resources, accepts settings and returns useful identifiers. The caller can reuse it in several environments without copying the resource definitions.

**Technical detail** · Declare variable types, validate ranges and expose only the outputs callers need. Pin module versions and inspect a plan for unintended replacement before applying it.

**Example** · A team creates the same kind of worker group in two regions. Each environment chooses a different count but uses the same naming rules.

**Verify** · Plan a small environment and one outside the allowed range. Confirm the invalid input fails early and an unchanged plan proposes no replacement.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/cloud-infrastructure/skills/terraform-module-library/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#reusable-terraform-modules) · [↑ Contents](#contents)

### Cloud cost review

**GitHub agent skill** · Find what is driving a cloud bill and compare practical ways to reduce waste.

**Source skill** · `cost-optimization`

**How it works** · Group spend by service and owner. Check how busy each resource is and when it needs to be available before changing its size or hours.

**Technical detail** · Use measured demand, headroom and service targets to guide rightsizing. Compare compute savings with storage, traffic and commitment costs and keep a rollback plan.

**Example** · A test environment runs all day even though its team uses it for ten hours. A shorter schedule could save money if overnight tests are unaffected.

**Verify** · Compare the estimate with actual billed usage and check service availability after a small reversible change. Watch for jobs that run outside working hours.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/cloud-infrastructure/skills/cost-optimization/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#cloud-cost-review) · [↑ Contents](#contents)

## Mobile delivery

### Expo EAS Workflows

**GitHub agent skill** · Give a mobile project a repeatable path from a change to a tested build.

**Source skill** · `eas-workflows`

**How it works** · A workflow file describes what starts the jobs and which results they need. A preview can go to testers while a release follows a separate approval path.

**Technical detail** · Define EAS workflow jobs and dependencies in YAML. Separate build profiles, credentials and release channels, then test the preview path with a harmless change.

**Example** · A pull request produces a preview after the checks pass. A tagged release is eligible for a store build only after approval.

**Verify** · Check a failing test run and a successful preview. Verify that a preview never selects the store profile or submits a binary.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/eas-workflows/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-deployment.md#expo-eas-workflows) · [↑ Contents](#contents)

### Over-the-air Expo updates

**GitHub agent skill** · Decide when a mobile change can reach an installed app without a new store build.

**Source skill** · `eas-update`

**How it works** · JavaScript and assets can be delivered to a compatible app. A change that needs new native code needs an updated binary with that code available first.

**Technical detail** · Check runtime version, platform and channel mapping. Test the update on the target build, follow store policies and keep a compatible recovery update ready.

**Example** · A spelling fix can reach a compatible preview build. A new native camera dependency needs to be built into the app before it can be used.

**Verify** · Try a compatible preview build, an older runtime and a build on another channel. Verify only the intended installation sees the update.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/eas-update/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-deployment.md#over-the-air-expo-updates) · [↑ Contents](#contents)

### Mobile store submissions with EAS

**GitHub agent skill** · Prepare the right signed mobile build for the right distribution destination.

**Source skill** · `eas-app-stores`

**How it works** · A store submission needs a build for the correct app, platform and release track. Uploading it is one step, and the store still has processing, review and release controls.

**Technical detail** · Check the bundle or package identifier, signing setup and version sequence. Keep signing material in approved credential storage and review the selected submission profile.

**Example** · A team sends an iOS release candidate to TestFlight and an Android build to an internal Play track before requesting a public release.

**Verify** · Verify the app identifier, build number and audience in the store console. Confirm the testing track contains the intended build before sharing it.

[expo/skills · SKILL.md](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/eas-app-stores/SKILL.md) · [MIT licence](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE) · [Commands and code](../starters/field-deployment.md#mobile-store-submissions-with-eas) · [↑ Contents](#contents)

## Production insights

### Prometheus metric collection

**GitHub agent skill** · Collect measurements from services at regular intervals so changes become visible over time.

**Source skill** · `prometheus-configuration`

**How it works** · Prometheus visits each configured target to gather metrics. The frequency of visits affects how quickly a short event becomes visible and how much data the system stores.

**Technical detail** · Use meaningful labels with bounded values. Estimate the number of time series before choosing collection intervals and retention. Verify target health and metric freshness.

**Example** · Ten app instances expose twenty series each. Halving the time between samples doubles the number of samples collected in an hour.

**Verify** · Check a working target and one that stops answering in a test setup. Verify that the dashboard distinguishes missing samples from a genuine zero.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/observability-monitoring/skills/prometheus-configuration/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#prometheus-metric-collection) · [↑ Contents](#contents)

### Grafana service dashboards

**GitHub agent skill** · Build a dashboard that helps someone decide what needs attention.

**Source skill** · `grafana-dashboards`

**How it works** · Start with the questions a person asks during a slowdown. Show how many requests arrive, how many fail and how long they take, with a clear time range and units.

**Technical detail** · Use appropriate rates for counters, latency percentiles from a suitable distribution and consistent filters. Add links to related traces or logs for investigation.

**Example** · A checkout panel shows high latency while most payments still succeed. Comparing the same interval for a second service helps narrow the search.

**Verify** · Switch service and time range. Check the units, the no-data state and whether a reader can distinguish slow requests from failed ones.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/observability-monitoring/skills/grafana-dashboards/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#grafana-service-dashboards) · [↑ Contents](#contents)

### Service reliability targets

**GitHub agent skill** · Choose a measurable reliability goal and see how many failures it allows.

**Source skill** · `slo-implementation`

**How it works** · A service level indicator measures a user outcome, such as a successful request. A service level objective sets a target for that indicator over a chosen period. The allowed misses form the error budget.

**Technical detail** · Define eligible events, success criteria and the measurement window. Track how quickly the budget is consumed and review the leading causes when failures accelerate.

**Example** · A service handles 10,000 eligible requests. A target of 99.9% success leaves room for ten failed requests during that window.

**Verify** · Check a window exactly on the target and another with one extra failure. Verify that failures and eligible requests cover the same population.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/observability-monitoring/skills/slo-implementation/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#service-reliability-targets) · [↑ Contents](#contents)

### Service mesh observability

**GitHub agent skill** · Follow a request between services to see which connection adds delay.

**Source skill** · `service-mesh-observability`

**How it works** · A service mesh can report traffic between parts of an application. Look at the time and error rate for each hop, then use a trace to see which work happened in sequence.

**Technical detail** · Correlate service identity, request metrics and trace IDs. Separate the original request count from retry attempts and avoid double-counting overlapping spans.

**Example** · A checkout calls inventory and then billing. A retry on billing increases the time the customer waits even when the final payment succeeds.

**Verify** · Use a test trace with a single known retry. Confirm the extra attempt is visible and that the end-to-end duration matches the sequence.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/cloud-infrastructure/skills/service-mesh-observability/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#service-mesh-observability) · [↑ Contents](#contents)

## Incident response

### Incident response runbooks

**GitHub agent skill** · Give the person on duty a clear starting point when something goes wrong.

**Source skill** · `incident-runbook-templates`

**How it works** · A runbook describes the symptom, how to confirm the impact and which approved recovery step is safe to try. Include a way to check recovery and a clear point to call for help.

**Technical detail** · List owners, dashboards, prerequisites, rollback criteria and escalation contacts. Rehearse the process in a safe environment and record when each instruction was last verified.

**Example** · A delivery queue is growing. The runbook helps an operator distinguish a brief burst from a stopped worker or a wider outage.

**Verify** · Walk a teammate through a practice incident. Check that they can find the owner, understand when to escalate and verify that the backlog is falling.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/incident-response/skills/incident-runbook-templates/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#incident-response-runbooks) · [↑ Contents](#contents)

### On-call shift handover

**GitHub agent skill** · Pass an active incident to the next engineer without losing track of who owns it.

**Source skill** · `on-call-handoff-patterns`

**How it works** · Give the next person the current impact, the latest evidence, the actions already taken and the next check. Confirm who is taking responsibility and when.

**Technical detail** · Use a shared incident record with timestamps and a timezone. Include escalation paths and outstanding risks. Obtain explicit acknowledgement before releasing the previous owner.

**Example** · A queue is draining after recovery but the oldest item is still late. The next shift needs the dashboard link and a time to recheck it.

**Verify** · Ask the incoming engineer to repeat the open risk, the next action and the expected check time. Confirm ownership is visible to everyone involved.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/incident-response/skills/on-call-handoff-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#on-call-shift-handover) · [↑ Contents](#contents)

### Blameless postmortems

**GitHub agent skill** · Turn an incident into a record of what happened and what will change.

**Source skill** · `postmortem-writing`

**How it works** · Build a timeline from evidence and describe the effect on people. Explain the conditions that made the problem possible, then agree on improvements that can be checked later.

**Technical detail** · Separate detection, response and recovery times. Assign each action an owner, a due date and a verification method. Link the evidence behind each contributing factor.

**Example** · A deployment increased errors at noon. The team noticed after eight minutes and restored service twenty minutes later. A new alert could shorten detection time.

**Verify** · Recalculate the impact window from the timeline. Confirm that each proposed action addresses an observed factor and has a named follow-up.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/incident-response/skills/postmortem-writing/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-deployment.md#blameless-postmortems) · [↑ Contents](#contents)

## Firebase releases and monitoring

### Static sites on Firebase Hosting

**GitHub agent skill** · Make a shared link open the right page when someone pastes it into a fresh tab.

**Source skill** · `firebase-hosting-basics`

**How it works** · A single-page site often lets the browser handle navigation. On a direct visit the host sees the full address first. It needs a rule that serves the app for known page paths and leaves missing files visible as errors.

**Technical detail** · Point hosting at the actual build folder. Scope rewrites to the routes that need the app shell and test them alongside static assets, redirects and the custom 404 page.

**Example** · A local guide links to /chapters/data. Navigation works inside the app, but refreshing the page on a preview site returns a missing-page error.

**Verify** · Open a nested route directly and refresh it. Request an existing stylesheet, a missing image and a made-up page. Check that each returns the expected content type and status.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-hosting-basics/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Hosting configuration](https://firebase.google.com/docs/hosting/full-config) · [Commands and code](../starters/field-deployment.md#static-sites-on-firebase-hosting) · [↑ Contents](#contents)

### Firebase App Hosting for server rendering

**GitHub agent skill** · Plan a release for a site that needs a server to prepare some of its pages.

**Source skill** · `firebase-app-hosting-basics`

**How it works** · A personal dashboard may look different for each visitor. The deployed app needs a running server and its private settings to create that page, even when the rest of the site is static.

**Technical detail** · Check support for the framework and its version, the application root, billing and region. Scope configuration to build or runtime and use a secret reference for private values.

**Example** · A team builds its project from the web folder. The build succeeds but a personalised page fails because its data service is unavailable at runtime.

**Verify** · Use an isolated preview. Open a public page and a page that needs signed-in data. Check logs and confirm no private value appears in browser files or error messages.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-app-hosting-basics/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [App Hosting](https://firebase.google.com/docs/app-hosting) · [Commands and code](../starters/field-deployment.md#firebase-app-hosting-for-server-rendering) · [↑ Contents](#contents)

### Releasing features with Firebase Remote Config

**GitHub agent skill** · Give a new feature to a small group and keep the screen stable for everyone else.

**Source skill** · `firebase-remote-config-basics`

**How it works** · A device starts with a safe default or a previously saved setting. Fetching a change brings it to the device. Activating it decides when a person actually sees the change.

**Technical detail** · Set defaults locally and choose a predictable activation point. Use stable assignment for an experiment, monitor outcomes by version and retain a way to disable the feature. Treat client settings as public.

**Example** · A reading app offers a new toolbar to a small group. It downloads the setting during a session and applies it the next time the reader opens the app.

**Verify** · Try an offline first launch, a change mid-session and a return to the old toolbar. Confirm that the interface never jumps while someone is using it.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-remote-config-basics/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Loading strategies](https://firebase.google.com/docs/remote-config/loading) · [Commands and code](../starters/field-deployment.md#releasing-features-with-firebase-remote-config) · [↑ Contents](#contents)

### Analytics events in Firebase

**GitHub agent skill** · Count completed actions separately from the taps that start them.

**Source skill** · `firebase-analytics`

**How it works** · A tap on Save shows intent. A successful save shows the outcome. Giving these different event names tells you how often a reader reaches the end and where things go wrong.

**Technical detail** · Choose stable event names and a small set of non-sensitive parameters. Respect collection preferences, avoid identifying information and verify event names and counts on a test device in DebugView.

**Example** · A reader taps Save twice while the first request is running. The app counts both taps and a single successful bookmark after it gets confirmation.

**Verify** · Try success, failure and a repeated tap. Review event order and counts. With collection disabled, confirm that the app sends none of the test events.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-analytics/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Analytics events](https://firebase.google.com/docs/analytics/events) · [Commands and code](../starters/field-deployment.md#analytics-events-in-firebase) · [↑ Contents](#contents)

### Reading Firebase Crashlytics reports

**GitHub agent skill** · Find out whether a crash affects many mobile users or keeps happening on one device.

**Source skill** · `firebase-crashlytics`

**How it works** · A person who sees the same crash ten times still counts as one affected person. Compare both the number of crashes and the number of affected users in the same release and time window.

**Technical detail** · For a mobile app, filter reports by version and platform. Inspect grouped stack traces with matching symbols, check instrumentation coverage and compare crash-free users and sessions separately.

**Example** · One release has ten crashes from the same user. A second has one crash each from ten different users. The total is the same but the reach is different.

**Verify** · In a test build, confirm a known test crash appears with readable frames after relaunch. Check that reported context contains no personal information and verify the fix on the affected version.

[firebase/agent-skills · SKILL.md](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-crashlytics/SKILL.md) · [Apache-2.0 licence](https://github.com/firebase/agent-skills/blob/0cda37b501bfe644b95e821bbf872de4f6efe820/LICENSE) · [Crash-free metrics](https://firebase.google.com/docs/crashlytics/crash-free-metrics) · [Commands and code](../starters/field-deployment.md#reading-firebase-crashlytics-reports) · [↑ Contents](#contents)
