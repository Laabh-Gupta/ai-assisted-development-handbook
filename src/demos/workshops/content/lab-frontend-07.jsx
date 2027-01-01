// Browser events · One independent export per handbook lesson.
export const example1 = ([bin, origin], set) => (
  <div className="w-paper">
    <b>Return bins</b>
    <div
      className="w-row"
      onClick={(e) => {
        const btn = e.target.closest('button[data-bin]')
        if (!btn || !e.currentTarget.contains(btn)) return
        set(0, btn.dataset.bin)
        set(1, e.target === btn ? 'Button' : 'Symbol')
      }}
    >
      {['Red', 'Green', 'Blue'].map((b) => (
        <button key={b} data-bin={b}>
          <span style={{ fontSize: 23 }} aria-hidden="true">
            ↩
          </span>{' '}
          {b}
        </button>
      ))}
    </div>
    <output className="w-inset">
      {origin} → button → {bin} bin
    </output>
  </div>
)

export const example2 = ([stop, trace], set) => (
  <div className="w-paper">
    <div
      className="w-card"
      onClickCapture={() => set(1, 'Board capture')}
      onClick={() => set(1, (t) => t + ' → Board bubble')}
    >
      <button
        onClick={(e) => {
          set(1, (t) => t + ' → Tile action')
          if (stop) e.stopPropagation()
        }}
      >
        Click tile · {stop ? 'stop' : 'continue'}
      </button>
    </div>
    <output>{trace || 'Press the tile to record a click.'}</output>
  </div>
)

export const example3 = ([weight, submitted], set) => {
  const valid = /^[1-9]$/.test(weight)
  return (
    <form
      className="w-paper"
      onSubmit={(e) => {
        e.preventDefault()
        set(1, e.defaultPrevented)
      }}
    >
      <label>
        Pumpkins · kilograms
        <input
          type="text"
          pattern="[1-9]"
          inputMode="numeric"
          maxLength={2}
          title="Use one whole number from 1 to 9"
          required
          value={weight}
          onChange={(e) => {
            set(0, e.target.value)
            set(1, false)
          }}
        />
      </label>
      <button type="submit">Make label</button>
      <output className={!valid ? 'w-error' : submitted ? 'w-ok' : 'w-inset'}>
        {!valid ? (
          'Enter one whole number from 1 to 9.'
        ) : submitted ? (
          <>
            <b>Farm stall · {Number(weight) * 1000} grams</b>
            <div className="w-mono">defaultPrevented = true</div>
          </>
        ) : (
          'Ready to calculate · press Enter'
        )}
      </output>
    </form>
  )
}

export const example4 = ([capture, value], set) => (
  <div className="w-paper">
    <b>Desk mixer · {value}%</b>
    <div
      style={{
        position: 'relative',
        height: 16,
        background: 'var(--wt)',
        borderRadius: 14,
        margin: 16,
      }}
    >
      <button
        aria-label="Channel handle"
        style={{
          position: 'absolute',
          left: value + '%',
          top: '50%',
          transform: 'translate(-50%,-50%)',
          background: 'var(--wc)',
          padding: 0,
          width: 32,
          touchAction: 'none',
          color: 'white',
        }}
        onPointerDown={(e) => {
          if (capture) e.currentTarget.setPointerCapture(e.pointerId)
          else if (e.currentTarget.hasPointerCapture(e.pointerId))
            e.currentTarget.releasePointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!(e.buttons & 1)) return
          const b = e.currentTarget.parentElement.getBoundingClientRect()
          set(1, Math.round(Math.max(0, Math.min(100, ((e.clientX - b.left) * 100) / b.width))))
        }}
        onClick={(e) => {
          if (e.detail === 0) set(1, (v) => Math.min(100, v + 1))
        }}
      >
        ↔
      </button>
    </div>
    <small>{capture ? 'Pointer captured during drag' : 'Only moves over the thumb'}</small>
    <label>
      Keyboard control
      <input type="range" value={value} onChange={(e) => set(1, Number(e.target.value))} />
    </label>
  </div>
)

export const example5 = (phase, key) => {
  const active = phase === 'Composing',
    submit = !active && key === 'Enter'
  return {
    title: submit ? 'Add word' : 'Keep editing',
    trail: ['compositionstart', active ? 'yama' : '山', ...(active ? [] : ['compositionend']), key],
    metrics: { isComposing: String(active), 'Added entries': Number(submit) },
    note: active
      ? 'Enter may confirm the input method choice. Let the keyboard finish.'
      : 'The input method has finished. A separate Enter can now submit.',
  }
}

export const example6 = (n, cmd) => {
  const single = cmd === 'Toggle grid'
  return {
    title: single ? 'Grid switched on' : 'Cursor at column ' + (2 + n),
    tokens: [
      'Initial',
      ...Array.from({ length: n }, (_, i) => (single ? 'Skip ' + (i + 1) : 'Move ' + (i + 1))),
    ],
    metrics: { 'Keydown events': 1 + n, 'Accepted actions': single ? 1 : 1 + n },
    note: 'The cursor begins in column one. Ignore repeats only for commands intended to fire once per press.',
  }
}

export const example7 = (n, clean, open) => {
  const live = clean ? Number(open) : n
  return {
    title: live + (live === 1 ? ' resize callback' : ' resize callbacks'),
    bars: { Registered: n, Removed: clean ? n - Number(open) : 0, Active: live },
    code: 'const scope = new AbortController()\nwindow.addEventListener("resize", resizeChart, { signal: scope.signal })\n// On unmount\nscope.abort()',
    note: 'Each visit registers a fresh function. Cleanup removes the earlier ones when their panels close.',
  }
}

export const example8 = (a, b, guard) => {
  const events = [
    ['Port', a],
    ['Hill', 50 + b],
  ].sort((x, y) => x[1] - y[1])
  return {
    title: 'Visible forecast · ' + (guard ? 'Hill' : events.at(-1)[0]),
    log: [
      '0 ms · request Port',
      '50 ms · request Hill',
      ...events.map(
        ([city, t]) => t + ' ms · ' + city + (guard && city === 'Port' ? ' ignored' : ' displayed'),
      ),
    ],
    note: 'Hill is the current selection. Compare response identity before changing the screen, even if Port finishes last.',
  }
}
