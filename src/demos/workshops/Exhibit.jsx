// All exhibit values are text, numbers or arrays from the current local exercise.
// Keep text equivalents next to each diagram, including when colours change.
function Table({ data }) {
  const [header, ...rows] = data
  return (
    <div className="ex-table">
      <table>
        <thead>
          <tr>
            {header.map((cell, i) => (
              <th scope="col" key={i}>
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((value, j) => (
                <td key={j}>{String(value)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
function Scale({ data, total, unit = '' }) {
  const items = Array.isArray(data) ? data : Object.entries(data)
  const high = Math.max(1, total || 0, ...items.map(([, n]) => Math.abs(n)))
  return (
    <div className="ex-bars">
      {items.map(([name, n], i) => (
        <div key={i}>
          <span>
            {name}
            <b>
              {n}
              {unit}
            </b>
          </span>
          <span className="ex-track">
            <i style={{ width: (100 * Math.abs(n)) / high + '%' }} />
          </span>
        </div>
      ))}
    </div>
  )
}
function Pieces({ items, unit = '' }) {
  const parts = Array.isArray(items) ? items : Object.entries(items)
  const total = parts.reduce((a, [, n]) => a + Number(n), 0)
  return (
    <div className="ex-slices">
      <div aria-hidden="true">
        {parts.map(([, n], i) => (
          <i key={i} style={{ width: (total > 0 ? (n * 100) / total : 0) + '%' }} />
        ))}
      </div>
      <ul>
        {parts.map(([label, value], i) => (
          <li key={i}>
            <i />
            {label}{' '}
            <b>
              {value}
              {unit}
            </b>
          </li>
        ))}
      </ul>
    </div>
  )
}
function Trace({ points }) {
  const high = Math.max(...points, 1),
    low = Math.min(...points, 0),
    y = (n) => 72 - ((n - low) / (high - low)) * 64
  const xs = points.map((_, i) => 6 + (i * 276) / Math.max(1, points.length - 1))
  return (
    <div className="ex-spark">
      <svg viewBox="0 0 288 80" aria-hidden="true">
        {[8, 40, 72].map((level) => (
          <path
            key={level}
            d={'M6 ' + level + 'H282'}
            stroke="var(--line-dark)"
            strokeDasharray="3 4"
          />
        ))}
        <polyline
          points={points.map((v, i) => [xs[i], y(v)].join(',')).join(' ')}
          fill="none"
          stroke="var(--ink)"
          strokeWidth="2.5"
        />
        {points.map((v, i) => (
          <circle key={i} cx={xs[i]} cy={y(v)} r="3.6" fill="var(--ink)" />
        ))}
      </svg>
      <span>{points.join(' → ')}</span>
    </div>
  )
}
function Tape({ data }) {
  return (
    <div className="ex-tape">
      {data.map((v, i) => (
        <span key={i}>{String(v)}</span>
      ))}
    </div>
  )
}
function List({ type, values }) {
  return (
    <ol className={'ex-' + type}>
      {values.map((v, i) => (
        <li key={i}>{String(v)}</li>
      ))}
    </ol>
  )
}

export function Exhibit({ result: r }) {
  return (
    <div className="exhibit" role="status" aria-atomic="true">
      <strong className="ex-title">{r.title}</strong>
      {r.quote != null && <blockquote>{r.quote}</blockquote>}
      {r.code != null && (
        <pre>
          <code>{r.code}</code>
        </pre>
      )}
      {r.trail && <List type="trail" values={r.trail} />}
      {r.log && <List type="log" values={r.log} />}
      {r.steps && <List type="steps" values={r.steps} />}
      {r.list && <List type="list" values={r.list} />}
      {r.check && (
        <ul className="ex-check">
          {r.check.map(([name, ok], i) => (
            <li key={i}>
              <b>{ok ? '✓ Pass' : '! Check'}</b>
              {name}
            </li>
          ))}
        </ul>
      )}
      {r.tokens && <Tape data={r.tokens} />}
      {r.table && <Table data={r.table} />}
      {r.before != null && (
        <div className="ex-compare">
          {[
            ['Before', r.before],
            ['After', r.after],
          ].map(([label, text]) => (
            <div key={label}>
              <span>{label}</span>
              <code>{String(text)}</code>
            </div>
          ))}
        </div>
      )}
      {r.tree != null && <pre className="ex-tree">{r.tree}</pre>}
      {r.bars && <Scale data={r.bars} total={r.total} unit={r.unit} />}
      {r.slices && <Pieces items={r.slices} unit={r.unit} />}
      {r.series && <Trace points={r.series} />}
      {r.metrics && (
        <dl className="ex-metrics">
          {Object.entries(r.metrics).map(([label, v]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{String(v)}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="ex-why">{r.note}</p>
    </div>
  )
}
