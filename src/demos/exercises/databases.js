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
}
