// Charts and comparisons · One independent export per handbook lesson.
export const example1 = ([start, sun]) => {
  const base = start === 'Zero' ? 0 : 95
  return (
    <div className="w-paper">
      <b>Books sold · starts at {base}</b>
      {[
        ['Sat', 98],
        ['Sun', sun],
      ].map(([day, n]) => (
        <div key={day}>
          <div className="w-line">
            {day}
            <b>{n}</b>
          </div>
          <div
            style={{
              width: (100 * (n - base)) / (110 - base) + '%',
              background: 'var(--wc)',
              height: 18,
            }}
          />
        </div>
      ))}
      <div className={base ? 'w-error' : 'w-ok'}>
        {base ? 'Cropped scale · misleading bar lengths' : 'Full length from zero'} · Change{' '}
        {sun - 98}
      </div>
    </div>
  )
}

export const example2 = ([mode]) => (
  <div className="w-card">
    <b>Arrivals · noon</b>
    {mode === 'Legend' && <div>— Lake · – – Hill</div>}
    <svg
      width="440"
      viewBox="0 0 285 130"
      role="img"
      aria-label="Lake climbs from 20 to 80. Hill falls from 75 to 25."
    >
      <path d="M8 105L72 82 132 76 193 20" stroke="#195677" strokeWidth="4" fill="none" />
      <path
        d="M8 25L72 33 132 92 193 101"
        stroke="#a34121"
        strokeDasharray="6 5"
        strokeWidth="4"
        fill="none"
      />
      {mode === 'At end' && (
        <g fill="#172632" fontSize="15">
          <text x="201" y="24">
            Lake 80
          </text>
          <text x="201" y="105">
            Hill 25
          </text>
        </g>
      )}
    </svg>
    <div className="w-note">Lake 20 → 80 · Hill 75 → 25</div>
  </div>
)

export const example3 = (forest, water) => ({
  title: '100 hectares in use',
  slices: { Forest: forest, Meadow: 100 - forest - water, Ponds: water },
  unit: ' ha',
  note:
    'The meadow occupies the remaining ' +
    (100 - forest - water) +
    ' hectares after trees and ponds are counted.',
})

export const example4 = ([key]) => {
  const values = {
    Recovered: [64, 65, 12, 22, 44, 60],
    'Steady climb': [10, 20, 30, 40, 50, 60],
    Decline: [94, 90, 82, 75, 71, 60],
  }[key]
  return (
    <div className="w-paper">
      <span className="w-label">Pump 2 · 6 minutes</span>
      <div className="w-line">
        <strong className="w-number">60</strong>
        <svg width="138" viewBox="0 0 126 65" role="img" aria-label={values.join(', ')}>
          <polyline
            points={values.map((v, i) => i * 24 + 3 + ',' + (62 - v * 0.6)).join(' ')}
            fill="none"
            stroke="#225e54"
            strokeWidth="3"
          />
          <circle cx="123" cy="26" r="3" fill="#225e54" />
        </svg>
      </div>
      <span>{key} · L/min</span>
    </div>
  )
}

export const example5 = ([x, m]) => (
  <div className="w-paper">
    <b>Attendance planning range</b>
    <div className="w-head">
      {x - m} – {x + m} people
    </div>
    <div style={{ background: '#e6e8eb', height: 16, position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          insetBlock: 0,
          left: (x - m) / 4 + '%',
          width: m / 2 + '%',
          background: '#79ada3',
        }}
      />
      <div
        style={{
          position: 'absolute',
          insetBlock: -9,
          left: x / 4 + '%',
          borderLeft: '3px solid #162741',
        }}
      />
    </div>
    <div className="w-line">
      <span>0</span>
      <b>Estimate {x}</b>
      <span>400</span>
    </div>
  </div>
)

export const example6 = ([scale]) => (
  <div className="w-grid" style={{ width: '100%' }}>
    {[
      ['North', [20, 40, 65, 80]],
      ['Harbour', [5, 10, 15, 20]],
    ].map(([place, v]) => {
      const max = scale === 'Shared' ? 80 : Math.max(...v)
      return (
        <div key={place} className="w-card">
          <b>{place}</b>
          <span>0–{max} visits</span>
          <div style={{ height: 92, display: 'flex', alignItems: 'end', gap: 4 }}>
            {v.map((n) => (
              <span
                key={n}
                style={{ flex: 1, height: (n * 100) / max + '%', background: 'var(--wc)' }}
              />
            ))}
          </div>
          <div>{v.join(' · ')}</div>
        </div>
      )
    })}
  </div>
)

export const example7 = ([b]) => (
  <div className="w-paper">
    <b>Completion · 80% to 100%</b>
    {[
      ['Screen A', 92],
      ['Screen B', b],
    ].map(([key, value]) => (
      <div className="w-stack" key={key}>
        <div className="w-line">
          {key}
          <b>{value}%</b>
        </div>
        <div style={{ margin: 8, height: 2, background: '#a6b1bf', position: 'relative' }}>
          <span
            className="w-dot"
            style={{
              position: 'absolute',
              top: -5,
              left: (value - 80) * 5 + '%',
              transform: 'translateX(-50%)',
            }}
          />
        </div>
      </div>
    ))}
    <span>Gap · {Math.abs(b - 92)} percentage points</span>
  </div>
)

export const example8 = ([place, show], set) => {
  const v = place === 'Square' ? [40, 65, 52] : [28, 36, 72],
    days = ['Friday', 'Saturday', 'Sunday']
  return (
    <figure className="w-paper">
      <div aria-hidden="true" style={{ height: 94, display: 'flex', gap: 10, alignItems: 'end' }}>
        {v.map((n, i) => (
          <span key={i} style={{ height: n, background: 'var(--wc)', flex: 1 }} />
        ))}
      </div>
      <figcaption>
        {place} market sold {v.reduce((a, b) => a + b, 0)} loaves from Friday to Sunday.{' '}
        {days[v.indexOf(Math.max(...v))]} led with {Math.max(...v)}.
      </figcaption>
      <button aria-expanded={show} onClick={() => set(1, !show)}>
        Daily values
      </button>
      {show &&
        days.map((d, i) => (
          <div key={d}>
            {d} · {v[i]} loaves
          </div>
        ))}
    </figure>
  )
}
