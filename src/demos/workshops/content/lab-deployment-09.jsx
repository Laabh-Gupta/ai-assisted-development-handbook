// Infrastructure changes · One independent export per handbook lesson.
export const example1 = (v) => ({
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

export const example2 = (n) => ({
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

export const example3 = (what) => {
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

export const example4 = (r, changed) => ({
  title: r === 'Q' && !changed ? 'Review matches recorded inputs' : 'Make and review a fresh plan',
  table: [
    ['Field', 'Reviewed', 'Current'],
    ['Revision', 'Q', r],
    ['State serial', 7, changed ? 8 : 7],
  ],
  code: 'terraform show reviewed.plan',
  note: 'This is an identity check in an example review process. Matching fields alone do not grant approval or detect every external change.',
})

export const example5 = (x) => {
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

export const example6 = (mapped) => ({
  title: mapped ? 'Address change recorded' : 'Unrelated addresses detected',
  before: 'module.web',
  after: 'module.site',
  code: mapped ? 'moved {\n  from = module.web\n  to   = module.site\n}' : 'No declared move',
  note: mapped
    ? 'The model assumes identical contents and compatible addresses. Inspect the actual plan before accepting the refactor.'
    : 'Without a mapping the plan may propose removals and additions. Stop and review the identity change.',
})

export const example7 = (done) => ({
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

export const example8 = (mode) => {
  const ref = mode === 'Resource reference'
  return {
    title: ref ? 'Network dependency visible' : 'No dependency inferred from literal',
    tree: ref ? 'Network → Service\nDashboard' : 'Network\nService\nDashboard',
    code: ref ? 'network_id = example_network.primary.id' : 'network_id = "net-42"',
    note: 'The resource names are illustrative. A hardcoded value can also become stale if the network changes.',
  }
}
