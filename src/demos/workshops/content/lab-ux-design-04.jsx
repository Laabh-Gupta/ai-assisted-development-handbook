// Safe changes and recovery · One independent export per handbook lesson.
export const example1 = ([gone], set) => (
  <div className="w-paper">
    <span className="w-label">Island trips · {gone ? 2 : 3}</span>
    <b>Cliff walk</b>
    {!gone && (
      <div className="w-line w-card" style={{ flexDirection: 'row' }}>
        <b>Ferry guide</b>
        <button onClick={() => set(0, true)}>Archive</button>
      </div>
    )}
    <b>Old lighthouse</b>
    {gone && (
      <div role="status" className="w-line w-inset">
        Ferry guide archived<button onClick={() => set(0, false)}>Undo</button>
      </div>
    )}
  </div>
)

export const example2 = ([stage, n], set) => (
  <div className="w-paper">
    <b>Courtyard dinner</b>
    <div>
      {stage === 'Removed' ? 0 : n} seat assignments · {n} guests
    </div>
    {stage === 'Ready' ? (
      <button onClick={() => set(0, 'Review')}>Remove seating chart</button>
    ) : stage === 'Review' ? (
      <>
        <div className="w-error">
          Remove all {n} seat assignments from Courtyard dinner? Guest names will stay.
        </div>
        <button autoFocus onClick={() => set(0, 'Ready')}>
          Keep chart
        </button>
        <button style={{ color: '#952916' }} onClick={() => set(0, 'Removed')}>
          Remove {n} assignments
        </button>
      </>
    ) : (
      <div role="status" className="w-ok">
        Chart removed from this preview.
      </div>
    )}
  </div>
)

export const example3 = ([draft, page], set) => {
  const clean = draft === 'June notes'
  return (
    <div className="w-paper">
      {page === 'Calendar' ? (
        <>
          <b>Calendar · Friday</b>Saved subject · June notes
          <button onClick={() => set(1, 'Editor')}>Return to editor</button>
        </>
      ) : (
        <>
          <label>
            Subject
            <input
              value={draft}
              onChange={(e) => set(0, e.target.value)}
              readOnly={page === 'Confirm'}
            />
          </label>
          {page === 'Confirm' && !clean ? (
            <div className="w-stack w-inset">
              Leave and lose the new subject?
              <button onClick={() => set(1, 'Editor')}>Keep editing</button>
              <button
                onClick={() => {
                  set(0, 'June notes')
                  set(1, 'Calendar')
                }}
              >
                Discard and leave
              </button>
            </div>
          ) : (
            <button onClick={() => set(1, clean ? 'Calendar' : 'Confirm')}>Calendar</button>
          )}
        </>
      )}
    </div>
  )
}

export const example4 = ([retried, ok], set) => (
  <div className="w-paper">
    <b>Zine export · {retried && ok ? 3 : 2} / 3</b>
    {['Cover', 'Interview', 'Credits'].map((k, i) => (
      <div className="w-line" key={k}>
        <b>{k}</b>
        <span>{i === 0 && retried ? '2 tries' : '1 try'}</span>
        <span className={i === 0 && !(retried && ok) ? 'w-error' : 'w-ok'}>
          {i === 0 && !(retried && ok) ? 'Failed' : 'Done'}
        </span>
      </div>
    ))}
    {!retried ? (
      <button onClick={() => set(0, true)}>Retry cover only</button>
    ) : (
      <small>{ok ? 'All spreads ready.' : 'Cover still missing. Check the source file.'}</small>
    )}
  </div>
)

export const example5 = ([state], set) => {
  const active = ['Pending', 'Accepted'].includes(state)
  return (
    <div className="w-paper">
      <span className="w-label">My tour · {active ? 4 : 3} exhibits</span>
      <div className="w-line">
        <span className="w-avatar">04</span>
        <b>The tidal clock</b>
        <b>{active ? '★' : '☆'}</b>
      </div>
      <output className={state === 'Rejected' ? 'w-error' : 'w-inset'}>
        {
          {
            Idle: 'Available to add',
            Pending: 'Added on screen · waiting for confirmation',
            Rejected: 'Could not save the clock. Your 3 earlier stops are safe.',
            Accepted: 'Clock saved to your tour.',
          }[state]
        }
      </output>
      {!active && (
        <button onClick={() => set(0, 'Pending')}>
          {state === 'Rejected' ? 'Try again' : 'Add to tour'}
        </button>
      )}
    </div>
  )
}

export const example6 = (day, restore) => {
  const times = { Monday: '18:30', Tuesday: '19:00', Wednesday: '19:30' },
    now = 'Curtain at 19:30'
  return {
    title: restore ? 'Revision 4 · copied from ' + day : 'Preview ' + day,
    before: now,
    after: 'Curtain at ' + times[day],
    trail: ['Mon · 1', 'Tue · 2', 'Wed · 3', ...(restore ? ['New · 4'] : [])],
    note: restore
      ? 'Revision 3 is still available. The copy carries the chosen curtain time.'
      : 'The published line remains unchanged during preview.',
  }
}

export const example7 = ([seconds, renew], set) => {
  const time = renew && seconds ? 300 : seconds
  return (
    <div className="w-paper">
      <b>Seed inventory · saved rows 18</b>
      <div className="w-number">
        {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
      </div>
      <progress max="300" value={time} aria-label="Seconds left" style={{ width: '100%' }} />
      {!time ? (
        <span className="w-error">Session ended. Sign in to continue from row 19.</span>
      ) : time <= 30 ? (
        <>
          <p>Session ending soon. Your 18 saved rows will stay.</p>
          <button onClick={() => set(1, true)}>Simulate 5 more minutes</button>
        </>
      ) : (
        <span>{renew ? 'Extension confirmed' : 'Session active'}</span>
      )}
    </div>
  )
}

export const example8 = (pick) => {
  const mine = 'Meet at the fountain.',
    theirs = 'Use the east gate.'
  return {
    title: 'Proposed directions',
    table: [
      ['Version', 'Text'],
      ['Original', 'Meet at the gate.'],
      ['Mine', mine],
      ['Theirs', theirs],
    ],
    quote: pick === 'Both' ? theirs + ' ' + mine : pick === 'My edit' ? mine : theirs,
    note:
      pick === 'Both'
        ? 'Both changes are included. Read them together before confirming.'
        : 'The other instruction is left out. Check with the other guide before saving.',
  }
}
