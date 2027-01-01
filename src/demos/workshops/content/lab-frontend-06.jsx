// React interaction patterns · One independent export per handbook lesson.
export const example1 = ([method, reverse], set) => {
  const rows = [
    ['fl', 'Flute', 'Pad check'],
    ['vn', 'Violin', 'New strings'],
  ]
  if (reverse) rows.reverse()
  return (
    <div className="w-paper">
      <b>Repair notes · {method}</b>
      <div className="w-stack" key={method}>
        {rows.map(([id, name, draft], i) => (
          <label key={method === 'Record ID' ? id : i}>
            {name}
            <input defaultValue={draft} />
          </label>
        ))}
      </div>
      <button onClick={() => set(1, !reverse)}>Reverse list</button>
    </div>
  )
}

export const example2 = ([photo], set) => (
  <div className="w-paper">
    <div className="w-row">
      {['Pier', 'Cove'].map((p) => (
        <button key={p} aria-pressed={p === photo} onClick={() => set(0, p)}>
          {p}
        </button>
      ))}
    </div>
    <div key={photo} className="w-card">
      <div className="w-art" style={{ filter: photo === 'Cove' ? 'hue-rotate(110deg)' : 'none' }} />
      <label>
        Temporary caption for {photo}
        <input defaultValue="" placeholder="Type here before switching" />
      </label>
    </div>
    <small>key = {photo} · changing photos discards this practice draft</small>
  </div>
)

export const example3 = ([mode, n], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Stamp card</b>
      <output>{n} / 12</output>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 6 }}>
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          style={{
            aspectRatio: '1',
            borderRadius: '50%',
            background: i < n ? 'var(--wc)' : 'var(--wt)',
          }}
        />
      ))}
    </div>
    <code>{mode === 'Updater' ? 'v => v + 1' : 'current + 1'} · ×3</code>
    <div className={mode === 'Updater' ? 'w-ok' : 'w-inset'}>
      {n > 9
        ? 'Clear the card for another trial.'
        : mode === 'Updater'
          ? 'Each addition uses the last total. The next pack adds three.'
          : 'All three calls read the same total. The next pack adds only one.'}
    </div>
    <button
      disabled={n > 9}
      onClick={() => {
        for (let i = 0; i < 3; i++) set(1, mode === 'Updater' ? (v) => v + 1 : n + 1)
      }}
    >
      Add one pack of three
    </button>
    <button className="w-inline" onClick={() => set(1, 0)}>
      Clear card
    </button>
  </div>
)

export const example4 = ([limit, language]) => {
  const films = [
    ['Paper boat', 'Hindi', 24],
    ['Radio Azul', 'Spanish', 68],
    ['Kites', 'Hindi', 92],
    ['Sol', 'Spanish', 32],
  ].filter(([, lang, m]) => m <= limit && (language === 'All' || language === lang))
  return (
    <div className="w-paper">
      <b>
        {language} · up to {limit} min
      </b>
      {films.map(([title, lang, m]) => (
        <div className="w-line" key={title}>
          <span>
            {title} · {lang}
          </span>
          <b>{m}m</b>
        </div>
      ))}
      <output className="w-inset">
        {films.length} films · {films.reduce((sum, f) => sum + f[2], 0)} minutes
      </output>
    </div>
  )
}

export const example5 = ([text], set) => (
  <div className="w-paper">
    <label>
      Linked sign · value
      <input value={text} onChange={(e) => set(0, e.target.value)} />
    </label>
    <label>
      Local proof · defaultValue
      <input defaultValue={text} />
    </label>
    <button onClick={() => set(0, text === 'Day Cafe' ? 'Moon Cafe' : 'Day Cafe')}>
      Update shared value
    </button>
    <output className="w-inset">React value · {text || 'empty'}</output>
  </div>
)

export const example6 = ([status], set) => {
  const paths = {
    Idle: [['Request map', 'Sending']],
    Sending: [
      ['Simulate success', 'Sent'],
      ['Simulate error', 'Failed'],
    ],
    Failed: [['Retry', 'Sending']],
    Sent: [['New request', 'Idle']],
  }
  return (
    <div className="w-paper">
      <span className="w-label">Archive · {status}</span>
      <div className={status === 'Failed' ? 'w-error' : status === 'Sent' ? 'w-ok' : 'w-inset'}>
        {
          {
            Idle: 'Map A14 available',
            Sending: 'Sending request…',
            Failed: 'Request failed. Try again.',
            Sent: 'Request received.',
          }[status]
        }
      </div>
      {paths[status].map(([label, next]) => (
        <button key={label} onClick={() => set(0, next)}>
          {label}
        </button>
      ))}
    </div>
  )
}

export const example7 = (name, value) => {
  const before = [
      { name: 'Beacon', pos: { lat: 43, lon: 6 } },
      { name: 'Bridge', pos: { lat: 44, lon: 7 } },
    ],
    after = before.map((x) => (x.name === name ? { ...x, pos: { ...x.pos, lat: value } } : x))
  return {
    title: 'Changed branch · ' + name,
    table: [
      ['Landmark', 'Saved', 'Proposed', 'Identity'],
      ...before.map((x, i) => [
        x.name,
        x.pos.lat,
        after[i].pos.lat,
        x === after[i] ? 'Shared' : 'Copied',
      ]),
    ],
    code: '{ ...row, pos: { ...row.pos, lat: value } }',
    note: 'The root array and the edited position are new objects. The other row can be reused.',
  }
}

export const example8 = ([strategy, panel], set) => (
  <div className="w-paper">
    <div className="w-row">
      {['Notes', 'Schedule'].map((p) => (
        <button key={p} onClick={() => set(1, p)} aria-pressed={p === panel}>
          {p}
        </button>
      ))}
    </div>
    {(panel === 'Notes' || strategy === 'Keep mounted') && (
      <label hidden={panel !== 'Notes'}>
        Practice note
        <textarea rows={3} defaultValue="Start at bar 8" />
      </label>
    )}
    {panel === 'Schedule' && <div className="w-inset">Room C · 4:30 pm</div>}
    <small>{strategy} · practice notes only</small>
  </div>
)
