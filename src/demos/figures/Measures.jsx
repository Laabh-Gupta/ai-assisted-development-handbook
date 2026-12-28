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
