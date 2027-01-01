// Maps and diagrams · One independent export per handbook lesson.
export const example1 = ([line]) => (
  <div className="w-paper">
    <b>Change at Birch Square</b>
    <svg
      width="400"
      viewBox="0 0 280 155"
      role="img"
      aria-label="Two tram lines meet at the centre"
    >
      <path d="M20 77H260" stroke="#1b5481" strokeWidth={line === 'Coast' ? 9 : 4} />
      <path
        d="M74 16L140 77 212 139"
        stroke="#983e22"
        strokeWidth={line === 'Forest' ? 9 : 4}
        strokeDasharray="13 4"
        fill="none"
      />
      {[
        [20, 77],
        [260, 77],
        [74, 16],
        [212, 139],
        [140, 77],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={x === 140 ? 14 : 7}
          fill="#fff"
          stroke="#152335"
          strokeWidth="3"
        />
      ))}
      <circle cx="140" cy="77" r="7" fill="none" stroke="#152335" strokeWidth="2" />
    </svg>
    <b>{line === 'Coast' ? 'Port → Birch Square → Beach' : 'Lake → Birch Square → Woods'}</b>
  </div>
)

export const example2 = ([room], set) => {
  const names = ['Studio', 'Office', 'Kiln']
  return (
    <div className="w-paper">
      <svg role="img" aria-label={room + ' highlighted'} width="340" viewBox="0 0 240 140">
        {[
          [2, 2, 132, 136],
          [138, 2, 100, 64],
          [138, 70, 100, 68],
        ].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              stroke="#2d3943"
              fill={room === names[i] ? '#b5dfbf' : '#ede7dd'}
            />
            <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fill="#172433">
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="w-row">
        {names.map((k, i) => (
          <button key={k} aria-pressed={k === room} onClick={() => set(0, k)}>
            {i + 1} · {k}
          </button>
        ))}
      </div>
    </div>
  )
}

export const example3 = ([action]) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Library</b>
      <svg width="96" viewBox="0 0 96 35" aria-hidden="true">
        <path
          d="M4 17H88L74 5M88 17L74 29"
          transform={action === 'Return' ? 'rotate(180 48 17)' : undefined}
          stroke="#283759"
          strokeWidth="4"
          fill="none"
        />
      </svg>
      <b>Reader</b>
    </div>
    <div className="w-inset">
      {action === 'Borrow'
        ? 'The library lends a book to the reader.'
        : 'The reader returns the book to the library.'}
    </div>
  </div>
)

export const example4 = ([root, branch], set) => (
  <div className="w-paper">
    <button aria-expanded={root} onClick={() => set(0, !root)}>
      Orchestra {root ? '−' : '+'}
    </button>
    {root && (
      <ul style={{ borderLeft: '2px solid var(--wb)' }}>
        <li>
          <button aria-expanded={branch} onClick={() => set(1, !branch)}>
            Strings {branch ? '−' : '+'}
          </button>
          {branch && (
            <ul>
              <li>Violin</li>
              <li>Cello</li>
            </ul>
          )}
        </li>
        <li>Winds</li>
        <li>Percussion</li>
      </ul>
    )}
  </div>
)

export const example5 = ([zoom], set) => (
  <div className="w-paper">
    <div
      style={{
        background: 'linear-gradient(120deg,#e1ebcc 51%,#99c8dd 51% 59%,#ede5c8 59%)',
        padding: 12,
        borderRadius: 8,
        display: 'grid',
        gap: 16,
      }}
    >
      <div className="w-row">
        {zoom === 'District' ? (
          <button aria-label="3 bakeries · Expand group" onClick={() => set(0, 'Block')}>
            3
          </button>
        ) : (
          ['Rye', 'Roll', 'Bun'].map((k) => (
            <b className="w-chip" key={k}>
              {k}
            </b>
          ))
        )}
      </div>
      <b className="w-chip" style={{ justifySelf: 'end' }}>
        Cafe
      </b>
    </div>
    <button onClick={() => set(0, zoom === 'District' ? 'Block' : 'District')}>
      {zoom === 'District' ? 'Zoom in' : 'Zoom out'} · 4 places
    </button>
  </div>
)

export const example6 = ([v]) => (
  <div className="w-paper" style={{ alignItems: 'center' }}>
    <svg width="270" viewBox="0 0 200 112" role="img" aria-label={v + ' percent of full speed'}>
      <path d="M18 95A82 82 0 0 1 182 95" stroke="#d3dedc" strokeWidth="13" fill="none" />
      {Array.from({ length: 11 }, (_, i) => (
        <path
          key={i}
          d="M18 95H27"
          stroke="#1c564e"
          strokeWidth="3"
          transform={'rotate(' + i * 18 + ' 100 95)'}
        />
      ))}
      <path
        d="M100 95H31"
        stroke="#a7411a"
        strokeWidth="5"
        transform={'rotate(' + v * 1.8 + ' 100 95)'}
      />
      <circle cx="100" cy="95" r="7" fill="#16304a" />
    </svg>
    <div className="w-line" style={{ width: '100%' }}>
      <span>0</span>
      <b>{v}% speed</b>
      <span>100</span>
    </div>
  </div>
)

export const example7 = ([start, len]) => {
  const n = Math.max(0, Math.min(12, start + len) - Math.max(10, start))
  return (
    <div className="w-paper">
      <div className="w-line">
        <span>08:00</span>
        <span>17:00</span>
      </div>
      {[
        [10, 2],
        [start, len],
      ].map(([s, d], i) => (
        <div key={i}>
          <b>
            {i ? 'Choir' : 'Piano'} · {s}:00–{s + d}:00
          </b>
          <div style={{ background: '#e2e6e8' }}>
            <div
              style={{
                height: 18,
                marginLeft: ((s - 8) / 9) * 100 + '%',
                width: (d / 9) * 100 + '%',
                background: i ? '#903d26' : '#28546d',
              }}
            />
          </div>
        </div>
      ))}
      <span className={n ? 'w-error' : 'w-ok'}>{n ? n + ' h overlap' : 'No overlap'}</span>
    </div>
  )
}

export const example8 = ([n]) => (
  <div className="w-paper">
    <b>Trees per grove</b>
    <svg role="img" aria-label={'Elm 25, Birch ' + n} viewBox="0 0 270 154" width="320">
      <circle cx="56" cy="74" r="23" fill="#305555" />
      <circle cx="185" cy="74" r={23 * Math.sqrt(n / 25)} fill="#537358" />
    </svg>
    <div className="w-line">
      Elm · 25 <b>Birch · {n}</b>
    </div>
  </div>
)
