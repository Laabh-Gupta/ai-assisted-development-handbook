// Wayfinding · One independent export per handbook lesson.
export const example1 = ([page], set) => {
  const path = ['Museum', 'Collection', 'Ceramics', 'Tea bowl'],
    i = path.indexOf(page)
  return (
    <div className="w-paper">
      <nav aria-label="Museum trail">
        <ol className="w-row" style={{ listStyle: 'none', padding: 0 }}>
          {path.slice(0, i + 1).map((name, j) => (
            <li key={name}>
              {j > 0 ? ' / ' : ''}
              {j === i ? (
                <span aria-current="page">{name}</span>
              ) : (
                <button className="w-inline" onClick={() => set(0, name)}>
                  {name}
                </button>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <div className="w-head">{page}</div>
      {i < 3 && <button onClick={() => set(0, path[i + 1])}>Open {path[i + 1]}</button>}
    </div>
  )
}

export const example2 = ([selected], set) => {
  const data = { Objects: '17 sightings', Nights: '4 clear skies', Gear: '2 telescopes' }
  return (
    <div className="w-paper">
      <span className="w-label">Sky log</span>
      <div className="w-row">
        <nav aria-label="Sky log views" className="w-stack">
          {Object.keys(data).map((k) => (
            <button
              key={k}
              aria-current={k === selected ? 'page' : undefined}
              onClick={() => set(0, k)}
              style={{
                border: 0,
                borderLeft: '4px solid ' + (k === selected ? 'var(--wc)' : 'transparent'),
                background: k === selected ? 'var(--wt)' : 'transparent',
                borderRadius: 2,
                fontWeight: k === selected ? 750 : 450,
              }}
            >
              {k}
            </button>
          ))}
        </nav>
        <div style={{ flex: '1 1 110px' }} className="w-head">
          {data[selected]}
        </div>
      </div>
    </div>
  )
}

export const example3 = ([n], set) => {
  const pages = Array.from({ length: 18 }, (_, i) => i + 1).filter(
    (x) => x === 1 || x === 18 || Math.abs(n - x) < 2,
  )
  return (
    <div className="w-paper">
      <b>Poster archive · {n} of 18</b>
      <nav aria-label="Poster pages" className="w-row">
        {pages.map((v, i) => (
          <span key={v}>
            {v - pages[i - 1] > 1 ? '… ' : ''}
            <button
              aria-current={n === v ? 'page' : undefined}
              aria-label={'Page ' + v}
              className={n === v ? 'w-cta' : ''}
              onClick={() => set(0, v)}
            >
              {v}
            </button>
          </span>
        ))}
      </nav>
    </div>
  )
}

export const example4 = ([size, open, last], set) => {
  const buttons = ['Crop', 'Adjust', 'Rotate', 'Export'],
    n = size === 'Compact' ? 2 : 4,
    button = (k) => (
      <button
        key={k}
        onClick={() => {
          set(2, k)
          set(1, false)
        }}
      >
        {k}
      </button>
    )
  return (
    <div className="w-paper">
      <div className="w-art" />
      <div className="w-row">
        {buttons.slice(0, n).map(button)}
        {n < 4 && (
          <button aria-expanded={open} onClick={() => set(1, !open)}>
            More …
          </button>
        )}
      </div>
      {open && n < 4 && <div className="w-inset w-row">{buttons.slice(n).map(button)}</div>}
      <span role="status">Selected tool · {last}</span>
    </div>
  )
}

export const example5 = ([n], set) => (
  <div className="w-paper">
    <b>Join the club · {n}/4</b>
    <ol style={{ listStyle: 'none', padding: 0 }} className="w-stack">
      {['Details', 'Interests', 'Schedule', 'Review'].map((t, i) => (
        <li
          key={t}
          aria-current={n === i + 1 ? 'step' : undefined}
          style={{ fontWeight: n === i + 1 ? 760 : 430 }}
        >
          {i + 1 < n ? '✓ Done' : i + 1 === n ? '● Now' : '○ Later'} · {t}
        </li>
      ))}
    </ol>
    <div className="w-line">
      <button disabled={n === 1} onClick={() => set(0, n - 1)}>
        Back
      </button>
      <button className="w-cta" disabled={n === 4} onClick={() => set(0, n + 1)}>
        Next
      </button>
    </div>
  </div>
)

export const example6 = ([open, dish], set) => (
  <div className="w-paper">
    {[
      ['Breakfast', 'Toast', 'Porridge'],
      ['Supper', 'Stew', 'Soup'],
    ].map(([group, ...dishes]) => (
      <div key={group} className="w-stack">
        <button
          aria-expanded={group === open}
          onClick={() => set(0, group === open ? 'Closed' : group)}
        >
          {group === open ? '−' : '+'} {group}
        </button>
        {group === open && (
          <div className="w-row" style={{ paddingLeft: 18 }}>
            {dishes.map((d) => (
              <button key={d} aria-pressed={dish === d} onClick={() => set(1, d)}>
                {d}
              </button>
            ))}
          </div>
        )}
      </div>
    ))}
    <b>Reading · {dish}</b>
  </div>
)

export const example7 = ([labels, tab], set) => (
  <div className="w-paper" style={{ maxWidth: 340 }}>
    <b className="w-label">City tram</b>
    <div className="w-head">{tab}</div>
    <div className="w-inset">
      {{ Routes: 'Line 5 · 6 stops', Tickets: '1 day pass', Alerts: 'West stop closed' }[tab]}
    </div>
    <nav aria-label="Tram sections" style={{ display: 'flex', gap: 4 }}>
      {['Routes', 'Tickets', 'Alerts'].map((x, i) => (
        <button
          key={x}
          aria-label={x}
          aria-pressed={tab === x}
          style={{ flex: 1, padding: 5, flexDirection: 'column' }}
          onClick={() => set(1, x)}
        >
          <span aria-hidden="true" style={{ fontSize: 20 }}>
            {['⇆', '▤', '!'][i]}
          </span>
          <span
            style={{
              visibility: labels === 'All' || x === tab ? 'visible' : 'hidden',
              fontSize: 12,
            }}
          >
            {x}
          </span>
        </button>
      ))}
    </nav>
  </div>
)

export const example8 = ([lesson, names], set) => {
  const lessons = ['First knot', 'Warp threads', 'Weave rows', 'Trim ends'],
    i = lessons.indexOf(lesson)
  return (
    <div className="w-paper">
      <b className="w-label">Weave / {i + 1}</b>
      <div className="w-head">{lesson}</div>
      <div className="w-rule" />
      <nav aria-label="Weaving lessons" className="w-line">
        {i > 0 && (
          <button onClick={() => set(0, lessons[i - 1])}>
            ← {names ? lessons[i - 1] : 'Previous'}
          </button>
        )}
        {i < 3 && (
          <button onClick={() => set(0, lessons[i + 1])}>
            {names ? lessons[i + 1] : 'Next'} →
          </button>
        )}
      </nav>
    </div>
  )
}
