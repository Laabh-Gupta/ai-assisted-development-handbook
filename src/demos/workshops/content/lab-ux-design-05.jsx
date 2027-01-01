// Search and discovery · One independent export per handbook lesson.
export const example1 = ([q], set) => {
  const s = q.toLowerCase().trim(),
    items = ['helmet', 'harness', 'carabiner', 'chalk'],
    near = items.find((t) => {
      if (Math.abs(s.length - t.length) > 1) return false
      for (let i = 0; i <= s.length; i++) {
        if (
          s.slice(0, i) + s.slice(i + 1) === t ||
          t.slice(0, i) + t.slice(i + 1) === s ||
          (s.slice(0, i) === t.slice(0, i) && s.slice(i + 1) === t.slice(i + 1))
        )
          return true
      }
      return false
    })
  return (
    <div className="w-paper">
      <label>
        Climbing gear
        <input value={q} onChange={(e) => set(0, e.target.value)} />
      </label>
      {!s ? (
        'Type an item name'
      ) : items.includes(s) ? (
        <b className="w-ok">Found · {s}</b>
      ) : (
        <>
          <span>No match for “{q}”</span>
          {near && (
            <button className="w-inline" onClick={() => set(0, near)}>
              Did you mean {near}?
            </button>
          )}
        </>
      )}
    </div>
  )
}

export const example2 = (raw, alias) => {
  const q = raw.trim().toLowerCase(),
    rows = [
      ['aubergine', 'eggplant'],
      ['courgette', 'zucchini'],
      ['coriander', 'cilantro'],
    ],
    hit = rows.find(([a, b]) => a === q || (alias && b === q))
  return {
    title: hit ? 'Found · ' + hit[0] : 'No matching produce',
    tokens: alias ? rows.map((r) => r.join(' / ')) : rows.map((r) => r[0]),
    note: !hit
      ? 'Try a term in the vocabulary above.'
      : hit[0] === q
        ? 'The product name matches directly.'
        : 'Matched because ' + q + ' is another name for ' + hit[0] + '.',
  }
}

export const example3 = ([box, kind], set) => {
  const data = [
    ['Harp', 'Strings', true],
    ['Cello', 'Strings', false],
    ['Melodica', 'Keys', true],
    ['Flute', 'Wind', false],
  ].filter((x) => !box || x[2])
  const list = (k) => data.filter((x) => k === 'All' || x[1] === k)
  return (
    <div className="w-paper">
      <label className="w-row">
        <input type="checkbox" checked={box} onChange={(e) => set(0, e.target.checked)} />
        Includes a case
      </label>
      <div className="w-row">
        {['All', 'Keys', 'Strings', 'Wind'].map((k) => (
          <button
            key={k}
            aria-pressed={kind === k}
            disabled={!list(k).length}
            onClick={() => set(1, k)}
          >
            {k} ({list(k).length})
          </button>
        ))}
      </div>
      <ul>
        {list(kind).map(([n]) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      {!list(kind).length && (
        <button onClick={() => set(1, 'All')}>No matches · see all families</button>
      )}
    </div>
  )
}

export const example4 = ([query]) => {
  const text =
      'In the winter of 1948 the ferry stopped twice a day. We waited beside the harbour office. A lantern in the window told us when the next boat could sail.',
    s = query.trim(),
    i = s ? text.toLowerCase().indexOf(s.toLowerCase()) : -1
  return (
    <article className="w-paper">
      <b>Memories of the harbour</b>
      <span className="w-label">Interview 28 · transcript</span>
      {i < 0 ? (
        <p>{s ? 'No matching passage' : 'Type a word to find a passage'}</p>
      ) : (
        <blockquote style={{ font: '20px/1.5 Georgia' }}>
          {i > 35 ? '…' : ''}
          {text.slice(Math.max(0, i - 35), i)}
          <mark>{text.slice(i, i + s.length)}</mark>
          {text.slice(i + s.length, i + s.length + 37)}
          {i + s.length + 37 < text.length ? '…' : ''}
        </blockquote>
      )}
    </article>
  )
}

export const example5 = ([shade, power], set) => {
  const pitches = [
      ['Elm', 1, 0],
      ['Beech', 1, 0],
      ['Rock', 0, 1],
    ],
    find = (s, p) => pitches.filter((x) => (!s || x[1]) && (!p || x[2])),
    visible = find(shade, power)
  return (
    <div className="w-paper">
      <span className="w-label">Lakeside · {visible.length} pitches</span>
      <div className="w-head">{visible.map((x) => x[0]).join(' · ') || 'No pitch has both'}</div>
      {!visible.length && (
        <>
          <button onClick={() => set(0, false)}>
            Keep power only · {find(false, true).length} pitch
          </button>
          <button onClick={() => set(1, false)}>
            Keep shade only · {find(true, false).length} pitches
          </button>
        </>
      )}
      <small>
        Required · {[shade && 'Shade', power && 'Power'].filter(Boolean).join(' + ') || 'None'}
      </small>
    </div>
  )
}

export const example6 = ([area, view, stamp], set) => (
  <div className="w-paper">
    <div className="w-mono w-inset">
      /stamps?region={area.toLowerCase()}
      {view === 'Detail' ? '&item=' + stamp : ''}
    </div>
    {view === 'Detail' ? (
      <>
        <div className="w-art" style={{ width: 120, border: '5px dotted white' }} />
        <b>
          {area} · {stamp} · 1982
        </b>
        <button
          onClick={(e) => {
            const box = e.currentTarget.parentElement
            set(1, 'List')
            requestAnimationFrame(() => box.querySelector('[data-stamp="' + stamp + '"]')?.focus())
          }}
        >
          Back to {area}
        </button>
      </>
    ) : (
      ['Heron', 'Crane'].map((s) => (
        <button
          key={s}
          data-stamp={s}
          onClick={() => {
            set(2, s)
            set(1, 'Detail')
          }}
        >
          {area} · {s}
          {stamp === s ? ' ◀' : ''}
        </button>
      ))
    )}
  </div>
)

export const example7 = ([scope, query], set) => {
  const q = query.trim().toLowerCase(),
    all = [
      ['Scenery', 'Velvet curtain'],
      ['Costumes', 'Velvet cape'],
      ['Costumes', 'Velvet hat'],
      ['Scenery', 'Painted flats'],
    ].filter((x) => x[1].toLowerCase().includes(q)),
    hits = all.filter((x) => scope === 'All folders' || scope === x[0])
  return (
    <div className="w-paper">
      <b>
        {hits.length} in {scope} · {q || 'Everything'}
      </b>
      {hits.map(([dir, name]) => (
        <div key={name} className="w-line">
          {name}
          <small>{dir}</small>
        </div>
      ))}
      {hits.length < all.length && (
        <button onClick={() => set(0, 'All folders')}>Show {all.length} across all folders</button>
      )}
    </div>
  )
}

export const example8 = (remember, action, raw) => {
  const q = raw.toLowerCase().trim(),
    old = ['mint', 'thyme', 'sage'],
    recent =
      action === 'Clear'
        ? []
        : remember && action === 'New query' && q
          ? [q, ...old.filter((v) => v !== q)].slice(0, 3)
          : old
  return {
    title: recent.length ? 'Recent searches · ' + recent.length : 'History cleared',
    list: recent.length ? recent : ['No saved searches'],
    note: remember
      ? 'A new term moves to the front of the last three searches.'
      : 'Recording is off. Clear existing history separately.',
  }
}
