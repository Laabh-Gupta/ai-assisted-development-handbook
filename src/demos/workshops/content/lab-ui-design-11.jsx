// Workspace panels · One independent export per handbook lesson.
export const example1 = ([width, layout]) => (
  <div className="w-card">
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: layout === 'Stacked' ? '1fr' : width + '% minmax(0,1fr)',
        gap: 10,
      }}
    >
      <div className="w-stack" style={{ alignContent: 'start' }}>
        <b>Inbox</b>
        <span className="w-inset">Band</span>
        <span>Studio</span>
      </div>
      <div style={{ borderInlineStart: '2px solid var(--wb)', padding: 10 }}>
        <b>Friday rehearsal</b>
        <p>Start at seven. The hall opens at six.</p>
      </div>
    </div>
  </div>
)

export const example2 = ([chosen, n, c], set) => (
  <div className="w-paper">
    <div className="w-row">
      <button
        aria-label="Select circle"
        onClick={() => set(0, 'Circle')}
        style={{
          width: 54,
          height: 54,
          borderRadius: 50,
          background: c === 'Brown' ? '#984527' : '#1b4c86',
          outline: chosen === 'Circle' ? '2px dashed #283856' : 'none',
          outlineOffset: 2,
        }}
      />
      <button
        onClick={() => set(0, 'Title')}
        style={{ fontSize: n, borderStyle: chosen === 'Title' ? 'dashed' : 'none' }}
      >
        Solstice
      </button>
    </div>
    <div className="w-inset">
      {chosen === 'Title' ? (
        <label>
          Title size · {n}px
          <input
            type="range"
            min={16}
            max={34}
            step={2}
            value={n}
            onChange={(e) => set(1, Number(e.target.value))}
          />
        </label>
      ) : (
        <button onClick={() => set(2, c === 'Brown' ? 'Blue' : 'Brown')}>
          Change circle colour
        </button>
      )}
    </div>
  </div>
)

export const example3 = ([id], set) => {
  const manuscripts = {
    A17: ['Cloud atlas', 'Shelf 6'],
    B34: ['The red ledger', 'Shelf 1'],
    D09: ['Bird notes', 'Shelf 9'],
  }
  return (
    <div className="w-paper">
      <b>Special collections</b>
      <div className="w-row">
        {Object.keys(manuscripts).map((k) => (
          <button key={k} aria-pressed={k === id} onClick={() => set(0, id === k ? 'None' : k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="w-inset">
        {manuscripts[id] ? (
          <>
            <div className="w-head">{manuscripts[id][0]}</div>
            {manuscripts[id][1]}
          </>
        ) : (
          'Select a manuscript'
        )}
      </div>
    </div>
  )
}

export const example4 = ([tool, full], set) => (
  <div className="w-paper">
    <div className="w-row">
      {['Brush', 'Eraser'].map((name) => (
        <button key={name} aria-pressed={tool === name} onClick={() => set(0, name)}>
          {name}
        </button>
      ))}
    </div>
    <button
      style={{
        minHeight: 124,
        background: full
          ? 'repeating-linear-gradient(45deg,#22475e 0 10px,#2a6571 10px 22px)'
          : '#fbf6eb',
        color: full ? '#fff' : '#263133',
      }}
      onClick={() => set(1, tool === 'Brush')}
    >
      {tool === 'Brush' ? 'Paint this tile' : 'Clear this tile'}
    </button>
    <output>
      {full ? 'Tile painted' : 'Blank tile'} · {tool} active
    </output>
  </div>
)

export const example5 = ([open, area], set) => (
  <div className="w-card" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr' }}>
    <div className="w-stack">
      <button
        aria-label={open ? 'Collapse rail' : 'Expand rail'}
        aria-expanded={open}
        onClick={() => set(0, !open)}
      >
        {open ? '«' : '»'}
      </button>
      {['Notes', 'Starred', 'Bin'].map((k, i) => (
        <button
          key={k}
          title={k}
          aria-label={k}
          aria-pressed={area === k}
          onClick={() => set(1, k)}
        >
          {['▤', '★', '×'][i]}
          {open && ' ' + k}
        </button>
      ))}
    </div>
    <div>
      <b>{area}</b>
      <p>
        {
          {
            Notes: 'On writing short stories',
            Starred: 'Book fair list',
            Bin: 'No discarded notes',
          }[area]
        }
      </p>
    </div>
  </div>
)

export const example6 = ([p, shape], set) => (
  <div
    className="w-card"
    style={{ display: 'grid', gridTemplateColumns: p === 'Top' ? '1fr' : 'auto 1fr' }}
  >
    <div
      role="group"
      aria-label="Shape tools"
      className="w-row"
      style={{ flexDirection: p === 'Top' ? 'row' : 'column' }}
    >
      {['Square', 'Dot', 'Line'].map((k, i) => (
        <button key={k} aria-label={k} aria-pressed={shape === k} onClick={() => set(1, k)}>
          {['□', '●', '╱'][i]}
        </button>
      ))}
    </div>
    <div className="w-inset" style={{ display: 'grid', placeItems: 'center', minHeight: 135 }}>
      <div
        aria-label={shape}
        role="img"
        style={{
          width: 54,
          height: shape === 'Line' ? 4 : 54,
          transform: shape === 'Line' ? 'rotate(-35deg)' : 'none',
          borderRadius: shape === 'Dot' ? '50%' : 2,
          background: 'var(--wc)',
        }}
      />
    </div>
  </div>
)

export const example7 = ([pin, name]) => (
  <div className="w-card">
    <div className="w-line">
      <span className={pin ? 'w-chip' : 'w-note'}>
        {pin ? 'Title pinned' : 'Title scrolls away'}
      </span>
      <button
        onClick={(e) => {
          const pane = e.currentTarget.parentElement.nextElementSibling
          pane.scrollTop = pane.scrollHeight
        }}
      >
        Last note
      </button>
    </div>
    <div
      className="w-scroll"
      role="region"
      aria-label="Condition report"
      tabIndex={0}
      style={{ maxHeight: 168 }}
    >
      <div className="w-inset" style={{ position: pin ? 'sticky' : 'static', top: 0 }}>
        <b>{name} · Condition report</b>
      </div>
      {[
        'Frame stable',
        'Surface dust',
        'Canvas intact',
        'Signature readable',
        'Backing replaced',
        'Next review in June',
      ].map((x, i) => (
        <div style={{ padding: 10, borderBottom: '1px solid var(--wb)' }} key={x}>
          {i + 1}. {x}
        </div>
      ))}
    </div>
  </div>
)

export const example8 = ([focus, text], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Draft 02</b>
      <button aria-pressed={focus} onClick={() => set(0, !focus)}>
        {focus ? 'Show tools' : 'Focus mode'}
      </button>
    </div>
    <textarea
      rows={3}
      aria-label="Poem"
      value={text}
      maxLength={96}
      style={{ fontFamily: 'Georgia', fontSize: 20 }}
      onChange={(e) => set(1, e.target.value)}
    />
    {!focus && (
      <div className="w-inset">
        {text.trim() ? text.trim().split(/\s+/).length : 0} words · Check the last line
      </div>
    )}
  </div>
)
