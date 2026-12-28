[All starters](README.md) · [Guide](../guides/field-deployment.md)

# Testing & Release · New examples

## Contents

[Test-driven development](#test-driven-development) · [Systematic debugging](#systematic-debugging) · [Verification before completion](#verification-before-completion) · [Finding gaps in test coverage](#finding-gaps-in-test-coverage) · [Website quality audit](#website-quality-audit) · [Capturing UI states](#capturing-ui-states) · [Reliable end-to-end tests](#reliable-end-to-end-tests) · [Python testing with pytest](#python-testing-with-pytest) · [JavaScript component tests](#javascript-component-tests) · [Spring Boot testing choices](#spring-boot-testing-choices) · [Testing Temporal workflows in Python](#testing-temporal-workflows-in-python) · [Multi-stage Docker builds](#multi-stage-docker-builds) · [GitLab CI pipelines](#gitlab-ci-pipelines) · [GitOps deployment workflow](#gitops-deployment-workflow) · [Reusable Helm charts](#reusable-helm-charts) · [Reusable Terraform modules](#reusable-terraform-modules) · [Cloud cost review](#cloud-cost-review) · [Expo EAS Workflows](#expo-eas-workflows) · [Over-the-air Expo updates](#over-the-air-expo-updates) · [Mobile store submissions with EAS](#mobile-store-submissions-with-eas) · [Prometheus metric collection](#prometheus-metric-collection) · [Grafana service dashboards](#grafana-service-dashboards) · [Service reliability targets](#service-reliability-targets) · [Service mesh observability](#service-mesh-observability) · [Incident response runbooks](#incident-response-runbooks) · [On-call shift handover](#on-call-shift-handover) · [Blameless postmortems](#blameless-postmortems) · [Static sites on Firebase Hosting](#static-sites-on-firebase-hosting) · [Firebase App Hosting for server rendering](#firebase-app-hosting-for-server-rendering) · [Releasing features with Firebase Remote Config](#releasing-features-with-firebase-remote-config) · [Analytics events in Firebase](#analytics-events-in-firebase) · [Reading Firebase Crashlytics reports](#reading-firebase-crashlytics-reports)

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Test-driven development

<!-- entry: test-driven-development -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use test-driven-development with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node test-driven-development.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development
```

**File** · `test-driven-development.mjs`

```js
// Test-driven development · local teaching model
// Choose a cart value and implementation. The rule says 50 units or more receives free shipping.
const preview = (cart, version) => {
  const test = (n) =>
    version === 'Original' ? n > 50 : version === 'Fixed' ? n >= 50 : true
  const failures = [49, 50, 51].filter((n) => test(n) !== n >= 50)
  return {
    Expected: cart >= 50 ? 'Free' : 'Paid',
    Actual: test(cart) ? 'Free' : 'Paid',
    'Selected test': test(cart) === cart >= 50 ? 'Pass' : 'Fail',
    'Suite failures': failures.join(', ') || 'None',
  }
}

const result = preview(
  50, // Basket (48–52)
  'Original', // Implementation (Original / Fixed / Always free)
)
console.table(result)
```

**Apply** · Choose a cart value and implementation. The rule says 50 units or more receives free shipping. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#test-driven-development) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/test-driven-development) · [↑ Contents](#contents)

## Systematic debugging

<!-- entry: systematic-debugging -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use systematic-debugging with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node systematic-debugging.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging
```

**File** · `systematic-debugging.mjs`

```js
// Systematic debugging · local teaching model
// Track an order stored in cents through an API and a formatter. The API contract also uses cents.
const preview = (dollars, fault) => {
  const cents = dollars * 100
  const sent = fault === 'API conversion' ? cents / 100 : cents
  const shown = sent / (fault === 'Display conversion' ? 10000 : 100)
  return {
    'Stored cents': cents,
    'API cents': sent,
    Displayed: '$' + shown.toFixed(2),
    'First mismatch': sent !== cents ? 'API' : shown !== dollars ? 'Display' : 'None',
  }
}

const result = preview(
  5, // Price (1–30 USD)
  'API conversion', // Fault (API conversion / Display conversion / None)
)
console.table(result)
```

**Apply** · Track an order stored in cents through an API and a formatter. The API contract also uses cents. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#systematic-debugging) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/systematic-debugging) · [↑ Contents](#contents)

## Verification before completion

<!-- entry: verification-before-completion -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use verification-before-completion with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node verification-before-completion.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion
```

**File** · `verification-before-completion.mjs`

```js
// Verification before completion · local teaching model
// Decide whether a successful form submission has been demonstrated for the latest revision.
const preview = (result, version, kind) => {
  const confirmed = result === 'Passed' && version === 'Latest' && kind === 'Browser test'
  return {
    Run: kind + ' · ' + result,
    Revision: version,
    'Claim supported': confirmed ? 'Yes' : 'No',
    Next: confirmed
      ? 'Report the result'
      : result === 'Failed'
        ? 'Inspect the failure'
        : 'Run the current submission test',
  }
}

const result = preview(
  'Passed', // Run result (Passed / Failed / Skipped)
  'Older', // Revision (Older / Latest)
  'Browser test', // Evidence (Browser test / Build only)
)
console.table(result)
```

**Apply** · Decide whether a successful form submission has been demonstrated for the latest revision. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#verification-before-completion) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/verification-before-completion) · [↑ Contents](#contents)

## Finding gaps in test coverage

<!-- entry: finding-gaps-in-test-coverage -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use test-gap-audit with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node finding-gaps-in-test-coverage.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/test-gap-audit
```

**File** · `finding-gaps-in-test-coverage.mjs`

```js
// Finding gaps in test coverage · local teaching model
// Review a three-case checkout suite. Only tests that assert the expected result count here.
const preview = (order, declined, double) => {
  const gaps = [
    order !== 'Asserted' && 'Completed order',
    !declined && 'Declined card',
    !double && 'Double click',
  ].filter(Boolean)
  return {
    'Cases checked': 3 - gaps.length + ' / 3',
    'Missing assertions': gaps.join(' · ') || 'None',
    'Weak test':
      order === 'Page opens only' ? 'Page load cannot prove purchase' : 'No load-only test',
  }
}

const result = preview(
  'Asserted', // Completed order (Asserted / Page opens only / Missing)
  true, // Declined card
  false, // Double click
)
console.table(result)
```

**Apply** · Review a three-case checkout suite. Only tests that assert the expected result count here. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#finding-gaps-in-test-coverage) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-gaps-in-test-coverage) · [↑ Contents](#contents)

## Website quality audit

<!-- entry: website-quality-audit -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use web-quality-audit with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node website-quality-audit.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/web-quality-audit
```

**File** · `website-quality-audit.mjs`

```js
// Website quality audit · local teaching model
// Triage three sample findings. The example prioritizes a blocked checkout, then a slow main image, then a missing title.
const preview = (checkout, time, title) => {
  const issues = [
    checkout === 'Blocked' && 'Unblock keyboard checkout',
    time > 2.5 && 'Investigate main image',
    !title && 'Add a useful page title',
  ].filter(Boolean)
  return {
    Findings: issues.length,
    'First fix': issues[0] || 'Run remaining checks',
    'Observed load': time + ' s',
    'Further review': issues.slice(1).join(' · ') || 'Check other pages',
  }
}

const result = preview(
  'Blocked', // Keyboard checkout (Blocked / Works)
  4, // Image load (1–6 s)
  false, // Page has title
)
console.table(result)
```

**Apply** · Triage three sample findings. The example prioritizes a blocked checkout, then a slow main image, then a missing title. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#website-quality-audit) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/website-quality-audit) · [↑ Contents](#contents)

## Capturing UI states

<!-- entry: capturing-ui-states -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use ui-screenshots with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node capturing-ui-states.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/ui-screenshots
```

**File** · `capturing-ui-states.mjs`

```js
// Capturing UI states · local teaching model
// Plan a help image for an open menu. Compare a full page capture with the menu region at two widths.
const preview = (size, open, crop) => {
  const width = size === 'Phone' ? 390 : 1280
  return {
    Viewport: width + ' px',
    Frame:
      crop === 'Whole page'
        ? width + ' × 1400'
        : open
          ? Math.min(360, width - 32) + ' × 240'
          : 'Region unavailable',
    'Menu shown': open ? 'Yes' : 'No',
    Next: open ? 'Review the sample image' : 'Open the menu before capture',
  }
}

const result = preview(
  'Phone', // Viewport (Phone / Desktop)
  true, // Menu open
  'Menu region', // Capture (Menu region / Whole page)
)
console.table(result)
```

**Apply** · Plan a help image for an open menu. Compare a full page capture with the menu region at two widths. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#capturing-ui-states) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/capturing-ui-states) · [↑ Contents](#contents)

## Reliable end-to-end tests

<!-- entry: reliable-end-to-end-tests -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use e2e-testing-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node reliable-end-to-end-tests.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/e2e-testing-patterns
```

**File** · `reliable-end-to-end-tests.mjs`

```js
// Reliable end-to-end tests · local teaching model
// Compare a fixed one-second pause with a check that waits up to three seconds for a confirmation.
const preview = (delay, mode) => {
  const wait = mode === 'Fixed pause' ? 1000 : Math.min(delay, 3000)
  return {
    Delay: delay + ' ms',
    'Time waited': wait + ' ms',
    Assertion: delay <= wait ? 'Passed' : 'Message still missing',
    'Idle after success': Math.max(0, wait - delay) + ' ms',
  }
}

const result = preview(
  1500, // Confirmation delay (100–4000 ms)
  'Fixed pause', // Strategy (Fixed pause / Wait for message)
)
console.table(result)
```

**Apply** · Compare a fixed one-second pause with a check that waits up to three seconds for a confirmation. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#reliable-end-to-end-tests) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reliable-end-to-end-tests) · [↑ Contents](#contents)

## Python testing with pytest

<!-- entry: python-testing-with-pytest -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use python-testing-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node python-testing-with-pytest.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/python-development/skills/python-testing-patterns
```

**File** · `python-testing-with-pytest.mjs`

```js
// Python testing with pytest · local teaching model
// Two tests add an item to a basket that should start empty. Reuse a basket to see which case exposes the leak.
const preview = (fixture, first) => {
  const next = first === 'Book' ? 'Lamp' : 'Book'
  const basket = fixture === 'Shared basket' ? [first, next] : [next]
  return {
    'First case': first + ' · Pass',
    'Second basket': basket.join(' + '),
    'Second case': next + (basket.length === 1 ? ' · Pass' : ' · Unexpected item'),
  }
}

const result = preview(
  'Shared basket', // Fixture (Shared basket / Fresh basket)
  'Book', // First case (Book / Lamp)
)
console.table(result)
```

**Apply** · Two tests add an item to a basket that should start empty. Reuse a basket to see which case exposes the leak. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#python-testing-with-pytest) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/python-testing-with-pytest) · [↑ Contents](#contents)

## JavaScript component tests

<!-- entry: javascript-component-tests -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use javascript-testing-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node javascript-component-tests.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/javascript-typescript/skills/javascript-testing-patterns
```

**File** · `javascript-component-tests.mjs`

```js
// JavaScript component tests · local teaching model
// Choose a simulated save response and when the test reads the screen. Check the controls and message.
const preview = (response, time) => {
  const waiting = time === 'While waiting',
    done = time === 'After response'
  return {
    Button: waiting ? 'Saving…' : done && response === 'Failure' ? 'Retry' : 'Save',
    Disabled: waiting ? 'Yes' : 'No',
    Message: done
      ? response === 'Success'
        ? 'Saved'
        : 'Could not save'
      : waiting
        ? 'In progress'
        : 'Ready',
    'Final assertion': done ? 'Check result' : 'Wait for response',
  }
}

const result = preview(
  'Success', // Response (Success / Failure)
  'After response', // Observation (After response / While waiting / Before click)
)
console.table(result)
```

**Apply** · Choose a simulated save response and when the test reads the screen. Check the controls and message. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#javascript-component-tests) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/javascript-component-tests) · [↑ Contents](#contents)

## Spring Boot testing choices

<!-- entry: spring-boot-testing-choices -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use spring-boot-testing with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node spring-boot-testing-choices.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/spring-boot-testing
```

**File** · `spring-boot-testing-choices.mjs`

```js
// Spring Boot testing choices · local teaching model
// Select a target layer and decide whether the check needs the entire application wired together.
const preview = (area, full) => {
  const selected = {
    'Price rule': ['Plain JUnit', 'None'],
    Controller: ['Web MVC slice', 'HTTP mapping'],
    'SQL query': ['Repository integration', 'Disposable Postgres'],
  }[area]
  return {
    Target: area,
    Approach: full ? 'Full Spring context' : selected[0],
    Dependency: full ? 'Application and test database' : selected[1],
  }
}

const result = preview(
  'Price rule', // Target (Price rule / Controller / SQL query)
  false, // Full request path
)
console.table(result)
```

**Apply** · Select a target layer and decide whether the check needs the entire application wired together. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#spring-boot-testing-choices) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/spring-boot-testing-choices) · [↑ Contents](#contents)

## Testing Temporal workflows in Python

<!-- entry: testing-temporal-workflows-in-python -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use temporal-python-testing with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node testing-temporal-workflows-in-python.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/temporal-python-testing
```

**File** · `testing-temporal-workflows-in-python.mjs`

```js
// Testing Temporal workflows in Python · local teaching model
// Move the clock across the 24-hour reminder. A completed send or a cancellation prevents a new delivery.
const preview = (hours, cancelled, sent) => ({
  Clock: 'Hour ' + hours,
  'Stored state': sent ? 'Already sent' : cancelled ? 'Cancelled' : 'Pending',
  'New sends': !cancelled && !sent && hours >= 24 ? 1 : 0,
  Next:
    cancelled && sent
      ? 'Check conflicting history'
      : cancelled || sent
        ? 'No action'
        : hours >= 24
          ? 'Send reminder'
          : 24 - hours + ' h left',
})

const result = preview(
  26, // Hours advanced (0–48 h)
  false, // Cancelled
  false, // Reminder recorded
)
console.table(result)
```

**Apply** · Move the clock across the 24-hour reminder. A completed send or a cancellation prevents a new delivery. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#testing-temporal-workflows-in-python) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-temporal-workflows-in-python) · [↑ Contents](#contents)

## Multi-stage Docker builds

<!-- entry: multi-stage-docker-builds -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use multi-stage-dockerfile with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node multi-stage-docker-builds.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/multi-stage-dockerfile
```

**File** · `multi-stage-docker-builds.mjs`

```js
// Multi-stage Docker builds · local teaching model
// Compare simplified image sizes. Both need a 40 MB runtime and the site files. The toolchain adds 320 MB if kept.
const preview = (build, files) => {
  const kept = build === 'Single stage' ? 320 : 0
  return {
    'Build tools': kept + ' MB',
    'Runtime image': 40 + files + kept + ' MB',
    'Space saved': 320 - kept + ' MB',
  }
}

const result = preview(
  'Single stage', // Build (Single stage / Two stages)
  25, // Site files (5–100 MB)
)
console.table(result)
```

**Apply** · Compare simplified image sizes. Both need a 40 MB runtime and the site files. The toolchain adds 320 MB if kept. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#multi-stage-docker-builds) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/multi-stage-docker-builds) · [↑ Contents](#contents)

## GitLab CI pipelines

<!-- entry: gitlab-ci-pipelines -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use gitlab-ci-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node gitlab-ci-pipelines.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/cicd-automation/skills/gitlab-ci-patterns
```

**File** · `gitlab-ci-pipelines.mjs`

```js
// GitLab CI pipelines · local teaching model
// Plan a four-minute build, two tests and a two-minute package. Compare one runner and two with a failed test.
const preview = (workers, result) => {
  const tests = workers === 'One' ? 9 : 6
  const ready = result === 'Passed'
  return {
    'Test stage': tests + ' min',
    Packaging: ready ? '2 min' : 'Blocked',
    Total: 4 + tests + (ready ? 2 : 0) + ' min',
  }
}

const result = preview(
  'One', // Runners (One / Two)
  'Passed', // Checks (Passed / One failed)
)
console.table(result)
```

**Apply** · Plan a four-minute build, two tests and a two-minute package. Compare one runner and two with a failed test. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#gitlab-ci-pipelines) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/gitlab-ci-pipelines) · [↑ Contents](#contents)

## GitOps deployment workflow

<!-- entry: gitops-deployment-workflow -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use gitops-workflow with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node gitops-deployment-workflow.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/kubernetes-operations/skills/gitops-workflow
```

**File** · `gitops-deployment-workflow.mjs`

```js
// GitOps deployment workflow · local teaching model
// Compare the desired revision with a cluster on revision 11. Decide whether this simulation may reconcile it.
const preview = (desired, policy) => ({
  Desired: desired,
  Comparison:
    desired === 11
      ? 'Already aligned'
      : desired > 11
        ? 'Upgrade pending'
        : 'Rollback pending',
  After: policy === 'Apply' ? desired : 11,
  Followup: policy === 'Apply' ? 'Check service health' : 'Review the difference',
})

const result = preview(
  12, // Git revision (10–12)
  'Wait', // Sync permission (Wait / Apply)
)
console.table(result)
```

**Apply** · Compare the desired revision with a cluster on revision 11. Decide whether this simulation may reconcile it. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#gitops-deployment-workflow) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/gitops-deployment-workflow) · [↑ Contents](#contents)

## Reusable Helm charts

<!-- entry: reusable-helm-charts -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use helm-chart-scaffolding with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node reusable-helm-charts.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/kubernetes-operations/skills/helm-chart-scaffolding
```

**File** · `reusable-helm-charts.mjs`

```js
// Reusable Helm charts · local teaching model
// Render a small fragment for two environments. The sample production default is three replicas and staging uses one.
const preview = (env, how, tag) => {
  const count = how === 'Default' ? (env === 'Staging' ? 1 : 3) : Number(how[0])
  return {
    Name: 'orders-' + env.toLowerCase(),
    Image: 'orders:' + tag,
    Replicas: count,
    'Value source': how === 'Default' ? 'Environment default' : 'Explicit override',
  }
}

const result = preview(
  'Staging', // Environment (Staging / Production)
  'Default', // Replica override (Default / 2 copies / 4 copies)
  'v1', // Image tag (v1 / v2)
)
console.table(result)
```

**Apply** · Render a small fragment for two environments. The sample production default is three replicas and staging uses one. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#reusable-helm-charts) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reusable-helm-charts) · [↑ Contents](#contents)

## Reusable Terraform modules

<!-- entry: reusable-terraform-modules -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use terraform-module-library with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node reusable-terraform-modules.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/cloud-infrastructure/skills/terraform-module-library
```

**File** · `reusable-terraform-modules.mjs`

```js
// Reusable Terraform modules · local teaching model
// Inspect the proposed change to a group of three workers. The sample module allows one to six workers.
const preview = (count, env) => {
  const valid = count >= 1 && count <= 6
  return {
    Group: env.toLowerCase() + '-workers',
    Requested: count,
    Validation: valid ? 'Accepted' : 'Use 1–6 workers',
    Plan: !valid
      ? 'No plan'
      : count === 3
        ? 'Unchanged'
        : count > 3
          ? 'Add ' + (count - 3)
          : 'Remove ' + (3 - count),
  }
}

const result = preview(
  4, // Requested workers (0–8)
  'Test', // Environment (Test / Production)
)
console.table(result)
```

**Apply** · Inspect the proposed change to a group of three workers. The sample module allows one to six workers. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#reusable-terraform-modules) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reusable-terraform-modules) · [↑ Contents](#contents)

## Cloud cost review

<!-- entry: cloud-cost-review -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use cost-optimization with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node cloud-cost-review.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/cloud-infrastructure/skills/cost-optimization
```

**File** · `cloud-cost-review.mjs`

```js
// Cloud cost review · local teaching model
// Estimate a 30-day compute bill at a fictional $0.20 per machine-hour. Storage and network charges are excluded.
const preview = (count, hours) => {
  const bill = (h) => count * h * 30 * 0.2
  return {
    'Always on': '$' + bill(24).toFixed(2),
    Scheduled: '$' + bill(hours).toFixed(2),
    'Compute savings': '$' + (bill(24) - bill(hours)).toFixed(2),
    'Hours offline per day': 24 - hours,
  }
}

const result = preview(
  3, // Machines (1–10)
  10, // Hours per day (1–24)
)
console.table(result)
```

**Apply** · Estimate a 30-day compute bill at a fictional $0.20 per machine-hour. Storage and network charges are excluded. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#cloud-cost-review) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cloud-cost-review) · [↑ Contents](#contents)

## Expo EAS Workflows

<!-- entry: expo-eas-workflows -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use eas-workflows with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node expo-eas-workflows.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/eas-workflows
```

**File** · `expo-eas-workflows.mjs`

```js
// Expo EAS Workflows · local teaching model
// Route a sample change through the build policy. No job is submitted to a service.
const preview = (change, checks, approved) => {
  const release = change === 'Release tag'
  return {
    Trigger: change,
    Checks: checks ? 'Passed' : 'Failed',
    Approval: approved ? 'Granted' : 'Pending',
    Outcome: !checks
      ? 'Build blocked'
      : !release
        ? 'Preview build'
        : approved
          ? 'Prepare store build'
          : 'Wait for release approval',
  }
}

const result = preview(
  'Pull request', // Change (Pull request / Release tag)
  true, // Checks passed
  false, // Release approved
)
console.table(result)
```

**Apply** · Route a sample change through the build policy. No job is submitted to a service. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#expo-eas-workflows) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expo-eas-workflows) · [↑ Contents](#contents)

## Over-the-air Expo updates

<!-- entry: over-the-air-expo-updates -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use eas-update with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node over-the-air-expo-updates.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/eas-update
```

**File** · `over-the-air-expo-updates.mjs`

```js
// Over-the-air Expo updates · local teaching model
// Check a proposed update against a preview installation on runtime 3. Assume the same platform throughout.
const preview = (change, runtime, channel) => {
  const match = runtime === 'Version 3' && channel === 'Preview'
  return {
    Payload: change,
    Target: runtime + ' · ' + channel,
    Decision:
      change === 'New native code'
        ? 'Build a new binary'
        : match
          ? 'Compatible for preview testing'
          : 'Different target',
  }
}

const result = preview(
  'Text fix', // Change (Text fix / New native code)
  'Version 3', // Target runtime (Version 3 / Version 2)
  'Preview', // Channel (Preview / Production)
)
console.table(result)
```

**Apply** · Check a proposed update against a preview installation on runtime 3. Assume the same platform throughout. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#over-the-air-expo-updates) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/over-the-air-expo-updates) · [↑ Contents](#contents)

## Mobile store submissions with EAS

<!-- entry: mobile-store-submissions-with-eas -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use eas-app-stores with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node mobile-store-submissions-with-eas.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/expo/skills/tree/759923e0f388dbdab41d014a47fbf87a74bf6621/plugins/expo/skills/eas-app-stores
```

**File** · `mobile-store-submissions-with-eas.mjs`

```js
// Mobile store submissions with EAS · local teaching model
// Review a practice submission. The store already has build 14 for this app and expects a newer signed build.
const preview = (platform, build, signed) => ({
  Destination: platform === 'iOS' ? 'TestFlight' : 'Play internal testing',
  'Build number': build,
  Signing: signed ? 'Distribution' : 'Needs signing',
  Next: !signed
    ? 'Prepare a signed binary'
    : build <= 14
      ? 'Choose a newer number'
      : 'Review the test submission',
})

const result = preview(
  'iOS', // Platform (iOS / Android)
  15, // Build number (12–20)
  true, // Signed for distribution
)
console.table(result)
```

**Apply** · Review a practice submission. The store already has build 14 for this app and expects a newer signed build. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#mobile-store-submissions-with-eas) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mobile-store-submissions-with-eas) · [↑ Contents](#contents)

## Prometheus metric collection

<!-- entry: prometheus-metric-collection -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use prometheus-configuration with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node prometheus-metric-collection.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/observability-monitoring/skills/prometheus-configuration
```

**File** · `prometheus-metric-collection.mjs`

```js
// Prometheus metric collection · local teaching model
// Estimate successful samples from targets with 20 series each. Shorter intervals produce more data.
const preview = (count, interval) => {
  const visits = 3600 / parseInt(interval, 10)
  return {
    'Time series': count * 20,
    'Visits per target': visits + ' / hour',
    'Samples per hour': visits * count * 20,
  }
}

const result = preview(
  10, // Instances (1–50)
  '15 seconds', // Interval (15 seconds / 30 seconds / 60 seconds)
)
console.table(result)
```

**Apply** · Estimate successful samples from targets with 20 series each. Shorter intervals produce more data. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#prometheus-metric-collection) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prometheus-metric-collection) · [↑ Contents](#contents)

## Grafana service dashboards

<!-- entry: grafana-service-dashboards -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use grafana-dashboards with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node grafana-service-dashboards.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/observability-monitoring/skills/grafana-dashboards
```

**File** · `grafana-service-dashboards.mjs`

```js
// Grafana service dashboards · local teaching model
// Inspect three sample dashboard readings. Change the time window and compare traffic with response time.
const preview = (service, window) => {
  const short = window === '5 minutes'
  const data =
    service === 'Offline source'
      ? null
      : service === 'Checkout'
        ? short
          ? [42, 2, 920]
          : [30, 1, 430]
        : short
          ? [180, 1, 170]
          : [155, 0.5, 150]
  return {
    Window: window,
    Traffic: data ? data[0] + ' req/s' : 'No data',
    Errors: data ? data[1] + '%' : 'No data',
    'p95 latency': data ? data[2] + ' ms' : 'No data',
  }
}

const result = preview(
  'Checkout', // Service (Checkout / Catalogue / Offline source)
  '5 minutes', // Window (5 minutes / 1 hour)
)
console.table(result)
```

**Apply** · Inspect three sample dashboard readings. Change the time window and compare traffic with response time. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#grafana-service-dashboards) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grafana-service-dashboards) · [↑ Contents](#contents)

## Service reliability targets

<!-- entry: service-reliability-targets -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use slo-implementation with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node service-reliability-targets.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/observability-monitoring/skills/slo-implementation
```

**File** · `service-reliability-targets.mjs`

```js
// Service reliability targets · local teaching model
// Set a request-based target for 10,000 requests. Change the failure count to see when the budget runs out.
const preview = (target, fails) => {
  const budget = Math.round(10000 - parseFloat(target) * 100)
  return {
    'Allowed failures': budget,
    Success: ((10000 - fails) / 100).toFixed(2) + '%',
    'Budget left': Math.max(0, budget - fails),
    Result: fails <= budget ? 'Target met' : fails - budget + ' over budget',
  }
}

const result = preview(
  '99.9%', // Success target (99.9% / 99.5% / 99%)
  8, // Failures (0–120)
)
console.table(result)
```

**Apply** · Set a request-based target for 10,000 requests. Change the failure count to see when the budget runs out. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#service-reliability-targets) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/service-reliability-targets) · [↑ Contents](#contents)

## Service mesh observability

<!-- entry: service-mesh-observability -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use service-mesh-observability with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node service-mesh-observability.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/cloud-infrastructure/skills/service-mesh-observability
```

**File** · `service-mesh-observability.mjs`

```js
// Service mesh observability · local teaching model
// Follow a simplified serial request. Checkout takes 20 ms, inventory takes 70 ms and each billing attempt takes the selected time.
const preview = (time, retries) => {
  const billing = time * (1 + retries)
  return {
    'Billing calls': 1 + retries,
    'Billing total': billing + ' ms',
    'End to end': 90 + billing + ' ms',
    'Largest share':
      billing > 70 ? 'Billing' : billing === 70 ? 'Billing and inventory' : 'Inventory',
  }
}

const result = preview(
  100, // Billing time (20–250 ms)
  1, // Extra attempts (0–3)
)
console.table(result)
```

**Apply** · Follow a simplified serial request. Checkout takes 20 ms, inventory takes 70 ms and each billing attempt takes the selected time. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#service-mesh-observability) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/service-mesh-observability) · [↑ Contents](#contents)

## Incident response runbooks

<!-- entry: incident-response-runbooks -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use incident-runbook-templates with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node incident-response-runbooks.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/incident-response/skills/incident-runbook-templates
```

**File** · `incident-response-runbooks.mjs`

```js
// Incident response runbooks · local teaching model
// Compare the last two queue readings. In this exercise a known customer outage always calls for escalation.
const preview = (before, now, outage) => ({
  Trend: now > before ? 'Growing' : now < before ? 'Shrinking' : 'Steady',
  Change: now - before,
  Next: outage
    ? 'Escalate to the incident lead'
    : now > before
      ? 'Inspect worker health'
      : now === 0
        ? 'Verify delivery recovered'
        : 'Check oldest job age',
})

const result = preview(
  50, // Previous backlog (0–200)
  120, // Current backlog (0–200)
  false, // Confirmed customer outage
)
console.table(result)
```

**Apply** · Compare the last two queue readings. In this exercise a known customer outage always calls for escalation. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#incident-response-runbooks) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/incident-response-runbooks) · [↑ Contents](#contents)

## On-call shift handover

<!-- entry: on-call-shift-handover -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use on-call-handoff-patterns with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node on-call-shift-handover.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/incident-response/skills/on-call-handoff-patterns
```

**File** · `on-call-shift-handover.mjs`

```js
// On-call shift handover · local teaching model
// Prepare a practice handover at 14:00 UTC. Keep the outgoing owner until the next person confirms the transfer.
const preview = (queue, delay, confirmed) => ({
  Status: queue,
  Owner: confirmed ? 'Incoming engineer' : 'Outgoing engineer',
  'Next check': '14:' + String(delay).padStart(2, '0') + ' UTC',
  Action:
    queue === 'Still growing'
      ? 'Follow escalation plan'
      : queue === 'Draining'
        ? 'Check oldest job'
        : 'Confirm sustained recovery',
})

const result = preview(
  'Draining', // Queue (Draining / Still growing / Recovered)
  15, // Recheck in (5–45 min)
  false, // Incoming owner confirms
)
console.table(result)
```

**Apply** · Prepare a practice handover at 14:00 UTC. Keep the outgoing owner until the next person confirms the transfer. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#on-call-shift-handover) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/on-call-shift-handover) · [↑ Contents](#contents)

## Blameless postmortems

<!-- entry: blameless-postmortems -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use postmortem-writing with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node blameless-postmortems.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/incident-response/skills/postmortem-writing
```

**File** · `blameless-postmortems.mjs`

```js
// Blameless postmortems · local teaching model
// Start an incident at noon. Adjust the time to notice it and the time to recover after detection.
const preview = (delay, recovery, owner) => {
  const at = (m) => 12 + Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0')
  return {
    Detected: at(delay),
    Recovered: at(delay + recovery),
    'Impact window': delay + recovery + ' min',
    Followup: owner ? 'Agree on due date and test' : 'Choose an action owner',
  }
}

const result = preview(
  8, // Detection delay (0–30 min)
  20, // Recovery after detection (1–60 min)
  false, // Action owner recorded
)
console.table(result)
```

**Apply** · Start an incident at noon. Adjust the time to notice it and the time to recover after detection. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#blameless-postmortems) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/blameless-postmortems) · [↑ Contents](#contents)

## Static sites on Firebase Hosting

<!-- entry: static-sites-on-firebase-hosting -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firebase-hosting-basics with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node static-sites-on-firebase-hosting.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-hosting-basics
```

**File** · `static-sites-on-firebase-hosting.mjs`

```js
// Static sites on Firebase Hosting · local teaching model
// Choose a request and a rewrite rule. This sample app handles /chapters paths and has one real stylesheet.
const preview = (path, rule) => {
  const asset = path === '/styles.css',
    nested = path.startsWith('/chapters/')
  const shell = !asset && (rule === 'All paths' || (rule === 'Chapters only' && nested))
  return {
    Path: path,
    Result: asset ? '200 · CSS' : shell ? '200 · App shell' : '404 · Missing',
    Check:
      asset || shell === nested
        ? 'Expected response'
        : nested
          ? 'Add a route rewrite'
          : 'Rewrite is too broad',
  }
}

const result = preview(
  '/chapters/data', // Request (/chapters/data / /styles.css / /lost.png / /unknown)
  'None', // Rewrite (None / Chapters only / All paths)
)
console.table(result)
```

**Apply** · Choose a request and a rewrite rule. This sample app handles /chapters paths and has one real stylesheet. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#static-sites-on-firebase-hosting) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/static-sites-on-firebase-hosting) · [↑ Contents](#contents)

## Firebase App Hosting for server rendering

<!-- entry: firebase-app-hosting-for-server-rendering -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firebase-app-hosting-basics with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node firebase-app-hosting-for-server-rendering.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-app-hosting-basics
```

**File** · `firebase-app-hosting-for-server-rendering.mjs`

```js
// Firebase App Hosting for server rendering · local teaching model
// Select a page and check a sample deployment. The project lives in the web folder and its private service is needed only at runtime.
const preview = (page, root, runtime) => {
  const built = root === 'web',
    privatePage = page === 'Personal dashboard'
  return {
    Output: privatePage ? 'Server response' : 'Static file',
    Build: built ? 'Root found' : 'Check app root',
    Preview: !built
      ? 'Waiting for build'
      : privatePage && !runtime
        ? 'Missing server setting'
        : 'Ready to check',
  }
}

const result = preview(
  'Personal dashboard', // Page (Personal dashboard / Public guide)
  'web', // Build root (web / repo)
  false, // Runtime configured
)
console.table(result)
```

**Apply** · Select a page and check a sample deployment. The project lives in the web folder and its private service is needed only at runtime. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#firebase-app-hosting-for-server-rendering) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/firebase-app-hosting-for-server-rendering) · [↑ Contents](#contents)

## Releasing features with Firebase Remote Config

<!-- entry: releasing-features-with-firebase-remote-config -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firebase-remote-config-basics with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node releasing-features-with-firebase-remote-config.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-remote-config-basics
```

**File** · `releasing-features-with-firebase-remote-config.mjs`

```js
// Releasing features with Firebase Remote Config · local teaching model
// Each reader has a stable number from 1 to 100. Test a fresh install with the old toolbar as its default. Apply fetched changes at the next launch.
const preview = (share, number, step) => {
  const picked = number <= share,
    available = step !== 'Offline'
  return {
    'In rollout': picked ? 'Yes' : 'No',
    Fetched: !available ? 'Unavailable' : picked ? 'New toolbar' : 'Old toolbar',
    Visible: available && picked && step === 'Next launch' ? 'New toolbar' : 'Old toolbar',
  }
}

const result = preview(
  10, // Rollout (0–100 %)
  7, // Reader number (1–100)
  'Next launch', // Update (Next launch / Just fetched / Offline)
)
console.table(result)
```

**Apply** · Each reader has a stable number from 1 to 100. Test a fresh install with the old toolbar as its default. Apply fetched changes at the next launch. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#releasing-features-with-firebase-remote-config) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/releasing-features-with-firebase-remote-config) · [↑ Contents](#contents)

## Analytics events in Firebase

<!-- entry: analytics-events-in-firebase -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firebase-analytics with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node analytics-events-in-firebase.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-analytics
```

**File** · `analytics-events-in-firebase.mjs`

```js
// Analytics events in Firebase · local teaching model
// Record a single bookmark attempt with repeated taps. The app allows only one save at a time. All results stay here.
const preview = (taps, result, enabled) => ({
  save_tapped: enabled ? taps : 0,
  bookmark_saved: enabled && result === 'Success' ? 1 : 0,
  save_failed: enabled && result === 'Failed' ? 1 : 0,
  Collection: enabled ? 'Test events only' : 'Off',
})

const result = preview(
  2, // Taps (1–5)
  'Success', // Request (Success / Pending / Failed)
  true, // Collection enabled
)
console.table(result)
```

**Apply** · Record a single bookmark attempt with repeated taps. The app allows only one save at a time. All results stay here. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#analytics-events-in-firebase) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/analytics-events-in-firebase) · [↑ Contents](#contents)

## Reading Firebase Crashlytics reports

<!-- entry: reading-firebase-crashlytics-reports -->

**Setup** · Save this standalone example in a scratch folder with Node.js. The model uses fictional inputs and does not run the external skill. To use firebase-crashlytics with a compatible agent, inspect the linked revision first. The commented command uses the skills CLI and needs Node.js 22.20 or later.

```sh
# Save the Code sample first, then run it locally
node reading-firebase-crashlytics-reports.mjs

# Optional after reviewing the linked skill and its scripts
# npx skills add https://github.com/firebase/agent-skills/tree/0cda37b501bfe644b95e821bbf872de4f6efe820/skills/firebase-crashlytics
```

**File** · `reading-firebase-crashlytics-reports.mjs`

```js
// Reading Firebase Crashlytics reports · local teaching model
// Start with 1,000 active users in a single release. Change how many users saw a crash and how often each one saw it.
const preview = (users, repeats) => ({
  Crashes: users * repeats,
  'Users affected': users,
  'Crash-free users': ((1000 - users) / 10).toFixed(1) + '%',
  Repeats: users * (repeats - 1),
})

const result = preview(
  10, // Affected users (0–100)
  1, // Crashes per affected user (1–10)
)
console.table(result)
```

**Apply** · Start with 1,000 active users in a single release. Change how many users saw a crash and how often each one saw it. Try the same decision with an example from your project and record what changed.

[Lesson](../guides/field-deployment.md#reading-firebase-crashlytics-reports) · [Full prompt](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-firebase-crashlytics-reports) · [↑ Contents](#contents)
