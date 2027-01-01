// Editorial typography · One independent export per handbook lesson.
export const example1 = ([mode, w]) => (
  <div className="w-paper" style={{ maxWidth: w, background: '#ffe8b3', color: '#382014' }}>
    <b className="w-label">Gallery 03 · March</b>
    <div
      style={{
        font: 'bold 2.15rem/1.04 Georgia',
        textWrap: mode === 'Balanced' ? 'balance' : 'wrap',
      }}
    >
      A quiet history of the moving image
    </div>
    <div style={{ borderTop: '6px solid', paddingTop: 8 }}>New works from the archive</div>
  </div>
)

export const example2 = ([measure, size]) => (
  <div
    style={{
      maxInlineSize: measure + 'ch',
      fontSize: size,
      fontFamily: 'Georgia',
      lineHeight: 1.6,
      margin: 'auto',
    }}
  >
    <b className="w-label">Notes from the trail</b>
    <p>
      At first light the narrow path disappeared into the pines. We followed the sound of running
      water until the trees opened onto a shallow stream.
    </p>
  </div>
)

export const example3 = ([kind, amount]) => (
  <div className="w-paper">
    <b className="w-label">PAPER & INK / Estimate 18</b>
    {[
      ['Print run', amount + '.11'],
      ['Binding', '18.88'],
      ['Freight', '11.11'],
    ].map(([k, v]) => (
      <div className="w-line" key={k}>
        <span>{k}</span>
        <strong
          style={{
            fontFamily: kind === 'Tabular' ? 'monospace' : 'Georgia',
            fontVariantNumeric: kind === 'Tabular' ? 'tabular-nums' : 'proportional-nums',
            fontSize: 23,
          }}
        >
          {v}
        </strong>
      </div>
    ))}
  </div>
)

export const example4 = ([size, ink]) => (
  <div className="w-paper">
    <style>
      {
        '.w-story::first-letter{float:left;font-size:var(--cap);line-height:.88;padding-inline-end:var(--capgap);color:var(--ruby)}'
      }
    </style>
    <p
      className="w-story"
      style={{
        '--ruby': ink === 'Red' ? '#9e2c24' : '#363179',
        '--cap': size === 'Large' ? '3.8em' : size === 'Small' ? '2.4em' : '1em',
        '--capgap': size === 'Plain' ? 0 : '5px',
        font: '19px/1.52 Georgia',
        maxWidth: '33ch',
      }}
    >
      When the mail boat came around the point, the whole island knew a letter had finally arrived.
      Someone rang the bell by the harbour.
    </p>
  </div>
)

export const example5 = ([district, open], set) => (
  <div className="w-paper">
    <span className="w-label">Reports · PDF</span>
    <strong
      style={{
        display: 'block',
        width: open ? '100%' : '19ch',
        maxWidth: '100%',
        whiteSpace: open ? 'normal' : 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}
    >
      Neighbourhood survey and recommendations — {district} district.pdf
    </strong>
    <button aria-expanded={open} onClick={() => set(1, !open)}>
      {open ? 'Shorten name' : 'Show full name'}
    </button>
  </div>
)

export const example6 = ([tracking, label]) => (
  <div className="w-paper" style={{ background: '#19263e', color: '#fff' }}>
    <span
      style={{
        letterSpacing: tracking / 100 + 'em',
        textTransform: 'uppercase',
        fontSize: 14,
        color: '#ffdd88',
        fontWeight: 700,
      }}
    >
      {label}
    </span>
    <div style={{ fontSize: '2rem', fontWeight: 650 }}>Brighton ↗</div>
    <div>Departing at 16:20</div>
  </div>
)

export const example7 = ([hang, size]) => (
  <div className="w-paper" style={{ paddingInlineStart: 38 }}>
    <div style={{ borderInlineStart: '1px dashed #9e8466' }}>
      <div
        style={{
          fontFamily: 'Georgia',
          fontSize: size,
          textIndent: hang ? '-.44em' : 0,
          lineHeight: 1.23,
        }}
      >
        “I shape every bowl with the morning light coming through the window.”
      </div>
      <div className="w-label" style={{ marginTop: 16 }}>
        June · Ceramicist
      </div>
    </div>
  </div>
)

export const example8 = ([open, kind], set) => (
  <div className="w-paper">
    <p style={{ fontFamily: 'Georgia', fontSize: 19, lineHeight: 1.55 }}>
      The pier first appeared in the {kind === 'Journal' ? 'dock log' : 'harbour plan'} in 1874.
      <button
        className="w-inline"
        aria-expanded={open}
        aria-label="[1] Source note"
        onClick={() => set(0, !open)}
      >
        [1]
      </button>{' '}
      The lighthouse followed two years later.
    </p>
    {open && (
      <div className="w-inset">
        1 · {kind === 'Map' ? 'Harbour plan · Sheet 7' : 'Dock journal · Folio 12'} · Sample archive
      </div>
    )}
  </div>
)
