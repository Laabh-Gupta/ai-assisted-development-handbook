// First use and permissions · One independent export per handbook lesson.
export const example1 = ([saved, bird], set) => (
  <div className="w-paper">
    <span className="w-label">Meadow notebook · {saved ? 1 : 0}</span>
    {saved ? (
      <div className="w-line">
        <b>{bird}</b>
        <span>North hedge · 08:15</span>
      </div>
    ) : (
      <>
        <div style={{ fontSize: 38, color: 'var(--wc)' }} aria-hidden="true">
          ⌁
        </div>
        <div className="w-head">What flew by?</div>
        <p>Keep a dated record of the birds in this meadow.</p>
        <button className="w-cta" onClick={() => set(0, true)}>
          Log a {bird.toLowerCase()}
        </button>
      </>
    )}
  </div>
)

export const example2 = ([demo, added], set) => {
  const squares = [
    ['Indigo', false, '#23386e'],
    ['Lemon', true, '#b38316'],
    ['Peach', true, '#bd5840'],
    ['Moss', false, '#196354'],
  ]
  return (
    <div className="w-paper">
      <div className="w-grid">
        {squares
          .filter(([, sample], i) => (sample ? demo : i === 0 || added))
          .map(([name, sample, c]) => (
            <div className="w-stack" key={name}>
              <div
                style={{
                  aspectRatio: '1.7',
                  background:
                    'conic-gradient(' + c + ' 25%,#eee 25% 50%,' + c + ' 50% 75%,#eee 75%)',
                }}
              />
              {name} · {sample ? 'Sample' : 'Mine'}
            </div>
          ))}
      </div>
      <button onClick={() => set(0, !demo)}>{demo ? 'Clear samples' : 'Load samples'}</button>
      <button disabled={added} onClick={() => set(1, true)}>
        Add my moss block
      </button>
    </div>
  )
}

export const example3 = ([phase], set) => (
  <div className="w-paper">
    <b>Add a seed packet</b>
    {phase === 'Start' ? (
      <button onClick={() => set(0, 'Explain')}>Scan label</button>
    ) : phase === 'Explain' ? (
      <>
        <p>The camera would read the packet number. This preview has no device access.</p>
        <button onClick={() => set(0, 'Scan')}>Simulate allow</button>
      </>
    ) : phase === 'Manual' ? (
      <label>
        Printed number
        <input placeholder="S-207" />
      </label>
    ) : (
      <div className="w-ok">Sample scan · S-207 · fennel</div>
    )}
    {phase !== 'Manual' && (
      <button className="w-inline" onClick={() => set(0, 'Manual')}>
        {phase === 'Explain' ? 'Decline and type number' : 'Enter manually'}
      </button>
    )}
  </div>
)

export const example4 = ([a, b, c], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Book swap</b>
      <span className="w-chip">{Number(a) + Number(b)} / 2 essentials</span>
    </div>
    {['Set meeting place', 'Choose a date', 'Upload poster · optional'].map((label, i) => (
      <label className="w-row" key={label}>
        <input type="checkbox" checked={[a, b, c][i]} onChange={(e) => set(i, e.target.checked)} />
        {label}
      </label>
    ))}
    <output className={a && b ? 'w-ok' : 'w-inset'}>
      {a && b ? 'Ready for invitations' : 'Complete the essential steps'}
    </output>
  </div>
)

export const example5 = (shop, range, pickup) => {
  const sections = ['Shop name', 'Product range', 'Pickup details'],
    saved = [shop, range, pickup],
    next = saved.indexOf(false)
  return {
    title: next === -1 ? 'Review the stall' : 'Resume at ' + sections[next],
    check: sections.map((s, i) => [s, saved[i]]),
    note: saved.some(Boolean)
      ? 'Saved sections remain available for editing. Start at the first gap.'
      : 'No details saved yet. Begin with a shop name.',
  }
}

export const example6 = ([hint, pin], set) => (
  <div className="w-paper">
    <span className="w-label">Piano scores</span>
    <div className="w-line">
      <b>Opal · Etude</b>
      <button
        onClick={() => {
          set(1, !pin)
          set(0, false)
        }}
        aria-pressed={pin}
      >
        {pin ? 'Unpin' : 'Pin score'}
      </button>
    </div>
    {hint ? (
      <aside className="w-inset">
        Pin a score to keep it above the rest.{' '}
        <button className="w-inline" onClick={() => set(0, false)}>
          Got it
        </button>
      </aside>
    ) : (
      <button className="w-inline" onClick={() => set(0, true)}>
        How does pinning work?
      </button>
    )}
    <span className="w-note">{pin ? 'Pinned above recent scores' : 'In recent scores'}</span>
  </div>
)

export const example7 = ([stage, text], set) => (
  <div className="w-paper">
    <div className="w-art" style={{ padding: 15, minHeight: 155 }}>
      <b style={{ background: '#fffbea', padding: 4, lineHeight: 2 }}>{text || 'Add a greeting'}</b>
    </div>
    {stage === 'Guest' ? (
      <>
        <small>Guest draft · this visit only</small>
        <button onClick={() => set(0, 'Save request')}>Save to my shelf</button>
      </>
    ) : stage === 'Save request' ? (
      <>
        <p>Sign in to keep this card across visits. Your draft stays here while you decide.</p>
        <button onClick={() => set(0, 'Saved')}>Simulate sign-in and save</button>
        <button onClick={() => set(0, 'Guest')}>Keep editing as guest</button>
      </>
    ) : (
      <div className="w-ok">Sample shelf · card saved</div>
    )}
  </div>
)

export const example8 = (mode, n, other) => {
  const values = [n, other ? 2 : 0, 0, 0, other ? 1 : 0, 0, 0],
    sum = values.reduce((a, b) => a + b),
    messages =
      mode === 'Each post'
        ? sum
        : mode === 'Daily'
          ? values.filter(Boolean).length
          : mode === 'Weekly'
            ? Number(sum > 0)
            : 0
  return {
    title: messages + ' messages this week',
    bars: { Mon: n, Tue: values[1], Fri: values[4] },
    unit: ' posts',
    note:
      mode === 'Off'
        ? 'No alerts. Posts remain in the garden feed.'
        : mode === 'Weekly'
          ? 'One Sunday summary if there is news.'
          : mode === 'Daily'
            ? 'One evening digest on each active day.'
            : 'A message is sent whenever someone posts.',
  }
}
