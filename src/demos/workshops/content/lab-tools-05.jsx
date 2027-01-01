// Debugging with browser tools · One independent export per handbook lesson.
export const example1 = (w, d) => ({
  title:
    40 +
    w +
    d +
    ' ms · ' +
    (w > d ? 'waiting dominates' : w === d ? 'equal wait and transfer' : 'download dominates'),
  slices: { Setup: 40, Waiting: w, Download: d },
  unit: ' ms',
  trail: ['Network', 'Request', 'Timing'],
  note: 'The waiting phase includes network travel and server processing. Use server measurements before attributing it all to backend code.',
})

export const example2 = (when) => {
  const a = [2, 4, 1, -3, 12],
    i = a.findIndex(
      (q) => when === 'Every row' || (when === 'Quantity below zero' ? q < 0 : q > 10),
    )
  return {
    title: 'Paused on row ' + (i + 1),
    tokens: a.map((n, j) => (j === i ? '▶ ' + n : String(n))),
    code:
      when === 'Every row'
        ? 'Always pause'
        : when === 'Quantity below zero'
          ? 'row.quantity < 0'
          : 'row.quantity > 10',
    metrics: { 'Local quantity': a[i], 'Rows passed': i },
    note: 'The condition is evaluated each time the line is reached. The sample stops at the first match.',
  }
}

export const example3 = ([on]) => (
  <div className="w-paper">
    <div className="w-row">
      <span
        style={{
          padding: '12px 23px',
          background: on ? '#743960' : '#09665f',
          color: 'white',
          borderRadius: 9,
        }}
      >
        Read issue
      </span>
      <b>{on ? 'Plum' : 'Teal'}</b>
    </div>
    <code style={{ textDecoration: on ? 'none' : 'line-through' }}>
      .cover .action {'{ background: #743960 }'}
    </code>
    <code style={{ textDecoration: on ? 'line-through' : 'none' }}>
      .action {'{ background: #09665f }'}
    </code>
    <p className="w-note">
      {on ? 'Two classes outrank one here.' : 'Only the simple selector remains active.'}
    </p>
  </div>
)

export const example4 = (level, q) => {
  const rows = [
    ['Info', 'basket loaded'],
    ['Warning', 'basket stock low'],
    ['Error', 'basket unavailable'],
    ['Warning', 'map offline'],
  ].filter(([k, v]) => (level === 'All' || k === level) && v.includes(q.trim().toLowerCase()))
  return {
    title: rows.length + ' of 4 visible',
    log: rows.length ? rows.map((r) => r.join(' · ')) : ['No matching messages'],
    note: 'Filtering changes the view. The messages are still available when you clear the filters.',
  }
}

export const example5 = ([duration, click]) => {
  const start = Math.max(duration, click)
  return (
    <div className="w-paper">
      <b>{start - click} ms waiting before handler</b>
      <svg
        viewBox="0 0 340 96"
        role="img"
        aria-label={
          'Parsing for ' +
          duration +
          ' milliseconds. Input at ' +
          click +
          '. Handler at ' +
          start +
          '.'
        }
      >
        <text x="8" y="15" fontSize="12">
          Parse
        </text>
        <rect x="8" y="22" width={duration} height="18" rx="4" fill="var(--wc)" />
        <path d={'M' + (click + 8) + ' 18v60'} stroke="currentColor" strokeDasharray="3 2" />
        <rect x={start + 8} y="54" width="16" height="18" rx="4" fill="#af542e" />
        <text x="8" y="92" fontSize="11">
          Click at {click} ms · handler at {start} ms
        </text>
      </svg>
      <span className="w-note">
        The handler needs 16 ms once it starts. Rendering time is outside this trace.
      </span>
    </div>
  )
}

export const example6 = (n, clean) => ({
  title: (clean ? 0 : n) + ' closed panels retained',
  series: Array.from({ length: n + 1 }, (_, i) => (clean ? 0 : i)),
  tree: clean
    ? 'Window\n└─ No panel listener'
    : 'Window\n└─ listener\n   └─ callback\n      └─ closed panel',
  note: 'This is a model of one retaining path after collection. Real heap totals also vary with caches and collection timing.',
})

export const example7 = ([w, d]) => (
  <div className="w-paper">
    <b>
      {w} CSS px · {w * d} device px
    </b>
    <div
      style={{
        border: '2px solid currentColor',
        borderRadius: 12,
        width: (100 * w) / 640 + '%',
        margin: 'auto',
        padding: 8,
        display: 'grid',
        gridTemplateColumns: w >= 480 ? '1fr 1fr' : '1fr',
        gap: 5,
      }}
    >
      {['A', 'B', 'C', 'D'].map((x) => (
        <div
          key={x}
          style={{ padding: 8, textAlign: 'center', background: 'var(--wt)', borderRadius: 5 }}
        >
          {x}
        </div>
      ))}
    </div>
    <span className="w-note">
      Scaled preview · {w >= 480 ? 'Two columns' : 'One column'} at the current CSS width.
    </span>
  </div>
)

export const example8 = (kind, action) => {
  const saved = kind === 'Local storage' || (kind === 'Session storage' && action === 'Reload')
  return {
    title: saved ? 'Large text restored' : 'Default size used',
    trail: ['Choose large text', kind, action],
    metrics: { 'Initial size': '20 px', 'After action': saved ? '20 px' : '16 px' },
    note: 'This example assumes storage is available on one origin and the new tab has no opener. Private modes and cleared data can change persistence.',
  }
}
