// Motion mechanics · One independent export per handbook lesson.
export const example1 = ([curve, go, ms], set) => (
  <div className="w-paper">
    {['linear', curve].map((name, i) => (
      <div key={i} className="w-stack">
        <span className="w-mono">{name}</span>
        <div style={{ background: '#eef0f4', borderRadius: 9 }}>
          <div
            style={{
              width: '15%',
              transform: 'translateX(' + (go ? 566.666 : 0) + '%)',
              transition: 'transform ' + ms + 'ms ' + name,
              background: i ? 'var(--wc)' : '#657384',
              borderRadius: 7,
              height: 26,
            }}
          />
        </div>
      </div>
    ))}
    <button onClick={() => set(1, !go)}>{go ? 'Return' : 'Send both carts'}</button>
  </div>
)

export const example2 = ([delay, replay], set) => (
  <div className="w-paper">
    <style>
      {
        '@keyframes hbDeparture{from{transform:translateY(12px);opacity:.3}to{transform:translateY(0);opacity:1}}'
      }
    </style>
    <div key={String(replay)} className="w-stack">
      {['East pier', 'Quay', 'Gardens', 'Lake', 'Cove', 'Plaza'].map((x, i) => (
        <div
          key={x}
          className="w-line"
          style={{ animation: 'hbDeparture 280ms ease-out ' + Math.min(i, 3) * delay + 'ms both' }}
        >
          <b>{x}</b>
          <span className="w-mono">+{Math.min(i, 3) * delay}ms</span>
        </div>
      ))}
    </div>
    <button onClick={() => set(1, !replay)}>Replay entrance</button>
  </div>
)

export const example3 = ([pivot, angle]) => (
  <div className="w-paper">
    <div
      style={{
        position: 'relative',
        aspectRatio: '1.45',
        background: 'var(--wt)',
        borderRadius: 8,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '21%',
          top: '30%',
          height: '45%',
          borderLeft: '4px solid #495369',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '29%',
          left: '21%',
          width: '40%',
          height: 6,
          background: 'var(--wc)',
          transformOrigin: pivot === 'Left' ? 'left center' : 'center',
          transform: 'rotate(' + angle + 'deg)',
          transition: 'transform .25s',
        }}
      />
      <i
        style={{
          position: 'absolute',
          top: '29%',
          left: '21%',
          width: 12,
          height: 12,
          transform: 'translate(-50%,-25%)',
          background: '#aa481b',
          borderRadius: 12,
        }}
      />
    </div>
    <code>
      {pivot} pivot · {angle}°
    </code>
  </div>
)

export const example4 = ([n, ms], set) => {
  const d = 'M15 108C38 15 76 136 101 62S184 140 216 56Q230 18 280 22'
  return (
    <div className="w-paper">
      <svg viewBox="0 0 300 130" role="img" aria-label={n + ' percent of the ridge'}>
        <path d={d} fill="none" stroke="#dedfe0" strokeWidth="8" />
        <path
          d={d}
          fill="none"
          pathLength="100"
          stroke="var(--wc)"
          strokeWidth="6"
          strokeDasharray="100"
          strokeDashoffset={100 - n}
          style={{ transition: 'stroke-dashoffset ' + ms + 'ms ease' }}
        />
        <circle cx="15" cy="108" r="7" fill="var(--wc)" />
        <circle cx="280" cy="22" r="7" fill="#b54c28" />
      </svg>
      <div className="w-line">
        <b>Camp → Lookout · {n}%</b>
        <button onClick={() => set(0, n === 100 ? 0 : 100)}>
          {n === 100 ? 'Return' : 'Trace route'}
        </button>
      </div>
    </div>
  )
}

export const example5 = ([mode, time], set) => (
  <div className="w-paper">
    <div
      role="img"
      aria-label={mode + ' map with a central station'}
      style={{
        position: 'relative',
        height: 175,
        borderRadius: 11,
        overflow: 'hidden',
        background:
          'repeating-radial-gradient(ellipse at 80% 25%,#e3ecc8 0 12px,#a1ba83 13px 14px)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'repeating-linear-gradient(90deg,transparent 0 31px,white 32px 37px),repeating-linear-gradient(0deg,#c8d8da 0 22px,white 23px 28px)',
          opacity: mode === 'Streets' ? 1 : 0,
          transition: 'opacity ' + time + 'ms',
        }}
      />
      <span
        className="w-avatar"
        style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}
      >
        S
      </span>
    </div>
    <button onClick={() => set(0, mode === 'Streets' ? 'Terrain' : 'Streets')}>
      Show {mode === 'Streets' ? 'terrain' : 'streets'} · {time} ms
    </button>
  </div>
)

export const example6 = ([open, length], set) => (
  <div className="w-paper">
    <button aria-expanded={open} onClick={() => set(0, !open)}>
      Assembly notes · {open ? '−' : '+'}
    </button>
    <div
      style={{
        display: 'grid',
        gridTemplateRows: open ? '1fr' : '0fr',
        transition: 'grid-template-rows .45s ease',
      }}
      aria-hidden={!open}
      inert={!open}
    >
      <div style={{ minHeight: 0, overflow: 'hidden' }}>
        <p>
          Lay out both shelves on a soft cloth.{' '}
          {length === 'Long' &&
            'Match each lettered peg with the same letter on the bracket. Fit the lower shelf first, then line up the upper shelf. Keep the spare parts in the envelope. '}
          Check the finished alignment.
        </p>
      </div>
    </div>
    <small>
      {length} instructions · {open ? '1fr' : '0fr'}
    </small>
  </div>
)

export const example7 = ([play, s], set) => (
  <div className="w-paper" style={{ alignItems: 'center' }}>
    <style>{'@keyframes hbDisc{to{transform:rotate(360deg)}}'}</style>
    <div
      aria-hidden="true"
      style={{
        width: 154,
        aspectRatio: '1',
        borderRadius: '50%',
        background:
          'radial-gradient(circle,#fff 0 4%,#de7954 5% 34%,transparent 35%),repeating-radial-gradient(circle,#172338 0 5px,#445169 6px 7px)',
        animation: 'hbDisc ' + s + 's linear infinite',
        animationPlayState: play ? 'running' : 'paused',
      }}
    >
      <div
        style={{
          margin: '9% auto',
          width: 12,
          height: 12,
          background: '#ffe384',
          borderRadius: '50%',
        }}
      />
    </div>
    <button onClick={() => set(0, !play)}>
      {play ? 'Pause' : 'Play'} · {s}s per turn
    </button>
  </div>
)

export const example8 = ([shift, play], set) => (
  <div className="w-paper">
    <style>
      {'@keyframes hbBelt{from{background-position:0 0}to{background-position:var(--shift) 0}}'}
    </style>
    <div
      style={{
        height: 72,
        background: 'linear-gradient(90deg,#27444a 0 60%,#eac169 60% 100%) 0 0 / 48px 100%',
        borderBlock: '8px solid #162a32',
        '--shift': shift === 'Full tile' ? '48px' : '30px',
        animation: 'hbBelt 1.2s linear infinite',
        animationPlayState: play ? 'running' : 'paused',
      }}
    />
    <div className="w-stack">
      <b>First and last frames</b>
      {[0, shift === 'Full tile' ? 48 : 30].map((x) => (
        <div
          key={x}
          style={{
            height: 18,
            background:
              'linear-gradient(90deg,#27444a 0 60%,#eac169 60% 100%) ' + x + 'px 0 / 48px 100%',
          }}
        />
      ))}
    </div>
    <code>Tile 48px · move {shift === 'Full tile' ? 48 : 30}px</code>
    <div className={shift === 'Full tile' ? 'w-ok' : 'w-inset'}>
      {shift === 'Full tile'
        ? 'The stripes align when the loop restarts.'
        : 'The stripes jump by 18px when the loop restarts.'}
    </div>
    <button onClick={() => set(1, !play)}>{play ? 'Stop' : 'Start'} belt</button>
  </div>
)
