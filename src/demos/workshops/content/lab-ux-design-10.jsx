// Working together · One independent export per handbook lesson.
export const example1 = ([age, ok]) => (
  <div className="w-paper">
    <b>Issue 14 · lettering</b>
    <div className="w-row">
      <div className="w-avatar">ME</div>
      <div className="w-stack">
        <b>Mel Ellis</b>
        <span className="w-row">
          <i
            className="w-dot"
            style={{ background: !ok || age >= 15 ? '#758191' : age >= 5 ? '#b57621' : '#26704e' }}
          />
          {!ok
            ? 'Updates paused'
            : age >= 15
              ? 'Presence unknown'
              : age >= 5
                ? 'Recently seen'
                : 'Recent activity'}
        </span>
      </div>
    </div>
    <span className="w-note">Last signal · {age === 0 ? 'just now' : age + ' minutes ago'}</span>
  </div>
)

export const example2 = (audience, permission) => {
  const people = [
    ['Invited editor', true],
    ['Studio member', audience !== 'Invite only'],
    ['Outside recipient', audience === 'Anyone with link'],
  ]
  return {
    title: audience + ' · ' + permission,
    table: [
      ['Recipient', 'With this link'],
      ...people.map(([name, ok]) => [name, ok ? permission : 'No access']),
    ],
    note:
      audience === 'Anyone with link'
        ? 'Forwarding extends access beyond the studio.'
        : 'The link alone does not establish membership. Verify access on every request.',
  }
}

export const example3 = ([done, show], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Open · {done ? 0 : 1}</b>
      <button aria-pressed={show} onClick={() => set(1, !show)}>
        Show closed
      </button>
    </div>
    {!done || show ? (
      <div className="w-card">
        <span className="w-chip">{done ? 'Resolved' : 'Open'}</span>
        <b>Ana · Include the year?</b>
        <p>Kim · Yes, use 1986 from the catalogue.</p>
        <button onClick={() => set(0, !done)}>
          {done ? 'Reopen thread' : 'Resolve conversation'}
        </button>
      </div>
    ) : (
      <p>No open questions. Show closed to see the decision.</p>
    )}
  </div>
)

export const example4 = ([n, group]) => {
  const actions = [
    'Mina moved the title',
    'Jay placed a photo',
    'Mina changed the date',
    'Ari added a credit',
    'Mina fixed spacing',
    'Jay cropped the photo',
  ].slice(0, n)
  return (
    <div className="w-paper">
      <b>Inbox · {group ? 2 : n + 1}</b>
      <div className="w-inset">Direct request · Review page 9</div>
      {group ? (
        <details>
          <summary>Cover · {n} updates</summary>
          <ol>
            {actions.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        </details>
      ) : (
        actions.map((x) => (
          <div className="w-card" key={x}>
            {x}
          </div>
        ))
      )}
    </div>
  )
}

export const example5 = ([state], set) => (
  <div className="w-paper">
    <span className="w-label">Live rundown · 18:00</span>
    <label>
      Opening line
      <textarea rows={2} readOnly={state !== 'You'} defaultValue="Welcome to River Week." />
    </label>
    <output>
      {
        {
          Imani: 'Imani is editing. You can read.',
          Requested: 'Waiting for Imani to hand over.',
          You: 'You have control. Edit the opening.',
          Expired: 'Control expired. Request it again.',
        }[state]
      }
    </output>
    {state !== 'You' && (
      <button disabled={state === 'Requested'} onClick={() => set(0, 'Requested')}>
        Request control
      </button>
    )}
  </div>
)

export const example6 = ([team], set) => (
  <div className="w-paper">
    <b>Call sheet · @Alex</b>
    {[
      ['Sound', 'S14'],
      ['Lighting', 'L08'],
    ].map(([k, id]) => (
      <button key={id} aria-pressed={team === k} onClick={() => set(0, k)}>
        <span className="w-avatar">{k[0]}</span>Alex Park · {k}
      </button>
    ))}
    <div className="w-inset">
      Notify @Alex · {team} · {team === 'Sound' ? 'S14' : 'L08'} only
    </div>
  </div>
)

export const example7 = ([read], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>{5 - read} new</b>
      <button disabled={read === 5} onClick={() => set(0, 5)}>
        Mark all read
      </button>
    </div>
    {['Set arrived', 'Curtain hung', 'Sound check at 3', 'Doors at 6', 'All ready'].map((x, i) => (
      <div key={x} className="w-stack">
        {read === i && (
          <span
            className="w-label"
            style={{ borderTop: '2px solid var(--wc)', color: 'var(--wc)', paddingTop: 6 }}
          >
            New since your visit
          </span>
        )}
        <span style={{ fontWeight: i >= read ? 720 : 400 }}>
          {i + 1}. {x}
        </span>
      </div>
    ))}
  </div>
)

export const example8 = (step) => {
  const edits = [
      ['09:20', 'Paz', 'Gate', 'North', 'West'],
      ['09:45', 'Lee', 'Opening', '10:00', '10:30'],
      ['10:10', 'Uma', 'Gate', 'West', 'North'],
    ],
    row = edits[step - 1]
  return {
    title: row[1] + ' changed ' + row[2].toLowerCase() + ' at ' + row[0],
    before: row[3],
    after: row[4],
    log: edits.slice(0, step).map(([time, by, key]) => time + ' · ' + by + ' · ' + key),
    note:
      step === 3
        ? 'The gate is back to North. Both gate changes are still visible.'
        : 'This event describes one field. The earlier decisions remain in order.',
  }
}
