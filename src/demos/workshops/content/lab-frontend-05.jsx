// Responsive media · One independent export per handbook lesson.
export const example1 = (w, d) => {
  const target = w * d,
    files = [320, 640, 960, 1440],
    pick = files.find((x) => x >= target) || files.at(-1)
  return {
    title: 'Planning estimate · ' + pick + 'w',
    bars: { 'Target pixels': target, 'File width': pick },
    unit: ' px',
    code:
      'sizes="' +
      w +
      'px"\nsrcset="' +
      files.map((n) => 'cover-' + n + '.jpg ' + n + 'w').join(', ') +
      '"',
    note:
      target > pick
        ? 'The largest version falls short by ' + (target - pick) + ' pixels.'
        : 'This model selects the smallest adequate file. Browser caching and data preferences can affect the real choice.',
  }
}

export const example2 = ([w]) => {
  const small = w < 360
  return (
    <div className="w-stack" style={{ width: w }}>
      <svg
        viewBox={small ? '0 0 200 210' : '0 0 410 155'}
        style={{ background: '#fdce8a', borderRadius: 12 }}
        role="img"
        aria-label="Bike day with two wheels"
      >
        <g
          transform={small ? 'translate(15 0)' : 'translate(10 0)'}
          fill="none"
          stroke="#2a3d3d"
          strokeWidth="5"
        >
          <circle cx="43" cy="88" r="33" />
          <circle cx="130" cy="88" r="33" />
          <path d="M43 88L69 42 88 88H43M88 88L115 42H69M130 88L110 28H125" />
        </g>
        <text
          x={small ? 19 : 190}
          y={small ? 174 : 90}
          fontFamily="Georgia"
          fontWeight="bold"
          fontSize="36"
          fill="#6e2518"
        >
          Bike day
        </text>
      </svg>
      <span className="w-card w-mono">{small ? 'compact.svg' : 'wide.svg'} · breakpoint 360px</span>
    </div>
  )
}

export const example3 = (a, w) => {
  const chosen = a ? 'AVIF' : w ? 'WebP' : 'JPEG'
  return {
    title: 'Selected source · ' + chosen,
    log: [
      a ? 'AVIF accepted' : 'AVIF skipped',
      ...(!a ? [w ? 'WebP accepted' : 'WebP skipped'] : []),
      ...(!a && !w ? ['Use JPEG fallback'] : []),
    ],
    code: '<picture>\n  <source type="image/avif" srcset="pot.avif">\n  <source type="image/webp" srcset="pot.webp">\n  <img src="pot.jpg" alt="Green clay pot">\n</picture>',
    note: 'Order matters. This exercise assumes working URLs and models declared format support.',
  }
}

export const example4 = ([d, enabled]) => {
  const size = 144,
    scale = enabled ? d : 1
  return (
    <div className="w-paper" style={{ alignItems: 'center' }}>
      <canvas
        aria-label="Compass pointing northeast"
        role="img"
        width={size * scale}
        height={size * scale}
        style={{ width: size, aspectRatio: '1' }}
        ref={(node) => {
          const c = node?.getContext('2d')
          if (!c) return
          c.setTransform(scale, 0, 0, scale, 0, 0)
          c.clearRect(0, 0, 144, 144)
          c.strokeStyle = '#21364d'
          c.beginPath()
          c.arc(72, 72, 61, 0, 2 * Math.PI)
          c.stroke()
          c.fillStyle = '#a93a23'
          c.beginPath()
          c.moveTo(102, 28)
          c.lineTo(62, 66)
          c.lineTo(82, 78)
          c.fill()
          c.fillStyle = '#223850'
          c.beginPath()
          c.moveTo(42, 116)
          c.lineTo(62, 66)
          c.lineTo(82, 78)
          c.fill()
          c.fillText('N', 68, 25)
        }}
      />
      <span>144 CSS px · {size * scale} bitmap px</span>
      <code>Target {144 * d} px</code>
    </div>
  )
}

export const example5 = ([state], set) => (
  <div className="w-paper">
    <b>Wind and waves · state preview</b>
    <div
      style={{
        aspectRatio: '16/9',
        display: 'grid',
        placeItems: 'center',
        background:
          state === 'Playing'
            ? 'repeating-radial-gradient(ellipse at bottom,#97cbd5 0 10%,#417597 11% 16%)'
            : 'linear-gradient(#f6ce99 0 46%,#397991 46% 100%)',
        borderRadius: 10,
      }}
    >
      {state === 'Poster' ? (
        <button onClick={() => set(0, 'Waiting')}>▶ Play preview</button>
      ) : (
        <span className="w-chip">
          {state === 'Waiting'
            ? 'Waiting for video'
            : state === 'Error'
              ? 'Video unavailable'
              : 'First video frame'}
        </span>
      )}
    </div>
    {state === 'Error' && (
      <details>
        <summary>Read transcript</summary>Watch the flags to see which way the wind is blowing.
      </details>
    )}
    <small>Illustrated state changes · no video request</small>
  </div>
)

export const example6 = ([pref, pause], set) => {
  const still = pref === 'Reduce' || pause
  return (
    <div className="w-paper">
      <style>
        {
          '@keyframes hbWind{to{stroke-dashoffset:-32}}@media(prefers-reduced-motion:reduce){.w-scene .hb-wind{animation:none!important}}'
        }
      </style>
      <b>Wind from the west → east</b>
      <svg viewBox="0 0 260 96" aria-label="Air flows to the right" role="img">
        {[22, 48, 74].map((y, i) => (
          <g key={i} stroke="var(--wc)" strokeWidth="4" fill="none">
            <path
              d={'M15 ' + y + 'H236'}
              className="hb-wind"
              strokeDasharray={still ? 'none' : '22 10'}
              style={{ animation: still ? 'none' : 'hbWind 1.5s linear infinite' }}
            />
            <path d={'M224 ' + (y - 9) + 'l13 9 -13 9'} />
          </g>
        ))}
      </svg>
      <button aria-pressed={pause} disabled={pref === 'Reduce'} onClick={() => set(1, !pause)}>
        {pref === 'Reduce' ? 'Still image' : pause ? 'Resume' : 'Pause'}
      </button>
    </div>
  )
}

export const example7 = (w, n) => {
  const h = (w * 3) / 4,
    mib = (w * h * 4) / 1048576
  return {
    title: w + ' × ' + h + ' pixels per slide',
    bars: {
      'One full slide': +mib.toFixed(2),
      'All full size': +(mib * n).toFixed(2),
      'All at half dimensions': +((mib * n) / 4).toFixed(2),
    },
    unit: ' MiB',
    note: 'This model assumes one four-byte pixel buffer per image. Compression, browser optimisations and extra copies change real measurements.',
  }
}

export const example8 = ([shape, width]) => {
  const [w, h] = shape.split(' by ').map(Number)
  return (
    <div className="w-paper" style={{ alignItems: 'center' }}>
      <div
        style={{
          aspectRatio: w + '/' + h,
          width,
          maxWidth: '100%',
          display: 'grid',
          placeItems: 'center',
          background: '#213646',
          color: 'white',
          borderRadius: 8,
        }}
      >
        <span>
          ▶ {w} : {h}
        </span>
      </div>
      <span className="w-note">
        At {width}px wide · {Math.round((width * h) / w)}px high
      </span>
      <code>
        aspect-ratio: {w} / {h}
      </code>
    </div>
  )
}
