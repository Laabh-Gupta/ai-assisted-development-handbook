import './figures.css'

// Each row shows a value and a proportional length. A common scale lets the
// reader compare the two cases without mistaking unlike units for one measure.
const pair = (name, labels, pairOfValues, maximum = 0) =>
  function Comparison({ values, report }) {
    const numbers = pairOfValues(values, report).map((v) => Number.parseFloat(v))
    const high = Math.max(maximum, ...numbers, 1)
    return (
      <div className="fig-plot">
        <span>{name}</span>
        {labels.map((label, i) => (
          <div key={label}>
            <div className="fig-row">
              <span>{label}</span>
              <b>{numbers[i]}</b>
            </div>
            <div className="fig-track">
              <i style={{ width: (numbers[i] / high) * 100 + '%' }} />
            </div>
          </div>
        ))}
      </div>
    )
  }

export default {
  'routing-a-message-by-intent': pair(
    'Confidence · 100',
    ['Tracking', 'Returns', 'Minimum'],
    (_, r) => [r.Tracking, r.Returns, r.Threshold],
    100,
  ),
  'redis-connection-reuse-and-pipelining': pair(
    'Network wait · ms',
    ['One by one', 'Batched'],
    (_, r) => [r.Serial, r.Batched],
  ),
  'monitoring-redis-health': pair(
    'Lookups out of 1,000',
    ['Cache hits', 'Cache misses'],
    (v, r) => [v[0], r.Misses],
    1000,
  ),
  'neon-database-branches': pair(
    'Orders in each branch',
    ['Parent', 'Preview'],
    (_, r) => [r.Parent, r['Preview now']],
    55,
  ),
  'modelling-cloud-firestore-documents': pair(
    'Comment bodies',
    ['Stored', 'Transferred'],
    (_, r) => [r['Total comments'], r['Bodies transferred']],
  ),
  'analytics-events-in-firebase': pair(
    'Recorded events',
    ['Taps', 'Completed saves', 'Failures'],
    (_, r) => [r.save_tapped, r.bookmark_saved, r.save_failed],
    5,
  ),
  'reading-firebase-crashlytics-reports': pair(
    'Crashes by occurrence',
    ['First per user', 'Repeat crashes'],
    (_, r) => [r['Users affected'], r.Repeats],
  ),
  'releasing-features-with-firebase-remote-config': pair(
    'Rollout positions · 1 to 100',
    ['Included through', 'Reader number'],
    (v) => v.slice(0, 2),
    100,
  ),
  'stripe-dashboard-extensions': ({ report }) => (
    <div className="fig-dialog">
      <span className="fig-muted">Dashboard · {report.Context}</span>
      <strong>Delivery details</strong>
      <span className="fig-quote">{report.Panel}</span>
    </div>
  ),
  'stripe-sandbox-testing': ({ report }) => (
    <div className="fig-page">
      <strong>{report.Test}</strong>
      <div className="fig-row">
        Products<span>{report.Catalogue}</span>
      </div>
      <div className="fig-row">
        Webhook<span>{report.Events}</span>
      </div>
    </div>
  ),
  'planning-a-stripe-checkout': ({ values: [order], report }) => (
    <div className="fig-page">
      <strong>Drawing club · {order}</strong>
      <div className="fig-row">
        Confirmation<span>{report.Status}</span>
      </div>
      <div className="fig-row">
        Next step<span>{report.Action}</span>
      </div>
    </div>
  ),
  'choosing-a-redis-data-type': ({ values: [collection], report }) => (
    <div className="fig-dialog">
      <strong>{collection}</strong>
      {report.Stored.split(' → ').map((name, index) => (
        <div className="fig-row" key={index}>
          <b>{index + 1}</b>
          <span>{name}</span>
        </div>
      ))}
    </div>
  ),
  'firebase-sign-in-state': ({ report }) => (
    <div className="fig-dialog">
      <span className="fig-muted">Reading room</span>
      <strong>{report.Screen}</strong>
      <span className="fig-quote">
        {report.Bookmarks === 'Use matching cache'
          ? 'Saved · Field notes'
          : report.Bookmarks === 'Keep hidden'
            ? 'Bookmarks hidden'
            : 'Loading bookmarks…'}
      </span>
    </div>
  ),
  'react-native-list-performance': pair('Rows in memory', ['In view', 'Rendered'], (_, r) => [
    r['Visible rows'],
    r['Rendered rows'],
  ]),
  'page-performance-budgets': pair('Transfer size · KB', ['Target', 'Page'], (_, r) => [
    450,
    r.Transferred,
  ]),
  'swiftdata-persistence': pair('Drafts', ['In editor before action', 'On disk'], (_, r) => [
    r['Before operation'],
    r['On disk'],
  ]),
  'cqrs-read-and-write-models': pair('Orders', ['Confirmed', 'Visible'], (_, r) => [
    r.Confirmed,
    r.Visible,
  ]),
  'go-worker-pools': pair('Jobs', ['Running in wave 1', 'Waiting'], (_, r) => [
    r['First wave'],
    r.Waiting,
  ]),
  'rust-async-backpressure': pair('Events', ['Buffered', 'Waiting', 'Rejected'], (_, r) => [
    r.Buffered,
    r.Waiting,
    r.Rejected,
  ]),
  'python-asyncio-concurrency': pair('Runtime · ms', ['Serial', 'Concurrent'], (_, r) => [
    r.Serial,
    r['Estimated time'],
  ]),
  'postgres-connection-planning': pair('Connection pool', ['Available', 'Requested'], (_, r) => [
    85,
    r.Requested,
  ]),
  'sql-query-plan-review': pair('Rows', ['Visited', 'Returned'], (_, r) => [r.Visited, r.Returned]),
  'data-quality-checks': pair(
    'Batch of 100',
    ['Published', 'Need review'],
    (_, r) => [r.Published, r.Review],
    100,
  ),
  'dbt-data-transformations': pair('Row count', ['Joined', 'Reported'], (_, r) => [
    r['Joined rows'],
    r.Reported,
  ]),
  'spark-partition-tuning': pair(
    'Share of data · %',
    ['Average', 'Largest'],
    (_, r) => [r.Average, r['Largest slice']],
    100,
  ),
  'embedding-and-chunk-design': pair('Tokens', ['Original', 'With overlap'], (_, r) => [
    2400,
    r['Tokens to encode'],
  ]),
  'hybrid-search': pair(
    'Search score · 100',
    ['Error E14', 'Payment help'],
    (_, r) => [r['Error E14'], r['Payment help']],
    100,
  ),
  'vector-index-tuning': pair('Search time · ms', ['Budget', 'Run time'], (v, r) => [
    v[1],
    r['Run time'],
  ]),
  'llm-answer-evaluation': pair(
    'Answers out of 20',
    ['Required', 'Passed'],
    (_, r) => [18, r.Passed],
    20,
  ),
  'training-dataset-curation': pair(
    'Threads',
    ['Training', 'Evaluation', 'Excluded'],
    (_, r) => [r.Training, r.Evaluation, r.Excluded],
    200,
  ),
  'model-evaluation-harness': pair(
    'Answers out of 30',
    ['Baseline', 'Candidate'],
    (_, r) => [25, r.Total],
    30,
  ),
  'coding-session-retrospective': pair('Time lost · min', ['Earlier', 'Later'], (_, r) => [
    r['Earlier time lost'],
    r['Later time lost'],
  ]),
  'profiling-python-performance': pair('Runtime · seconds', ['Before', 'After'], (_, r) => [
    10,
    r['New time'],
  ]),
  'architecture-improvement-review': pair(
    'Places to edit',
    ['Before', 'After'],
    (_, r) => [8, r['Rule locations']],
    8,
  ),
  'multi-stage-docker-builds': pair(
    'Image size · MB',
    ['Single stage', 'Selected build'],
    (v, r) => [360 + v[1], r['Runtime image']],
  ),
  'reliable-end-to-end-tests': pair('Time · ms', ['Until confirmation', 'Test waited'], (_, r) => [
    r.Delay,
    r['Time waited'],
  ]),
  'service-reliability-targets': pair('Failed requests', ['Allowed', 'Observed'], (v, r) => [
    r['Allowed failures'],
    v[1],
  ]),
  'service-mesh-observability': pair('Trace · ms', ['Checkout', 'Inventory', 'Billing'], (_, r) => [
    20,
    70,
    r['Billing total'],
  ]),
  'incident-response-runbooks': pair('Delivery backlog', ['Previous', 'Current'], (v) => v),
  'blameless-postmortems': pair('Response time · min', ['Detection', 'Recovery'], (v) =>
    v.slice(0, 2),
  ),
}
