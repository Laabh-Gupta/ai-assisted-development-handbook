// Inclusive interaction · One independent export per handbook lesson.
export const example1 = ([use, sent], set) => {
  const alt =
    use === 'Instruction'
      ? 'Paper plane with a dashed line along its folded wing.'
      : use === 'Action'
        ? 'Send letter'
        : ''
  const plane = (
    <svg
      viewBox="0 0 160 90"
      width="140"
      aria-hidden={use !== 'Instruction'}
      role={use === 'Instruction' ? 'img' : undefined}
      aria-label={use === 'Instruction' ? alt : undefined}
    >
      <path d="M5 29L150 4 48 84 61 43Z" fill="#7aaee3" stroke="#24406a" strokeWidth="3" />
      <path d="M48 84L88 56 150 4 61 43" fill="#334b89" />
      <path d="M61 43L150 4" stroke="white" strokeDasharray="5 4" />
    </svg>
  )
  return (
    <div className="w-paper">
      <b>
        {use === 'Instruction'
          ? 'Fold along the dashed line'
          : use === 'Action'
            ? 'Ready to send'
            : 'Welcome to Paper Post'}
      </b>
      {use === 'Action' ? (
        <button aria-label={alt} onClick={() => set(1, true)}>
          {plane}
        </button>
      ) : (
        plane
      )}
      <span className="w-inset">Accessible text · {alt || 'Skipped as decoration'}</span>
      {use === 'Action' && sent && <output>Example sent locally.</output>}
    </div>
  )
}

export const example2 = ([time, show], set) => {
  const cues = [
      [0, 'Jo', 'Listen for the crossing.'],
      [5, 'Sound', 'Two bell strikes.'],
      [8, 'Ira', 'The gate is open now.'],
    ],
    current = cues.findLastIndex((x) => x[0] <= time)
  return (
    <div className="w-paper">
      <b>Canal walk · text simulation</b>
      <div className="w-line">
        <span className="w-mono">0:{String(time).padStart(2, '0')}</span>
        <button aria-expanded={show} onClick={() => set(1, !show)}>
          Transcript
        </button>
      </div>
      {cues.map(
        ([t, name, line], i) =>
          (show || current === i) && (
            <div
              key={t}
              className={current === i ? 'w-inset' : 'w-card'}
              aria-current={i === current ? 'time' : undefined}
            >
              <button className="w-inline" onClick={() => set(0, t)}>
                0:0{t} · {name}
              </button>{' '}
              {line}
            </div>
          ),
      )}
    </div>
  )
}

export const example3 = ([size, width]) => (
  <div className="w-paper" style={{ width, fontSize: size + '%' }}>
    <span className="w-label">Collection ticket</span>
    <div className="w-line">
      <b>Replace zipper</b>
      <span className="w-chip">14:30</span>
    </div>
    <p>Collect at the alterations counter on the ground floor.</p>
    <div className="w-rule" />
    <b style={{ fontSize: '1.35em' }}>No. 7402</b>
  </div>
)

export const example4 = ([book], set) => (
  <div className="w-paper">
    <b>Library requests</b>
    {['Wild Clay', 'The Narrows'].map((x) => (
      <div className="w-line" key={x}>
        <span>{x}</span>
        <button aria-label={'Reserve ' + x} aria-pressed={book === x} onClick={() => set(0, x)}>
          Reserve
        </button>
      </div>
    ))}
    <output className="w-inset">Spoken target · Reserve {book}</output>
  </div>
)

export const example5 = ([all], set) => (
  <div className="w-paper">
    <label className="w-row">
      <input type="checkbox" checked={all} onChange={(e) => set(0, e.target.checked)} />
      Include reference copies
    </label>
    <div role="status" aria-atomic="true" className="w-inset">
      {all ? 4 : 2} copies found
    </div>
    {[
      'Main floor',
      'West annex',
      ...(all ? ['Map room · reference', 'Reading room · reference'] : []),
    ].map((x) => (
      <span key={x}>{x}</span>
    ))}
  </div>
)

export const example6 = ([mode]) => (
  <div className="w-paper">
    <b>Before printing</b>
    <div className={mode === 'Columns' ? 'w-grid' : 'w-stack'}>
      {['Load paper', 'Roll ink', 'Check proof'].map((x, i) => (
        <label className="w-card" key={x}>
          <span className="w-chip">Step {i + 1}</span>
          {x}
          <input type="checkbox" />
        </label>
      ))}
    </div>
    <span className="w-note">Reading order · 1 → 2 → 3</span>
  </div>
)

export const example7 = ([tick, paused, held], set) => {
  const i = paused ? held - 1 : tick % 3
  return (
    <div className="w-paper">
      <span className="w-label">Museum today · {i + 1} / 3</span>
      <div className="w-head">{['12:00 · Ceramics', '14:00 · Textiles', '16:00 · Drawing'][i]}</div>
      <div className="w-row">
        <button
          onClick={() => {
            set(2, i + 1)
            set(1, !paused)
          }}
        >
          {paused ? 'Resume' : 'Pause'}
        </button>
        <button
          onClick={() => {
            set(2, ((i + 1) % 3) + 1)
            set(1, true)
          }}
        >
          Next notice
        </button>
      </div>
      <small>{paused ? 'Holding this notice' : 'Each simulated tick advances one notice'}</small>
    </div>
  )
}

export const example8 = (style, alone) => {
  const names = ['Autumn timetable', 'Download tool list (PDF)', 'Book a wheel'],
    labels = names.map(
      (name, i) =>
        (alone ? '' : ['Class dates · ', 'What to bring · ', 'Reserve equipment · '][i]) +
        (style === 'Specific' ? name : 'More'),
    )
  return {
    title: alone ? 'Link list' : 'In page context',
    list: labels,
    note:
      style === 'Specific'
        ? 'Each label carries its destination with it.'
        : 'All three links have the same short label. Remove the surrounding words to hear the ambiguity.',
  }
}
