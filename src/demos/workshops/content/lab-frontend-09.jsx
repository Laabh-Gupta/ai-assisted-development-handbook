// Drawing with SVG · One independent export per handbook lesson.
export const example1 = ([width, frame]) => {
  const box = frame === 'Whole' ? '0 0 200 125' : '45 20 110 70'
  return (
    <div className="w-paper">
      <svg
        viewBox={box}
        style={{ background: '#d5eff7', width, aspectRatio: '8/5', overflow: 'hidden' }}
        aria-label="Sun and cloud"
        role="img"
      >
        <circle cx="80" cy="48" r="35" fill="#ed9d39" />
        <path d="M50 100a20 20 0 0 1 5-40a40 40 0 0 1 74 4a20 20 0 0 1 6 36Z" fill="white" />
      </svg>
      <code className="w-mono">
        viewBox="{box}" · {width}px
      </code>
    </div>
  )
}

export const example2 = ([rule, r]) => (
  <div className="w-paper">
    <svg
      viewBox="0 0 240 130"
      style={{ background: 'repeating-linear-gradient(45deg,#ffe7b4 0 6px,#f2bd78 6px 12px)' }}
      role="img"
      aria-label={'Stamp using ' + rule}
    >
      <path
        fillRule={rule}
        d={
          'M38 10H202V120H38Z M' +
          (120 - r) +
          ' ' +
          (65 - r) +
          'h' +
          2 * r +
          'v' +
          2 * r +
          'h' +
          -2 * r +
          'Z'
        }
        fill="var(--wc)"
      />
    </svg>
    <code>
      fillRule · {rule} · {2 * r} units
    </code>
  </div>
)

export const example3 = ([shape, x], set, uid) => (
  <div className="w-paper">
    <svg viewBox="0 0 260 160" role="img" aria-label={shape + ' window with passing hills'}>
      <defs>
        <clipPath id={uid}>
          {shape === 'Round' ? (
            <circle cx="130" cy="80" r="76" />
          ) : (
            <rect x="54" y="4" width="152" height="152" rx="5" />
          )}
        </clipPath>
      </defs>
      <g clipPath={'url(#' + uid + ')'}>
        <rect width="260" height="160" fill="#efc789" />
        <g transform={'translate(' + x + ' 0)'}>
          <circle cx="99" cy="46" r="22" fill="#fcf9c9" />
          <path d="M0 118L64 59 123 107 175 38 260 111V160H0Z" fill="#476772" />
          <path d="M0 150Q110 45 260 140V160H0Z" fill="#235656" />
        </g>
      </g>
    </svg>
    <small>
      Window · {shape} · offset {x}
    </small>
  </div>
)

export const example4 = ([mode, colour], set, uid) => (
  <div className="w-paper">
    <svg viewBox="0 0 248 140" role="img" aria-label={mode + ' colour transition'}>
      <defs>
        <linearGradient
          id={uid}
          gradientUnits={mode === 'Shared' ? 'userSpaceOnUse' : 'objectBoundingBox'}
          x1="0"
          y1="0"
          x2={mode === 'Shared' ? 248 : 1}
          y2="0"
        >
          <stop stopColor="#f5a13c" />
          <stop offset="1" stopColor={colour === 'Teal' ? '#165769' : '#5f318a'} />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={i * 63} y="5" width="58" height="130" rx="26" fill={'url(#' + uid + ')'} />
      ))}
    </svg>
    <code className="w-mono">{mode === 'Shared' ? 'userSpaceOnUse' : 'objectBoundingBox'}</code>
  </div>
)

export const example5 = ([n, ink], set, uid) => (
  <div className="w-paper">
    <b>Snowfall · level {n}</b>
    <svg viewBox="0 0 300 65" role="img" aria-label={n + ' snowflakes'}>
      <defs>
        <symbol id={uid} viewBox="0 0 40 40">
          <path
            d="M20 2V38M4 11L36 29M4 29L36 11M14 7L20 12 26 7M14 33L20 28 26 33"
            stroke="currentColor"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </symbol>
      </defs>
      {Array.from({ length: n }, (_, i) => (
        <use
          key={i}
          href={'#' + uid}
          x={i * 50}
          y="10"
          width="44"
          height="44"
          color={ink === 'Blue' ? '#175887' : '#77467f'}
        />
      ))}
    </svg>
    <span className="w-note">One definition · {n} references</span>
  </div>
)

export const example6 = ([zoom, w]) => (
  <div className="w-paper">
    {['Fixed', 'Scaled'].map((label) => (
      <div key={label} className="w-stack">
        <b>
          {label} · {zoom}×
        </b>
        <svg
          viewBox="0 0 250 65"
          role="img"
          aria-label={label + ' trail'}
          style={{ overflow: 'hidden', background: 'var(--wt)' }}
        >
          <path
            d="M0 40Q45 1 90 35T175 24T250 32"
            transform={'translate(125 32) scale(' + zoom + ') translate(-125 -32)'}
            fill="none"
            stroke="var(--wc)"
            strokeWidth={w}
            vectorEffect={label === 'Fixed' ? 'non-scaling-stroke' : 'none'}
          />
        </svg>
      </div>
    ))}
  </div>
)

export const example7 = ([x, y]) => {
  const d = 'M15 120 Q' + x + ' ' + y + ' 265 120'
  return (
    <div className="w-paper">
      <svg viewBox="0 0 280 150" role="img" aria-label="Adjustable arch with construction guides">
        <polyline
          points={'15,120 ' + x + ',' + y + ' 265,120'}
          stroke="#737780"
          strokeDasharray="5 4"
          fill="none"
        />
        <path d={d} stroke="var(--wc)" strokeWidth="5" fill="none" />
        <circle cx={x} cy={y} r="7" fill="#bd4d26" />
        {[15, 265].map((cx) => (
          <rect key={cx} x={cx - 5} y="115" width="10" height="10" fill="#20324d" />
        ))}
      </svg>
      <code className="w-mono">{d}</code>
    </div>
  )
}

export const example8 = ([n], set, uid) => {
  const text = n + ' freshwater, ' + (12 - n) + ' salt water tanks.'
  return (
    <figure className="w-paper">
      <b>Aquarium collection</b>
      <svg
        role="img"
        aria-labelledby={uid + '-title'}
        aria-describedby={uid + '-desc'}
        viewBox="0 0 300 94"
      >
        <title id={uid + '-title'}>Tanks by water type</title>
        <desc id={uid + '-desc'}>{text}</desc>
        {Array.from({ length: 12 }, (_, i) => (
          <g
            key={i}
            transform={'translate(' + ((i % 6) * 50 + 2) + ' ' + (Math.floor(i / 6) * 46 + 2) + ')'}
          >
            <rect rx="6" width="43" height="40" fill={i < n ? '#246354' : '#225781'} />
            <text x="21" y="26" fill="white" textAnchor="middle">
              {i < n ? 'F' : 'S'}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>{text}</figcaption>
    </figure>
  )
}
