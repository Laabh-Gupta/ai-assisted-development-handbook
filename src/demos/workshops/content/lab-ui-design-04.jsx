// Images and identity · One independent export per handbook lesson.
export const example1 = ([anchor, frame]) => {
  const tall = frame === 'Portrait',
    position = anchor === 'Middle' ? 'center' : anchor.toLowerCase(),
    visible = !tall || anchor === 'Right',
    scene =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" width="480" height="240"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#7ca8b8"/><stop offset=".58" stop-color="#fbd79f"/><stop offset=".97" stop-color="#ef926f"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#50878c"/><stop offset="1" stop-color="#145465"/></linearGradient></defs><rect width="480" height="240" fill="url(#sky)"/><circle cx="93" cy="101" r="32" fill="#fff3bb"/><path d="M0 96L31 106 59 127 102 139 165 119 202 137 251 117 271 123 340 143V174H0" fill="#7d8890" opacity=".67"/><path d="M0 115L65 137 136 145 194 134 275 152V164H0" fill="#506a73"/><path d="M0 151H480V240H0Z" fill="url(#water)"/><path d="M78 154h28m-52 6h53m-33 6h60m-116 11h69m-26 7h52m-37 12h9m-33 7h50m-80 20h132" stroke="#f8d59b" stroke-width="3" stroke-linecap="round" opacity=".65"/><path d="M151 209l68-16 43-29 59-11 29-18 120-23 10 9v119H144Z" fill="#213d48"/><path d="M214 197l43-34 53-13 40-20 43-6 87-22v27l-59 8-66 14-28 12-56 11Z" fill="#647350"/><path d="M386 47h21l11 84h-44Z" fill="#fff8db"/><path d="M397 47h10l11 84h-16Z" fill="#d7bc9e"/><path d="M383 65h26l3 18h-32ZM378 103h36l2 15h-40Z" fill="#bd4435"/><path d="M378 48h37v6h-37zM383 47V27h27v20Z" fill="#203645"/><path d="M378 28l19-15 19 15Z" fill="#b2392d"/><path d="M388 32h8v10h-8zm11 0h6v10h-6z" fill="#fff7ac"/><path d="M392 91h6v9h-6zm-3 29h10v11h-10z" fill="#263c44"/><path d="M330 114h43v24h-43Z" fill="#f0dfc3"/><path d="M324 115l9-14h37l8 14z" fill="#a73e32"/><path d="M337 122h6v7h-6zm16 0h8v15h-8z" fill="#1d3941"/><path d="M193 167h39l-7 7h-25Z" fill="#70352a"/><path d="M213 126v37h-21zm4 10v27h14z" fill="#fffae1"/><path d="M181 182h29m5-3h16M97 226h47m26-9h19m74-38h14M1 211h20m116-14h18" stroke="#d7ece1" stroke-width="2"/><path d="M157 57q8-4 16 4 8-9 16-7M205 48q6-3 11 2 5-7 13-5M272 78q8-4 16 4 8-9 16-7" stroke="#254450" stroke-width="3" fill="none"/><path d="M275 240l38-50 83-9 12-19 72-14v92" fill="#142f39"/><path d="M426 189L480 158v82h-80" fill="#ba7550" opacity=".6"/></svg>',
      )
  return (
    <div className="w-paper" style={{ maxWidth: 630 }}>
      <div
        className="w-grid"
        style={{
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,186px),1fr))',
          gap: 20,
          alignItems: 'center',
        }}
      >
        <div className="w-stack">
          <b className="w-label">Original · 2 to 1</b>
          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 8 }}>
            <img
              alt="Small sailboat in the middle and a striped lighthouse on the far right"
              src={scene}
              style={{ width: '100%', display: 'block' }}
            />
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                height: '100%',
                width: tall ? '37.5%' : '100%',
                left: !tall
                  ? '0'
                  : position === 'center'
                    ? '31.25%'
                    : position === 'right'
                      ? '62.5%'
                      : '0',
                top: 0,
                border: '2px solid #fff',
                boxShadow: '0 0 0 400px #071c3599,inset 0 0 0 1px #1237',
              }}
            />
          </div>
          <div className="w-note">The white frame shows the part you keep.</div>
        </div>
        <div className="w-stack">
          <b className="w-label">{frame} crop</b>
          <img
            src={scene}
            alt={
              visible
                ? 'Lighthouse visible on the rocky headland'
                : anchor === 'Left'
                  ? 'Setting sun without the tower'
                  : 'Sailboat without the tower'
            }
            style={{
              width: tall ? 'min(100%,150px)' : '100%',
              aspectRatio: tall ? '3 / 4' : '2 / 1',
              height: 'auto',
              objectFit: 'cover',
              objectPosition: position,
              justifySelf: 'center',
              borderRadius: 8,
            }}
          />
        </div>
      </div>
      <div className={visible ? 'w-ok' : 'w-inset'} role="status">
        {visible
          ? 'The lantern and tower fit inside this frame.'
          : 'The tower is outside the crop. Try the right anchor.'}
      </div>
      <div className="w-mono">{'object-fit: cover; object-position: ' + position + ';'}</div>
    </div>
  )
}

export const example2 = ([fit, slot]) => (
  <div className="w-card" style={{ maxWidth: 220 }}>
    <svg
      viewBox="0 0 260 80"
      style={{ aspectRatio: slot === 'Square' ? '1' : '4 / 5', background: '#f2ebdb' }}
      preserveAspectRatio={'xMidYMid ' + (fit === 'Cover' ? 'slice' : 'meet')}
      aria-label="Drawing pencil"
      role="img"
    >
      <rect x="20" y="29" width="200" height="22" fill="#efad3a" />
      <rect x="10" y="29" width="24" height="22" fill="#da795b" />
      <path d="M220 29L250 40 220 51" fill="#cea27a" />
      <path d="M239 36L250 40 239 44" fill="#222" />
    </svg>
    <b>Studio pencil · 2B</b>
  </div>
)

export const example3 = ([name, photo]) => (
  <div className="w-paper">
    <span className="w-label">Volunteer desk</span>
    <div className="w-row">
      <span aria-hidden="true" className="w-avatar">
        {photo ? (
          <svg width="30" viewBox="0 0 30 30">
            <circle cx="15" cy="10" r="6" fill="#ffdfa9" />
            <path d="M4 28Q15 4 26 28" fill="#f0efe7" />
          </svg>
        ) : name === 'Guest' ? (
          '?'
        ) : (
          name
            .split(' ')
            .map((part) => Array.from(part)[0])
            .join('')
        )}
      </span>
      <div>
        <b>{name}</b>
        <div className="w-note">Morning shift</div>
      </div>
    </div>
  </div>
)

export const example4 = ([n, open], set) => {
  const people = ['Eli', 'Mia', 'Jo', 'Aya', 'Dev', 'Uma']
  return (
    <div className="w-paper">
      <b>Saturday print circle</b>
      <div className="w-row" style={{ gap: 0 }}>
        {people.slice(0, n).map((p) => (
          <span
            className="w-avatar"
            key={p}
            title={p}
            style={{ marginInlineEnd: -7, border: '2px solid white', width: 34, height: 34 }}
          >
            {p[0]}
          </span>
        ))}
        <button style={{ marginLeft: 12 }} aria-expanded={open} onClick={() => set(1, !open)}>
          {open ? 'Hide names' : '+' + (people.length - n) + ' more'}
        </button>
      </div>
      {open && <div>{people.join(' · ')}</div>}
    </div>
  )
}

export const example5 = ([n, fixed]) => (
  <div className="w-paper">
    <b>Landmark icons</b>
    <div className="w-row" style={{ alignItems: 'end', gap: 23 }}>
      {[24, n].map((s) => (
        <svg
          key={s}
          width={s}
          viewBox="0 0 24 24"
          role="img"
          aria-label={'Home at ' + s + ' pixels'}
        >
          <path
            d="M3 11L12 3 21 11V21H15V14H9V21H3Z"
            stroke="#1f425a"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect={fixed ? 'non-scaling-stroke' : 'none'}
            fill="none"
          />
        </svg>
      ))}
    </div>
  </div>
)

export const example6 = ([pattern], set) => {
  const art = { Herringbone: 45, Reed: 90, Stripe: 0 },
    paint = (k) =>
      'repeating-linear-gradient(' +
      art[k] +
      'deg,#803b26 0 8px,#ffe3ad 8px 16px,#263838 16px 20px)'
  return (
    <div className="w-paper">
      <div style={{ height: 124, background: paint(pattern) }} />
      <b>{pattern} · Cotton runner</b>
      <div className="w-row">
        {Object.keys(art).map((k) => (
          <button
            aria-label={k + ' weave'}
            key={k}
            aria-pressed={k === pattern}
            onClick={() => set(0, k)}
            style={{
              width: 46,
              background: paint(k),
              outline: k === pattern ? '3px solid #192841' : undefined,
              outlineOffset: 2,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export const example7 = ([w]) => (
  <div
    style={{
      maxWidth: '100%',
      width: w,
      background: '#fffbe9',
      padding: 13,
      border: '1px dashed #7a7564',
      containerType: 'inline-size',
    }}
  >
    <style>{'@container (max-width:175px){.w-coop-name{display:none}}'}</style>
    <div
      role="img"
      aria-label="Wheelhouse bicycle repair"
      className="w-row"
      style={{ justifyContent: 'center' }}
    >
      <svg width="43" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="18" fill="none" stroke="#2c503b" strokeWidth="3" />
        {[0, 45, 90, 135].map((a) => (
          <path
            key={a}
            d="M20 1V39"
            stroke="#2c503b"
            strokeWidth="2"
            transform={'rotate(' + a + ' 20 20)'}
          />
        ))}
      </svg>
      <b className="w-coop-name">Wheelhouse</b>
    </div>
  </div>
)

export const example8 = ([stop, n]) => (
  <div className="w-card">
    <svg viewBox="0 0 300 147" width="420" aria-label={'Selected stop ' + stop} role="img">
      <rect width="300" height="147" fill="#efe9d7" />
      <path d="M0 42L116 95 300 75" stroke="#7db4c2" strokeWidth="23" fill="none" />
      <path
        d="M41 124L88 82 165 35 241 114"
        fill="none"
        stroke="#474944"
        strokeDasharray="6 4"
        strokeWidth="3"
      />
      {[
        ['Bridge', 88, 82],
        ['Park', 165, 35],
        ['Market', 241, 114],
      ].map(([name, x, y]) => (
        <circle
          key={name}
          cx={x}
          cy={y}
          r={name === stop ? n : 6}
          fill={name === stop ? '#a22e14' : '#234353'}
          stroke="white"
          strokeWidth="3"
        />
      ))}
    </svg>
    <b>Next stop · {stop}</b>
  </div>
)
