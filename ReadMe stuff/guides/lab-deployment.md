[Contents](../README.md) · [All examples](../starters/README.md)

# Testing & Release · Hands-on skills

Choose a short task, try a variation and check the result. These original handbook lessons work with local examples. Use the optional SKILL.md files with a compatible coding assistant after reviewing the instructions.

## Contents

| Topic | Skills |
| --- | --- |
| [Unit test design](#unit-test-design) | [Parameterising boundary tests](#parameterising-boundary-tests) · [Choosing fixture scope for mutable data](#choosing-fixture-scope-for-mutable-data) · [Testing the expected exception precisely](#testing-the-expected-exception-precisely) · [Giving file tests isolated temporary paths](#giving-file-tests-isolated-temporary-paths) · [Restoring environment settings after tests](#restoring-environment-settings-after-tests) · [Asserting command-line output with capture fixtures](#asserting-command-line-output-with-capture-fixtures) · [Distinguishing skipped and expected-failure tests](#distinguishing-skipped-and-expected-failure-tests) · [Checking log records without brittle text snapshots](#checking-log-records-without-brittle-text-snapshots) |
| [Browser test patterns](#browser-test-patterns) | [Scoping browser locators to a row](#scoping-browser-locators-to-a-row) · [Waiting for a visible outcome](#waiting-for-a-visible-outcome) · [Mocking one browser response](#mocking-one-browser-response) · [Using an isolated browser context per test](#using-an-isolated-browser-context-per-test) · [Stabilising visual comparisons](#stabilising-visual-comparisons) · [Interpreting browser test retries](#interpreting-browser-test-retries) · [Reading an action trace at failure](#reading-an-action-trace-at-failure) · [Configuring browser projects for different devices](#configuring-browser-projects-for-different-devices) |
| [Accessibility regression checks](#accessibility-regression-checks) | [Checking page titles after navigation](#checking-page-titles-after-navigation) · [Reviewing a page outline beyond font sizes](#reviewing-a-page-outline-beyond-font-sizes) · [Testing the declared page language](#testing-the-declared-page-language) · [Testing navigation landmark names](#testing-navigation-landmark-names) · [Testing focus behind a sticky bar](#testing-focus-behind-a-sticky-bar) · [Checking form labels after a component repeats](#checking-form-labels-after-a-component-repeats) · [Testing table header associations](#testing-table-header-associations) · [Reviewing caption timing and sound cues](#reviewing-caption-timing-and-sound-cues) |
| [Contract tests for APIs](#contract-tests-for-apis) | [Selecting consumer contract fields](#selecting-consumer-contract-fields) · [Choosing exact and type-based response matchers](#choosing-exact-and-type-based-response-matchers) · [Preparing provider states independently](#preparing-provider-states-independently) · [Testing a request built by a real client](#testing-a-request-built-by-a-real-client) · [Specifying list shape and minimum length](#specifying-list-shape-and-minimum-length) · [Contracting for a known error response](#contracting-for-a-known-error-response) · [Replaying consumer expectations against a provider](#replaying-consumer-expectations-against-a-provider) · [Checking compatibility across active client versions](#checking-compatibility-across-active-client-versions) |
| [State, time and test data](#state-time-and-test-data) | [Freezing the clock for date-sensitive tests](#freezing-the-clock-for-date-sensitive-tests) · [Advancing timers to test scheduled callbacks](#advancing-timers-to-test-scheduled-callbacks) · [Checking interval cleanup when a view closes](#checking-interval-cleanup-when-a-view-closes) · [Checking a spy’s call arguments](#checking-a-spys-call-arguments) · [Sequencing test double responses](#sequencing-test-double-responses) · [Choosing clear, reset or restore for a mock](#choosing-clear-reset-or-restore-for-a-mock) · [Using a factory for independent test records](#using-a-factory-for-independent-test-records) · [Isolating a module that reads settings on import](#isolating-a-module-that-reads-settings-on-import) |
| [CI job design](#ci-job-design) | [Expanding a CI build matrix](#expanding-a-ci-build-matrix) · [Finding the critical path in a build](#finding-the-critical-path-in-a-build) · [Designing dependency cache keys](#designing-dependency-cache-keys) · [Passing build artifacts between jobs](#passing-build-artifacts-between-jobs) · [Scoping cancellation to one branch](#scoping-cancellation-to-one-branch) · [Managing fail-fast behaviour in test matrices](#managing-fail-fast-behaviour-in-test-matrices) · [Propagating a job output into a later decision](#propagating-a-job-output-into-a-later-decision) · [Bounding job time for a stalled check](#bounding-job-time-for-a-stalled-check) |
| [Package releases](#package-releases) | [Choosing a semantic version change](#choosing-a-semantic-version-change) · [Sorting prerelease identifiers](#sorting-prerelease-identifiers) · [Using build metadata to distinguish artifacts](#using-build-metadata-to-distinguish-artifacts) · [Mapping release tags to commits](#mapping-release-tags-to-commits) · [Separating package distribution channels](#separating-package-distribution-channels) · [Preparing a release asset list](#preparing-a-release-asset-list) · [Writing user-facing release entries](#writing-user-facing-release-entries) · [Retiring a deprecated public method](#retiring-a-deprecated-public-method) |
| [Container operations](#container-operations) | [Distinguishing host and container ports](#distinguishing-host-and-container-ports) · [Choosing a persistent container volume](#choosing-a-persistent-container-volume) · [Inspecting files hidden by a bind mount](#inspecting-files-hidden-by-a-bind-mount) · [Reading container memory limits](#reading-container-memory-limits) · [Choosing a restart policy for a job](#choosing-a-restart-policy-for-a-job) · [Combining image entrypoints and default arguments](#combining-image-entrypoints-and-default-arguments) · [Finding a container’s missing output](#finding-a-containers-missing-output) · [Comparing shutdown time with a container grace period](#comparing-shutdown-time-with-a-container-grace-period) |
| [Infrastructure changes](#infrastructure-changes) | [Initialising a Terraform working directory](#initialising-a-terraform-working-directory) · [Separating configuration validation from planning](#separating-configuration-validation-from-planning) · [Interpreting a replacement in a plan](#interpreting-a-replacement-in-a-plan) · [Reviewing a saved infrastructure plan](#reviewing-a-saved-infrastructure-plan) · [Selecting stable resource addresses](#selecting-stable-resource-addresses) · [Refactoring a resource with a moved block](#refactoring-a-resource-with-a-moved-block) · [Understanding infrastructure state locks](#understanding-infrastructure-state-locks) · [Reading implicit infrastructure dependencies](#reading-implicit-infrastructure-dependencies) |
| [Load testing](#load-testing) | [Selecting a load test profile](#selecting-a-load-test-profile) · [Comparing open and closed workload models](#comparing-open-and-closed-workload-models) · [Including user think time in a scenario](#including-user-think-time-in-a-scenario) · [Checking dropped load-test iterations](#checking-dropped-load-test-iterations) · [Combining latency and failure thresholds](#combining-latency-and-failure-thresholds) · [Separating warmup traffic from steady measurements](#separating-warmup-traffic-from-steady-measurements) · [Breaking results down by journey stage](#breaking-results-down-by-journey-stage) · [Measuring recovery after a test burst](#measuring-recovery-after-a-test-burst) |

## Unit test design

### Parameterising boundary tests

**Handbook skill** · Use one assertion to check the values just below, at and above a threshold.

**How it works** · A single happy example often misses a tiny boundary mistake. Running a small table through the same test makes it clear which input behaves differently.

**Technical detail** · Use pytest.mark.parametrize with descriptive case IDs and independently chosen expected results. Keep the assertion shared across rows.

**Example** · A club gives free entry to groups of ten or more.

**Verify** · The incorrect strict comparison should fail at ten only. Nine and eleven must behave the same under both versions.

**Find it** · How do I test the precise point where a condition changes?

**Workshop** · lab-deployment-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/parameterising-boundary-tests) · [Commands and code](../starters/lab-deployment-01.md#parameterising-boundary-tests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/parameterising-boundary-tests/SKILL.md) · [pytest · parametrize](https://docs.pytest.org/en/stable/how-to/parametrize.html) · [↑ Contents](#contents)

### Choosing fixture scope for mutable data

**Handbook skill** · Stop one test from leaving a surprise for the next test.

**How it works** · A shared mutable list can still contain a previous test’s changes. Giving each test a new list keeps the starting condition predictable.

**Technical detail** · Create a function-scoped fixture for mutable state or explicitly reset it between tests. Share only expensive resources whose state is isolated correctly.

**Example** · One test adds a note to a blank notebook and another expects a fresh notebook.

**Verify** · A fresh fixture should pass in either order. Sharing the same list must expose a failure when the writing test runs first.

**Find it** · Why do my tests pass alone but fail together?

**Workshop** · lab-deployment-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-fixture-scope-for-mutable-data) · [Commands and code](../starters/lab-deployment-01.md#choosing-fixture-scope-for-mutable-data) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-fixture-scope-for-mutable-data/SKILL.md) · [pytest · fixtures](https://docs.pytest.org/en/stable/how-to/fixtures.html) · [↑ Contents](#contents)

### Testing the expected exception precisely

**Handbook skill** · Make sure a test passes only for the failure it was intended to exercise.

**How it works** · A broad exception check can treat an unrelated bug as the expected result. A precise type and stable message fragment make the intended behaviour explicit.

**Technical detail** · Limit pytest.raises to the operation that should fail. Specify the expected exception and match only meaningful stable details.

**Example** · A ticket parser should reject a missing zone with a specific ValueError.

**Verify** · A KeyError must fail the type check. A ValueError about another field should fail the message check.

**Find it** · How do I make sure my test catches the right error?

**Workshop** · lab-deployment-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-the-expected-exception-precisely) · [Commands and code](../starters/lab-deployment-01.md#testing-the-expected-exception-precisely) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-the-expected-exception-precisely/SKILL.md) · [pytest · assert](https://docs.pytest.org/en/stable/how-to/assert.html) · [↑ Contents](#contents)

### Giving file tests isolated temporary paths

**Handbook skill** · Let each test use familiar file names without colliding with other tests.

**How it works** · Two exporters can both write report.txt at the same time. Giving them different parent directories prevents one result from replacing the other.

**Technical detail** · Use the tmp_path fixture and pass the directory into the code under test. Read back the actual bytes and avoid assumptions about the system temporary folder.

**Example** · Two report tests write different text to a file with the same name.

**Verify** · With separate paths test A should always see April and test B should always see May, regardless of order.

**Find it** · My tests overwrite each other’s output files when run together.

**Workshop** · lab-deployment-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/giving-file-tests-isolated-temporary-paths) · [Commands and code](../starters/lab-deployment-01.md#giving-file-tests-isolated-temporary-paths) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/giving-file-tests-isolated-temporary-paths/SKILL.md) · [pytest · tmp_path](https://docs.pytest.org/en/stable/how-to/tmp_path.html) · [↑ Contents](#contents)

### Restoring environment settings after tests

**Handbook skill** · Test different configuration paths without changing the settings seen by later tests.

**How it works** · A temporary environment value can keep affecting later work in the same process. A scoped override remembers the previous state and restores it at teardown.

**Technical detail** · Use monkeypatch.setenv or delenv before evaluating the setting. Avoid import-time caching when the test needs to observe a change.

**Example** · A report runner normally uses English. One test wants a Spanish report.

**Verify** · After scoped cleanup an existing English setting should be restored and an originally absent variable should be absent again.

**Find it** · How do I set an environment variable for just one pytest test?

**Workshop** · lab-deployment-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/restoring-environment-settings-after-tests) · [Commands and code](../starters/lab-deployment-01.md#restoring-environment-settings-after-tests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/restoring-environment-settings-after-tests/SKILL.md) · [pytest · monkeypatch](https://docs.pytest.org/en/stable/how-to/monkeypatch.html) · [↑ Contents](#contents)

### Asserting command-line output with capture fixtures

**Handbook skill** · Check the message a command prints and which output stream receives it.

**How it works** · A successful exit alone cannot tell you whether the command printed a useful report. Checking both streams catches a diagnostic accidentally mixed into the data.

**Technical detail** · Use capsys.readouterr after the call for Python-level output. Assert expected line endings and inspect stderr independently from stdout.

**Example** · A count command must print 12 to stdout and Done to stderr.

**Verify** · The good case must contain exactly one numeric line and a separate progress message. A missing line should be caught.

**Find it** · Can I test what my Python command actually prints?

**Workshop** · lab-deployment-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/asserting-command-line-output-with-capture-fixtures) · [Commands and code](../starters/lab-deployment-01.md#asserting-command-line-output-with-capture-fixtures) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/asserting-command-line-output-with-capture-fixtures/SKILL.md) · [pytest · capture-stdout-stderr](https://docs.pytest.org/en/stable/how-to/capture-stdout-stderr.html) · [↑ Contents](#contents)

### Distinguishing skipped and expected-failure tests

**Handbook skill** · Make the test report say whether a check ran and what it proved.

**How it works** · A test can be impossible on the current platform or able to run with a known defect. The distinction matters when a fix unexpectedly starts working.

**Technical detail** · Use a conditionally justified skip for unavailable prerequisites and xfail with a reason for a known defect. Use strict mode when an unexpected pass should require review.

**Example** · A thumbnail test depends on an optional decoder and has a tracked issue with portrait images.

**Verify** · Missing capability must skip the test. A known failure should be XFAIL and a fixed strict expectation should trigger XPASS review.

**Find it** · What is the difference between skip xfail and an unexpected pass?

**Workshop** · lab-deployment-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-skipped-and-expected-failure-tests) · [Commands and code](../starters/lab-deployment-01.md#distinguishing-skipped-and-expected-failure-tests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-skipped-and-expected-failure-tests/SKILL.md) · [pytest · skipping](https://docs.pytest.org/en/stable/how-to/skipping.html) · [↑ Contents](#contents)

### Checking log records without brittle text snapshots

**Handbook skill** · Verify a useful event even when timestamps and display formatting change.

**How it works** · Comparing an entire log line can fail whenever the time changes. The recorded level, logger name and event message often describe the real behaviour more directly.

**Technical detail** · Capture logs with caplog at the needed level. Check selected record attributes and reset capture between independent phases.

**Example** · An importer should warn once when it skips an empty record.

**Verify** · A different timestamp must leave the test green. A duplicate warning or an Info event should fail the warning count.

**Find it** · How can I test a warning without hardcoding the time in the log?

**Workshop** · lab-deployment-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-log-records-without-brittle-text-snapshots) · [Commands and code](../starters/lab-deployment-01.md#checking-log-records-without-brittle-text-snapshots) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-log-records-without-brittle-text-snapshots/SKILL.md) · [pytest · logging](https://docs.pytest.org/en/stable/how-to/logging.html) · [↑ Contents](#contents)

## Browser test patterns

### Scoping browser locators to a row

**Handbook skill** · Click the right action even when several rows have identical buttons.

**How it works** · A page can contain several buttons called Edit. Selecting the second one works only until someone sorts the table, while selecting the row by name preserves intent.

**Technical detail** · Locate the row by role and accessible name and then find its button. Assert the row is unique before clicking when names can overlap.

**Example** · A playlist editor needs to update the song called North after someone resorts the list.

**Verify** · A name-based locator should always find North. A fixed row index should drift to the other song after sorting.

**Find it** · My Playwright test clicks the wrong button when the list order changes.

**Workshop** · lab-deployment-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoping-browser-locators-to-a-row) · [Commands and code](../starters/lab-deployment-02.md#scoping-browser-locators-to-a-row) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoping-browser-locators-to-a-row/SKILL.md) · [Playwright · locators](https://playwright.dev/docs/locators) · [↑ Contents](#contents)

### Waiting for a visible outcome

**Handbook skill** · Replace a guessed browser delay with a check for the result people see.

**How it works** · A fixed delay can be too short on a slow machine and waste time on a fast one. A retrying assertion observes the expected state within a bounded period.

**Technical detail** · Use a locator with an auto-retrying assertion such as toHaveText. Set a meaningful timeout and inspect failures when the state never arrives.

**Example** · A publishing button changes from Saving to Saved after the server confirms the edit.

**Verify** · At 900 ms the one-time 500 ms check should fail and the assertion with a 1,500 ms budget should succeed.

**Find it** · My end to end test fails when the page loads slowly.

**Workshop** · lab-deployment-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/waiting-for-a-visible-outcome) · [Commands and code](../starters/lab-deployment-02.md#waiting-for-a-visible-outcome) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/waiting-for-a-visible-outcome/SKILL.md) · [Playwright · test-assertions](https://playwright.dev/docs/test-assertions) · [↑ Contents](#contents)

### Mocking one browser response

**Handbook skill** · Exercise an error or empty view without changing a real service.

**How it works** · An endpoint can be hard to make fail on demand. Intercepting one request in a browser test makes the state predictable while the rest of the interface runs normally.

**Technical detail** · Register a narrow page.route before navigation. Fulfil it with a realistic status and body and keep a separate test against the actual integration.

**Example** · A café site loads the daily menu from one API route.

**Verify** · An empty successful response should show a menu notice. A 503 should show a retry path instead of the same notice.

**Find it** · How can I show my app’s server error screen on demand in a test?

**Workshop** · lab-deployment-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mocking-one-browser-response) · [Commands and code](../starters/lab-deployment-02.md#mocking-one-browser-response) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mocking-one-browser-response/SKILL.md) · [Playwright · network](https://playwright.dev/docs/network) · [↑ Contents](#contents)

### Using an isolated browser context per test

**Handbook skill** · Prevent a login or saved preference from leaking into a different browser test.

**How it works** · Closing a page inside an existing context can leave cookies and storage behind. A fresh context gives a test an independent browser session.

**Technical detail** · Use the test runner’s isolated page fixture or create separate contexts for distinct users. Keep server-side test records isolated as well.

**Example** · One test signs into a sample classroom while the next tests a guest welcome screen.

**Verify** · A second tab in the same context should see the session cookie. An independent fresh context should start as a guest.

**Find it** · Why is the browser already logged in when my next test starts?

**Workshop** · lab-deployment-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-an-isolated-browser-context-per-test) · [Commands and code](../starters/lab-deployment-02.md#using-an-isolated-browser-context-per-test) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-an-isolated-browser-context-per-test/SKILL.md) · [Playwright · test-fixtures](https://playwright.dev/docs/test-fixtures) · [↑ Contents](#contents)

### Stabilising visual comparisons

**Handbook skill** · Remove known sources of noise while keeping real layout regressions visible.

**How it works** · A screenshot can change because of a ticking clock, a new font or an actual bug. Freezing predictable inputs makes real differences easier to inspect.

**Technical detail** · Use consistent browser settings, fixtures, fonts and time. Mask only unimportant dynamic areas and review each changed baseline against the intended design.

**Example** · Two order cards are captured a minute apart and one may have an unexpected line break.

**Verify** · With a frozen clock the only remaining difference should be a real layout change when enabled.

**Find it** · My screenshot test fails because the time changes on every run.

**Workshop** · lab-deployment-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stabilising-visual-comparisons) · [Commands and code](../starters/lab-deployment-02.md#stabilising-visual-comparisons) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stabilising-visual-comparisons/SKILL.md) · [Playwright · test-snapshots](https://playwright.dev/docs/test-snapshots) · [↑ Contents](#contents)

### Interpreting browser test retries

**Handbook skill** · Distinguish a clean pass from a test that worked only on another attempt.

**How it works** · A retry can reveal intermittent behaviour while allowing an investigation to continue. Treating every eventual success as equally reliable hides useful evidence.

**Technical detail** · Track passed, flaky and failed outcomes separately. Capture a trace for a retry and investigate tests that need repeated fresh workers.

**Example** · A checkout test has a scripted first failure followed by a successful attempt.

**Verify** · One retry with recovery should classify the test as flaky. With no retries it should fail after the first attempt.

**Find it** · What does a passing Playwright test mean if the first run failed?

**Workshop** · lab-deployment-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-browser-test-retries) · [Commands and code](../starters/lab-deployment-02.md#interpreting-browser-test-retries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-browser-test-retries/SKILL.md) · [Playwright · test-retries](https://playwright.dev/docs/test-retries) · [↑ Contents](#contents)

### Reading an action trace at failure

**Handbook skill** · Use a browser trace to find the last successful step and the first missing result.

**How it works** · A final screenshot can hide the moment a page went wrong. The action timeline, snapshots and request details put the failure back into sequence.

**Technical detail** · Open a locally captured trace, select the failing step and compare before and after snapshots with related network events. Keep trace data private when it includes user details.

**Example** · A test clicks Save, then waits for a confirmation that might never appear.

**Verify** · A failed request should show a click and a response error. A covered button should stop before any request starts.

**Find it** · How do I tell why an automated browser click did nothing?

**Workshop** · lab-deployment-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-an-action-trace-at-failure) · [Commands and code](../starters/lab-deployment-02.md#reading-an-action-trace-at-failure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-an-action-trace-at-failure/SKILL.md) · [Playwright · trace-viewer](https://playwright.dev/docs/trace-viewer) · [↑ Contents](#contents)

### Configuring browser projects for different devices

**Handbook skill** · Run the same journey under deliberate browser and viewport combinations.

**How it works** · A test that runs only on a desktop browser can miss a mobile navigation bug. Named projects keep the journey shared while changing its browser settings.

**Technical detail** · Choose browser engines and device profiles for the supported audience. Give projects distinct names and isolate output paths for their snapshots.

**Example** · A booking journey runs on desktop Chromium and optionally a small WebKit profile.

**Verify** · Without the mobile project the defect stays hidden. With it enabled only the small-screen journey should fail.

**Find it** · How can I run the same Playwright test on desktop and phone sizes?

**Workshop** · lab-deployment-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/configuring-browser-projects-for-different-devices) · [Commands and code](../starters/lab-deployment-02.md#configuring-browser-projects-for-different-devices) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/configuring-browser-projects-for-different-devices/SKILL.md) · [Playwright · test-projects](https://playwright.dev/docs/test-projects) · [↑ Contents](#contents)

## Accessibility regression checks

### Checking page titles after navigation

**Handbook skill** · Verify that the browser tab describes the screen someone has reached.

**How it works** · A single-page app can change its visible heading while leaving the browser title behind. That makes similar tabs and history entries difficult to distinguish.

**Technical detail** · Drive a real route change and assert a descriptive document title for each destination, including error states. Check history navigation too.

**Example** · A library reader moves from the catalogue to a list of saved books.

**Verify** · Moving to Saved books should update both the visible heading and document title. A stale Catalogue title must be flagged.

**Find it** · My browser tab still shows the previous page after clicking a link.

**Workshop** · lab-deployment-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-page-titles-after-navigation) · [Commands and code](../starters/lab-deployment-03.md#checking-page-titles-after-navigation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-page-titles-after-navigation/SKILL.md) · [W3C · Page Titled](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html) · [↑ Contents](#contents)

### Reviewing a page outline beyond font sizes

**Handbook skill** · Inspect the heading levels a reader can navigate without seeing the design.

**How it works** · Bold large text can look like a section while remaining a plain paragraph in the document outline. A heading at the wrong level can also suggest an unintended parent.

**Technical detail** · Inspect heading roles and levels in document order. Compare them with the intended nesting, including headings added by reusable components.

**Example** · A guide contains one book title, a chapter and a subsection named Materials.

**Verify** · Materials should be navigable under the chapter. A styled paragraph must disappear from the heading outline in this model.

**Find it** · My heading looks right but a screen reader skips the section.

**Workshop** · lab-deployment-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reviewing-a-page-outline-beyond-font-sizes) · [Commands and code](../starters/lab-deployment-03.md#reviewing-a-page-outline-beyond-font-sizes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reviewing-a-page-outline-beyond-font-sizes/SKILL.md) · [W3C · Headings and Labels](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) · [↑ Contents](#contents)

### Testing the declared page language

**Handbook skill** · Check that the document and language changes identify the right language for readers.

**How it works** · A page can display French text while its root element still says English. Reading software uses language information to select suitable pronunciation rules.

**Technical detail** · Inspect the html lang attribute for each locale and language attributes on meaningful passages in another language. Verify pronunciation with appropriate assistive technology.

**Example** · An English museum page quotes a full sentence in French.

**Verify** · With English on the root and French on the quote both checks should pass. A missing root must be flagged.

**Find it** · Why does screen reading software pronounce a translated paragraph strangely?

**Workshop** · lab-deployment-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-the-declared-page-language) · [Commands and code](../starters/lab-deployment-03.md#testing-the-declared-page-language) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-the-declared-page-language/SKILL.md) · [W3C · Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html) · [↑ Contents](#contents)

### Testing navigation landmark names

**Handbook skill** · Help people distinguish several navigation areas in the same page.

**How it works** · A menu at the top and a chapter index can both appear as navigation landmarks. When their contents differ, names that identify their purpose help people choose between them.

**Technical detail** · Inspect the landmark list using accessibility tools. Give different navigation groups distinct accessible names and use a visible heading as the label when appropriate.

**Example** · A handbook page offers site navigation and a separate table of contents.

**Verify** · The page should identify the site menu and chapter links separately with one main content region.

**Find it** · How do I tell two navigation menus apart in the accessibility tree?

**Workshop** · lab-deployment-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-navigation-landmark-names) · [Commands and code](../starters/lab-deployment-03.md#testing-navigation-landmark-names) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-navigation-landmark-names/SKILL.md) · [W3C · Landmark Regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/) · [↑ Contents](#contents)

### Testing focus behind a sticky bar

**Handbook skill** · Catch a keyboard target that is completely hidden by fixed page content.

**How it works** · A control can technically receive focus while a sticky footer covers it. A keyboard user then has no clear indication of what will happen on activation.

**Technical detail** · Tab through controls with persistent bars present. Inspect the focused rectangle, scroll containers and actual visual overlap at narrow sizes and zoom levels.

**Example** · A checkout footer covers the final coupon field when the page scrolls.

**Verify** · A 72 pixel footer hides this example’s field unless the scroll position leaves clearance. Check full visibility as a design goal.

**Find it** · I can tab to the field but it is hidden under a fixed footer.

**Workshop** · lab-deployment-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-focus-behind-a-sticky-bar) · [Commands and code](../starters/lab-deployment-03.md#testing-focus-behind-a-sticky-bar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-focus-behind-a-sticky-bar/SKILL.md) · [W3C · Focus Not Obscured (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) · [↑ Contents](#contents)

### Checking form labels after a component repeats

**Handbook skill** · Confirm that each label focuses the intended input when a form adds rows.

**How it works** · Copying an input with its original ID can connect the next label to the first input. Looking only at the layout can miss the problem.

**Technical detail** · Check unique IDs in the rendered page. Activate each label and verify the expected input gains focus and has the intended accessible name.

**Example** · A trip form repeats an email field for each passenger.

**Verify** · The second label should resolve only to passenger two. Reusing the first ID should expose a collision.

**Find it** · Clicking the second label focuses the first input in my form.

**Workshop** · lab-deployment-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-form-labels-after-a-component-repeats) · [Commands and code](../starters/lab-deployment-03.md#checking-form-labels-after-a-component-repeats) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-form-labels-after-a-component-repeats/SKILL.md) · [W3C · Labeling Controls](https://www.w3.org/WAI/tutorials/forms/labels/) · [↑ Contents](#contents)

### Testing table header associations

**Handbook skill** · Check what a number means when its row and column context are read aloud.

**How it works** · A table cell containing 18 is hard to interpret without a station and a day. Visual alignment can look fine even if the markup loses one of those relationships.

**Technical detail** · For a simple two-way table, identify row and column headers with th and suitable scope values. Verify navigation with a screen reader on the actual page.

**Example** · A ferry timetable lists sailings from Pier and Bay on Tuesday and Friday.

**Verify** · The selected cell should identify Bay, Friday and 18 together when both associations are present.

**Find it** · A screen reader reads a number in a table without the row name.

**Workshop** · lab-deployment-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-table-header-associations) · [Commands and code](../starters/lab-deployment-03.md#testing-table-header-associations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-table-header-associations/SKILL.md) · [W3C · Tables with Two Headers](https://www.w3.org/WAI/tutorials/tables/two-headers/) · [↑ Contents](#contents)

### Reviewing caption timing and sound cues

**Handbook skill** · Check that captions communicate important sounds at the point they occur.

**How it works** · Accurate words can still confuse viewers when they appear seconds late. A meaningful sound such as a bell may also carry information without any spoken explanation.

**Technical detail** · Compare a time-coded cue list with the video at normal speed and while seeking. Check speech, speaker changes and important non-speech audio manually.

**Example** · A fictional workshop video sounds a bell before an instructor says to turn the page.

**Verify** · At zero delay the bell should appear at second two and the instruction at second four. Omitting the bell should flag missing context.

**Find it** · How do I check whether video subtitles are out of sync or missing sounds?

**Workshop** · lab-deployment-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reviewing-caption-timing-and-sound-cues) · [Commands and code](../starters/lab-deployment-03.md#reviewing-caption-timing-and-sound-cues) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reviewing-caption-timing-and-sound-cues/SKILL.md) · [W3C · Captions/Subtitles](https://www.w3.org/WAI/media/av/captions/) · [↑ Contents](#contents)

## Contract tests for APIs

### Selecting consumer contract fields

**Handbook skill** · Keep a service agreement focused on the response fields a client actually reads.

**How it works** · A test that compares every response detail can fail when a provider adds a harmless field. Defining what the client reads makes the important breakages easier to spot.

**Technical detail** · Trace the client’s deserialisation and display logic. Assert the needed fields and their types, accounting for whether the client tolerates extra fields.

**Example** · A shelf app displays a book title and author but ignores the supplier’s internal code.

**Verify** · The tolerant consumer should accept a publisher field, while a missing author must fail its contract.

**Find it** · Do my API tests have to break every time the server adds a field?

**Workshop** · lab-deployment-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/selecting-consumer-contract-fields) · [Commands and code](../starters/lab-deployment-04.md#selecting-consumer-contract-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/selecting-consumer-contract-fields/SKILL.md) · [Pact · Matching](https://docs.pact.io/getting_started/matching) · [↑ Contents](#contents)

### Choosing exact and type-based response matchers

**Handbook skill** · Require exact business values while allowing generated values to vary.

**How it works** · A new record can have a different number every run. Its state may still need to be exactly confirmed for the next step to work.

**Technical detail** · Use a type or format matcher for a generated identifier and literal equality for behaviour-driving values. Supply realistic example values to the mock.

**Example** · A reservation response needs a numeric reference and a confirmed status.

**Verify** · A new number should pass. A quoted number must fail the type check and pending must fail the exact status check.

**Find it** · How do I test an API when the generated ID changes every run?

**Workshop** · lab-deployment-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-exact-and-type-based-response-matchers) · [Commands and code](../starters/lab-deployment-04.md#choosing-exact-and-type-based-response-matchers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-exact-and-type-based-response-matchers/SKILL.md) · [Pact · Matching](https://docs.pact.io/getting_started/matching) · [↑ Contents](#contents)

### Preparing provider states independently

**Handbook skill** · Set up the exact records each contract interaction needs before it runs.

**How it works** · A read test that relies on a previous create test will fail in isolation or run against stale data. A named setup state makes that requirement explicit.

**Technical detail** · Create repeatable isolated setup and cleanup for each interaction. Keep state descriptions about the provider’s world before the request arrives.

**Example** · An item lookup should return a known sketch when item 14 exists and a missing response otherwise.

**Verify** · A test for an existing item should succeed on its own with independent setup. It should reveal a missing fixture when setup is skipped.

**Find it** · Why does my API contract only pass after the create test runs?

**Workshop** · lab-deployment-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preparing-provider-states-independently) · [Commands and code](../starters/lab-deployment-04.md#preparing-provider-states-independently) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preparing-provider-states-independently/SKILL.md) · [Pact · Provider states](https://docs.pact.io/getting_started/provider_states) · [↑ Contents](#contents)

### Testing a request built by a real client

**Handbook skill** · Check that the client sends the method, path and parameters the provider expects.

**How it works** · A mock that returns success for every request can let a typo slip through. A contract test can examine the request the client actually builds.

**Technical detail** · Call the production client against a controlled mock provider. Match expected method, path and required query values, then verify that the request occurred.

**Example** · A timetable client asks for the morning departures from platform seven.

**Verify** · A GET request with period set to morning must pass. The same path without the query must fail the parameter check.

**Find it** · My mock always passes even when the real client sends the wrong request.

**Workshop** · lab-deployment-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-a-request-built-by-a-real-client) · [Commands and code](../starters/lab-deployment-04.md#testing-a-request-built-by-a-real-client) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-a-request-built-by-a-real-client/SKILL.md) · [Pact · Consumer tests](https://docs.pact.io/consumer) · [↑ Contents](#contents)

### Specifying list shape and minimum length

**Handbook skill** · Describe what a screen needs from each item and whether an empty list is allowed.

**How it works** · A list with the correct outer brackets may still contain unusable entries. A client that always reads the first result has a different requirement from one that supports an empty view.

**Technical detail** · Match the element shape and explicit lower bound. Give a supported empty state its own interaction when the UI behaves differently.

**Example** · A playlist preview displays the title of the first track when a playlist is marked playable.

**Verify** · An empty playlist fails the one-track minimum. A malformed entry should fail the title requirement independently.

**Find it** · How do I test an API response array without hardcoding every item?

**Workshop** · lab-deployment-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/specifying-list-shape-and-minimum-length) · [Commands and code](../starters/lab-deployment-04.md#specifying-list-shape-and-minimum-length) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/specifying-list-shape-and-minimum-length/SKILL.md) · [Pact · Matching](https://docs.pact.io/getting_started/matching) · [↑ Contents](#contents)

### Contracting for a known error response

**Handbook skill** · Treat a recoverable failure as part of the service’s public behaviour.

**How it works** · A client may handle an unavailable item by offering alternatives. It needs a stable status and machine-readable reason even if the explanatory sentence changes.

**Technical detail** · Define a separate interaction for the unavailable state. Test the stable error fields and vary human-readable text when the client does not parse it.

**Example** · An equipment desk returns a conflict response when a camera has already been borrowed.

**Verify** · Translation alone should preserve the alternatives action. An unfamiliar reason must route to a generic fallback.

**Find it** · How do I test error responses without relying on the exact English message?

**Workshop** · lab-deployment-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/contracting-for-a-known-error-response) · [Commands and code](../starters/lab-deployment-04.md#contracting-for-a-known-error-response) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/contracting-for-a-known-error-response/SKILL.md) · [Pact · Consumer tests](https://docs.pact.io/consumer) · [↑ Contents](#contents)

### Replaying consumer expectations against a provider

**Handbook skill** · Explain why a passing mock test still needs verification against the service.

**How it works** · A client can work perfectly with the response it imagined. The agreement only becomes useful when the provider produces a compatible response for the same interaction.

**Technical detail** · Publish the tested interaction with its consumer version. Recreate the required state and replay against a controlled provider build, then record the provider version and result.

**Example** · A client expects a listing price in cents while a new provider returns a formatted price label.

**Verify** · The consumer mock should stay green in both cases. The provider returning only a label must fail verification.

**Find it** · Why does my consumer test pass if the actual API has changed?

**Workshop** · lab-deployment-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/replaying-consumer-expectations-against-a-provider) · [Commands and code](../starters/lab-deployment-04.md#replaying-consumer-expectations-against-a-provider) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/replaying-consumer-expectations-against-a-provider/SKILL.md) · [Pact · Verifying Pacts](https://docs.pact.io/provider) · [↑ Contents](#contents)

### Checking compatibility across active client versions

**Handbook skill** · Find a change that works for a new client while breaking an older client still in use.

**How it works** · Releasing a new app does not update every installation at once. A service must consider the expectations of supported clients that still send requests.

**Technical detail** · Keep a versioned matrix of provider verification results for the consumer versions in use. Treat absent evidence as unknown and refresh it before a release decision.

**Example** · A mobile client still reads name, while a new web client reads displayName.

**Verify** · A provider returning both fields should satisfy both clients. Removing name must flag the supported older client.

**Find it** · Will a backend update break people who still use the old app?

**Workshop** · lab-deployment-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-compatibility-across-active-client-versions) · [Commands and code](../starters/lab-deployment-04.md#checking-compatibility-across-active-client-versions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-compatibility-across-active-client-versions/SKILL.md) · [Pact · Verifying Pacts](https://docs.pact.io/provider) · [↑ Contents](#contents)

## State, time and test data

### Freezing the clock for date-sensitive tests

**Handbook skill** · Make a test for today or tomorrow behave the same on every run.

**How it works** · A test that reads the real date can change overnight without a code change. A controlled clock lets you verify how the display behaves on a specific day.

**Technical detail** · Use fake timers with an explicit UTC instant and restore real timers during teardown. Test instants on both sides of the day boundary.

**Example** · A library app shows whether a loan due on 15 April is due today or overdue.

**Verify** · On 15 April the loan is due today. The first instant on 16 April should make it overdue under this policy.

**Find it** · How do I test tomorrow without waiting until tomorrow?

**Workshop** · lab-deployment-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/freezing-the-clock-for-date-sensitive-tests) · [Commands and code](../starters/lab-deployment-05.md#freezing-the-clock-for-date-sensitive-tests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/freezing-the-clock-for-date-sensitive-tests/SKILL.md) · [Vitest · Mocking Dates](https://vitest.dev/guide/mocking/dates.html) · [↑ Contents](#contents)

### Advancing timers to test scheduled callbacks

**Handbook skill** · Test a delayed action just before and exactly when its timer expires.

**How it works** · Waiting in real time slows the suite and introduces scheduling noise. A controlled test clock can advance to the instant when a pending callback is meant to run.

**Technical detail** · Install fake timers before scheduling the callback. Advance by explicit durations, assert the observed effect and restore real timers even after a failed assertion.

**Example** · A help tip should appear 750 milliseconds after a pointer rests on an icon.

**Verify** · At 749 ms there should be no callback. At 750 ms it should have fired exactly once.

**Find it** · How do I test a setTimeout without actually sleeping?

**Workshop** · lab-deployment-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/advancing-timers-to-test-scheduled-callbacks) · [Commands and code](../starters/lab-deployment-05.md#advancing-timers-to-test-scheduled-callbacks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/advancing-timers-to-test-scheduled-callbacks/SKILL.md) · [Vitest · Timers](https://vitest.dev/guide/mocking/timers.html) · [↑ Contents](#contents)

### Checking interval cleanup when a view closes

**Handbook skill** · Prove that a closed screen stops performing scheduled work.

**How it works** · A repeating timer can keep requesting updates after its screen has disappeared. Counting the callbacks before and after closure reveals a missing cleanup step.

**Technical detail** · Start with a controlled timer, advance through several ticks, unmount and advance again. Assert that no new calls reach the dependency and dispose of remaining timers.

**Example** · An event board polls every second and closes immediately after the second update.

**Verify** · After six seconds there should still be only two calls with cleanup. A forgotten interval would have made six calls.

**Find it** · How can I prove my app stops polling after the component unmounts?

**Workshop** · lab-deployment-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-interval-cleanup-when-a-view-closes) · [Commands and code](../starters/lab-deployment-05.md#checking-interval-cleanup-when-a-view-closes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-interval-cleanup-when-a-view-closes/SKILL.md) · [Vitest · Timers](https://vitest.dev/guide/mocking/timers.html) · [↑ Contents](#contents)

### Checking a spy’s call arguments

**Handbook skill** · Verify what a dependency received without replacing the behaviour under test.

**How it works** · A confirmation screen can look correct even if the wrong item identifier was sent to a dependency. A spy records the arguments that crossed the boundary.

**Technical detail** · Spy on the smallest observable collaborator, trigger the public action and inspect meaningful arguments and call count. Restore the original function afterwards.

**Example** · A local music library saves a bookmark for chapter B at second 42.

**Verify** · Only a single call with chapter B and position 42 should pass both expectations.

**Find it** · How do I check that a function was called once with the right values?

**Workshop** · lab-deployment-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-a-spys-call-arguments) · [Commands and code](../starters/lab-deployment-05.md#checking-a-spys-call-arguments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-a-spys-call-arguments/SKILL.md) · [Vitest · Mocking Functions](https://vitest.dev/guide/mocking/functions.html) · [↑ Contents](#contents)

### Sequencing test double responses

**Handbook skill** · Simulate a temporary failure followed by a successful read without relying on a remote service.

**How it works** · A stub that always succeeds never exercises recovery. A short sequence can force the client through an initial unavailable state and a later success.

**Technical detail** · Use a one-time rejected promise followed by a resolved value on a read-only dependency. Await the public operation and assert the final state and number of attempts.

**Example** · A weather panel retries a forecast read once after a temporary failure.

**Verify** · A failed read followed by success should make exactly two calls and show the forecast. With retry disabled it should stop at one.

**Find it** · How do I mock a function that fails once then returns data?

**Workshop** · lab-deployment-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sequencing-test-double-responses) · [Commands and code](../starters/lab-deployment-05.md#sequencing-test-double-responses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sequencing-test-double-responses/SKILL.md) · [Vitest · Mocking Functions](https://vitest.dev/guide/mocking/functions.html) · [↑ Contents](#contents)

### Choosing clear, reset or restore for a mock

**Handbook skill** · Remove the right kind of test state before another test runs.

**How it works** · A mock keeps a call history and can also replace the original implementation. Clearing only the calls can leave a fake response active for the next test.

**Technical detail** · Distinguish clearing history, resetting the implementation and restoring a spied property. Check the behaviour for the installed runner and the kind of mock in use.

**Example** · A Vitest spy replaces a real greeting with a fake greeting after recording two calls.

**Verify** · Clearing should keep the replacement. Restoring should return the property to its original method and detach the spy.

**Find it** · Why does my mock still return fake data after clearing calls?

**Workshop** · lab-deployment-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-clear-reset-or-restore-for-a-mock) · [Commands and code](../starters/lab-deployment-05.md#choosing-clear-reset-or-restore-for-a-mock) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-clear-reset-or-restore-for-a-mock/SKILL.md) · [Vitest · Mock API](https://vitest.dev/api/mock) · [↑ Contents](#contents)

### Using a factory for independent test records

**Handbook skill** · Make it easy to change one test field without sharing mutable data between cases.

**How it works** · A shared sample object can carry edits from one test into another. A factory creates a fresh baseline and lets a test describe only what differs.

**Technical detail** · Return new objects and fresh nested arrays on every invocation. Name required overrides and choose stable IDs when comparing events.

**Example** · Two tests create an article from a template and one adds a review tag.

**Verify** · Adding a tag to the first article should leave the second record empty when the factory creates fresh arrays.

**Find it** · Why is my copied test fixture changing in another test?

**Workshop** · lab-deployment-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-a-factory-for-independent-test-records) · [Commands and code](../starters/lab-deployment-05.md#using-a-factory-for-independent-test-records) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-a-factory-for-independent-test-records/SKILL.md) · [Vitest · Mocking](https://vitest.dev/guide/mocking.html) · [↑ Contents](#contents)

### Isolating a module that reads settings on import

**Handbook skill** · Test configuration loaded once without accidentally reusing yesterday’s module state.

**How it works** · A module-level setting can be fixed at the first import. Changing an environment value later may leave the same cached object in place for every test.

**Technical detail** · Prefer a configuration factory that accepts inputs. If testing a module-level read, reset the module cache and dynamically import after arranging the new environment.

**Example** · Two tests load a calendar module under Monday-first and Sunday-first settings.

**Verify** · The cached module should keep Monday. Fresh evaluation should see Sunday when that value was prepared before import.

**Find it** · Why does a module ignore an environment change between tests?

**Workshop** · lab-deployment-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/isolating-a-module-that-reads-settings-on-import) · [Commands and code](../starters/lab-deployment-05.md#isolating-a-module-that-reads-settings-on-import) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/isolating-a-module-that-reads-settings-on-import/SKILL.md) · [Vitest · Mocking Modules](https://vitest.dev/guide/mocking/modules.html) · [↑ Contents](#contents)

## CI job design

### Expanding a CI build matrix

**Handbook skill** · Count the checks created by a set of platform and runtime combinations.

**How it works** · A short list of operating systems and a short list of versions multiply into separate jobs. Missing or unsupported pairs should be visible to reviewers.

**Technical detail** · Define each dimension once and exclude only documented unsupported combinations. Check the expanded job names against the project’s support policy.

**Example** · A command-line package tests two runtime versions on Linux and Windows with an optional macOS runner.

**Verify** · Three platforms with two versions should create six runs before exclusions and five after excluding Windows with the older version.

**Find it** · Why did adding one operating system create two more CI jobs?

**Workshop** · lab-deployment-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expanding-a-ci-build-matrix) · [Commands and code](../starters/lab-deployment-06.md#expanding-a-ci-build-matrix) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/expanding-a-ci-build-matrix/SKILL.md) · [Running variations of jobs in a workflow - GitHub Docs](https://docs.github.com/en/actions/using-jobs/using-a-matrix-for-your-jobs) · [↑ Contents](#contents)

### Finding the critical path in a build

**Handbook skill** · Work out which sequence of checks determines when a build can finish.

**How it works** · Adding all job durations gives total runner work. When checks overlap, the slowest required dependency path determines the earliest finish.

**Technical detail** · Sketch the job graph using explicit needs edges. Compare the longest path with actual timings and account for queue and startup delays separately.

**Example** · A package builds in three minutes, then runs unit tests and browser tests before a one-minute report.

**Verify** · At six minutes of browser work and four minutes of unit tests, parallel completion should take ten minutes. Sequential completion takes fourteen.

**Find it** · Why did making a short CI job faster leave the total build time unchanged?

**Workshop** · lab-deployment-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-the-critical-path-in-a-build) · [Commands and code](../starters/lab-deployment-06.md#finding-the-critical-path-in-a-build) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-the-critical-path-in-a-build/SKILL.md) · [GitHub · Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) · [↑ Contents](#contents)

### Designing dependency cache keys

**Handbook skill** · Reuse build inputs only when the environment and dependency set match.

**How it works** · A cache hit saves download time, but the wrong key can mix incompatible tools or platforms. A missing cache must still allow a clean build.

**Technical detail** · Include the operating system, relevant toolchain and lockfile identity in a versioned key. Cache suitable package data and keep the normal install and validation step.

**Example** · A package cache was saved for Linux, runtime A and lockfile revision seven.

**Verify** · The identical setup should hit the exact cache. A new lockfile revision must miss this example’s exact-match key.

**Find it** · Why does my CI keep using old dependencies after the lockfile changes?

**Workshop** · lab-deployment-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/designing-dependency-cache-keys) · [Commands and code](../starters/lab-deployment-06.md#designing-dependency-cache-keys) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/designing-dependency-cache-keys/SKILL.md) · [Dependency caching - GitHub Docs](https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching) · [↑ Contents](#contents)

### Passing build artifacts between jobs

**Handbook skill** · Test the same output you built even when jobs run on different machines.

**How it works** · A later job usually starts in its own workspace. A file created on another runner is available only through an explicit transfer or shared storage.

**Technical detail** · Give the artifact a unique build identity. Upload the prepared output, declare the dependent job and download the matching artifact before tests.

**Example** · A documentation builder creates a static site and a separate browser job checks the result.

**Verify** · The browser job should use site-42 for run 42 and flag both an absent transfer and a mismatched identity.

**Find it** · Why is my build folder missing in the next GitHub Actions job?

**Workshop** · lab-deployment-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/passing-build-artifacts-between-jobs) · [Commands and code](../starters/lab-deployment-06.md#passing-build-artifacts-between-jobs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/passing-build-artifacts-between-jobs/SKILL.md) · [Workflow artifacts - GitHub Docs](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts) · [↑ Contents](#contents)

### Scoping cancellation to one branch

**Handbook skill** · Cancel obsolete preview work without interrupting a different change.

**How it works** · Two commits to the same preview branch can make the first run redundant. A concurrency group shared across unrelated branches can accidentally cancel useful work.

**Technical detail** · Group replaceable preview runs by workflow and branch or pull request identity. Use cancellation only for work that is safe to abandon.

**Example** · A documentation preview for branch river is running when a second preview is queued.

**Verify** · A preview for hill must leave river running when branch groups are used. A newer river preview may replace its earlier one.

**Find it** · Why does pushing to one branch cancel another developer’s build?

**Workshop** · lab-deployment-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoping-cancellation-to-one-branch) · [Commands and code](../starters/lab-deployment-06.md#scoping-cancellation-to-one-branch) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoping-cancellation-to-one-branch/SKILL.md) · [Control the concurrency of workflows and jobs - GitHub Docs](https://docs.github.com/en/actions/using-jobs/using-concurrency) · [↑ Contents](#contents)

### Managing fail-fast behaviour in test matrices

**Handbook skill** · Choose whether to stop sibling jobs after the first failure.

**How it works** · A quick cancellation conserves runner time but can hide whether other platforms fail in the same way. Continuing all checks gives a broader diagnosis.

**Technical detail** · Set the matrix failure policy explicitly. Separate allowed experimental failures from required platforms and keep logs for completed and cancelled jobs.

**Example** · A Linux unit check fails while Windows is running and macOS is waiting.

**Verify** · With fail-fast off all three platforms should report their own outcome. The required Linux failure must still fail the suite.

**Find it** · How can I see all failing platforms instead of stopping CI after the first one?

**Workshop** · lab-deployment-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/managing-fail-fast-behaviour-in-test-matrices) · [Commands and code](../starters/lab-deployment-06.md#managing-fail-fast-behaviour-in-test-matrices) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/managing-fail-fast-behaviour-in-test-matrices/SKILL.md) · [Running variations of jobs in a workflow - GitHub Docs](https://docs.github.com/en/actions/using-jobs/using-a-matrix-for-your-jobs) · [↑ Contents](#contents)

### Propagating a job output into a later decision

**Handbook skill** · Pass a small computed value between jobs instead of assuming shared process state.

**How it works** · An environment value set by one process does not automatically cross a job boundary. A declared job output lets a later step decide whether its work applies.

**Technical detail** · Expose a step output as a named job output, depend on its producer and compare the received string explicitly. Never place sensitive data in ordinary outputs.

**Example** · A change detector reports whether the documentation changed and a later job decides whether to build a preview.

**Verify** · The string false must skip the preview. A missing mapping should be visible as a configuration problem in this example.

**Find it** · How do I pass a flag from one CI job to another?

**Workshop** · lab-deployment-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/propagating-a-job-output-into-a-later-decision) · [Commands and code](../starters/lab-deployment-06.md#propagating-a-job-output-into-a-later-decision) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/propagating-a-job-output-into-a-later-decision/SKILL.md) · [GitHub · Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) · [↑ Contents](#contents)

### Bounding job time for a stalled check

**Handbook skill** · Keep a hanging test from occupying a runner indefinitely.

**How it works** · A long-running step can consume the whole job budget and leave no time to save evidence. A shorter step limit can preserve space for a separate diagnostic action.

**Technical detail** · Set a realistic job limit and a smaller limit on the risky step. Arrange allowed failure diagnostics and measure actual time before tightening either limit.

**Example** · A test suite starts after two minutes of setup in a job capped at twelve minutes.

**Verify** · A seven-minute step cap leaves three minutes before the job limit. A ten-minute cap leaves none.

**Find it** · How do I stop a CI step hanging forever and still save the test logs?

**Workshop** · lab-deployment-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bounding-job-time-for-a-stalled-check) · [Commands and code](../starters/lab-deployment-06.md#bounding-job-time-for-a-stalled-check) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bounding-job-time-for-a-stalled-check/SKILL.md) · [GitHub · Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) · [↑ Contents](#contents)

## Package releases

### Choosing a semantic version change

**Handbook skill** · Relate a package version to the effect on people who use its public API.

**How it works** · Changing a private helper can leave the public behaviour intact. Removing a supported argument can break every client that still supplies it, even if the implementation change is tiny.

**Technical detail** · For a stable API following SemVer, classify compatibility first. Increment the appropriate major, minor or patch component and reset lower components.

**Example** · A public package at 2.4.7 receives a fix, a compatible new method or a removed method.

**Verify** · A compatible fix should yield 2.4.8, a new compatible feature 2.5.0 and a breaking removal 3.0.0.

**Find it** · When do I change the first second or third version number?

**Workshop** · lab-deployment-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-semantic-version-change) · [Commands and code](../starters/lab-deployment-07.md#choosing-a-semantic-version-change) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-semantic-version-change/SKILL.md) · [Semantic Versioning · Specification](https://semver.org/) · [↑ Contents](#contents)

### Sorting prerelease identifiers

**Handbook skill** · Compare release candidates correctly when numbers have different lengths.

**How it works** · Plain text order can place candidate ten before candidate two. Semantic version precedence compares numeric identifiers as numbers, and the final release outranks its prereleases.

**Technical detail** · Use a tested version library. Compare major, minor and patch first, then apply prerelease precedence and ignore build metadata when ordering.

**Example** · A release desk has two preview tags and one final package for version 3.1.0.

**Verify** · The semantic list must put rc.2 before rc.10 and the final 3.1.0 after both.

**Find it** · Why is version rc 10 sorted before rc 2?

**Workshop** · lab-deployment-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sorting-prerelease-identifiers) · [Commands and code](../starters/lab-deployment-07.md#sorting-prerelease-identifiers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sorting-prerelease-identifiers/SKILL.md) · [Semantic Versioning · Specification](https://semver.org/) · [↑ Contents](#contents)

### Using build metadata to distinguish artifacts

**Handbook skill** · Label two builds of the same version without inventing a higher release number.

**How it works** · Build metadata can identify a particular build machine or revision. In semantic version ordering, metadata after the plus sign has no effect on precedence.

**Technical detail** · Use standard metadata syntax where the distribution channel supports it and keep an independent artifact identity. Publish changed released contents under a new version.

**Example** · A team compares a Linux build and a macOS build of the same library.

**Verify** · Changing only metadata must leave precedence equal. A higher patch version should rank later regardless of its suffix.

**Find it** · Does a plus build number make a semantic version newer?

**Workshop** · lab-deployment-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-build-metadata-to-distinguish-artifacts) · [Commands and code](../starters/lab-deployment-07.md#using-build-metadata-to-distinguish-artifacts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-build-metadata-to-distinguish-artifacts/SKILL.md) · [Semantic Versioning · Specification](https://semver.org/) · [↑ Contents](#contents)

### Mapping release tags to commits

**Handbook skill** · Check which exact source revision a release name identifies.

**How it works** · A branch moves as work continues. A version tag is useful when it stays attached to the revision people actually tested and can revisit later.

**Technical detail** · Inspect the tag target and compare it with the tested commit before publication. Use an annotated tag for release context and keep published tags stable.

**Example** · Revision B passed the release checks and a later edit C has just landed on main.

**Verify** · The tag should identify B in this scenario even though main now points to C. Tagging C should prompt retesting.

**Find it** · How do I make sure a Git version tag points at the code I tested?

**Workshop** · lab-deployment-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mapping-release-tags-to-commits) · [Commands and code](../starters/lab-deployment-07.md#mapping-release-tags-to-commits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mapping-release-tags-to-commits/SKILL.md) · [Git - Tagging](https://git-scm.com/book/en/v2/Git-Basics-Tagging) · [↑ Contents](#contents)

### Separating package distribution channels

**Handbook skill** · Keep a preview package available without making it the ordinary install.

**How it works** · A package manager can point labels such as latest and next at different versions. An unqualified install usually follows the configured default tag.

**Technical detail** · Inspect the package’s distribution tags before and after a release. Publish prereleases through an explicit preview tag and test each installation path in isolation.

**Example** · A library has stable 1.8.0 and a 2.0.0 release candidate that testers can opt into.

**Verify** · With the intended tags, a default installation should receive 1.8.0 and next should receive 2.0.0-rc.1.

**Find it** · How do I let testers try a beta without everyone getting it?

**Workshop** · lab-deployment-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-package-distribution-channels) · [Commands and code](../starters/lab-deployment-07.md#separating-package-distribution-channels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-package-distribution-channels/SKILL.md) · [npm-dist-tag](https://docs.npmjs.com/cli/v11/commands/npm-dist-tag/) · [↑ Contents](#contents)

### Preparing a release asset list

**Handbook skill** · Check that every supported platform has the file users need.

**How it works** · A repository source archive contains code. Someone expecting a ready-to-run desktop build still needs the matching operating system and processor combination.

**Technical detail** · Write down the intended platform matrix and compare expected file names with the artifacts produced from the reviewed revision. Open each package on a suitable test system.

**Example** · A utility promises one Windows build and two macOS builds for different processors.

**Verify** · A generic source archive must never count as the missing macOS ARM build. The checklist should name the missing file.

**Find it** · How do I know all the right files are attached to a GitHub release?

**Workshop** · lab-deployment-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preparing-a-release-asset-list) · [Commands and code](../starters/lab-deployment-07.md#preparing-a-release-asset-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preparing-a-release-asset-list/SKILL.md) · [About releases - GitHub Docs](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) · [↑ Contents](#contents)

### Writing user-facing release entries

**Handbook skill** · Turn an internal commit message into a useful explanation for readers.

**How it works** · Someone deciding whether to upgrade wants to know what changed, who is affected and whether they need to act. An implementation detail alone rarely answers those questions.

**Technical detail** · Group release notes by impact, separate fixes from changes and link to a migration guide when action is required. Verify each public claim against the shipped revision.

**Example** · A note-taking app changes its export action in three different ways.

**Verify** · The rename should include the new command and the old name. An automatic bug fix should explain the corrected behaviour.

**Find it** · How do I turn technical commits into release notes normal users can read?

**Workshop** · lab-deployment-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-user-facing-release-entries) · [Commands and code](../starters/lab-deployment-07.md#writing-user-facing-release-entries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-user-facing-release-entries/SKILL.md) · [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [↑ Contents](#contents)

### Retiring a deprecated public method

**Handbook skill** · Plan a transition so callers can move to a replacement before an API disappears.

**How it works** · Removing a widely used method forces an immediate change. A documented overlap period gives clients a release they can use while updating their code.

**Technical detail** · Introduce and test the replacement, document the deprecation and maintain compatibility for the announced support period. Remove the old method in a planned breaking release.

**Example** · A stable image library replaces resizeImage with resize over three versions.

**Verify** · Both names should work during the transition. Only the replacement should be available in the example’s major release.

**Find it** · How do I retire an old API without breaking all users right away?

**Workshop** · lab-deployment-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/retiring-a-deprecated-public-method) · [Commands and code](../starters/lab-deployment-07.md#retiring-a-deprecated-public-method) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/retiring-a-deprecated-public-method/SKILL.md) · [Semantic Versioning · Specification](https://semver.org/) · [↑ Contents](#contents)

## Container operations

### Distinguishing host and container ports

**Handbook skill** · Choose the local address that connects to an app running inside a container.

**How it works** · A program listens on a port inside its container. Publishing can connect that internal port to a different port on your own machine, which changes the address you open.

**Technical detail** · Compare the application listener with the container side of the mapping. Bind local development publishing to loopback when the service is only for this machine.

**Example** · A development preview listens on port 3000 inside a container. Its host port is 8080.

**Verify** · Mapping 8080 to 3000 should reach the preview under the stated network assumptions. Mapping to 8080 should miss its listener.

**Find it** · Which port do I open in the browser after starting Docker?

**Workshop** · lab-deployment-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-host-and-container-ports) · [Commands and code](../starters/lab-deployment-08.md#distinguishing-host-and-container-ports) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-host-and-container-ports/SKILL.md) · [Docker · Port publishing and mapping](https://docs.docker.com/engine/network/port-publishing/) · [↑ Contents](#contents)

### Choosing a persistent container volume

**Handbook skill** · Predict which files remain when a container is replaced.

**How it works** · Data written to a container’s own writable layer belongs to that container. A separately managed volume can outlive it when the replacement mounts the same volume.

**Technical detail** · List the application’s durable paths, mount the intended named volume there and verify a replacement using a disposable fixture. Plan backups separately.

**Example** · A sample journal writes one note before a restart or replacement.

**Verify** · A restart should keep the note in both cases. A replacement should find it only when the same named volume is reused.

**Find it** · Why did my uploaded files vanish when I recreated a Docker container?

**Workshop** · lab-deployment-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-persistent-container-volume) · [Commands and code](../starters/lab-deployment-08.md#choosing-a-persistent-container-volume) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-persistent-container-volume/SKILL.md) · [Docker · Volumes](https://docs.docker.com/engine/storage/volumes/) · [↑ Contents](#contents)

### Inspecting files hidden by a bind mount

**Handbook skill** · Recognise when a mounted folder obscures files already present in an image.

**How it works** · Mounting a host directory over a path replaces the view at that path. A file baked into the image can look missing until you inspect the image without the mount.

**Technical detail** · Inspect the mount source and destination. Compare the image’s original directory with the host contents in a disposable environment before changing the build.

**Example** · A local empty assets folder is mounted over a theme’s built-in illustrations.

**Verify** · Without the mount the image should show two files. With an empty mount it should show none, while the image itself remains unchanged.

**Find it** · Docker built my assets but I cannot see them when the container runs.

**Workshop** · lab-deployment-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-files-hidden-by-a-bind-mount) · [Commands and code](../starters/lab-deployment-08.md#inspecting-files-hidden-by-a-bind-mount) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-files-hidden-by-a-bind-mount/SKILL.md) · [Docker · Bind mounts](https://docs.docker.com/engine/storage/bind-mounts/) · [↑ Contents](#contents)

### Reading container memory limits

**Handbook skill** · Compare a workload’s peak memory demand with the limit assigned to its container.

**How it works** · A process can fit comfortably at idle and exceed its allowance during an import. Looking at the peak and the baseline separately helps explain why a test failed under load.

**Technical detail** · Measure the actual working set under a representative load and inspect memory events. Account for runtime overhead, swap policy and operating-system limits.

**Example** · An import task holds a 120 MiB baseline and allocates an extra batch buffer.

**Verify** · A 160 MiB buffer should put the estimate 24 MiB above the limit. The panel should identify risk without predicting an exact system action.

**Find it** · My container only runs out of memory when a large import starts.

**Workshop** · lab-deployment-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-container-memory-limits) · [Commands and code](../starters/lab-deployment-08.md#reading-container-memory-limits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-container-memory-limits/SKILL.md) · [Docker · Resource constraints](https://docs.docker.com/engine/containers/resource_constraints/) · [↑ Contents](#contents)

### Choosing a restart policy for a job

**Handbook skill** · Distinguish a successful one-off process from a service that exited unexpectedly.

**How it works** · Restarting a finished export can repeat its work. A long-running service that fails unexpectedly may need a different response from a job that completed successfully.

**Technical detail** · Review the process exit contract and configure the runtime restart policy accordingly. Test normal completion, failures and manual stops separately.

**Example** · A fictional report container has run successfully for several minutes before its process exits.

**Verify** · On failure should leave an exit code of zero alone and restart after a nonzero exit when its retry budget remains.

**Find it** · Why does a completed container job start all over again?

**Workshop** · lab-deployment-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-restart-policy-for-a-job) · [Commands and code](../starters/lab-deployment-08.md#choosing-a-restart-policy-for-a-job) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-restart-policy-for-a-job/SKILL.md) · [Docker · Start containers automatically](https://docs.docker.com/engine/containers/start-containers-automatically/) · [↑ Contents](#contents)

### Combining image entrypoints and default arguments

**Handbook skill** · Predict which program and arguments a container will start.

**How it works** · With exec-form instructions an image can name the program separately from its default arguments. Additional run arguments replace those defaults in this arrangement.

**Technical detail** · Inspect the final image’s ENTRYPOINT and CMD arrays. Confirm the effective argument list in a disposable run before relying on a wrapper or override.

**Example** · An image runs a fictional renderer that defaults to generating a PDF.

**Verify** · With an SVG override the resulting command should include only the new format and keep the renderer executable.

**Find it** · Why did my Docker command replace the default arguments?

**Workshop** · lab-deployment-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/combining-image-entrypoints-and-default-arguments) · [Commands and code](../starters/lab-deployment-08.md#combining-image-entrypoints-and-default-arguments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/combining-image-entrypoints-and-default-arguments/SKILL.md) · [Docker · Dockerfile reference](https://docs.docker.com/reference/dockerfile/) · [↑ Contents](#contents)

### Finding a container’s missing output

**Handbook skill** · Check whether an application writes to the streams collected by the runtime.

**How it works** · A program can keep a detailed file log inside its container while the command used to view container output shows nothing. The logging path and driver determine what is available.

**Technical detail** · Inspect the application logging destination and runtime driver. Emit suitable non-sensitive events on the standard streams or configure a deliberate file collector.

**Example** · A sample converter records a completion line and one warning.

**Verify** · With file-only output the two lines should stay out of this collector. With split output both must appear on their assigned streams.

**Find it** · Why does docker logs show nothing even though the application made a log file?

**Workshop** · lab-deployment-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-a-containers-missing-output) · [Commands and code](../starters/lab-deployment-08.md#finding-a-containers-missing-output) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-a-containers-missing-output/SKILL.md) · [Docker · View container logs](https://docs.docker.com/engine/logging/) · [↑ Contents](#contents)

### Comparing shutdown time with a container grace period

**Handbook skill** · Allow a process enough time to finish its cleanup after a stop signal.

**How it works** · A container stop normally signals the main process and allows an interval before forcing it to end. A wrapper that fails to forward the signal can consume that interval without starting cleanup.

**Technical detail** · Trace the signal path to the application, measure cleanup in a disposable environment and set a grace period using observed timings with margin.

**Example** · A preview server needs six seconds to close its sample files after receiving a stop signal.

**Verify** · An eight-second allowance with signal forwarding should leave two seconds of margin. A missing signal should prevent the graceful path.

**Find it** · Why is my container forced to stop before it can clean up?

**Workshop** · lab-deployment-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-shutdown-time-with-a-container-grace-period) · [Commands and code](../starters/lab-deployment-08.md#comparing-shutdown-time-with-a-container-grace-period) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-shutdown-time-with-a-container-grace-period/SKILL.md) · [Docker · docker container stop](https://docs.docker.com/reference/cli/docker/container/stop/) · [↑ Contents](#contents)

## Infrastructure changes

### Initialising a Terraform working directory

**Handbook skill** · Understand what the first setup step prepares before a configuration check.

**How it works** · A clean checkout contains configuration but may lack the local provider packages and modules needed for validation. Initialisation prepares those dependencies.

**Technical detail** · Review module and provider sources and use terraform init in the intended directory. Use backend-free initialisation for an appropriate isolated syntax check and configure a real backend separately.

**Example** · A team reviews a module on a fresh machine without connecting to shared state.

**Verify** · With backend-free initialisation this module’s dependencies should be ready for validation while the remote backend remains unconfigured.

**Find it** · Why does Terraform want init before I can validate my files?

**Workshop** · lab-deployment-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/initialising-a-terraform-working-directory) · [Commands and code](../starters/lab-deployment-09.md#initialising-a-terraform-working-directory) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/initialising-a-terraform-working-directory/SKILL.md) · [terraform init command reference](https://developer.hashicorp.com/terraform/cli/commands/init) · [↑ Contents](#contents)

### Separating configuration validation from planning

**Handbook skill** · Understand why valid infrastructure code can still produce an unexpected plan.

**How it works** · Checking a configuration’s internal structure cannot tell you which resources a specific environment already contains. Planning brings configuration and selected state together.

**Technical detail** · Run validation after setup and then inspect a plan for the intended workspace and variable inputs. Stop on unexpected replacement or removal.

**Example** · A test environment has two workers but an otherwise valid configuration requests a different count.

**Verify** · A desired count of one can still be structurally valid while proposing one removal. A count of two should show no difference here.

**Find it** · Why does a successful terraform validate still give me a surprising plan?

**Workshop** · lab-deployment-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-configuration-validation-from-planning) · [Commands and code](../starters/lab-deployment-09.md#separating-configuration-validation-from-planning) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-configuration-validation-from-planning/SKILL.md) · [terraform validate command reference](https://developer.hashicorp.com/terraform/cli/commands/validate) · [↑ Contents](#contents)

### Interpreting a replacement in a plan

**Handbook skill** · Distinguish a change to an existing resource from one that recreates it.

**How it works** · Two edits can look equally small in configuration while producing very different actions. A replacement can mean interruption or loss of local data if it is overlooked.

**Technical detail** · Read the proposed action, the attribute causing it and the ordering in the plan. Review recovery, capacity and continuity before approving a replacement.

**Example** · A fictional provider can rename a label in place but must replace a worker to change its region.

**Verify** · A label-only edit should keep the original worker identity. A replacement must surface the need for a continuity review.

**Find it** · What does it mean when an infrastructure plan says must be replaced?

**Workshop** · lab-deployment-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-a-replacement-in-a-plan) · [Commands and code](../starters/lab-deployment-09.md#interpreting-a-replacement-in-a-plan) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-a-replacement-in-a-plan/SKILL.md) · [terraform plan command reference](https://developer.hashicorp.com/terraform/cli/commands/plan) · [↑ Contents](#contents)

### Reviewing a saved infrastructure plan

**Handbook skill** · Keep the exact plan someone reviewed connected to the proposed execution.

**How it works** · Regenerating a plan later may capture different work. A saved plan can preserve a review target, but the environment or intended revision may have moved on.

**Technical detail** · Record the workspace, revision and plan identity. Protect saved plans as sensitive files and require a fresh plan and review when the inputs, state or intended scope change.

**Example** · A team reviews revision Q for a sandbox and receives a second revision before the release window.

**Verify** · A different revision or newer state must trigger a fresh review under this team’s policy. The matching case should identify the reviewed plan only.

**Find it** · How do I know the infrastructure change is the same one we reviewed?

**Workshop** · lab-deployment-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reviewing-a-saved-infrastructure-plan) · [Commands and code](../starters/lab-deployment-09.md#reviewing-a-saved-infrastructure-plan) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reviewing-a-saved-infrastructure-plan/SKILL.md) · [terraform apply command reference](https://developer.hashicorp.com/terraform/cli/commands/apply) · [↑ Contents](#contents)

### Selecting stable resource addresses

**Handbook skill** · Keep unrelated resources stable when an item is removed from a collection.

**How it works** · Numbering resources by position can shift later identities when a list changes. Stable names keep a surviving member associated with its original address.

**Technical detail** · Choose for_each with known stable keys for independently named resources. Review a migration plan before changing the addressing scheme of existing resources.

**Example** · A team manages three fictional queues and removes the first from its desired list.

**Verify** · Green should move from index one to zero with positions. Its named key should stay green in the keyed version.

**Find it** · Why does deleting one list item make Terraform want to change other resources?

**Workshop** · lab-deployment-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/selecting-stable-resource-addresses) · [Commands and code](../starters/lab-deployment-09.md#selecting-stable-resource-addresses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/selecting-stable-resource-addresses/SKILL.md) · [for_each meta-argument reference](https://developer.hashicorp.com/terraform/language/meta-arguments/for_each) · [↑ Contents](#contents)

### Refactoring a resource with a moved block

**Handbook skill** · Tell Terraform when a renamed address still represents the same managed object.

**How it works** · Changing a declaration name can look like one object disappearing and another being introduced. A move declaration gives Terraform a mapping between the old and new addresses.

**Technical detail** · Record the previous and new addresses in a moved block where supported. Verify that the plan shows the expected move and no unintended create or destroy operations.

**Example** · A fictional deployment renames its web module to site without changing its contents.

**Verify** · With an explicit mapping the model should associate both addresses with the same object. Review any extra replacement separately.

**Find it** · Can I rename a Terraform module without recreating everything?

**Workshop** · lab-deployment-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/refactoring-a-resource-with-a-moved-block) · [Commands and code](../starters/lab-deployment-09.md#refactoring-a-resource-with-a-moved-block) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/refactoring-a-resource-with-a-moved-block/SKILL.md) · [Refactor modules](https://developer.hashicorp.com/terraform/language/modules/develop/refactoring) · [↑ Contents](#contents)

### Understanding infrastructure state locks

**Handbook skill** · Prevent two writers from changing the same state at the same time.

**How it works** · Two processes using one state snapshot may each calculate a valid change and then overwrite the other’s progress. A supported state lock serialises writers.

**Technical detail** · Use a backend with appropriate locking and preserve lock ownership. Wait for an active operation or investigate a stale owner with the team before recovery.

**Example** · An editor and a release runner both want to update the same test workspace.

**Verify** · While A is active, B must wait without altering state. After A finishes, B should start from the updated state.

**Find it** · Why is Terraform waiting for a state lock in my pipeline?

**Workshop** · lab-deployment-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/understanding-infrastructure-state-locks) · [Commands and code](../starters/lab-deployment-09.md#understanding-infrastructure-state-locks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/understanding-infrastructure-state-locks/SKILL.md) · [State: Locking](https://developer.hashicorp.com/terraform/language/state/locking) · [↑ Contents](#contents)

### Reading implicit infrastructure dependencies

**Handbook skill** · Recognise when a value reference already describes the required creation order.

**How it works** · A service that reads a network ID from another resource naturally depends on that resource. A hardcoded copy of the ID hides this relationship from the dependency graph.

**Technical detail** · Pass resource attributes by reference when supported. Use explicit dependency declarations only for genuine relationships that cannot be expressed through data flow.

**Example** · A sample service needs the network built in the same configuration, while a dashboard is independent.

**Verify** · The network must precede the service with a reference. The independent dashboard should remain free to run separately.

**Find it** · How does Terraform know which resource needs to be created first?

**Workshop** · lab-deployment-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-implicit-infrastructure-dependencies) · [Commands and code](../starters/lab-deployment-09.md#reading-implicit-infrastructure-dependencies) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-implicit-infrastructure-dependencies/SKILL.md) · [References to Values - Configuration Language](https://developer.hashicorp.com/terraform/language/expressions/references) · [↑ Contents](#contents)

## Load testing

### Selecting a load test profile

**Handbook skill** · Match the shape of a test to the performance question you need answered.

**How it works** · A short burst tests how a system reacts to sudden demand. A steady run asks whether ordinary traffic stays healthy. A long run can reveal gradual degradation.

**Technical detail** · Use a controlled environment with permission, synthetic data and a defined stop condition. Choose a smoke, steady, spike or soak profile before selecting a tool.

**Example** · A shop wants to rehearse its normal weekday or a short ticket release.

**Verify** · The spike profile should rise abruptly and return to baseline. The soak profile should use a longer observation window.

**Find it** · Which performance test should I run for a sudden traffic rush?

**Workshop** · lab-deployment-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/selecting-a-load-test-profile) · [Commands and code](../starters/lab-deployment-10.md#selecting-a-load-test-profile) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/selecting-a-load-test-profile/SKILL.md) · [Grafana · k6 testing guide](https://grafana.com/docs/k6/latest/testing-guides/test-types/) · [↑ Contents](#contents)

### Comparing open and closed workload models

**Handbook skill** · Understand why a slowing service can also reduce the load generated by a test.

**How it works** · A fixed number of users must wait for each journey to finish before starting again. A target arrival rate schedules new journeys independently of earlier completion times.

**Technical detail** · Match the workload model to actual arrivals. Monitor achieved starts, available workers and dropped iterations when testing a rate-based scenario.

**Example** · A simulation compares twelve sequential virtual users with a schedule of twelve new journeys each second.

**Verify** · At three seconds per journey, twelve busy users sustain about four starts per second. The open schedule still targets twelve.

**Find it** · Why does my load generator send fewer requests when the server slows down?

**Workshop** · lab-deployment-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-open-and-closed-workload-models) · [Commands and code](../starters/lab-deployment-10.md#comparing-open-and-closed-workload-models) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-open-and-closed-workload-models/SKILL.md) · [Grafana k6 · Open and closed models](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/) · [↑ Contents](#contents)

### Including user think time in a scenario

**Handbook skill** · Estimate the effect of pauses between actions in a fixed-user test.

**How it works** · People often read a page before moving to the next one. A test that loops with no pause can represent much more activity than the user count suggests.

**Technical detail** · Include realistic pacing in a closed workload and document whether any pauses are already built into the journey. Measure completed iterations per unit of time.

**Example** · Twenty simulated readers spend two seconds loading a page and several seconds reading it.

**Verify** · With four seconds of reading each user completes about ten loops per minute. Twenty users should generate about 200 page opens.

**Find it** · How do I make virtual users pause like actual readers?

**Workshop** · lab-deployment-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/including-user-think-time-in-a-scenario) · [Commands and code](../starters/lab-deployment-10.md#including-user-think-time-in-a-scenario) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/including-user-think-time-in-a-scenario/SKILL.md) · [Grafana k6 · Open and closed models](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/) · [↑ Contents](#contents)

### Checking dropped load-test iterations

**Handbook skill** · Detect when the generator could not start all the work you requested.

**How it works** · A fast response report is misleading if many planned journeys never started. Measuring scheduled work alongside completed requests reveals gaps in the test itself.

**Technical detail** · Inspect dropped_iterations, generator health and available virtual users. Separate skipped starts from service errors and investigate why the schedule was missed.

**Example** · A controlled trial schedules 600 journeys over one minute. Some lack an available worker.

**Verify** · At 60 dropped journeys, coverage should be 90 percent even when every started journey succeeds.

**Find it** · Why did my load test pass when it did not hit the requested traffic?

**Workshop** · lab-deployment-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-dropped-load-test-iterations) · [Commands and code](../starters/lab-deployment-10.md#checking-dropped-load-test-iterations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-dropped-load-test-iterations/SKILL.md) · [Grafana k6 · Dropped iterations](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/dropped-iterations/) · [↑ Contents](#contents)

### Combining latency and failure thresholds

**Handbook skill** · Prevent a fast error response from making a performance test look successful.

**How it works** · A server can reject requests quickly and improve its timing chart while users accomplish nothing. Check the failure rate and the response time together.

**Technical detail** · Define thresholds for the intended workload before testing. Use strict or inclusive comparisons deliberately and evaluate the process result along with the report.

**Example** · A sample service expects a 95th percentile below 400 ms and fewer than one percent failed requests.

**Verify** · A 200 ms response with two percent failures must fail. Exactly 400 ms also fails this strict example target.

**Find it** · Can a fast performance test fail because too many requests returned errors?

**Workshop** · lab-deployment-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/combining-latency-and-failure-thresholds) · [Commands and code](../starters/lab-deployment-10.md#combining-latency-and-failure-thresholds) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/combining-latency-and-failure-thresholds/SKILL.md) · [Grafana k6 · Thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/) · [↑ Contents](#contents)

### Separating warmup traffic from steady measurements

**Handbook skill** · Report cold-start behaviour without letting it obscure steady-state performance.

**How it works** · A first request can include one-time setup such as compiling templates. Combining it with a small warm sample can make everyday requests look slower than they are.

**Technical detail** · Label warmup intervals explicitly and report them separately. Retain a cold-start scenario if real users frequently encounter startup cost.

**Example** · A template service takes 900 ms for its first call and 100 ms for each later call.

**Verify** · With nine warm requests the combined mean should be 180 ms. Steady requests should still show 100 ms.

**Find it** · Why is the average so slow when just the first request is slow?

**Workshop** · lab-deployment-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-warmup-traffic-from-steady-measurements) · [Commands and code](../starters/lab-deployment-10.md#separating-warmup-traffic-from-steady-measurements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-warmup-traffic-from-steady-measurements/SKILL.md) · [Grafana k6 · Built-in metrics](https://grafana.com/docs/k6/latest/using-k6/metrics/reference/) · [↑ Contents](#contents)

### Breaking results down by journey stage

**Handbook skill** · Find a slow step that disappears inside a combined timing report.

**How it works** · A journey can make many fast requests and one slow one. An overall average gives the frequent operations much more influence than the rare bottleneck.

**Technical detail** · Tag requests with a small stable set of stage names. Report per-stage timing and volume alongside a separate end-to-end journey measurement.

**Example** · A fictional editor fetches small icons in parallel before waiting on one export request.

**Verify** · Nine 20 ms icons and one 800 ms export should give a 98 ms request average while the ideal two-stage journey takes 820 ms.

**Find it** · Why is exporting slow when the average API time is low?

**Workshop** · lab-deployment-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/breaking-results-down-by-journey-stage) · [Commands and code](../starters/lab-deployment-10.md#breaking-results-down-by-journey-stage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/breaking-results-down-by-journey-stage/SKILL.md) · [Grafana k6 · Built-in metrics](https://grafana.com/docs/k6/latest/using-k6/metrics/reference/) · [↑ Contents](#contents)

### Measuring recovery after a test burst

**Handbook skill** · Determine how long a service takes to stay healthy again after simulated peak traffic.

**How it works** · A single good reading can be followed by another slowdown. Defining a sustained recovery condition before a test avoids calling the first dip a recovery.

**Technical detail** · Capture a reference band, label the end of the burst and record the first complete run of consecutive healthy intervals. Check errors and backlog alongside latency.

**Example** · A rehearsal requires three consecutive one-minute latency readings at or below 200 ms after a burst.

**Verify** · A sequence of 320, 190, 260, 180, 160 and 150 should confirm recovery at minute six under this definition.

**Find it** · How long did it take performance to return to normal after the traffic spike?

**Workshop** · lab-deployment-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/measuring-recovery-after-a-test-burst) · [Commands and code](../starters/lab-deployment-10.md#measuring-recovery-after-a-test-burst) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/measuring-recovery-after-a-test-burst/SKILL.md) · [Grafana · k6 testing guide](https://grafana.com/docs/k6/latest/testing-guides/test-types/) · [↑ Contents](#contents)
