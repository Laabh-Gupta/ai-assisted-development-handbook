// Space and composition · One independent export per handbook lesson.
export const example1 = ([groups, inside]) => (
  <div className="w-paper" style={{ gap: groups }}>
    {[
      ['Downloads', 'Wi-Fi only', 'Keep five episodes'],
      ['Listening', 'Skip silence', 'Auto play'],
    ].map(([title, ...list]) => (
      <div key={title} className="w-stack" style={{ gap: inside }}>
        <b className="w-label">{title}</b>
        {list.map((item, i) => (
          <div key={item} className="w-line">
            {item}
            <span className="w-chip">{i ? 'Off' : 'On'}</span>
          </div>
        ))}
      </div>
    ))}
  </div>
)

export const example2 = ([mode]) => (
  <div
    style={{
      display: 'grid',
      width: '100%',
      gap: 12,
      gridTemplateColumns:
        mode === 'Stack' ? '1fr' : mode === 'Equal' ? '1fr 1fr' : 'minmax(0,2fr) minmax(0,1fr)',
    }}
  >
    <div className="w-card">
      <div className="w-art" />
      <b className="w-head">Into the marsh</b>
    </div>
    <div className="w-stack">
      <div className="w-card">
        Local
        <br />
        <b>Night trains return</b>
      </div>
      <div className="w-card">
        Food
        <br />
        <b>Seven ways with pears</b>
      </div>
    </div>
  </div>
)

export const example3 = ([align, n]) => (
  <div className="w-paper">
    <b className="w-label">Evening ride</b>
    <div
      className="w-row"
      style={{ alignItems: align === 'Baseline' ? 'baseline' : 'center', gap: 6 }}
    >
      <strong style={{ fontSize: n, lineHeight: 1 }}>24.8</strong>
      <b>km/h</b>
      <span className="w-note">avg</span>
    </div>
    <div className="w-rule" />
    <span>East canal · 19 km</span>
  </div>
)

export const example4 = ([mode, current], set) => (
  <div className="w-paper" style={{ gap: 6 }}>
    {[
      ['Drizzle', '02:14', 'Pines'],
      ['Swallows', '00:38', 'Farm'],
      ['Ferry', '01:03', 'Bay'],
    ].map(([file, time, place]) => (
      <button
        key={file}
        aria-pressed={file === current}
        style={{ paddingBlock: mode === 'Compact' ? 6 : 16, justifyContent: 'space-between' }}
        onClick={() => set(1, file)}
      >
        {file}
        {(mode === 'Comfortable' || current === file) && (
          <span>
            {place} · {time}
          </span>
        )}
      </button>
    ))}
  </div>
)

export const example5 = ([offset, guides]) => (
  <svg
    width="170"
    viewBox="0 0 120 120"
    role="img"
    aria-label={'Play triangle offset ' + offset + ' pixels'}
  >
    <circle cx="60" cy="60" r="50" fill="#173b45" />
    <path d="M40 35L80 60 40 85Z" fill="#fdf6dc" transform={'translate(' + offset + ' 0)'} />
    {guides && <path d="M60 3V117M3 60H117" stroke="#df6925" strokeDasharray="3 3" />}
  </svg>
)

export const example6 = ([space]) => (
  <div className="w-paper" style={{ alignItems: 'center', gap: space, background: '#f9f3e6' }}>
    <b className="w-label">Studio No. 6</b>
    <svg width="120" height="134" viewBox="0 0 120 134" aria-label="Brass wristwatch" role="img">
      <rect x="42" y="0" width="36" height="134" fill="#6f4735" />
      <circle cx="60" cy="67" r="41" fill="#fffbf1" stroke="#bc9855" strokeWidth="6" />
      <path d="M42 56L60 67 76 44" stroke="#392616" strokeWidth="3" fill="none" />
    </svg>
    <div>Brass · 86 credits</div>
  </div>
)

export const example7 = ([align, pick], set) => (
  <div
    className="w-grid"
    style={{
      width: '100%',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      fontSize: 'clamp(14px,4.5cqi,16px)',
    }}
  >
    {[
      ['Ink', 'An hour with a brush.'],
      ['Clay', 'Try the wheel and glaze a small cup. Pick it up after the second firing.'],
    ].map(([name, desc]) => (
      <div key={name} className="w-card">
        <b>{name}</b>
        <p>{desc}</p>
        <button
          style={{ marginBlockStart: align ? 'auto' : 0, paddingInline: 3 }}
          aria-pressed={pick === name}
          onClick={() => set(1, name)}
        >
          {pick === name ? 'Selected' : 'Choose'}
        </button>
      </div>
    ))}
  </div>
)

export const example8 = ([u, dates]) => (
  <div className="w-paper" style={{ gap: 4 * u }}>
    {[
      ['19:00', 'String trio'],
      ['20:15', 'The harbour orchestra'],
    ].map(([time, act]) => (
      <div key={time} className="w-stack" style={{ gap: u }}>
        <span className="w-label">
          {time}
          {dates ? ' · 6 May' : ''}
        </span>
        <div className="w-head">{act}</div>
        <div className="w-note">Main hall · Set {time === '19:00' ? 1 : 2}</div>
      </div>
    ))}
  </div>
)
