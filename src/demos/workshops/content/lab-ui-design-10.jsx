// Product and pricing displays · One independent export per handbook lesson.
export const example1 = (price, weight) => {
  const large = (100 * price) / weight
  return {
    title:
      large === 2.4
        ? 'Same unit price'
        : large < 2.4
          ? 'Large bag costs less per 100 g'
          : 'Small bag costs less per 100 g',
    table: [
      ['Bag', 'Price', 'Per 100 g'],
      ['250 g', '6', '2.40'],
      [weight + ' g', price, large.toFixed(2)],
    ],
    note: 'Divide each price in credits by the weight in grams and multiply by 100.',
  }
}

export const example2 = ([colour, size], set) => {
  const ok = (s) => s !== 'None' && (colour === 'Navy' || s !== 'M')
  return (
    <div className="w-paper">
      <b>Harbour raincoat · {colour}</b>
      <div className="w-row">
        {['Navy', 'Yellow'].map((c) => (
          <button
            key={c}
            aria-pressed={c === colour}
            onClick={() => {
              set(0, c)
              if (c === 'Yellow' && size === 'M') set(1, 'None')
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="w-row">
        {['S', 'M', 'L'].map((s) => (
          <button
            key={s}
            disabled={!ok(s)}
            aria-pressed={ok(s) && size === s}
            onClick={() => set(1, s)}
          >
            {s}
            {!ok(s) ? ' sold out' : ''}
          </button>
        ))}
      </div>
      <output>{ok(size) ? colour + ' / ' + size : 'Choose an available size'}</output>
    </div>
  )
}

export const example3 = ([old, valid]) => (
  <div className="w-paper">
    <div className="w-label">Portable lantern</div>
    <div className="w-row" style={{ alignItems: 'baseline' }}>
      <b className="w-number">36</b>
      <span>credits</span>
      {valid && old > 36 && <del>Was {old}</del>}
    </div>
    {valid && old > 36 && <span className="w-ok">Save {old - 36} credits</span>}
  </div>
)

export const example4 = ([mode], set) => (
  <div className="w-paper">
    <b>Brush studio</b>
    <div className="w-row">
      {['Monthly', 'Annual'].map((k) => (
        <button key={k} aria-pressed={k === mode} onClick={() => set(0, k)}>
          {k}
        </button>
      ))}
    </div>
    <div>
      <b className="w-number">{mode === 'Annual' ? 9 : 12}</b> credits per month
    </div>
    <div className="w-inset">
      {mode === 'Annual' ? '108 credits billed once a year' : '12 credits billed each month'}
    </div>
  </div>
)

export const example5 = (n, model) => {
  const first = model === 'Volume' && n >= 10 ? 0 : Math.min(n, 9)
  return {
    title: first * 3 + (n - first) * 2 + ' credits',
    slices: { 'At 3 credits': first, 'At 2 credits': n - first },
    note:
      model === 'Volume'
        ? 'The new rate covers all badges once the order reaches ten.'
        : 'Badges one through nine retain their original rate. The tenth and later cost two.',
  }
}

export const example6 = ([frame, coupon, ship]) => (
  <div className="w-paper" style={{ fontFamily: 'monospace' }}>
    <b>Print room / receipt</b>
    {[
      ['Print', '24'],
      ['Frame', frame ? '+ 8' : '—'],
      ['Voucher', coupon ? '− 5' : '—'],
      ['Delivery', ship === 'Unknown' ? 'Pending' : ship === 'Post' ? '+ 4' : 'Free'],
    ].map(([l, p]) => (
      <div key={l} className="w-line">
        {l}
        <span>{p}</span>
      </div>
    ))}
    <div className="w-rule" />
    <strong className="w-line">
      {ship === 'Unknown' ? 'Subtotal' : 'Total'}
      <span>{24 + (frame ? 8 : 0) - (coupon ? 5 : 0) + (ship === 'Post' ? 4 : 0)} credits</span>
    </strong>
  </div>
)

export const example7 = ([n, extra], set) => (
  <div className="w-paper">
    <b>Travel sketch kit</b>
    <div className="w-grid">
      {[
        ['Pencils', 2 * n, '#ffdb9f'],
        ['Pads', n, '#cae1dd'],
        ...(extra ? [['Pouch', 1, '#e6d4e1']] : []),
      ].map(([k, num, c]) => (
        <div className="w-card" style={{ background: c }} key={k}>
          <b>{num} ×</b>
          {k}
        </div>
      ))}
    </div>
    <button aria-pressed={extra} onClick={() => set(1, !extra)}>
      {extra ? 'Remove' : 'Add'} one extra pouch
    </button>
  </div>
)

export const example8 = (days, speed) => {
  const [lo, hi] = speed === 'Express' ? [1, 2] : [3, 6]
  return {
    title: 8 + days + lo + '–' + (8 + days + hi) + ' May',
    trail: ['8 May · Order', 8 + days + ' May · Pack', lo + '–' + hi + ' days in transit'],
    note: 'This estimate counts calendar days. The packing time shifts the entire window.',
  }
}
