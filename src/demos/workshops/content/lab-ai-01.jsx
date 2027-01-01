// Data preparation for learning · One independent export per handbook lesson.
export const example1 = (x, s) => ({
  title: ((x - 60) / Number(s)).toFixed(1) + ' standard deviations',
  code: '(' + x + ' − 60) / ' + s,
  metrics: { Reading: x, Average: 60, Spread: s },
  note:
    x < 60
      ? 'A negative score means the reading is below the training average.'
      : x === 60
        ? 'This is exactly the training average.'
        : 'A tighter spread makes this same difference stand out more.',
})

export const example2 = (w, clip) => {
  const raw = (w - 2) / 10
  return {
    title: 'Model input · ' + (clip ? Math.min(1, Math.max(0, raw)) : raw),
    before: 'Training range 2–12',
    after: 'New parcel ' + w,
    metrics: { Unclipped: raw, 'Beyond range': w > 12 || w < 2 ? 'Yes' : 'No' },
    note: clip
      ? 'The limit hides how far an unusual parcel falls beyond either end.'
      : 'The training range is fixed even when a new point lies outside it.',
  }
}

export const example3 = (n, mode) => ({
  title: 'Stored count · ' + (mode === 'Missing' ? 4 : 0),
  tokens: ['1', '2', '4', '6', String(n)],
  metrics: { Median: 4, Mean: ((13 + n) / 5).toFixed(1) },
  note:
    mode === 'Missing'
      ? 'Four is the middle observed count even when the largest value changes.'
      : 'The counter was working and recorded no bikes. That is valid evidence.',
})

export const example4 = (c) => {
  const known = ['Blue', 'Gold', 'Red']
  return {
    title: known.includes(c) ? c + ' activates one column' : 'Unseen label · all off',
    table: [known, known.map((k) => Number(k === c))],
    code: "OneHotEncoder(handle_unknown='ignore')",
    note: 'No baseline column is dropped here. The column names and order come from the fitted encoder.',
  }
}

export const example5 = (name, order) => {
  const labels = ['Beginner', 'Intermediate', 'Advanced']
  if (order === 'Alphabetical') labels.sort()
  return {
    title: name + ' → ' + labels.indexOf(name),
    trail: labels.map((s, i) => i + ' · ' + s),
    note:
      order === 'Course order'
        ? 'The ranking follows the course. The effort between neighbouring levels may still differ.'
        : 'Alphabetical sorting puts Advanced first and changes the meaning of the numbers.',
  }
}

export const example6 = ([h]) => {
  const a = (h * Math.PI) / 12,
    x = Math.sin(a),
    y = Math.cos(a)
  return (
    <div className="w-paper">
      <div className="w-line">
        <b>{String(h).padStart(2, '0')}:00</b>
        <span className="w-chip">{Math.min(h, 24 - h)} h from midnight</span>
      </div>
      <svg viewBox="0 0 260 200" role="img" aria-label={'Clock showing ' + h + ' hours'}>
        <circle cx="130" cy="99" r="74" fill="var(--wt)" stroke="var(--wc)" />
        {[0, 6, 12, 18].map((n) => (
          <text
            key={n}
            x={130 + 89 * Math.sin((n * Math.PI) / 12)}
            y={104 - 89 * Math.cos((n * Math.PI) / 12)}
            fontSize="13"
            textAnchor="middle"
            fill="currentColor"
          >
            {n}
          </text>
        ))}
        <line
          x1="130"
          y1="99"
          x2={130 + 74 * x}
          y2={99 - 74 * y}
          stroke="var(--wc)"
          strokeWidth="3"
        />
        <circle cx={130 + 74 * x} cy={99 - 74 * y} r="6" fill="var(--wc)" />
      </svg>
      <div className="w-line">
        <code>sin {x.toFixed(2)}</code>
        <code>cos {y.toFixed(2)}</code>
      </div>
    </div>
  )
}

export const example7 = (s, n) => {
  const f = (x) => (s === 'Raw' ? x : Number(Math.log1p(x).toFixed(3)))
  return {
    title: s === 'Raw' ? 'View counts' : 'Natural log of one plus views',
    bars: { Debut: f(0), Small: f(10), Medium: f(90), Large: f(n) },
    note:
      'The largest clip has ' +
      n +
      ' views. Compression changes the distance between clips while retaining their order.',
  }
}

export const example8 = (m, c) => ({
  title: m + ' min · ' + (m < c ? 'Short' : m < 30 ? 'Regular' : 'Long'),
  table: [
    ['Label', 'Minutes', 'Match'],
    ['Short', '0 to ' + (c - 1), m < c ? 'Yes' : '—'],
    ['Regular', c + ' to 29', m >= c && m < 30 ? 'Yes' : '—'],
    ['Long', '30 or more', m >= 30 ? 'Yes' : '—'],
  ],
  note: 'This example uses whole minutes. Every value in the controls matches exactly one interval.',
})
