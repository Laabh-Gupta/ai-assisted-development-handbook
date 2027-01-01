// Usability research · One independent export per handbook lesson.
export const example1 = (task, show) => {
  const [hint, goal, check] = {
    'Opening hours': [
      'Click Visit and open Hours.',
      'You plan to arrive at 4 pm this Saturday. Can you still get in?',
      'States whether the venue is open at 4 pm on Saturday.',
    ],
    'Change pickup': [
      'Go to Orders and select Reschedule.',
      'You cannot collect the parcel today. Arrange to collect it tomorrow.',
      'The order shows the new collection date.',
    ],
    'Find receipt': [
      'Click Billing and open Invoices.',
      'Your team needs proof of the April purchase. Find something you can send them.',
      'Opens the receipt for April.',
    ],
  }[task]
  return {
    title: 'Participant script',
    before: hint,
    after: goal,
    note: show
      ? 'Observer only · ' + check
      : 'Keep success criteria separate from the words the participant hears.',
  }
}

export const example2 = ([choice], set) => (
  <div className="w-paper">
    <b>Change the address for yesterday’s order</b>
    <div className="w-grid">
      {['Profile', 'Orders', 'Support'].map((label) => (
        <button
          key={label}
          disabled={choice !== 'None'}
          aria-pressed={label === choice}
          onClick={() => set(0, label)}
        >
          {label}
        </button>
      ))}
    </div>
    {choice !== 'None' && (
      <>
        <output className="w-inset">
          First click · {choice}.{' '}
          {choice === 'Orders'
            ? 'This is the planned starting point.'
            : 'Ask what the person expected to find here.'}
        </output>
        <button className="w-inline" onClick={() => set(0, 'None')}>
          Reset trial
        </button>
      </>
    )}
  </div>
)

export const example3 = ([branch, pick], set) => {
  const branches = {
    Spaces: ['Room plans', 'Hall calendar'],
    Events: ['What is on', 'Event archive'],
    Members: ['Directory', 'Dues'],
  }
  const dest =
    branch === 'Start' || pick === 'None' ? '' : branches[branch][pick === 'First' ? 0 : 1]
  return (
    <div className="w-paper">
      <b>Find when you can book the hall</b>
      {branch === 'Start' ? (
        Object.keys(branches).map((k) => (
          <button
            key={k}
            onClick={() => {
              set(1, 'None')
              set(0, k)
            }}
          >
            {k} →
          </button>
        ))
      ) : (
        <>
          <button className="w-inline" onClick={() => set(0, 'Start')}>
            ← Categories / {branch}
          </button>
          {branches[branch].map((v, i) => (
            <button key={v} onClick={() => set(1, i ? 'Second' : 'First')}>
              {v}
            </button>
          ))}
        </>
      )}
      {dest && (
        <output className="w-inset">
          {branch} → {dest} · {dest === 'Hall calendar' ? 'Target found' : 'Try another branch'}
        </output>
      )}
    </div>
  )
}

export const example4 = (a, b) => ({
  title: 'Eight completed sorts',
  bars: { 'Renew + Loans': a * 12.5, 'Renew + Events': b * 12.5 },
  total: 100,
  unit: '%',
  note: 'Every sorter saw all three cards and could put them in one group. These percentages need not add to 100.',
})

export const example5 = (a, b, c) => {
  const n = a + b + c,
    pct = (x) => ((100 * x) / n).toFixed(1) + '%'
  return {
    title: a + ' of ' + n + ' finished independently',
    slices: { Independent: a, Assisted: b, Unfinished: c },
    metrics: { Unaided: pct(a), 'With or without help': pct(a + b) },
    note: 'A hint changes the type of success. These are observations from this sample only.',
  }
}

export const example6 = (last) => {
  const times = [17, 20, 24, 29, last]
  return {
    title: 'Five completed route searches',
    bars: times.map((t, i) => ['P' + (i + 1), t]),
    unit: ' s',
    metrics: { Median: '24 s', Mean: ((90 + last) / 5).toFixed(1) + ' s' },
    note: 'The slowest journey is still evidence worth investigating. The middle session is unchanged.',
  }
}

export const example7 = (blocked, confused, work) => ({
  title: work ? 'Compare recovery costs' : 'Review the blocker first',
  table: [
    ['Issue', 'People', 'Impact'],
    ['Submission', blocked + '/10', work ? 'Extra steps' : 'Cannot finish'],
    ['Label', confused + '/10', 'Brief delay'],
  ],
  note: work
    ? 'Watch how long the detour takes before prioritising.'
    : 'Even one person prevented from finishing deserves investigation. These observations do not predict population rates.',
})

export const example8 = (event) => {
  const [seen, guess, ask] = {
    Pause: [
      'Waited 12 seconds at the filter list.',
      'The categories might be unfamiliar.',
      'What were you looking for here?',
    ],
    Return: [
      'Returned to the results three times.',
      'They might be comparing titles.',
      'What led you back to the list?',
    ],
    'Repeated tap': [
      'Tapped Reserve twice in two seconds.',
      'The first response may have been hard to notice.',
      'What did you expect after that tap?',
    ],
  }[event]
  return { title: 'Observed · ' + seen, quote: ask, note: 'Hypothesis to check · ' + guess }
}
