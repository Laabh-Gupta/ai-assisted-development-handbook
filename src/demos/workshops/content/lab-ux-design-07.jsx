// Touch and small screens · One independent export per handbook lesson.
export const example1 = ([pos], set) => {
  const pieces = ['Prelude', 'March', 'Waltz']
  pieces.splice(pos - 1, 0, 'Encore')
  return (
    <div className="w-paper">
      <b>Rehearsal order</b>
      {pieces.map((name, i) => (
        <div className={name === 'Encore' ? 'w-line w-inset' : 'w-line'} key={name}>
          <span>
            {i + 1} · {name}
          </span>
          {name === 'Encore' && (
            <span className="w-row">
              <button
                disabled={pos === 1}
                onClick={() => set(0, pos - 1)}
                aria-label="Move encore up"
              >
                ↑
              </button>
              <button
                disabled={pos === 4}
                onClick={() => set(0, pos + 1)}
                aria-label="Move encore down"
              >
                ↓
              </button>
            </span>
          )}
        </div>
      ))}
      <output>Encore · {pos} of 4</output>
    </div>
  )
}

export const example2 = ([z], set) => (
  <div className="w-paper">
    <svg
      viewBox="0 0 240 110"
      role="img"
      aria-label={'Mosaic enlarged ' + z + ' times'}
      style={{ overflow: 'hidden', background: '#f2d8a5' }}
    >
      <g transform={'translate(120 55) scale(' + z + ')'}>
        {[43, 33, 24, 14, 7].map((v, i) => (
          <rect
            key={v}
            x={-v}
            y={-v}
            width={v * 2}
            height={v * 2}
            fill={['#20546c', '#e7ba70', '#883e27', '#fff1d4', '#20546c'][i]}
            transform="rotate(45)"
          />
        ))}
      </g>
    </svg>
    <div className="w-line">
      <button aria-label="Zoom out" onClick={() => set(0, z - 0.5)} disabled={z <= 1}>
        −
      </button>
      <button onClick={() => set(0, 1)}>Reset · {z}×</button>
      <button aria-label="Zoom in" disabled={z >= 4} onClick={() => set(0, z + 0.5)}>
        +
      </button>
    </div>
  </div>
)

export const example3 = ([count, down], set) => (
  <div className="w-paper">
    <span className="w-label">Lighting cue simulator</span>
    <div className="w-number">{count} fired</div>
    <button
      className="w-cta"
      style={{ minHeight: 70, transform: down ? 'scale(.96)' : 'none' }}
      disabled={count >= 8}
      onPointerDown={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId))
          e.currentTarget.releasePointerCapture(e.pointerId)
        set(1, true)
      }}
      onPointerUp={() => set(1, false)}
      onPointerLeave={() => set(1, false)}
      onPointerCancel={() => set(1, false)}
      onClick={() => {
        set(1, false)
        set(0, Math.min(8, count + 1))
      }}
    >
      {down ? 'Release here to fire' : count === 8 ? 'Sequence complete' : 'Run cue'}
    </button>
    <span className="w-note">Move away before release to cancel.</span>
  </div>
)

export const example4 = ([size, active], set) => (
  <div className="w-paper">
    <b>Voice memo · 00:48</b>
    <div className="w-row">
      {['Play', 'Pause', 'Stop'].map((name, i) => (
        <button
          key={name}
          aria-label={name}
          aria-pressed={active === name}
          style={{
            width: size,
            height: size,
            minHeight: size,
            padding: 0,
            border: '1px dashed #52708d',
            fontSize: 15,
          }}
          onClick={() => set(1, name)}
        >
          {['▶', 'Ⅱ', '■'][i]}
        </button>
      ))}
    </div>
    <output>
      {active} · target {size} × {size} px
    </output>
  </div>
)

export const example5 = ([open, saved], set) => (
  <div className="w-paper">
    <div className="w-line">
      <div>
        <b>Silver birch</b>
        <div className="w-note">{saved ? 'Saved to walk' : 'Observation 17'}</div>
      </div>
      <button
        aria-expanded={open}
        aria-label="More actions for silver birch"
        onClick={() => set(0, !open)}
      >
        More actions
      </button>
    </div>
    {open && (
      <div className="w-inset w-stack">
        <button
          onClick={(e) => {
            e.currentTarget.closest('.w-paper').querySelector('button').focus()
            set(1, !saved)
            set(0, false)
          }}
        >
          {saved ? 'Remove from walk' : 'Save observation'}
        </button>
        <details>
          <summary>Share reference</summary>Local ID · TREE-17
        </details>
      </div>
    )}
  </div>
)

export const example6 = ([inset, safe]) => (
  <div
    style={{
      position: 'relative',
      width: 250,
      background: 'white',
      border: '5px solid #283243',
      borderRadius: 24,
      overflow: 'hidden',
    }}
  >
    <div style={{ padding: 18 }}>
      <span className="w-label">Day admission</span>
      <div className="w-head">Museum pass</div>
    </div>
    <div
      style={{ padding: '12px 12px ' + (12 + (safe ? inset : 0)) + 'px', background: 'var(--wt)' }}
    >
      <div className="w-cta w-btn" style={{ width: '100%' }}>
        Show pass
      </div>
    </div>
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        bottom: 0,
        width: '100%',
        background: '#a3433050',
        height: inset,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {inset > 0 && (
        <div style={{ width: '34%', height: 4, borderRadius: 6, background: '#171e27' }} />
      )}
    </div>
  </div>
)

export const example7 = ([keys, mode]) => (
  <div
    style={{
      position: 'relative',
      width: 260,
      height: 322,
      overflow: 'hidden',
      background: '#fff',
      border: '5px solid #334155',
      borderRadius: 18,
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: '0 0 ' + (mode === 'Resize' ? keys : 0) + 'px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        gap: 9,
        padding: 12,
      }}
    >
      <label>
        Delivery note
        <input readOnly value="Side entrance" />
      </label>
      <div className="w-btn w-cta">Save note</div>
    </div>
    {keys > 0 && (
      <div
        style={{
          height: keys,
          position: 'absolute',
          bottom: 0,
          width: '100%',
          background: 'repeating-linear-gradient(90deg,#b6c0cf 0 2px,#d4dce7 2px 24px)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
        }}
      >
        <b style={{ background: 'white', padding: 4 }}>Keyboard</b>
      </div>
    )}
  </div>
)

export const example8 = ([n], set) => (
  <div className="w-paper">
    <span className="w-label">Paper fan · {n} / 3</span>
    <div
      style={{
        margin: '10px auto',
        width: [135, 100, 70][n - 1],
        height: 98,
        background:
          n === 1 ? '#e3b76f' : 'repeating-linear-gradient(90deg,#e3b76f 0 10px,#b2723b 10px 20px)',
        clipPath: n === 3 ? 'polygon(0 0,100% 0,54% 100%,46% 100%)' : 'none',
      }}
    />
    <output>{['Start with a sheet', 'Fold an accordion', 'Pinch the base'][n - 1]}</output>
    <div className="w-line">
      <button disabled={n === 1} onClick={() => set(0, n - 1)}>
        Previous
      </button>
      <button disabled={n === 3} onClick={() => set(0, n + 1)}>
        Next
      </button>
    </div>
  </div>
)
