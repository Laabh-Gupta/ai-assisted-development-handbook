// Dates and scheduling · One independent export per handbook lesson.
export const example1 = (a, b) => {
  const read = (d, m) =>
      m <= 12 && d <= new Date(Date.UTC(2028, m, 0)).getUTCDate()
        ? new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(
            Date.UTC(2028, m - 1, d),
          )
        : 'Invalid',
    x = read(a, b),
    y = read(b, a)
  return {
    title: a + '/' + b + '/2028',
    table: [
      ['Field order', 'Result'],
      ['Day first', x],
      ['Month first', y],
    ],
    note:
      x === 'Invalid' && y === 'Invalid'
        ? 'Neither reading is valid. Check the source.'
        : x !== y && x !== 'Invalid' && y !== 'Invalid'
          ? 'Two dates fit. Ask the reader to confirm the month.'
          : 'Only one distinct date fits. Show the full month anyway.',
  }
}

export const example2 = ([a, b]) => (
  <div className="w-paper">
    <b>Canal hostel · May</b>
    <div className="w-row" style={{ gap: 5 }}>
      {[1, 2, 3, 4, 5, 6, 7].map((d) => (
        <div
          key={d}
          style={{
            minWidth: 28,
            padding: 5,
            textAlign: 'center',
            borderRadius: 5,
            border: '1px solid var(--wb)',
            background: d >= a && d < b ? 'var(--wc)' : 'white',
            color: d >= a && d < b ? 'white' : 'inherit',
          }}
        >
          {d}
          {d === b ? ' ↑' : ''}
        </div>
      ))}
    </div>
    {a < b ? (
      <>
        <span>↑ Check out on {b} May</span>
        <output className="w-inset">
          {b - a} × 30 = {(b - a) * 30} credits
        </output>
      </>
    ) : (
      <span className="w-error">Choose a departure after {a} May.</span>
    )}
  </div>
)

export const example3 = ([closure, day], set) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    cause = { Mon: 'Closed', Wed: 'Full', ...(closure ? { Fri: 'Repairs' } : {}) },
    next = days.slice(days.indexOf(day) + 1).find((x) => !cause[x])
  return (
    <div className="w-paper">
      <b>Glazing lessons · one week</b>
      <div className="w-row">
        {days.map((d) => (
          <div className="w-stack" key={d}>
            <button
              aria-pressed={day === d && !cause[d]}
              disabled={!!cause[d]}
              onClick={() => set(1, d)}
            >
              {d}
            </button>
            <small>{cause[d] || 'Open'}</small>
          </div>
        ))}
      </div>
      <output className="w-inset">
        {cause[day]
          ? day + ' · ' + cause[day] + (next ? '. Try ' + next : '. Check next week.')
          : day + ' · available'}
      </output>
    </div>
  )
}

export const example4 = (day, rule, year) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May']
  return {
    title: year + ' sketch exchange',
    trail: months.map((m, i) => {
      const end = new Date(Date.UTC(Number(year), i + 1, 0)).getUTCDate()
      return m + ' ' + (day > end && rule === 'Skip month' ? 'skipped' : Math.min(day, end))
    }),
    note:
      'Each month starts from the original day ' + day + '. Short months do not move later dates.',
  }
}

export const example5 = ([first, day], set) => {
  const s = { Monday: 1, Sunday: 0, Saturday: 6 }[first],
    names = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
  return (
    <div className="w-paper">
      <b>
        June 2027 · {names[(day + 1) % 7]} {day}
      </b>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7,1fr)',
          gap: 2,
          textAlign: 'center',
        }}
      >
        {names.map((_, i) => (
          <small key={i}>{names[(i + s) % 7]}</small>
        ))}
        {Array.from({ length: 30 }, (_, i) => (
          <button
            key={i}
            style={{
              gridColumn: i === 0 ? 1 + ((2 - s + 7) % 7) : undefined,
              padding: 0,
              minHeight: 29,
              fontSize: 13,
            }}
            aria-label={'June ' + (i + 1)}
            onClick={() => set(1, i + 1)}
            aria-pressed={day === i + 1}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  )
}

export const example6 = (hour, lead) => {
  const t = hour * 60 + lead,
    slots = Array.from({ length: 8 }, (_, i) => 600 + i * 60),
    next = slots.find((x) => x >= t),
    fmt = (n) => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')
  return {
    title: next ? 'Earliest collection · ' + fmt(next) : 'Choose another day',
    metrics: { Now: fmt(hour * 60), 'Ready by': fmt(t) },
    tokens: slots.filter((x) => x >= t).map(fmt),
    note: 'Collection runs hourly from 10:00 through 17:00. Wrapping takes ' + lead + ' minutes.',
  }
}

export const example7 = (scope, week) => {
  const times = [1, 2, 3, 4, 5].map((n) =>
    scope === 'All dates' || (scope === 'This and later' && n >= week) || n === week
      ? '17:00'
      : '16:00',
  )
  return {
    title: times.filter((x) => x === '17:00').length + ' of 5 sessions move',
    table: [
      ['January', 'New time'],
      ...times.map((t, i) => [i * 7 + 1 + ' Jan' + (i + 1 === week ? ' · selected' : ''), t]),
    ],
    note: 'The old time is 16:00. Only rows showing 17:00 will be changed.',
  }
}

export const example8 = (elapsed, status) => {
  const left = Math.max(0, 600 - elapsed)
  return {
    title: left
      ? 'C7 held temporarily'
      : status === 'Free'
        ? 'C7 may be selected again'
        : 'C7 is no longer available',
    bars: { Elapsed: Math.min(elapsed, 600), Remaining: left },
    total: 600,
    unit: ' s',
    note: left
      ? 'The hold ends in ' + left + ' seconds. A hold is separate from a confirmed ticket.'
      : 'The hold has ended. ' +
        (status === 'Free'
          ? 'Request a fresh hold before checkout.'
          : 'Choose a different seat for this screening.'),
  }
}
