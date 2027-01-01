// Colour and hierarchy · One independent export per handbook lesson.
export const example1 = ([sky, type]) => (
  <div
    className="w-art"
    style={{
      width: '100%',
      minHeight: 205,
      display: 'flex',
      alignItems: 'end',
      background:
        sky === 'Snow'
          ? 'linear-gradient(150deg,#abd5df 32%,#fff 32% 58%,#dce4e7 58%)'
          : 'linear-gradient(25deg,#222d54 45%,#dd7254 45% 66%,#f4b98a 66%)',
    }}
  >
    <div
      style={{
        width: '100%',
        padding: type === 'Fade' ? '75px 18px 16px' : '12px 18px',
        color: '#fff',
        background: type === 'Fade' ? 'linear-gradient(transparent,#09172b 51%)' : '#19293c',
      }}
    >
      <strong style={{ fontSize: 22 }}>Glacier path</strong>
      <div>North ridge · 6 km</div>
    </div>
  </div>
)

export const example2 = ([primary, current], set) => (
  <div className="w-paper">
    <b className="w-label">Letter to the choir</b>
    <div>Dress rehearsal moves to Friday.</div>
    <div className="w-row">
      {['Save draft', 'Preview', 'Send'].map((x) => (
        <button key={x} className={x === primary ? 'w-cta' : ''} onClick={() => set(1, x)}>
          {x}
        </button>
      ))}
    </div>
    <div className="w-note" role="status">
      {current === 'Nothing'
        ? 'Choose an action to try it here.'
        : 'Selected ' + current + ' · demo only'}
    </div>
  </div>
)

export const example3 = (grey, size) => {
  const c = grey / 255,
    l = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
    ratio = 1.05 / (l + 0.05),
    min = size === 'Large' ? 3 : 4.5
  return {
    title: ratio.toFixed(2) + ' to 1',
    metrics: {
      Foreground: '#' + grey.toString(16).padStart(2, '0').repeat(3),
      Background: '#ffffff',
    },
    bars: { Contrast: +ratio.toFixed(2), Target: min },
    total: 21,
    note:
      ratio >= min
        ? 'This pair meets the selected text threshold.'
        : 'Use a darker foreground on this white background.',
  }
}

export const example4 = ([grey, symbols]) => (
  <div className="w-paper" style={{ filter: grey ? 'grayscale(1)' : 'none' }}>
    <b>Dispatch list</b>
    {[
      ['P04', 'Express', '◆', '#8c271f'],
      ['P18', 'Standard', '●', '#0b674d'],
      ['P21', 'Collect', '■', '#453485'],
    ].map(([item, label, icon, color]) => (
      <div className="w-line" key={item}>
        <span>{item}</span>
        <b style={{ color }}>
          <span aria-hidden="true">{symbols ? icon : '●'}</span> {label}
        </b>
      </div>
    ))}
  </div>
)

export const example5 = ([theme, edge]) => (
  <div
    style={{
      width: '100%',
      position: 'relative',
      padding: 24,
      borderRadius: 8,
      background: theme === 'Night' ? '#131825' : '#e6e9ef',
    }}
  >
    <div
      style={{
        background: theme === 'Night' ? '#292f3f' : '#fff',
        color: theme === 'Night' ? '#fff' : '#182034',
        padding: '14px 14px 65px',
        borderRadius: 10,
      }}
    >
      Sketchbook · 03
    </div>
    <div
      style={{
        background:
          edge === 'Tint'
            ? theme === 'Night'
              ? '#474f69'
              : '#cfdefd'
            : theme === 'Night'
              ? '#292f3f'
              : '#fff',
        color: theme === 'Night' ? '#fff' : '#182034',
        padding: 14,
        margin: '-51px 0 0 18%',
        position: 'relative',
        borderRadius: 9,
        border: edge === 'Outline' ? '1px solid #8996ac' : 'none',
        boxShadow: edge === 'Shadow' ? '0 6px 18px #0005' : 'none',
      }}
    >
      <b>Pen tools</b>
      <div>Ink · Pencil · Chalk</div>
    </div>
  </div>
)

export const example6 = ([p, n]) => (
  <div className="w-paper">
    <span className="w-label">Bed 4 · Moisture</span>
    <b className="w-number">{p}%</b>
    <div style={{ display: 'flex', gap: 4 }}>
      {Array.from({ length: n }, (_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: 36,
            background: 'hsl(194 60% ' + (92 - (i * 62) / (n - 1)) + '%)',
            outline:
              Math.min(n - 1, Math.floor((p * n) / 100)) === i ? '2px solid #17253a' : 'none',
            outlineOffset: 2,
          }}
        />
      ))}
    </div>
    <div className="w-line">
      <span>Dry · 0%</span>
      <span>Wet · 100%</span>
    </div>
    <div>
      Band {Math.min(n, 1 + Math.floor((p * n) / 100))} of {n}
    </div>
  </div>
)

export const example7 = ([n, t]) => (
  <div className="w-paper">
    <div className="w-label">Loaf · {n} g</div>
    <div style={{ height: 34, position: 'relative', background: '#edf0f1' }}>
      <div
        style={{
          position: 'absolute',
          borderLeft: '2px solid #182338',
          left: '50%',
          insetBlock: -6,
        }}
      />
      <div
        style={{
          position: 'absolute',
          insetBlock: 4,
          left: 50 + Math.min(0, n - t) * 0.4 + '%',
          width: Math.abs(n - t) * 0.4 + '%',
          background: n < t ? '#ab5727' : '#076653',
        }}
      />
    </div>
    <div className="w-line">
      <b>{n === t ? 'On target' : Math.abs(n - t) + ' g ' + (n < t ? 'under' : 'over')}</b>
      <span>Goal {t} g</span>
    </div>
  </div>
)

export const example8 = ([area, hue]) => {
  const c = { Moss: '#154a36', Cobalt: '#213f9c', Brick: '#8c381e' }[hue]
  return (
    <div
      className="w-paper"
      style={{
        background: area === 'Full' ? c : '#fff9eb',
        color: area === 'Full' ? 'white' : '#251c14',
        borderInlineStart: area === 'Edge' ? '14px solid ' + c : 'none',
      }}
    >
      <div className="w-line">
        <b className="w-label">Orion cinema</b>
        <span style={{ color: area === 'Full' ? 'white' : c, fontSize: 30 }}>✺</span>
      </div>
      <div className="w-head">Silent Sundays</div>
      <div style={{ borderTop: '1px dashed', paddingTop: 10 }}>07 March · Screen B</div>
    </div>
  )
}
