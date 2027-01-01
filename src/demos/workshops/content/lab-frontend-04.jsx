// Scroll and positioning · One independent export per handbook lesson.
export const example1 = ([mode, start]) => (
  <div className="w-paper">
    <b>Harbour tram · {mode}</b>
    <div
      tabIndex={0}
      aria-label="Tram stops"
      className="w-scroll"
      key={start}
      style={{ display: 'flex', gap: 8, scrollSnapType: mode === 'none' ? 'none' : 'x ' + mode }}
    >
      {['Market', 'Quayside', 'Abbey', 'Seafront', 'Terminal'].slice(start - 1).map((x, i) => (
        <div
          className="w-inset"
          key={x}
          style={{ scrollSnapAlign: 'start', flex: '0 0 82%', minHeight: 112 }}
        >
          <span className="w-number">{i + start}</span>
          <div>{x}</div>
        </div>
      ))}
    </div>
    <small>Scroll sideways for the next stop.</small>
  </div>
)

export const example2 = ([reserve, h]) => (
  <div className="w-paper">
    <button
      onClick={(e) => {
        const pane = e.currentTarget.nextElementSibling
        pane.scrollTop = pane.querySelector('h3').offsetTop - (reserve ? h : 0)
      }}
    >
      Jump to Tools
    </button>
    <div
      className="w-scroll"
      tabIndex={0}
      role="region"
      aria-label="Field manual"
      ref={(el) => {
        if (el) el.scrollTop = el.querySelector('h3').offsetTop - (reserve ? h : 0)
      }}
      style={{ height: 195, position: 'relative', border: '1px solid var(--wb)' }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: h,
          background: 'var(--wc)',
          color: 'white',
          padding: 6,
        }}
      >
        Field manual
      </div>
      <div style={{ height: 150, padding: 12 }}>
        Introduction · header offset {reserve ? h : 0}px
      </div>
      <h3 style={{ scrollMarginBlockStart: reserve ? h : 0 }}>Tools</h3>
      <p style={{ height: 250 }}>String, chalk and a ruler.</p>
    </div>
  </div>
)

export const example3 = ([mode]) => (
  <div className="w-paper">
    <span className="w-mono">overscroll-behavior-y: {mode}</span>
    <div
      className="w-scroll"
      style={{ height: 224, background: 'var(--wt)', padding: 12 }}
      tabIndex={0}
      aria-label="Shift report"
    >
      <b>Outer report · morning</b>
      <div
        className="w-card"
        style={{ height: 140, overflowY: 'auto', overscrollBehaviorY: mode, marginBlock: 10 }}
        tabIndex={0}
        aria-label="Machine log"
      >
        {Array.from({ length: 14 }, (_, i) => (
          <span className="w-mono" key={i}>
            Line {i + 1} · cycle {100 + i}
          </span>
        ))}
      </div>
      <div style={{ minHeight: 220 }}>Outer report · afternoon</div>
    </div>
  </div>
)

export const example4 = ([count, progress], set) => {
  const p = count <= 3 ? 100 : progress
  return (
    <div className="w-paper">
      <div className="w-line">
        <b>Bake a loaf</b>
        <output>{p}%</output>
      </div>
      <progress max="100" value={p} style={{ width: '100%' }} aria-label="Reading progress" />
      <div
        className="w-scroll"
        tabIndex={0}
        aria-label="Recipe steps"
        style={{ height: 180 }}
        ref={(el) => {
          if (el && Math.abs(el.scrollTop - ((el.scrollHeight - el.clientHeight) * p) / 100) > 4)
            el.scrollTop = ((el.scrollHeight - el.clientHeight) * p) / 100
        }}
        onScroll={(e) => {
          const el = e.currentTarget,
            range = el.scrollHeight - el.clientHeight
          set(1, range ? Math.max(0, Math.min(100, Math.round((100 * el.scrollTop) / range))) : 100)
        }}
      >
        {[
          'Weigh',
          'Combine',
          'Rest',
          'Fold',
          'Prove',
          'Shape',
          'Cover',
          'Chill',
          'Score',
          'Bake',
          'Cool',
          'Slice',
        ]
          .slice(0, count)
          .map((t, i) => (
            <div key={t} style={{ height: 58, padding: 10, borderBottom: '1px solid var(--wb)' }}>
              {i + 1} · {t}
            </div>
          ))}
      </div>
    </div>
  )
}

export const example5 = (gap, epsilon) => {
  const stick = gap <= epsilon
  return {
    title: stick ? 'Follow the new message' : 'Show a new-message button',
    bars: { 'Gap before insert': gap, 'Gap after insert': stick ? 0 : gap + 48 },
    unit: ' px',
    code: 'remaining = scrollHeight - clientHeight - scrollTop',
    note: stick
      ? 'The reader was already at the end within tolerance.'
      : 'The 48 px message is added below. Keep the reader in place.',
  }
}

export const example6 = ([keep, n]) => (
  <div className="w-paper">
    <b>Receipt 41 · {n} rows prepended</b>
    <div
      key={n + '-' + keep}
      ref={(el) => {
        if (el) el.scrollTop = keep ? n * 44 : 0
      }}
      tabIndex={0}
      className="w-scroll"
      style={{ height: 174, overflowAnchor: 'none' }}
    >
      {Array.from({ length: n + 7 }, (_, i) => 41 + i - n).map((k) => (
        <div
          key={k}
          style={{
            height: 44,
            padding: 10,
            background: k === 41 ? 'var(--wt)' : 'white',
            borderBottom: '1px solid var(--wb)',
          }}
        >
          Receipt {k}
        </div>
      ))}
    </div>
    <small>Offset correction · {keep ? n * 44 : 0}px</small>
  </div>
)

export const example7 = ([anchor, offset]) => (
  <div className="w-paper" style={{ position: 'relative' }}>
    <div className="w-label">Lot 72 · {anchor}</div>
    <div
      className="w-art"
      style={{ position: anchor === 'Artwork' ? 'relative' : 'static', margin: 10, height: 155 }}
    >
      <span
        style={{
          position: 'absolute',
          top: offset,
          insetInlineEnd: offset,
          background: '#722f27',
          color: 'white',
          padding: '5px 10px',
          borderRadius: 5,
        }}
      >
        Sold
      </span>
    </div>
    <b>Dusk at sea · woodcut</b>
  </div>
)

export const example8 = ([pos, z]) => (
  <div className="w-paper">
    <div style={{ position: 'relative', height: 184, isolation: 'isolate' }}>
      <div
        style={{
          position: 'absolute',
          inset: '0 25% 24% 0',
          background: '#efd3a6',
          padding: 12,
          zIndex: pos === 'Behind' ? 1 : 3,
        }}
      >
        Parcel A
        <div
          style={{
            position: 'absolute',
            zIndex: z,
            bottom: 18,
            right: '-22%',
            background: '#243551',
            color: 'white',
            padding: 10,
          }}
        >
          Label {z}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          inset: '32% 0 0 42%',
          zIndex: 2,
          background: '#96c5ba',
          padding: 9,
        }}
      >
        Parcel B
      </div>
    </div>
    <span className="w-mono">
      A ({pos === 'Behind' ? 1 : 3}) contains label ({z}) · B (2)
    </span>
  </div>
)
