// Deterministic local examples. The standalone samples use the same inputs and functions.
export const tools = {
  'feature-brainstorming': {
    title: 'Feature brainstorming',
    group: 'From idea to plan',
    fields: [
      {
        label: 'Need',
        kind: 'choice',
        choices: ['Same browser', 'Several devices'],
        initial: 'Same browser',
      },
      { label: 'Days available', kind: 'range', min: 1, max: 8, initial: 3, step: 1, suffix: '' },
    ],
    run: (need, days) => {
      const sync = need === 'Several devices'
      const effort = sync ? 5 : 1
      return {
        Idea: sync ? 'Account-based sync' : 'Save a local position',
        Estimate: effort + ' days',
        'Time remaining': days - effort + ' days',
        Experiment:
          days < effort
            ? 'Prototype the handoff first'
            : sync
              ? 'Reopen on a second phone'
              : 'Reopen the tab',
      }
    },
  },
  'stress-test-a-product-idea': {
    title: 'Stress-test a product idea',
    group: 'From idea to plan',
    fields: [
      {
        label: 'Invites',
        kind: 'choice',
        choices: ['Undecided', 'Owner only', 'All editors'],
        initial: 'Undecided',
      },
      {
        label: 'Leaving the team',
        kind: 'choice',
        choices: ['Undecided', 'Remove access', 'Transfer files first'],
        initial: 'Undecided',
      },
    ],
    run: (invites, exit) => ({
      Resolved: Number(invites !== 'Undecided') + Number(exit !== 'Undecided') + ' of 2',
      'Next question':
        invites === 'Undecided'
          ? 'Who can invite someone?'
          : exit === 'Undecided'
            ? 'What happens to files when a member leaves?'
            : 'How will a member know what changed?',
      Policy: invites + ' · ' + exit,
    }),
  },
  'technical-research-notes': {
    title: 'Technical research notes',
    group: 'From idea to plan',
    fields: [
      {
        label: 'Docs',
        kind: 'choice',
        choices: ['Same version', 'Other version'],
        initial: 'Same version',
      },
      {
        label: 'Fixture',
        kind: 'choice',
        choices: ['Not tested', 'Passed', 'Failed'],
        initial: 'Not tested',
      },
    ],
    run: (docs, test) => ({
      Reference: docs,
      Observation: test,
      Next:
        test === 'Failed'
          ? 'Record the failing file'
          : test === 'Not tested'
            ? 'Run the small import'
            : docs === 'Other version'
              ? 'Check the matching release notes'
              : 'Document the verified case',
    }),
  },
  'feature-specifications': {
    title: 'Feature specifications',
    group: 'From idea to plan',
    fields: [
      {
        label: 'Scope',
        kind: 'choice',
        choices: ['Visible orders', 'All orders'],
        initial: 'Visible orders',
      },
      { label: 'Filter matches nothing', kind: 'flag', initial: false },
      { label: 'Include header', kind: 'flag', initial: true },
    ],
    run: (scope, none, header) => {
      const rows = scope === 'All orders' ? 12 : none ? 0 : 3
      return {
        Requirement:
          'Export ' + scope.toLowerCase() + (header ? ' with' : ' without') + ' a header.',
        Orders: rows,
        'File lines': rows + Number(header),
        'Empty result': rows ? 'Has orders' : header ? 'Header only' : 'Empty file',
      }
    },
  },
  'breaking-a-spec-into-tickets': {
    title: 'Breaking a spec into tickets',
    group: 'From idea to plan',
    fields: [
      { label: 'Basic download ready', kind: 'flag', initial: false },
      { label: 'Include saved preferences', kind: 'flag', initial: true },
      { label: 'Help article written', kind: 'flag', initial: false },
    ],
    run: (basic, prefs, docs) => {
      const next = [
        !basic && 'Download',
        basic && prefs && 'Preferences',
        basic && !docs && 'Help article',
      ].filter(Boolean)
      return {
        'In scope': 2 + Number(prefs),
        'Ready to work on': next.join(' · ') || 'Nothing left',
        'Blocked by download': basic ? 0 : Number(prefs) + Number(!docs),
      }
    },
  },
  'implementation-planning': {
    title: 'Implementation planning',
    group: 'From idea to plan',
    fields: [
      { label: 'Step', kind: 'range', min: 1, max: 3, initial: 1, step: 1, suffix: '' },
      { label: 'Remember the choice', kind: 'flag', initial: true },
    ],
    run: (step, save) => {
      const steps = [
        ['fixtures.json', 'Add two categories', 'Check fixture loads'],
        ['filter.js', 'Select matching entries', 'Run filter tests'],
        [
          'Search.jsx',
          save ? 'Wire controls and save choice' : 'Wire controls',
          'Try both categories',
        ],
      ]
      const [file, task, test] = steps[step - 1]
      return {
        File: file,
        Action: task,
        Check: test,
        'Final check': save ? 'Reload and confirm selection' : 'Clear and show all',
      }
    },
  },
  'working-through-a-plan': {
    title: 'Working through a plan',
    group: 'From idea to plan',
    fields: [
      { label: 'Current step', kind: 'range', min: 1, max: 5, initial: 3, step: 1, suffix: '' },
      {
        label: 'Latest check',
        kind: 'choice',
        choices: ['Passed', 'Failed', 'Waiting'],
        initial: 'Passed',
      },
    ],
    run: (step, check) => {
      const done = step - 1 + Number(check === 'Passed')
      return {
        Verified: done + ' of 5',
        Remaining: 5 - done,
        Next:
          done === 5
            ? 'Review the completed change'
            : check === 'Failed'
              ? 'Investigate step ' + step
              : check === 'Waiting'
                ? 'Run check ' + step
                : 'Start step ' + (step + 1),
      }
    },
  },
  'domain-modelling': {
    title: 'Domain modelling',
    group: 'Code structure and maintenance',
    fields: [
      { label: 'Active loans', kind: 'range', min: 0, max: 3, initial: 2, step: 1, suffix: '' },
      { label: 'Readers waiting', kind: 'range', min: 0, max: 4, initial: 1, step: 1, suffix: '' },
    ],
    run: (loans, waiting) => {
      const onShelf = 3 - loans
      const reserved = Math.min(onShelf, waiting)
      return {
        'On shelf': onShelf,
        'Held for readers': reserved,
        'Free to borrow': onShelf - reserved,
        'Still waiting': waiting - reserved,
      }
    },
  },
  'designing-module-boundaries': {
    title: 'Designing module boundaries',
    group: 'Code structure and maintenance',
    fields: [
      {
        label: 'Pages using quotes',
        kind: 'range',
        min: 2,
        max: 12,
        initial: 5,
        step: 1,
        suffix: '',
      },
      {
        label: 'Boundary',
        kind: 'choice',
        choices: ['Shared module', 'Each page'],
        initial: 'Each page',
      },
    ],
    run: (pages, style) => {
      const shared = style === 'Shared module'
      return {
        'Carrier integrations': shared ? 1 : pages,
        'Page call': shared ? 'getQuote(cart)' : 'lookup + adjust + round',
        'Places to change provider': shared ? 1 : pages,
      }
    },
  },
  'architecture-improvement-review': {
    title: 'Architecture improvement review',
    group: 'Code structure and maintenance',
    fields: [
      { label: 'Callers migrated', kind: 'range', min: 0, max: 8, initial: 4, step: 1, suffix: '' },
      {
        label: 'Rule changes per year',
        kind: 'range',
        min: 1,
        max: 12,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    run: (moved, changes) => {
      const sites = 8 - moved + Number(moved > 0)
      return {
        'Legacy checks': 8 - moved,
        'Rule locations': sites,
        'Estimated edits per year': sites * changes,
        'Edits avoided': (8 - sites) * changes,
      }
    },
  },
  'simplifying-existing-code': {
    title: 'Simplifying existing code',
    group: 'Code structure and maintenance',
    fields: [
      { label: 'Basket', kind: 'range', min: 40, max: 60, initial: 50, step: 1, suffix: '' },
      { label: 'Member', kind: 'flag', initial: true },
      {
        label: 'Rewrite',
        kind: 'choice',
        choices: ['At least 50', 'Over 50'],
        initial: 'At least 50',
      },
    ],
    run: (amount, member, rule) => {
      const old = member && amount >= 50 ? amount * 10 : 0
      const revised =
        !member || amount < 50 || (amount === 50 && rule === 'Over 50') ? 0 : amount * 10
      return {
        'Original discount': old + ' cents',
        'New discount': revised + ' cents',
        Comparison: old === revised ? 'Same result' : 'Changed behaviour',
      }
    },
  },
  'dependency-upgrade-planning': {
    title: 'Dependency upgrade planning',
    group: 'Code structure and maintenance',
    fields: [
      {
        label: 'Target',
        kind: 'choice',
        choices: ['Version 3', 'Version 2'],
        initial: 'Version 3',
      },
      { label: 'Chart support', kind: 'choice', choices: ['Only 2', '2 and 3'], initial: 'Only 2' },
      {
        label: 'Theme support',
        kind: 'choice',
        choices: ['2 and 3', 'Only 3'],
        initial: '2 and 3',
      },
    ],
    run: (target, chart, theme) => {
      const n = target.slice(-1)
      const blockers = [!chart.includes(n) && 'Charts', !theme.includes(n) && 'Theme'].filter(
        Boolean,
      )
      return {
        Target: target,
        Incompatible: blockers.join(' · ') || 'None',
        Next: blockers.length ? 'Find compatible packages' : 'Try a clean build and tests',
      }
    },
  },
  'advanced-typescript-types': {
    title: 'Advanced TypeScript types',
    group: 'Code structure and maintenance',
    fields: [
      { label: 'State', kind: 'choice', choices: ['Ready', 'Loading', 'Failed'], initial: 'Ready' },
      { label: 'Requested field', kind: 'choice', choices: ['rows', 'message'], initial: 'rows' },
    ],
    run: (state, field) => {
      const value =
        state === 'Ready'
          ? { state, rows: 12 }
          : state === 'Failed'
            ? { state, message: 'Offline' }
            : { state }
      return {
        Shape: JSON.stringify(value),
        'Field available': Object.hasOwn(value, field) ? 'Yes' : 'No',
        Read: value[field] ?? 'Handle this state first',
      }
    },
  },
  'project-instructions-with-agentsmd': {
    title: 'Project instructions with AGENTS.md',
    group: 'Working with coding assistants',
    fields: [
      { label: 'Directory', kind: 'choice', choices: ['Web', 'API', 'Root'], initial: 'Web' },
      { label: 'Local notes available', kind: 'flag', initial: true },
    ],
    run: (folder, local) => ({
      Guide:
        folder === 'Root' || !local
          ? 'AGENTS.md'
          : 'AGENTS.md + ' + folder.toLowerCase() + '/AGENTS.md',
      'Shared check': 'npm run build',
      'Focused check':
        !local || folder === 'Root'
          ? 'Consult project test guide'
          : folder === 'Web'
            ? 'npm run test:web'
            : 'npm run test:api',
      'Local notes': local ? 'Available' : 'Missing',
    }),
  },
  'writing-instructions-for-coding-agents': {
    title: 'Writing instructions for coding agents',
    group: 'Working with coding assistants',
    fields: [
      { label: 'Area', kind: 'choice', choices: ['Checkout', 'Search'], initial: 'Checkout' },
      { label: 'Name a test case', kind: 'flag', initial: true },
      { label: 'Include expected outcome', kind: 'flag', initial: false },
    ],
    run: (area, test, outcome) => {
      const form = area === 'Checkout'
      return {
        Scope: area,
        Action: test
          ? form
            ? 'Submit an invalid postcode.'
            : 'Search for an unknown item.'
          : 'Check this page.',
        Evidence: outcome
          ? form
            ? 'Entered values stay visible.'
            : 'Show a clear empty state.'
          : 'Unspecified',
        'Ready to try': test && outcome ? 'Yes' : 'Clarify this note',
      }
    },
  },
  'coding-session-handoff': {
    title: 'Coding session handoff',
    group: 'Working with coding assistants',
    fields: [
      {
        label: 'Last result',
        kind: 'choice',
        choices: ['Newline failed', 'All passed', 'Not tested'],
        initial: 'Newline failed',
      },
      { label: 'Changes committed', kind: 'flag', initial: false },
    ],
    run: (result, saved) => ({
      'Changed file': 'src/csv.js',
      Work: saved ? 'See the shared commit' : 'Local working tree only',
      Evidence: result,
      Next:
        result === 'Newline failed'
          ? 'Reproduce fixtures/newline.csv'
          : result === 'Not tested'
            ? 'Run the parser suite'
            : saved
              ? 'Review the commit'
              : 'Review the local diff',
    }),
  },
  'coding-session-retrospective': {
    title: 'Coding session retrospective',
    group: 'Working with coding assistants',
    fields: [
      { label: 'Repeats before', kind: 'range', min: 0, max: 10, initial: 5, step: 1, suffix: '' },
      { label: 'Repeats after', kind: 'range', min: 0, max: 10, initial: 2, step: 1, suffix: '' },
    ],
    run: (before, after) => ({
      'Earlier time lost': before * 4 + ' min',
      'Later time lost': after * 4 + ' min',
      'Minutes recovered': (before - after) * 4,
      Followup:
        after < before
          ? 'Repeat the experiment'
          : after === before
            ? 'Look for another cause'
            : 'Check what changed',
    }),
  },
  'parallel-work-with-git-worktrees': {
    title: 'Parallel work with Git worktrees',
    group: 'Branches and code reviews',
    fields: [
      { label: 'Second branch', kind: 'choice', choices: ['hotfix', 'search'], initial: 'hotfix' },
      {
        label: 'Second port',
        kind: 'range',
        min: 5173,
        max: 5176,
        initial: 5173,
        step: 1,
        suffix: '',
      },
    ],
    run: (branch, port) => ({
      Branch: branch === 'search' ? 'Already checked out' : 'Available',
      Server: port === 5173 ? 'Port in use' : 'Port ' + port,
      Next:
        branch === 'search'
          ? 'Choose another branch'
          : port === 5173
            ? 'Choose another port'
            : 'Prepare the second folder',
    }),
  },
  'writing-clear-git-commits': {
    title: 'Writing clear Git commits',
    group: 'Branches and code reviews',
    fields: [
      {
        label: 'Change',
        kind: 'choice',
        choices: ['Timeout fix', 'Cart feature', 'Cart tests'],
        initial: 'Timeout fix',
      },
      { label: 'Include unrelated docs', kind: 'flag', initial: true },
    ],
    run: (change, extra) => {
      const subject = {
        'Timeout fix': 'fix(cart): retain items after a timeout',
        'Cart feature': 'feat(cart): let shoppers save a basket',
        'Cart tests': 'test(cart): cover empty baskets',
      }[change]
      return {
        Subject: subject,
        'Topics staged': extra ? 2 : 1,
        Review: extra ? 'Separate the documentation' : 'Review the focused patch',
      }
    },
  },
  'pull-request-descriptions': {
    title: 'Pull request descriptions',
    group: 'Branches and code reviews',
    fields: [
      {
        label: 'Branch',
        kind: 'choice',
        choices: ['Dialog fix', 'Filter change'],
        initial: 'Dialog fix',
      },
      {
        label: 'Browser check',
        kind: 'choice',
        choices: ['Not run', 'Passed', 'Failed'],
        initial: 'Not run',
      },
      { label: 'Screenshot available', kind: 'flag', initial: false },
    ],
    run: (branch, check, image) => {
      const dialog = branch === 'Dialog fix'
      return {
        Title: dialog
          ? 'Return focus after closing the dialog'
          : 'Keep the selected filter on reload',
        Review: dialog ? 'Close with Escape and inspect focus' : 'Set a filter and refresh',
        Testing: 'Browser check · ' + check,
        Attachment: image ? 'Screenshot attached' : 'No screenshot',
      }
    },
  },
  'requesting-a-code-review': {
    title: 'Requesting a code review',
    group: 'Branches and code reviews',
    fields: [
      {
        label: 'Risk',
        kind: 'choice',
        choices: ['Money rounding', 'Keyboard focus'],
        initial: 'Money rounding',
      },
      { label: 'Revision range included', kind: 'flag', initial: true },
      { label: 'Checks included', kind: 'flag', initial: false },
    ],
    run: (risk, range, tests) => ({
      Question:
        risk === 'Money rounding'
          ? 'Do two discounts round the same way?'
          : 'Where does focus go after closing?',
      Compare: range ? 'base…feature' : 'Missing branch range',
      Verification: tests ? 'Linked test result' : 'Add the latest test result',
      Prepared: range && tests ? 'Ready for review' : 'Add context',
    }),
  },
  'handling-code-review-feedback': {
    title: 'Handling code review feedback',
    group: 'Branches and code reviews',
    fields: [
      {
        label: 'Old records',
        kind: 'choice',
        choices: ['Still supported', 'Retired', 'Unknown'],
        initial: 'Still supported',
      },
      {
        label: 'Without fallback',
        kind: 'choice',
        choices: ['Record fails', 'Record opens', 'Not tested'],
        initial: 'Record fails',
      },
    ],
    run: (policy, test) => {
      const status =
        policy === 'Unknown'
          ? 'Clarify support policy'
          : test === 'Not tested'
            ? 'Run a fixture'
            : test === 'Record fails' && policy === 'Still supported'
              ? 'Keep support and share the failure'
              : 'Review remaining callers'
      return { Policy: policy, Evidence: test, Recommendation: status }
    },
  },
  'finishing-a-development-branch': {
    title: 'Finishing a development branch',
    group: 'Branches and code reviews',
    fields: [
      {
        label: 'Checks',
        kind: 'choice',
        choices: ['Passed', 'Failed', 'Unverified'],
        initial: 'Passed',
      },
      { label: 'Pending local edits', kind: 'flag', initial: false },
      {
        label: 'Destination',
        kind: 'choice',
        choices: ['Pull request', 'Local integration', 'Keep for later'],
        initial: 'Pull request',
      },
    ],
    run: (checks, edits, action) => ({
      Checks: checks,
      'Working tree': edits ? 'Uncommitted work' : 'Clean',
      Target: action,
      Next: edits
        ? 'Review and preserve edits'
        : checks !== 'Passed'
          ? 'Resolve outstanding checks'
          : action === 'Pull request'
            ? 'Prepare the review'
            : action === 'Keep for later'
              ? 'Record the branch and next step'
              : 'Test against the target branch',
    }),
  },
  'before-and-after-pr-screenshots': {
    title: 'Before and after PR screenshots',
    group: 'Branches and code reviews',
    fields: [
      { label: 'New width', kind: 'choice', choices: ['390 px', '768 px'], initial: '390 px' },
      { label: 'Theme', kind: 'choice', choices: ['Dark', 'Light'], initial: 'Dark' },
      { label: 'Sample data', kind: 'flag', initial: true },
    ],
    run: (width, theme, safe) => {
      const mismatch = [width !== '390 px' && 'width', theme !== 'Dark' && 'theme'].filter(Boolean)
      return {
        Original: '390 px · Dark',
        After: width + ' · ' + theme,
        Reshoot: mismatch.join(' and ') || 'Views match',
        Sharing: safe ? 'Review sample image' : 'Replace private data first',
      }
    },
  },
  'issue-triage': {
    title: 'Issue triage',
    group: 'Branches and code reviews',
    fields: [
      {
        label: 'Report',
        kind: 'choice',
        choices: ['Bug', 'Feature', 'Confirmed duplicate'],
        initial: 'Bug',
      },
      { label: 'Clear example', kind: 'flag', initial: true },
      { label: 'Impact', kind: 'choice', choices: ['Minor', 'Blocks work'], initial: 'Minor' },
    ],
    run: (type, example, impact) => ({
      Label: type,
      Impact: impact,
      Evidence: example ? 'Example attached' : 'Details missing',
      Next:
        type === 'Confirmed duplicate'
          ? 'Link the earlier issue'
          : !example
            ? 'Request a concrete example'
            : type === 'Feature'
              ? 'Review with product'
              : impact === 'Blocks work'
                ? 'Escalate for investigation'
                : 'Schedule a bug review',
    }),
  },
  'writing-a-project-readme': {
    title: 'Writing a project README',
    group: 'Project documentation',
    fields: [
      { label: 'Project', kind: 'choice', choices: ['Web app', 'Python CLI'], initial: 'Web app' },
      { label: 'Prerequisites listed', kind: 'flag', initial: true },
      { label: 'Expected result shown', kind: 'flag', initial: false },
    ],
    run: (project, requirements, result) => {
      const web = project === 'Web app'
      return {
        Prerequisites: requirements
          ? web
            ? 'Node.js and npm'
            : 'Python with pip'
          : 'Add required versions',
        Example: web ? 'npm run dev' : 'python -m reports --help',
        Success: result
          ? web
            ? 'Welcome page appears'
            : 'Usage text appears'
          : 'Describe expected output',
        Gaps: Number(!requirements) + Number(!result),
      }
    },
  },
  'co-writing-documentation': {
    title: 'Co-writing documentation',
    group: 'Project documentation',
    fields: [
      {
        label: 'Audience',
        kind: 'choice',
        choices: ['New contributor', 'Support staff'],
        initial: 'New contributor',
      },
      {
        label: 'Reader test',
        kind: 'choice',
        choices: ['Blocked', 'Finished', 'Not tried'],
        initial: 'Blocked',
      },
      { label: 'Open questions', kind: 'range', min: 0, max: 5, initial: 2, step: 1, suffix: '' },
    ],
    run: (audience, test, open) => ({
      Goal: audience === 'New contributor' ? 'Run the first test' : 'Find a sample order',
      'Reader test': test,
      Unresolved: open,
      Next:
        test === 'Blocked'
          ? 'Rewrite the first unclear step'
          : test === 'Not tried'
            ? 'Arrange a fresh reading'
            : open
              ? 'Resolve remaining questions'
              : 'Review for publication',
    }),
  },
  'excalidraw-system-diagrams': {
    title: 'Excalidraw system diagrams',
    group: 'Project documentation',
    fields: [
      {
        label: 'Receipt route',
        kind: 'choice',
        choices: ['Through queue', 'Direct'],
        initial: 'Through queue',
      },
      { label: 'Show storage', kind: 'flag', initial: true },
    ],
    run: (route, store) => {
      const queue = route === 'Through queue'
      return {
        Path: queue ? 'Shop → API → Queue → Mail' : 'Shop → API → Mail',
        Storage: store ? 'API → Orders' : 'Hidden at this level',
        Shapes: 3 + Number(queue) + Number(store),
        Arrows: 2 + Number(queue) + Number(store),
      }
    },
  },
  'architecture-decision-records': {
    title: 'Architecture decision records',
    group: 'Project documentation',
    fields: [
      { label: 'Approach', kind: 'choice', choices: ['Queue', 'Direct'], initial: 'Queue' },
      {
        label: 'Status',
        kind: 'choice',
        choices: ['Proposed', 'Accepted', 'Superseded'],
        initial: 'Proposed',
      },
    ],
    run: (choice, status) => ({
      Status: status,
      Choice: choice === 'Queue' ? 'Send receipts in the background' : 'Send during checkout',
      Consequence:
        choice === 'Queue' ? 'Monitor lag and retry failures' : 'Checkout waits for mail',
      Next:
        status === 'Proposed'
          ? 'Collect feedback'
          : status === 'Accepted'
            ? 'Link implementation'
            : 'Link the replacement record',
    }),
  },
  'changelog-generation': {
    title: 'Changelog generation',
    group: 'Project documentation',
    fields: [
      { label: 'Include PDF export', kind: 'flag', initial: true },
      { label: 'Fix missing title', kind: 'flag', initial: true },
      { label: 'Rename setting', kind: 'flag', initial: false },
    ],
    run: (add, fix, rename) => {
      const changes = [
        add && 'Added PDF export',
        fix && 'Fixed blank titles',
        rename && 'Changed page setting',
      ].filter(Boolean)
      return {
        Entries: changes.length,
        Summary: changes.join(' · ') || 'No user-facing changes',
        Upgrade: rename ? 'Rename pageSize to rowsPerPage' : 'No migration in this sample',
      }
    },
  },
  'monorepo-workspaces': {
    title: 'Monorepo workspaces',
    group: 'Build tools and scripts',
    fields: [
      {
        label: 'Edited package',
        kind: 'choice',
        choices: ['UI', 'Store', 'Admin'],
        initial: 'Admin',
      },
      { label: 'Build settings changed', kind: 'flag', initial: false },
    ],
    run: (edited, config) => {
      const jobs = config || edited === 'UI' ? ['UI', 'Store', 'Admin'] : [edited]
      return {
        Changed: edited,
        Checks: jobs.join(' → '),
        'Tasks to run': jobs.length,
        Skipped: 3 - jobs.length,
      }
    },
  },
  'turborepo-build-caching': {
    title: 'Turborepo build caching',
    group: 'Build tools and scripts',
    fields: [
      { label: 'Source edited', kind: 'flag', initial: false },
      {
        label: 'Channel',
        kind: 'choice',
        choices: ['Production', 'Preview'],
        initial: 'Production',
      },
      { label: 'Channel in cache key', kind: 'flag', initial: false },
    ],
    run: (edited, channel, tracked) => {
      const changed = channel === 'Production'
      const hit = !edited && !(changed && tracked)
      return {
        'Cache key': tracked ? 'Source + channel' : 'Source only',
        Status: hit ? 'Hit' : 'Miss',
        Output: hit ? 'Preview' : channel,
        Check: hit && changed ? 'Stale result' : 'Matches request',
      }
    },
  },
  'python-environments-with-uv': {
    title: 'Python environments with uv',
    group: 'Build tools and scripts',
    fields: [
      {
        label: 'Required package',
        kind: 'choice',
        choices: ['Version 2', 'Version 1'],
        initial: 'Version 2',
      },
      {
        label: 'Locked package',
        kind: 'choice',
        choices: ['Version 1', 'Version 2'],
        initial: 'Version 1',
      },
      {
        label: 'Environment',
        kind: 'choice',
        choices: ['Empty', 'Version 1', 'Version 2'],
        initial: 'Empty',
      },
    ],
    run: (required, lock, env) => ({
      Required: required,
      Locked: lock,
      Installed: env,
      Next:
        required !== lock
          ? 'Review a lockfile update'
          : env !== lock
            ? 'Sync the environment'
            : 'Run the project checks',
    }),
  },
  'packaging-a-python-project': {
    title: 'Packaging a Python project',
    group: 'Build tools and scripts',
    fields: [
      { label: 'Include module', kind: 'flag', initial: true },
      { label: 'Include locale file', kind: 'flag', initial: false },
      {
        label: 'Test location',
        kind: 'choice',
        choices: ['Clean environment', 'Source folder'],
        initial: 'Clean environment',
      },
    ],
    run: (module, locale, place) => {
      const local = place === 'Source folder'
      return {
        'Archive files': Number(module) + Number(locale) + ' of 2',
        Import: local || module ? 'Works' : 'Missing module',
        Formatter:
          !local && !module ? 'Cannot import' : local || locale ? 'Loads locale' : 'Locale missing',
        Confidence: local ? 'Source can hide missing files' : 'Tests packaged files',
      }
    },
  },
  'type-safe-python-interfaces': {
    title: 'Type-safe Python interfaces',
    group: 'Build tools and scripts',
    fields: [
      {
        label: 'Destination',
        kind: 'choice',
        choices: ['File', 'Buffer', 'Read only'],
        initial: 'File',
      },
      { label: 'Value', kind: 'choice', choices: ['Text', 'Missing', 'Number'], initial: 'Text' },
    ],
    run: (dest, value) => {
      const writer = dest !== 'Read only'
      const valid = value === 'Text'
      return {
        'Write method': writer ? 'Available' : 'Missing',
        'Text value': valid ? 'Valid' : value === 'Missing' ? 'Handle None' : 'Expected a string',
        Decision: writer && valid ? 'Call write' : 'Resolve the mismatch',
      }
    },
  },
  'profiling-python-performance': {
    title: 'Profiling Python performance',
    group: 'Build tools and scripts',
    fields: [
      { label: 'Optimize', kind: 'choice', choices: ['Parsing', 'Reading'], initial: 'Parsing' },
      { label: 'Speed multiplier', kind: 'range', min: 1, max: 8, initial: 2, step: 1, suffix: '' },
    ],
    run: (task, factor) => {
      const affected = task === 'Parsing' ? 8 : 2
      const seconds = 10 - affected + affected / factor
      return {
        Original: '10 s',
        'New time': seconds.toFixed(2) + ' s',
        Saved: (10 - seconds).toFixed(2) + ' s',
        'Overall speed': (10 / seconds).toFixed(2) + '×',
      }
    },
  },
  'reliable-bash-scripts': {
    title: 'Reliable Bash scripts',
    group: 'Build tools and scripts',
    fields: [
      {
        label: 'Input',
        kind: 'choice',
        choices: ['April sales.csv', 'report.csv', 'Missing'],
        initial: 'April sales.csv',
      },
      { label: 'Quote the variable', kind: 'flag', initial: false },
    ],
    run: (input, quote) => {
      const missing = input === 'Missing'
      const args = missing ? [] : quote ? [input] : input.split(' ')
      return {
        Arguments: args.length,
        Received: args.join(' · ') || 'No input',
        Action: missing
          ? 'Stop with a useful message'
          : args.length === 1
            ? 'Read one file'
            : 'Quote the path',
      }
    },
  },
  'shellcheck-configuration': {
    title: 'ShellCheck configuration',
    group: 'Build tools and scripts',
    fields: [
      { label: 'Shell', kind: 'choice', choices: ['POSIX sh', 'Bash'], initial: 'POSIX sh' },
      { label: 'Array syntax', kind: 'flag', initial: true },
      { label: 'Unquoted path', kind: 'flag', initial: true },
    ],
    run: (shell, array, unquoted) => {
      const issues = [
        shell === 'POSIX sh' && array && 'Array syntax',
        unquoted && 'Unquoted path',
      ].filter(Boolean)
      return {
        Target: shell,
        Warnings: issues.length,
        Review: issues.join(' · ') || 'Both sample checks pass',
      }
    },
  },
  'finding-redis-documentation-with-mcp': {
    title: 'Finding Redis documentation with MCP',
    group: 'Development environments',
    fields: [
      {
        label: 'Goal',
        kind: 'choice',
        choices: ['Set a lifetime', 'Read time left', 'Cancel expiry'],
        initial: 'Set a lifetime',
      },
      {
        label: 'Result',
        kind: 'choice',
        choices: ['Syntax', 'Example', 'Overview'],
        initial: 'Syntax',
      },
    ],
    run: (goal, section) => {
      const cmd = {
        'Set a lifetime': 'EXPIRE',
        'Read time left': 'TTL',
        'Cancel expiry': 'PERSIST',
      }[goal]
      const sample = { EXPIRE: 'EXPIRE draft 60', TTL: 'TTL draft', PERSIST: 'PERSIST draft' }[cmd]
      return {
        Page: '/commands/' + cmd.toLowerCase() + '/',
        Section: section,
        Excerpt:
          section === 'Example'
            ? sample
            : section === 'Syntax'
              ? cmd + ' key' + (cmd === 'EXPIRE' ? ' seconds' : '')
              : goal,
      }
    },
  },
  'adding-swift-packages-in-xcode': {
    title: 'Adding Swift packages in Xcode',
    group: 'Development environments',
    fields: [
      { label: 'Importing target', kind: 'choice', choices: ['App', 'Tests'], initial: 'App' },
      {
        label: 'Product linked to',
        kind: 'choice',
        choices: ['Tests', 'App', 'Both'],
        initial: 'Tests',
      },
      { label: 'Resolved', kind: 'flag', initial: true },
    ],
    run: (target, linked, resolved) => {
      const attached = linked === target || linked === 'Both'
      return {
        Target: target,
        Product: attached ? 'Linked' : 'Missing link',
        Next: !resolved
          ? 'Resolve package'
          : !attached
            ? 'Link product to ' + target
            : 'Build the ' + target + ' target',
      }
    },
  },
}
