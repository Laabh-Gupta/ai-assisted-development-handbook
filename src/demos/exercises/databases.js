// Deterministic local examples. The standalone samples use the same inputs and functions.
export const databases = {
  'postgresql-table-design': {
    title: 'PostgreSQL table design',
    group: 'Postgres and query planning',
    fields: [
      { label: 'Student', kind: 'choice', choices: ['Sam', 'Tara', 'Unknown'], initial: 'Sam' },
      { label: 'Course', kind: 'choice', choices: ['Design', 'Writing'], initial: 'Design' },
    ],
    run: (student, course) => ({
      Decision:
        student === 'Unknown'
          ? 'Foreign key missing'
          : student === 'Sam' && course === 'Design'
            ? 'Duplicate enrolment'
            : 'Accept enrolment',
      Key: student + ' / ' + course,
      Constraint: 'UNIQUE (student_id, course_id)',
    }),
  },
  'postgres-connection-planning': {
    title: 'Postgres connection planning',
    group: 'Postgres and query planning',
    fields: [
      { label: 'Replicas', kind: 'range', min: 1, max: 20, initial: 8, step: 1, suffix: '' },
      {
        label: 'Pool per replica',
        kind: 'range',
        min: 1,
        max: 20,
        initial: 12,
        step: 1,
        suffix: '',
      },
    ],
    run: (replicas, pool) => ({
      Requested: replicas * pool,
      Headroom: 85 - replicas * pool,
      'Maximum per replica': Math.floor(85 / replicas),
    }),
  },
  'sql-query-plan-review': {
    title: 'SQL query plan review',
    group: 'Postgres and query planning',
    fields: [
      {
        label: 'Table rows',
        kind: 'range',
        min: 100,
        max: 10000,
        initial: 5000,
        step: 100,
        suffix: '',
      },
      {
        label: 'Plan',
        kind: 'choice',
        choices: ['Full scan', 'Selective lookup'],
        initial: 'Full scan',
      },
    ],
    run: (rows, plan) => {
      const read = plan === 'Full scan' ? rows : 30
      return { Visited: read, Returned: 25, Discarded: read - 25, Plan: plan }
    },
  },
  'postgresql-change-review': {
    title: 'PostgreSQL change review',
    group: 'Postgres and query planning',
    fields: [
      { label: 'Restrict to project A', kind: 'flag', initial: true },
      { label: 'Only inactive', kind: 'flag', initial: false },
    ],
    run: (scoped, inactive) => {
      const rows = [
        ['A1', true],
        ['A2', false],
        ['B1', false],
      ]
      const ids = rows
        .filter(([id, active]) => (!scoped || id.startsWith('A')) && (!inactive || !active))
        .map((r) => r[0])
      return {
        Matches: ids.join(', '),
        Expected: 'A2',
        Review: ids.length === 1 ? 'Correct scope' : 'Extra rows included',
      }
    },
  },
  'supabase-row-policies': {
    title: 'Supabase row policies',
    group: 'Postgres and query planning',
    fields: [
      { label: 'Session', kind: 'choice', choices: ['Ada', 'Jo', 'Visitor'], initial: 'Ada' },
      { label: 'Draft owner', kind: 'choice', choices: ['Ada', 'Jo'], initial: 'Ada' },
      { label: 'Change owner', kind: 'flag', initial: false },
    ],
    run: (session, owner, transfer) => ({
      Read: session === owner ? 'Visible' : 'Hidden',
      Edit: session === owner && !transfer ? 'Permitted' : 'Denied',
      Owner: owner,
    }),
  },
  'upstash-redis-over-http': {
    title: 'Upstash Redis over HTTP',
    group: 'Postgres and query planning',
    fields: [
      { label: 'Key age', kind: 'range', min: 0, max: 120, initial: 35, step: 5, suffix: 's' },
      { label: 'Cache reachable', kind: 'flag', initial: true },
    ],
    run: (age, available) => ({
      Read: available && age < 60 ? 'Cached events' : 'Original service',
      State: !available ? 'Unavailable' : age >= 60 ? 'Expired' : 'Fresh',
      'Seconds left': available ? Math.max(0, 60 - age) : 0,
    }),
  },
  'sql-dependency-analysis': {
    title: 'SQL dependency analysis',
    group: 'Changes and dependencies',
    fields: [
      {
        label: 'Field',
        kind: 'choice',
        choices: ['region_id', 'amount', 'notes'],
        initial: 'region_id',
      },
      { label: 'Follow indirect links', kind: 'flag', initial: true },
    ],
    run: (field, deep) => {
      const affected = {
        region_id: ['Sales view', 'Weekly report', 'Export'],
        amount: ['Totals view', 'Finance export'],
        notes: ['Order editor'],
      }[field]
      return {
        Affected: affected.slice(0, deep ? affected.length : 1).join(' → '),
        Unexamined: deep ? 0 : affected.length - 1,
        Field: field,
      }
    },
  },
  'database-migration-planning': {
    title: 'Database migration planning',
    group: 'Changes and dependencies',
    fields: [
      {
        label: 'Rows migrated',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 80,
        step: 10,
        suffix: '%',
      },
      { label: 'Old readers', kind: 'range', min: 0, max: 5, initial: 2, step: 1, suffix: '' },
      { label: 'Values checked', kind: 'flag', initial: false },
    ],
    run: (percent, old, checked) => ({
      Next:
        percent < 100
          ? 'Finish backfill'
          : !checked
            ? 'Compare values'
            : old
              ? 'Wait for older readers'
              : 'Review cleanup and rollback',
      Remaining: 100 - percent + '%',
      Readers: old,
      Parity: checked ? 'Checked' : 'Pending',
    }),
  },
  'airflow-task-dependencies': {
    title: 'Airflow task dependencies',
    group: 'Pipelines and data quality',
    fields: [
      { label: 'Sales loaded', kind: 'flag', initial: true },
      { label: 'Rates loaded', kind: 'flag', initial: false },
      { label: 'Same date', kind: 'flag', initial: true },
    ],
    run: (sales, rates, same) => ({
      Join: sales && rates && same ? 'Ready' : 'Waiting',
      Missing:
        [!sales && 'Sales', !rates && 'Rates', !same && 'Matching dates']
          .filter(Boolean)
          .join(', ') || 'None',
    }),
  },
  'dbt-data-transformations': {
    title: 'dbt data transformations',
    group: 'Pipelines and data quality',
    fields: [
      { label: 'Orders', kind: 'range', min: 1, max: 12, initial: 4, step: 1, suffix: '' },
      { label: 'Lines per order', kind: 'range', min: 1, max: 6, initial: 3, step: 1, suffix: '' },
      { label: 'Count', kind: 'choice', choices: ['Orders', 'Lines'], initial: 'Orders' },
    ],
    run: (orders, lines, grain) => ({
      Reported: grain === 'Orders' ? orders : orders * lines,
      'Joined rows': orders * lines,
      Unit: grain === 'Orders' ? 'Distinct order IDs' : 'Individual items',
    }),
  },
  'data-quality-checks': {
    title: 'Data quality checks',
    group: 'Pipelines and data quality',
    fields: [
      { label: 'Blank IDs', kind: 'range', min: 0, max: 15, initial: 3, step: 1, suffix: '' },
      { label: 'Repeated IDs', kind: 'range', min: 0, max: 15, initial: 2, step: 1, suffix: '' },
      {
        label: 'Policy',
        kind: 'choice',
        choices: ['Quarantine', 'Block batch'],
        initial: 'Quarantine',
      },
    ],
    run: (blank, repeat, policy) => {
      const bad = blank + repeat
      return {
        Published: bad && policy === 'Block batch' ? 0 : 100 - bad,
        Review: bad,
        Reason: blank + ' blank, ' + repeat + ' duplicate',
      }
    },
  },
  'spark-partition-tuning': {
    title: 'Spark partition tuning',
    group: 'Pipelines and data quality',
    fields: [
      {
        label: 'Hot account share',
        kind: 'range',
        min: 10,
        max: 90,
        initial: 65,
        step: 5,
        suffix: '%',
      },
      { label: 'Hot partitions', kind: 'range', min: 1, max: 8, initial: 1, step: 1, suffix: '' },
    ],
    run: (share, parts) => {
      const peak = (100 - share) / 8 + share / parts
      return {
        'Largest slice': peak.toFixed(1) + '%',
        Average: '12.5%',
        Skew: (peak / 12.5).toFixed(1) + '× average',
      }
    },
  },
  'choosing-a-redis-data-type': {
    title: 'Choosing a Redis data type',
    group: 'Redis data and operations',
    fields: [
      {
        label: 'Collection',
        kind: 'choice',
        choices: ['Unique members', 'Arrival list', 'Leaderboard'],
        initial: 'Unique members',
      },
      { label: 'Last visitor', kind: 'choice', choices: ['Ari', 'Bo'], initial: 'Ari' },
      { label: 'Last score', kind: 'range', min: 1, max: 20, initial: 12, step: 1, suffix: '' },
    ],
    run: (kind, name, score) => {
      const visits = [
        ['Ari', 8],
        ['Cam', 10],
        [name, score],
      ]
      const board = Object.entries(Object.fromEntries(visits)).sort((a, b) => b[1] - a[1])
      const entries =
        kind === 'Arrival list'
          ? visits.map((x) => x[0])
          : kind === 'Unique members'
            ? [...new Set(visits.map((x) => x[0]))]
            : board.map(([runner, n]) => runner + ' ' + n)
      return { Latest: name + ' · ' + score, Entries: entries.length, Stored: entries.join(' → ') }
    },
  },
  'redis-connection-reuse-and-pipelining': {
    title: 'Redis connection reuse and pipelining',
    group: 'Redis data and operations',
    fields: [
      {
        label: 'Commands per batch',
        kind: 'range',
        min: 1,
        max: 24,
        initial: 8,
        step: 1,
        suffix: '',
      },
      { label: 'Round trip', kind: 'range', min: 1, max: 30, initial: 5, step: 1, suffix: 'ms' },
    ],
    run: (size, rtt) => {
      const waits = Math.ceil(24 / size)
      return {
        'Network waits': waits,
        Serial: 24 * rtt + ' ms',
        Batched: waits * rtt + ' ms',
        Saved: (24 - waits) * rtt + ' ms',
      }
    },
  },
  'redis-cluster-key-placement': {
    title: 'Redis Cluster key placement',
    group: 'Redis data and operations',
    fields: [
      {
        label: 'Tag scope',
        kind: 'choice',
        choices: ['Basket', 'Store', 'No tag'],
        initial: 'Basket',
      },
      {
        label: 'Second basket',
        kind: 'choice',
        choices: ['Same basket', 'Other basket'],
        initial: 'Same basket',
      },
    ],
    run: (scope, other) => {
      const id = other === 'Same basket' ? 7 : 8
      const tag = (n) =>
        scope === 'Basket'
          ? '{basket-' + n + '}'
          : scope === 'Store'
            ? '{shop}:basket-' + n
            : 'basket-' + n
      return {
        Items: tag(7) + ':items',
        Coupon: tag(id) + ':coupon',
        Placement:
          scope === 'Store'
            ? 'All store traffic in one slot'
            : scope === 'Basket' && id === 7
              ? 'Same slot guaranteed'
              : 'Check actual slots',
      }
    },
  },
  'redis-search-field-types': {
    title: 'Redis Search field types',
    group: 'Redis data and operations',
    fields: [
      { label: 'Material', kind: 'choice', choices: ['Linen', 'Cotton'], initial: 'Linen' },
      { label: 'Category', kind: 'choice', choices: ['All', 'Shirts', 'Bags'], initial: 'All' },
      { label: 'Maximum price', kind: 'range', min: 10, max: 60, initial: 40, step: 5, suffix: '' },
    ],
    run: (word, category, price) => {
      const items = [
        ['Linen shirt', 'Shirts', 35],
        ['Cotton shirt', 'Shirts', 22],
        ['Linen bag', 'Bags', 45],
      ]
      const found = items.filter(
        ([name, tag, value]) =>
          name.split(' ').includes(word) &&
          (category === 'All' || category === tag) &&
          value <= price,
      )
      return {
        Filter: word + ' · ' + category + ' · ≤ ' + price,
        Matches: found.length,
        Products: found.map(([name]) => name).join(' · ') || 'No product meets all filters',
      }
    },
  },
  'monitoring-redis-health': {
    title: 'Monitoring Redis health',
    group: 'Redis data and operations',
    fields: [
      { label: 'Hits', kind: 'range', min: 0, max: 1000, initial: 880, step: 10, suffix: '' },
      { label: 'Evictions', kind: 'range', min: 0, max: 150, initial: 20, step: 5, suffix: '' },
    ],
    run: (hits, removed) => ({
      'Hit rate': (hits / 10).toFixed(1) + '%',
      Misses: 1000 - hits,
      Evictions: removed,
      Next: removed
        ? 'Check memory and eviction policy'
        : hits < 700
          ? 'Inspect frequent misses'
          : 'Compare latency with baseline',
    }),
  },
  'neon-database-branches': {
    title: 'Neon database branches',
    group: 'Neon branches and live data',
    fields: [
      { label: 'Test orders', kind: 'range', min: 0, max: 25, initial: 6, step: 1, suffix: '' },
      {
        label: 'Preview action',
        kind: 'choice',
        choices: ['Keep edits', 'Reset preview'],
        initial: 'Keep edits',
      },
    ],
    run: (count, action) => ({
      Parent: 30,
      'Before reset': 30 + count,
      'Preview now': action === 'Keep edits' ? 30 + count : 30,
      'Preview edits retained': action === 'Keep edits' ? count : 0,
    }),
  },
  'branched-object-storage': {
    title: 'Branched object storage',
    group: 'Neon branches and live data',
    fields: [
      { label: 'Catalogue', kind: 'choice', choices: ['Preview', 'Parent'], initial: 'Preview' },
      { label: 'Storage', kind: 'choice', choices: ['Parent', 'Preview'], initial: 'Parent' },
      { label: 'Preview upload', kind: 'choice', choices: ['Green', 'Orange'], initial: 'Green' },
    ],
    run: (catalogue, storage, colour) => {
      const image = (branch) => (branch === 'Preview' ? colour : 'Blue')
      return {
        Expected: image(catalogue),
        Shown: image(storage),
        'Preview file': colour,
        Check: catalogue === storage ? 'Correct branch' : 'Storage mismatch',
      }
    },
  },
  'live-sql-query-updates': {
    title: 'Live SQL query updates',
    group: 'Neon branches and live data',
    fields: [
      {
        label: 'Change',
        kind: 'choice',
        choices: ['Complete task', 'Edit comment', 'Add task'],
        initial: 'Complete task',
      },
      {
        label: 'Subscription',
        kind: 'choice',
        choices: ['Connected', 'Offline', 'Reconnected'],
        initial: 'Connected',
      },
    ],
    run: (change, link) => {
      const now = 4 + (change === 'Complete task' ? -1 : change === 'Add task' ? 1 : 0)
      return {
        'Open in database': now,
        'On screen': link === 'Offline' ? 4 : now,
        Source:
          link === 'Offline'
            ? 'Last known value'
            : link === 'Reconnected'
              ? 'Fresh snapshot'
              : 'Live result',
      }
    },
  },
  'setting-up-prisma-orm': {
    title: 'Setting up Prisma ORM',
    group: 'Working with Prisma',
    fields: [
      { label: 'Test database connected', kind: 'flag', initial: true },
      { label: 'Venue in schema', kind: 'flag', initial: true },
      { label: 'Client up to date', kind: 'flag', initial: false },
    ],
    run: (connected, schema, client) => ({
      Connection: connected ? 'Test database' : 'Unavailable',
      Schema: schema ? 'Venue present' : 'Venue missing',
      Client: client ? 'Current' : 'Stale',
      Next: !connected
        ? 'Check configuration'
        : !schema
          ? 'Review the existing table'
          : !client
            ? 'Regenerate the client'
            : 'Try one read',
    }),
  },
  'connecting-to-prisma-postgres': {
    title: 'Connecting to Prisma Postgres',
    group: 'Working with Prisma',
    fields: [
      {
        label: 'Available database',
        kind: 'choice',
        choices: ['Existing', 'Not provisioned'],
        initial: 'Existing',
      },
      {
        label: 'Setting',
        kind: 'choice',
        choices: ['Unset', 'Development', 'Production'],
        initial: 'Unset',
      },
    ],
    run: (db, setting) => ({
      Database: db,
      Connection: setting,
      Next:
        setting === 'Production'
          ? 'Stop and select development'
          : db === 'Not provisioned'
            ? 'Confirm provisioning requirements'
            : setting === 'Unset'
              ? 'Configure a development connection'
              : 'Verify a read-only query',
    }),
  },
  'prisma-cli-workflow': {
    title: 'Prisma CLI workflow',
    group: 'Working with Prisma',
    fields: [
      {
        label: 'Goal',
        kind: 'choice',
        choices: ['Check schema', 'Refresh client', 'Apply migrations'],
        initial: 'Check schema',
      },
      {
        label: 'Environment',
        kind: 'choice',
        choices: ['Development', 'Release'],
        initial: 'Development',
      },
    ],
    run: (goal, env) => {
      const migrate = goal === 'Apply migrations'
      return {
        Context: env,
        Command:
          goal === 'Check schema'
            ? 'prisma validate'
            : goal === 'Refresh client'
              ? 'prisma generate'
              : env === 'Release'
                ? 'prisma migrate deploy'
                : 'prisma migrate dev',
        'Database changes': migrate ? 'Possible · review first' : 'None expected',
        Review: migrate ? 'Check migrations and target' : 'Check local schema location',
      }
    },
  },
  'filtering-with-prisma-client': {
    title: 'Filtering with Prisma Client',
    group: 'Working with Prisma',
    fields: [
      {
        label: 'Visibility',
        kind: 'choice',
        choices: ['Published', 'My drafts', 'All my posts'],
        initial: 'Published',
      },
      { label: 'Sort', kind: 'choice', choices: ['Newest', 'Oldest'], initial: 'Newest' },
      { label: 'Limit', kind: 'range', min: 1, max: 3, initial: 2, step: 1, suffix: '' },
    ],
    run: (filter, sort, limit) => {
      const posts = [
        [1, 'Mist', true],
        [2, 'Bridge', false],
        [3, 'River', true],
      ]
      const rows = posts
        .filter(([, , live]) => filter === 'All my posts' || live === (filter === 'Published'))
        .sort(([a], [b]) => (sort === 'Newest' ? b - a : a - b))
      return {
        Matched: rows.length,
        Order: sort,
        Limit: limit,
        Titles: rows
          .slice(0, limit)
          .map((r) => r[1])
          .join(' · '),
      }
    },
  },
  'modelling-cloud-firestore-documents': {
    title: 'Modelling Cloud Firestore documents',
    group: 'Firebase data modelling',
    fields: [
      { label: 'Comments', kind: 'range', min: 10, max: 500, initial: 120, step: 10, suffix: '' },
      {
        label: 'Storage',
        kind: 'choice',
        choices: ['Embedded', 'Subcollection'],
        initial: 'Embedded',
      },
      { label: 'View', kind: 'choice', choices: ['Summary', 'First ten'], initial: 'Summary' },
    ],
    run: (count, storage, view) => {
      const loaded = storage === 'Embedded' ? count : view === 'Summary' ? 0 : 10
      return {
        'Total comments': count,
        View: view,
        'Bodies transferred': loaded,
        Deferred: count - loaded,
      }
    },
  },
  'cloud-firestore-access-rules': {
    title: 'Cloud Firestore access rules',
    group: 'Firebase data modelling',
    fields: [
      { label: 'Caller', kind: 'choice', choices: ['Ana', 'Mo', 'Signed out'], initial: 'Ana' },
      { label: 'Operation', kind: 'choice', choices: ['Update', 'Read'], initial: 'Update' },
      { label: 'Proposed owner', kind: 'choice', choices: ['Mo', 'Ana'], initial: 'Mo' },
    ],
    run: (user, op, owner) => {
      const read = op === 'Read'
      const allowed = user === 'Ana' && (read || owner === 'Ana')
      return {
        Caller: user,
        Operation: op,
        Decision: allowed ? 'Allow' : 'Deny',
        Reason:
          user !== 'Ana'
            ? 'Caller is not the owner'
            : read
              ? 'Read own note'
              : owner === 'Ana'
                ? 'Ownership preserved'
                : 'Owner change blocked',
      }
    },
  },
  'firebase-sql-connect-operations': {
    title: 'Firebase SQL Connect operations',
    group: 'Firebase data modelling',
    fields: [
      { label: 'Operation', kind: 'choice', choices: ['Enroll', 'Browse'], initial: 'Enroll' },
      { label: 'Signed in', kind: 'flag', initial: true },
      { label: 'Seats', kind: 'range', min: 0, max: 5, initial: 2, step: 1, suffix: '' },
    ],
    run: (op, auth, seats) => {
      const write = op === 'Enroll',
        accept = write && auth && seats > 0
      return {
        Kind: write ? 'Mutation' : 'Query',
        Result: !write ? 'List courses' : !auth ? 'Sign in first' : !seats ? 'Full' : 'Enrolled',
        'Seats left': seats - Number(accept),
      }
    },
  },
}
