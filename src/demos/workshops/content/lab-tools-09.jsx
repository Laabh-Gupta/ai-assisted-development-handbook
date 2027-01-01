// Planning and delivery · One independent export per handbook lesson.
export const example1 = ([limit, r]) => {
  const n = 2 + r
  return (
    <div className="w-paper">
      <div className="w-line">
        <b>
          {n} active · limit {limit}
        </b>
        <span className="w-chip">{n < limit ? 'Space available' : 'Help finish'}</span>
      </div>
      <div className="w-grid">
        {[
          ['Building', 2],
          ['Review', r],
        ].map(([label, count]) => (
          <div key={label} className="w-inset">
            <b>{label}</b>
            {Array.from({ length: count }, (_, i) => (
              <div className="w-card" key={i}>
                {label === 'Building'
                  ? ['Map', 'Editor'][i]
                  : ['Checkout', 'Menu', 'Search', 'Export'][i]}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="w-note">
        {n < limit
          ? limit - n + ' openings remain.'
          : 'Review an existing item before taking another.'}
      </p>
    </div>
  )
}

export const example2 = (s) => ({
  title: 10 - s + ' days in progress',
  trail: ['Requested · 1', 'Started · ' + s, 'Shipped · 10'],
  bars: { 'Request to delivery': 9, 'Start to delivery': 10 - s, 'Before start': s - 1 },
  unit: ' days',
  note: 'Each event occurs at the same hour of its day. Moving the start changes the measured cycle while the requester still waits nine days.',
})

export const example3 = (day) => {
  const open = [
    ['Article', 2],
    ['Fact check', 6],
  ].map(([n, d]) => [n, day - d])
  return {
    title: open.filter(([, age]) => age > 5).length + ' open items over five days',
    bars: open,
    unit: ' days',
    log: ['Article started day 2', 'Illustration finished day 7', 'Fact check started day 6'],
    note: 'Only unfinished items appear in the age chart. Five days is a local review threshold for this exercise.',
  }
}

export const example4 = (s) => {
  const dates = [1, 3, 3, 7, 8, 10, 14],
    days = Array.from({ length: 7 }, (_, i) => s + i),
    xs = days.map((d) => dates.filter((x) => x === d).length)
  return {
    title: xs.reduce((a, b) => a + b, 0) + ' items finished',
    bars: days.map((d, i) => ['Day ' + d, xs[i]]),
    note: 'A day can contain several completions. This count measures delivered items, so inspect item sizes before drawing conclusions about effort.',
  }
}

export const example5 = (p) => {
  const a = [2, 3, 3, 4, 4, 5, 6, 7, 10, 15],
    i = p / 10 - 1
  return {
    title: p + '% finished in ' + a[i] + ' days or less',
    tokens: a.map((n, j) => (j === i ? '→ ' : '') + n + 'd'),
    code: 'Nearest rank · ' + (i + 1) + ' of 10',
    note: 'These ten past observations illustrate a forecast. Future work may differ and the sample is small.',
  }
}

export const example6 = (start) => {
  const overlap = Math.max(0, Math.min(5, start + 3) - Math.max(2, start)),
    blocked = 6 - overlap
  return {
    title: blocked + ' of 8 days blocked',
    slices: { Blocked: blocked, 'Other time': 8 - blocked },
    metrics: { 'Separate sums': 6, Overlap: overlap },
    table: [
      ['Wait', 'Starts', 'Ends'],
      ['Art', 2, 5],
      ['Approval', start, start + 3],
    ],
    note: 'Each interval includes its start and stops at its end. Subtract the overlap once to count each waiting day only once.',
  }
}

export const example7 = (c) => {
  const history = [4]
  for (let i = 0; i < 5; i++) history.push(Math.max(0, history.at(-1) + 3 - c))
  return {
    title: history.at(-1) + ' waiting after five days',
    series: history,
    metrics: { 'Daily arrivals': 3, Capacity: c, 'Initial queue': 4 },
    note: 'Each day adds three items before reviews begin. Idle capacity is discarded when the queue runs out.',
  }
}

export const example8 = (ready, expedite) => ({
  title: 'Next · ' + (expedite ? 'Correction' : ready ? 'Interview' : 'Review'),
  table: [
    ['Article', 'Wait', 'Eligibility'],
    ['Interview', '5 days', ready ? 'Ready' : 'Needs image'],
    ['Review', '2 days', 'Ready'],
    ['Correction', '1 day', expedite ? 'Priority' : 'Ready'],
  ],
  note: 'This is one team’s explicit policy. The owner of a skipped item should still resolve its missing requirement.',
})
