// File processing and streams · One independent export per handbook lesson.
export const example1 = (n, batch) => ({
  title: Math.ceil(n / batch) + ' batches to write',
  bars: { 'All rows': n, 'Two buffers': 2 * Math.min(n, batch) },
  unit: ' KiB',
  note: 'Each encoded row is one KiB in this simplified model. It includes two batch buffers and excludes driver and runtime overhead.',
})

export const example2 = (rate, wait) => {
  let q = 0,
    paused = false
  const sizes = []
  for (let i = 0; i < 8; i++) {
    if (!paused) q += 10
    if (wait && q >= 15) paused = true
    q = Math.max(0, q - rate)
    if (q === 0) paused = false
    sizes.push(q)
  }
  return {
    title: q + ' blocks waiting after eight ticks',
    series: sizes,
    code: 'if (!destination.write(chunk)) {\n  // pause until drain or failure\n}',
    note:
      'The sample high-water mark is 15 blocks. A write can cross that threshold. Each tick drains up to ' +
      rate +
      ' blocks.',
  }
}

export const example3 = (at, keep) => {
  const source = 'pine\ncedar\noak',
    parts = [source.slice(0, at), source.slice(at)],
    records = (keep ? [parts.join('')] : parts).flatMap((x) => x.split('\n')).filter(Boolean)
  return {
    title: records.length + ' nonempty records',
    code: parts.map((x) => JSON.stringify(x)).join(' + '),
    tokens: records,
    note: keep
      ? 'These two small fragments are recombined here. A streaming reader keeps only the last unfinished row.'
      : 'Splitting pieces independently can create a false record boundary.',
  }
}

export const example4 = ([n]) => {
  const bytes = new TextEncoder().encode('Café'),
    a = bytes.slice(0, n),
    b = bytes.slice(n),
    decoder = new TextDecoder(),
    part = decoder.decode(a, { stream: true })
  return (
    <div className="w-paper">
      <b>UTF-8 · split after byte {n}</b>
      <div className="w-row">
        {[...bytes].map((byte, i) => (
          <span className={i < n ? 'w-chip' : 'w-avatar'} key={i}>
            {byte}
          </span>
        ))}
      </div>
      <div className="w-card">
        Each chunk alone<b>{new TextDecoder().decode(a) + new TextDecoder().decode(b)}</b>
      </div>
      <div className="w-inset">Streaming · {part + decoder.decode(b)}</div>
      <small>The é needs two bytes. A streaming decoder waits for both.</small>
    </div>
  )
}

export const example5 = (style) => {
  const value = {
      Comma: 'Rain, wind',
      Quote: 'A "blue" sky',
      Both: 'Rain, "wind"',
      Plain: 'Sunrise',
    }[style],
    quoted = '"' + value.replaceAll('"', '""') + '"'
  return {
    title: 'Two CSV columns · ' + style,
    before: 'A17,' + value,
    after: 'A17,' + quoted,
    note: 'The outer quotes contain the whole title. A quotation mark inside that field becomes a doubled quote.',
  }
}

export const example6 = (n, stage, valid) => {
  const publish = n === 5 && valid
  return {
    title:
      stage && !publish
        ? 'Old complete index visible'
        : n < 5
          ? 'Partial index visible'
          : valid
            ? 'New index visible'
            : 'Unverified index exposed',
    table: [
      ['Location', 'Contents'],
      ['Public', stage && !publish ? 'Previous 5 sections' : n + ' new sections'],
      ['Temporary', stage && !publish ? n + ' sections' : 'None'],
    ],
    note: 'The sample assumes atomic replacement on the selected storage system. Check object-store and filesystem semantics separately.',
  }
}

export const example7 = (n, abort) => {
  const made = abort ? n : 12
  return {
    title: made + ' thumbnails generated',
    slices: { Delivered: n, 'Unused work': made - n, 'Avoided work': 12 - made },
    trail: [
      'Open source',
      n < 12 ? 'Reader closed' : 'Finished',
      abort && n < 12 ? 'Abort pipeline' : 'Finish generator',
      'Release source',
    ],
    note: 'This is disposable preview work. A separately accepted background export can have a different cancellation contract.',
  }
}

export const example8 = (n, partial) => {
  const lines = Array.from({ length: n }, (_, i) =>
    JSON.stringify({ id: i + 1, note: i ? 'clear' : 'north\nridge' }),
  )
  return {
    title: n + ' complete JSON values',
    code:
      lines.join('\n') + (lines.length ? '\n' : '') + (partial ? '{"id":' : n ? '' : '(no bytes)'),
    metrics: { Buffered: partial ? 'Incomplete line' : 'Nothing' },
    note: 'This feed treats the newline as a record terminator. JSON encoding keeps the newline in the first note inside the string.',
  }
}
