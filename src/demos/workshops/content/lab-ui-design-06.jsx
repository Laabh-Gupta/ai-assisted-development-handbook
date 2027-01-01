// Selection controls · One independent export per handbook lesson.
export const example1 = ([paper], set) => (
  <form className="w-paper" onSubmit={(e) => e.preventDefault()}>
    <fieldset className="w-stack" style={{ border: 0, padding: 0 }}>
      <legend>Choose a finish</legend>
      {[
        ['Matte', 'Soft texture, low glare'],
        ['Glossy', 'Sharp reflections'],
      ].map(([k, d]) => (
        <label
          className="w-card"
          style={{
            cursor: 'pointer',
            borderColor: k === paper ? 'var(--wc)' : 'var(--wb)',
            background: k === paper ? 'var(--wt)' : 'white',
          }}
          key={k}
        >
          <span className="w-row">
            <input type="radio" name="finish" checked={k === paper} onChange={() => set(0, k)} />
            <b>{k}</b>
          </span>
          {d}
        </label>
      ))}
    </fieldset>
  </form>
)

export const example2 = ([a, b, c], set) => {
  const values = [a, b, c]
  return (
    <div className="w-paper">
      <label className="w-row">
        <input
          type="checkbox"
          checked={values.every(Boolean)}
          ref={(el) => {
            if (el) el.indeterminate = values.some(Boolean) && !values.every(Boolean)
          }}
          onChange={(e) => values.forEach((_, i) => set(i, e.target.checked))}
        />
        <b>Include all · {values.filter(Boolean).length}/3</b>
      </label>
      <div className="w-rule" />
      {['Notes', 'Sketches', 'References'].map((x, i) => (
        <label className="w-row" key={x}>
          <input type="checkbox" checked={values[i]} onChange={(e) => set(i, e.target.checked)} />
          {x}
        </label>
      ))}
    </div>
  )
}

export const example3 = ([n], set) => (
  <div className="w-paper">
    <b>Guest bike rack</b>
    <div style={{ display: 'flex', gap: 7 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            width: '20%',
            height: 44,
            border: '2px solid var(--wc)',
            borderRadius: '16px 16px 3px 3px',
            background: i <= n ? 'var(--wc)' : 'transparent',
          }}
        />
      ))}
    </div>
    <div className="w-line">
      <button aria-label="Remove bicycle" disabled={!n} onClick={() => set(0, Math.max(0, n - 1))}>
        −
      </button>
      <output>{n} of 5</output>
      <button
        aria-label="Add bicycle"
        disabled={n === 5}
        onClick={() => set(0, Math.min(5, n + 1))}
      >
        +
      </button>
    </div>
    <span>{n === 5 ? 'Rack full' : 5 - n + ' spaces left'}</span>
  </div>
)

export const example4 = ([a, b, c], set) => {
  const v = [a, b, c],
    filters = ['Local', 'Open', 'Step free'],
    shops = [
      ['Pin', 1, 1, 1],
      ['Foam', 0, 1, 1],
      ['Dye', 1, 0, 0],
      ['Glass', 1, 1, 0],
    ]
  return (
    <div className="w-paper">
      <div className="w-row">
        {filters.map(
          (x, i) =>
            v[i] && (
              <button key={x} aria-label={'Remove ' + x} onClick={() => set(i, false)}>
                {x} ×
              </button>
            ),
        )}
        {v.some(Boolean) ? (
          <button className="w-inline" onClick={() => v.forEach((_, i) => set(i, false))}>
            Clear all
          </button>
        ) : (
          'All studios'
        )}
      </div>
      <b>
        {shops
          .filter((row) => v.every((val, i) => !val || row[i + 1]))
          .map((r) => r[0])
          .join(' · ')}
      </b>
    </div>
  )
}

export const example5 = ([view], set) => (
  <div className="w-paper">
    <div role="group" aria-label="Album display" className="w-row" style={{ gap: 0 }}>
      {['Tiles', 'List'].map((x) => (
        <button
          key={x}
          style={{ borderRadius: 3 }}
          aria-pressed={view === x}
          onClick={() => set(0, x)}
        >
          {x}
        </button>
      ))}
    </div>
    <div className={view === 'List' ? 'w-stack' : 'w-grid'}>
      {['Fjord', 'Teal', 'Gale'].map((x, i) => (
        <div key={x} className={view === 'List' ? 'w-row' : 'w-stack'}>
          <div
            style={{
              width: view === 'List' ? 35 : '100%',
              aspectRatio: '1.5',
              background:
                'repeating-radial-gradient(circle at 22% 48%,#fff7da 0 3px,' +
                ['#8c533b', '#205950', '#4a4188'][i] +
                ' 4px 13px)',
            }}
          />
          <b>{x}</b>
        </div>
      ))}
    </div>
  </div>
)

export const example6 = ([active], set) => (
  <div className="w-paper">
    <b>Interview · 00:12</b>
    <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', height: 82, gap: 3 }}>
      {[3, 8, 6, 4, 1, 1, 1, 7, 6, 9, 4, 7, 1, 1, 3, 6].map((h, i) => (
        <span
          key={i}
          style={{
            flex: 1,
            height: h * 8,
            background: h === 1 && active ? '#c45022' : '#375467',
            boxShadow: h === 1 && active ? '0 0 0 4px #ffcd98' : 'none',
          }}
        />
      ))}
    </div>
    <div className="w-line">
      <button role="switch" aria-checked={active} onClick={() => set(0, !active)}>
        <span className="w-dot" style={{ background: active ? '#187048' : '#89939c' }} /> Mark
        silence
      </button>
      <span>{active ? 'On · 2 gaps' : 'Off'}</span>
    </div>
  </div>
)

export const example7 = ([n], set) => (
  <form className="w-paper">
    <fieldset style={{ border: 0, padding: 0 }}>
      <legend>Chilli level</legend>
      <div className="w-row">
        {['Gentle', 'Mild', 'Warm', 'Hot', 'Fiery'].map((label, i) => (
          <label
            key={label}
            className="w-stack"
            style={{ textAlign: 'center', color: i < n ? '#8a321f' : '#4b5462' }}
          >
            <span aria-hidden="true" style={{ fontSize: 24 }}>
              {i < n ? '◆' : '◇'}
            </span>
            <input
              type="radio"
              aria-label={i + 1 + ' ' + label}
              name="heat"
              checked={n === i + 1}
              onChange={() => set(0, i + 1)}
            />
          </label>
        ))}
      </div>
    </fieldset>
    <output>
      {n} of 5 · {['Gentle', 'Mild', 'Warm', 'Hot', 'Fiery'][n - 1]}
    </output>
  </form>
)

export const example8 = ([glaze], set) => {
  const colors = { Lagoon: '#40768a', Petrol: '#205065', Spruce: '#245449' }
  return (
    <div className="w-paper" style={{ alignItems: 'center' }}>
      <svg width="125" viewBox="0 0 110 130" aria-label={glaze + ' vase'} role="img">
        <path fill={colors[glaze]} d="M38 8H72V36C112 68 101 90 81 120H29C9 90 -2 68 38 36Z" />
        <path d="M19 69Q55 88 91 69" stroke="#f4d9ae" strokeWidth="4" fill="none" />
      </svg>
      <b>Glaze · {glaze}</b>
      <div className="w-row">
        {Object.entries(colors).map(([name, c]) => (
          <button
            key={name}
            aria-label={name + ' glaze'}
            aria-pressed={name === glaze}
            onClick={() => set(0, name)}
            style={{
              background: c,
              color: 'white',
              width: 38,
              borderRadius: '50%',
              boxShadow: name === glaze ? '0 0 0 2px white,0 0 0 4px #243043' : 'none',
            }}
          >
            {name === glaze ? '✓' : ''}
          </button>
        ))}
      </div>
    </div>
  )
}
