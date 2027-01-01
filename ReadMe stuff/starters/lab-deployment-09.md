[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# Infrastructure changes

## Contents

[Initialising a Terraform working directory](#initialising-a-terraform-working-directory) · [Separating configuration validation from planning](#separating-configuration-validation-from-planning) · [Interpreting a replacement in a plan](#interpreting-a-replacement-in-a-plan) · [Reviewing a saved infrastructure plan](#reviewing-a-saved-infrastructure-plan) · [Selecting stable resource addresses](#selecting-stable-resource-addresses) · [Refactoring a resource with a moved block](#refactoring-a-resource-with-a-moved-block) · [Understanding infrastructure state locks](#understanding-infrastructure-state-locks) · [Reading implicit infrastructure dependencies](#reading-implicit-infrastructure-dependencies)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Initialising a Terraform working directory

<!-- entry: initialising-a-terraform-working-directory -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node initialising-a-terraform-working-directory.mjs
```

**File** · `initialising-a-terraform-working-directory.mjs`

```js
// Initialising a Terraform working directory
const preview = (v) => ({
  title:
    v === 'Fresh checkout'
      ? 'Local setup missing'
      : v === 'Validation setup'
        ? 'Ready for isolated validation'
        : 'Workspace initialised',
  check: [
    ['Provider and module setup', v !== 'Fresh checkout'],
    ['Project backend configured', v === 'Backend configured'],
  ],
  code: v === 'Validation setup' ? 'terraform init -backend=false' : 'terraform init',
  note: 'This diagram assumes trusted dependencies were available and setup succeeded. Initialisation by itself does not establish that a proposed change is safe.',
})

const result = preview(
  "Fresh checkout", // Local state · Fresh checkout / Validation setup / Backend configured
)
console.log(result)
```

**Apply** · Compare the initial state with a backend-free check and a fully configured workspace. Review module and provider sources and use terraform init in the intended directory. Use backend-free initialisation for an appropriate isolated syntax check and configure a real backend separately.

[Lesson](../guides/lab-deployment.md#initialising-a-terraform-working-directory) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/initialising-a-terraform-working-directory) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/initialising-a-terraform-working-directory/SKILL.md) · [↑ Contents](#contents)

## Separating configuration validation from planning

<!-- entry: separating-configuration-validation-from-planning -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-configuration-validation-from-planning.mjs
```

**File** · `separating-configuration-validation-from-planning.mjs`

```js
// Separating configuration validation from planning
const preview = (n) => ({
  title:
    n === 2 ? 'No count difference' : n > 2 ? 'Add ' + (n - 2) + ' workers' : 'Review one removal',
  table: [
    ['Check', 'What it reports'],
    ['Validate', 'Valid structure'],
    ['Current state', 2],
    ['Desired count', n],
  ],
  code: 'terraform validate\nterraform plan',
  note: 'This simplified plan assumes otherwise identical resources. Review actual provider details and the exact target before any action.',
})

const result = preview(
  3, // Requested workers · 1–5
)
console.log(result)
```

**Apply** · Change the desired worker count and compare validation with the proposed changes. Run validation after setup and then inspect a plan for the intended workspace and variable inputs. Stop on unexpected replacement or removal.

[Lesson](../guides/lab-deployment.md#separating-configuration-validation-from-planning) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-configuration-validation-from-planning) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-configuration-validation-from-planning/SKILL.md) · [↑ Contents](#contents)

## Interpreting a replacement in a plan

<!-- entry: interpreting-a-replacement-in-a-plan -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node interpreting-a-replacement-in-a-plan.mjs
```

**File** · `interpreting-a-replacement-in-a-plan.mjs`

```js
// Interpreting a replacement in a plan
const preview = (what) => {
  const replace = what === 'Region'
  return {
    title: replace ? 'Replacement requires review' : 'In-place update',
    trail: replace
      ? ['Worker A', 'Replacement proposed', 'New identity B']
      : ['Worker A', 'Edit label', 'Worker A'],
    metrics: { 'New resources': Number(replace), 'Retired resources': Number(replace) },
    note: 'This fictional provider treats region as immutable. Real replacement behaviour and ordering must be read from the generated plan.',
  }
}

const result = preview(
  "Label", // Change · Label / Region
)
console.log(result)
```

**Apply** · Select a label edit or a region edit and compare the proposed action sequence. Read the proposed action, the attribute causing it and the ordering in the plan. Review recovery, capacity and continuity before approving a replacement.

[Lesson](../guides/lab-deployment.md#interpreting-a-replacement-in-a-plan) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-a-replacement-in-a-plan) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-a-replacement-in-a-plan/SKILL.md) · [↑ Contents](#contents)

## Reviewing a saved infrastructure plan

<!-- entry: reviewing-a-saved-infrastructure-plan -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reviewing-a-saved-infrastructure-plan.mjs
```

**File** · `reviewing-a-saved-infrastructure-plan.mjs`

```js
// Reviewing a saved infrastructure plan
const preview = (r, changed) => ({
  title: r === 'Q' && !changed ? 'Review matches recorded inputs' : 'Make and review a fresh plan',
  table: [
    ['Field', 'Reviewed', 'Current'],
    ['Revision', 'Q', r],
    ['State serial', 7, changed ? 8 : 7],
  ],
  code: 'terraform show reviewed.plan',
  note: 'This is an identity check in an example review process. Matching fields alone do not grant approval or detect every external change.',
})

const result = preview(
  "Q", // Current revision · Q / R
  false, // State advanced
)
console.log(result)
```

**Apply** · Change the selected revision and the state generation to inspect whether the review is still current. Record the workspace, revision and plan identity. Protect saved plans as sensitive files and require a fresh plan and review when the inputs, state or intended scope change.

[Lesson](../guides/lab-deployment.md#reviewing-a-saved-infrastructure-plan) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reviewing-a-saved-infrastructure-plan) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reviewing-a-saved-infrastructure-plan/SKILL.md) · [↑ Contents](#contents)

## Selecting stable resource addresses

<!-- entry: selecting-stable-resource-addresses -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node selecting-stable-resource-addresses.mjs
```

**File** · `selecting-stable-resource-addresses.mjs`

```js
// Selecting stable resource addresses
const preview = (x) => {
  const key = x === 'Stable key'
  return {
    title: key ? 'Surviving addresses stay stable' : 'Both remaining indexes shift',
    table: [
      ['Queue', 'Before', 'After'],
      ['red', key ? 'red' : '0', 'Removed'],
      ['green', key ? 'green' : '1', key ? 'green' : '0'],
      ['blue', key ? 'blue' : '2', key ? 'blue' : '1'],
    ],
    code: key ? 'for_each = toset(var.queue_names)' : 'count = length(var.queue_names)',
    note: 'This model tracks resource addresses. The exact operations for changed attributes depend on the provider and resource type.',
  }
}

const result = preview(
  "List index", // Addressing · List index / Stable key
)
console.log(result)
```

**Apply** · Switch between numeric positions and stable keys. Follow the green queue through the edit. Choose for_each with known stable keys for independently named resources. Review a migration plan before changing the addressing scheme of existing resources.

[Lesson](../guides/lab-deployment.md#selecting-stable-resource-addresses) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/selecting-stable-resource-addresses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/selecting-stable-resource-addresses/SKILL.md) · [↑ Contents](#contents)

## Refactoring a resource with a moved block

<!-- entry: refactoring-a-resource-with-a-moved-block -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node refactoring-a-resource-with-a-moved-block.mjs
```

**File** · `refactoring-a-resource-with-a-moved-block.mjs`

```js
// Refactoring a resource with a moved block
const preview = (mapped) => ({
  title: mapped ? 'Address change recorded' : 'Unrelated addresses detected',
  before: 'module.web',
  after: 'module.site',
  code: mapped ? 'moved {\n  from = module.web\n  to   = module.site\n}' : 'No declared move',
  note: mapped
    ? 'The model assumes identical contents and compatible addresses. Inspect the actual plan before accepting the refactor.'
    : 'Without a mapping the plan may propose removals and additions. Stop and review the identity change.',
})

const result = preview(
  false, // Declare move
)
console.log(result)
```

**Apply** · Add the address mapping and compare how the rename is interpreted. Record the previous and new addresses in a moved block where supported. Verify that the plan shows the expected move and no unintended create or destroy operations.

[Lesson](../guides/lab-deployment.md#refactoring-a-resource-with-a-moved-block) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/refactoring-a-resource-with-a-moved-block) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/refactoring-a-resource-with-a-moved-block/SKILL.md) · [↑ Contents](#contents)

## Understanding infrastructure state locks

<!-- entry: understanding-infrastructure-state-locks -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node understanding-infrastructure-state-locks.mjs
```

**File** · `understanding-infrastructure-state-locks.mjs`

```js
// Understanding infrastructure state locks
const preview = (done) => ({
  title: done ? 'B can request the lock' : 'B waits for A',
  log: [
    'A acquires lock at state 5',
    ...(done
      ? ['A saves state 6 and releases', 'B reads state 6']
      : ['B sees the current owner', 'No second write']),
  ],
  metrics: { Owner: done ? 'Available' : 'A', 'Stored version': done ? 6 : 5 },
  note: 'This assumes a backend with working lock support. Check the owner and workspace instead of disabling concurrency protection.',
})

const result = preview(
  false, // Writer A finished
)
console.log(result)
```

**Apply** · Release the first writer in the model and see when the second writer can acquire the lock. Use a backend with appropriate locking and preserve lock ownership. Wait for an active operation or investigate a stale owner with the team before recovery.

[Lesson](../guides/lab-deployment.md#understanding-infrastructure-state-locks) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/understanding-infrastructure-state-locks) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/understanding-infrastructure-state-locks/SKILL.md) · [↑ Contents](#contents)

## Reading implicit infrastructure dependencies

<!-- entry: reading-implicit-infrastructure-dependencies -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-implicit-infrastructure-dependencies.mjs
```

**File** · `reading-implicit-infrastructure-dependencies.mjs`

```js
// Reading implicit infrastructure dependencies
const preview = (mode) => {
  const ref = mode === 'Resource reference'
  return {
    title: ref ? 'Network dependency visible' : 'No dependency inferred from literal',
    tree: ref ? 'Network → Service\nDashboard' : 'Network\nService\nDashboard',
    code: ref ? 'network_id = example_network.primary.id' : 'network_id = "net-42"',
    note: 'The resource names are illustrative. A hardcoded value can also become stale if the network changes.',
  }
}

const result = preview(
  "Literal ID", // Network value · Literal ID / Resource reference
)
console.log(result)
```

**Apply** · Switch between a reference and a copied ID and examine which dependency edge is visible. Pass resource attributes by reference when supported. Use explicit dependency declarations only for genuine relationships that cannot be expressed through data flow.

[Lesson](../guides/lab-deployment.md#reading-implicit-infrastructure-dependencies) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-implicit-infrastructure-dependencies) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-implicit-infrastructure-dependencies/SKILL.md) · [↑ Contents](#contents)
