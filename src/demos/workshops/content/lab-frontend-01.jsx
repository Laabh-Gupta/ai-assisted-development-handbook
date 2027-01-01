// Native HTML features · One independent export per handbook lesson.
export const example1 = ([open], set) => (
  <div className="w-paper">
    <b>Handbound journal · linen</b>
    <details
      open={open}
      onToggle={(e) => {
        if (e.currentTarget.open !== open) set(0, e.currentTarget.open)
      }}
    >
      <summary>Care instructions</summary>
      <div className="w-inset" style={{ marginTop: 12 }}>
        Store flat and dry. Brush dust off the cover with a soft cloth.
      </div>
    </details>
    <span className="w-mono">details.open = {String(open)}</span>
  </div>
)

export const example2 = ([fabric], set, uid) => {
  const names = ['Linen', 'Wool', 'Denim', 'Linen blend']
  return (
    <div className="w-paper">
      <label>
        Fabric name
        <input list={uid} value={fabric} onChange={(e) => set(0, e.target.value)} />
      </label>
      <datalist id={uid}>
        {names.map((x) => (
          <option value={x} key={x} />
        ))}
      </datalist>
      <div className="w-note">Suggestions · {names.join(', ')}</div>
      <output className="w-inset">
        {!fabric.trim()
          ? 'Enter a material'
          : names.includes(fabric)
            ? 'Listed material · ' + fabric
            : 'Custom material · ' + fabric}
      </output>
    </div>
  )
}

export const example3 = ([n]) => (
  <div className="w-paper">
    <label className="w-stack">
      <b>Indigo tank · {n}%</b>
      <meter
        min="0"
        low="20"
        high="80"
        optimum="100"
        max="100"
        value={n}
        style={{ width: '100%', height: 44 }}
      >
        {n}%
      </meter>
    </label>
    <span className={n < 20 ? 'w-error' : 'w-ok'}>
      {n < 20 ? 'Refill soon' : n >= 80 ? 'Well stocked' : 'Enough for the next sheet'}
    </span>
    <code className="w-mono">min 0 · low 20 · high 80 · max 100</code>
  </div>
)

export const example4 = ([n], set) => (
  <form className="w-paper" onSubmit={(e) => e.preventDefault()}>
    <label>
      Shirts · packs of 6
      <input
        required
        type="number"
        min="12"
        max="60"
        step="6"
        value={n}
        onChange={(e) => {
          if (e.target.value) set(0, Math.max(6, Math.min(66, Number(e.target.value))))
        }}
      />
    </label>
    <span className="w-mono">
      {n < 12 ? 'rangeUnderflow' : n > 60 ? 'rangeOverflow' : n % 6 ? 'stepMismatch' : 'valid'}
    </span>
    <button type="button" onClick={(e) => e.currentTarget.form.reportValidity()}>
      Check with browser
    </button>
    <small>Choose 12, 18, 24 … up to 60.</small>
  </form>
)

export const example5 = ([yes, state], set) => (
  <form
    className="w-paper"
    onSubmit={(e) => {
      e.preventDefault()
      const el = e.currentTarget
      el.querySelector('output').textContent = new URLSearchParams(new FormData(el)).toString()
    }}
    onChange={(e) => {
      e.currentTarget.querySelector('output').textContent = 'Inspect again'
    }}
  >
    <input type="hidden" name="batch" value="Spring" />
    <label>
      Paper code
      <input name="paper" readOnly value="A7" disabled={state === 'Disabled'} />
    </label>
    <label className="w-row">
      <input
        type="checkbox"
        name="lanyard"
        value="yes"
        checked={yes}
        onChange={(e) => set(0, e.target.checked)}
      />
      Lanyard
    </label>
    <button>Inspect submission</button>
    <output key={state + String(yes)} className="w-inset w-mono">
      Expected · batch=Spring{state !== 'Disabled' ? '&paper=A7' : ''}
      {yes ? '&lanyard=yes' : ''}
    </output>
  </form>
)

export const example6 = ([event]) => {
  const date = event === 'Open day' ? '2027-05-16' : '2027-05-16T10:00:00+01:00'
  return (
    <div className="w-paper">
      <span className="w-label">Observatory · {event}</span>
      <time className="w-head" dateTime={date}>
        Sunday 16 May 2027{event === 'Demo start' ? ' · 10 am BST' : ''}
      </time>
      <code className="w-mono w-inset">datetime="{date}"</code>
    </div>
  )
}

export const example7 = ([width, pad], set, uid) => (
  <div className="w-paper">
    <div
      style={{
        width: '90%',
        maxWidth: 250,
        padding: (pad / (width + 2 * pad)) * 90 + '%',
        background: '#f2eada',
        border: '4px solid #573419',
        margin: 'auto',
      }}
    >
      <div className="w-art" />
    </div>
    <label>
      Photo · {width} cm
      <input
        id={uid + '-photo'}
        type="range"
        min="10"
        max="40"
        value={width}
        onChange={(e) => set(0, Number(e.target.value))}
      />
    </label>
    <label>
      Mount · {pad} cm
      <input
        id={uid + '-mount'}
        type="range"
        min="0"
        max="10"
        value={pad}
        onChange={(e) => set(1, Number(e.target.value))}
      />
    </label>
    <output className="w-inset" htmlFor={uid + '-photo ' + uid + '-mount'}>
      Overall width · {width + 2 * pad} cm
    </output>
  </div>
)

export const example8 = ([wrap], set) => (
  <form className="w-paper" onSubmit={(e) => e.preventDefault()}>
    <fieldset
      disabled={!wrap}
      className="w-stack"
      style={{ border: '1px solid var(--wb)', padding: 14 }}
    >
      <legend>
        <label className="w-row">
          <input type="checkbox" checked={wrap} onChange={(e) => set(0, e.target.checked)} />
          Gift wrapping
        </label>
      </legend>
      <label>
        Ribbon
        <select name="ribbon">
          <option>Blue</option>
          <option>Pink</option>
        </select>
      </label>
      <label>
        Gift note
        <input name="note" defaultValue="For you" />
      </label>
    </fieldset>
    <small>{wrap ? 'Ribbon and note included' : 'Wrapping fields skipped'}</small>
  </form>
)
