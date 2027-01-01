// Status and feedback · One independent export per handbook lesson.
export const example1 = ([known, n]) => (
  <div className="w-paper">
    <b>Photo library</b>
    <progress
      aria-label="Photos copied"
      max={20}
      value={known ? n : undefined}
      style={{ width: '100%', accentColor: 'var(--wc)' }}
    />
    <div role="status">
      {known
        ? n === 20
          ? 'All 20 photos copied'
          : n + ' of 20 photos · ' + n * 5 + '%'
        : 'Finding photos…'}
    </div>
  </div>
)

export const example2 = (v, sent, busy) => ({
  title:
    sent > v
      ? 'Check revision order'
      : sent === v
        ? 'Saved'
        : busy
          ? 'Saving changes'
          : 'Unsaved edits',
  trail: ['Writing v' + v, 'Confirmed v' + sent],
  note:
    sent > v
      ? 'The server has a newer version. Reload before merging.'
      : v === sent
        ? 'The current text is on the server.'
        : busy
          ? 'Keep the dirty flag until this version is confirmed.'
          : 'The confirmation covers only version ' + sent + '.',
})

export const example3 = ([v, tried], set, uid) => {
  const ok = /^[0-9]{4}$/.test(v)
  return (
    <div className="w-paper">
      <label>
        Collection number
        <input
          inputMode="numeric"
          maxLength={4}
          value={v}
          aria-describedby={uid}
          aria-invalid={tried && !ok}
          onChange={(e) => {
            set(0, e.target.value)
            set(1, false)
          }}
        />
      </label>
      <span id={uid} className={tried ? (ok ? 'w-ok' : 'w-error') : 'w-note'}>
        {tried
          ? ok
            ? 'Ready to collect'
            : 'Enter exactly four digits, including the first zero.'
          : 'Four digits from your collection slip'}
      </span>
      <button onClick={() => set(1, true)}>Check number</button>
    </div>
  )
}

export const example4 = ([n, open], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Team desk</b>
      <button
        onClick={() => set(1, !open)}
        aria-expanded={open}
        style={{ position: 'relative', margin: 9 }}
      >
        Inbox{' '}
        <span
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            overflow: 'hidden',
            clipPath: 'inset(50%)',
            whiteSpace: 'nowrap',
          }}
        >
          {n} unread {n === 1 ? 'message' : 'messages'}
        </span>
        {n > 0 && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: -13,
              top: -15,
              padding: '2px 6px',
              borderRadius: 14,
              background: '#9d223a',
              color: 'white',
              fontSize: 12,
            }}
          >
            {n > 99 ? '99+' : n}
          </span>
        )}
      </button>
    </div>
    {open && (
      <div className="w-inset">
        {n
          ? 'You have ' + n + (n === 1 ? ' unread message.' : ' unread messages.')
          : 'You are caught up.'}
      </div>
    )}
  </div>
)

export const example5 = ([state], set) => (
  <div className="w-paper">
    <b>Harbour walk.mp4</b>
    {['Transfer', 'Convert', 'Preview'].map((name, i) => (
      <div key={name} className="w-line">
        {name}
        <span className="w-chip">
          {state === 'Ready' || (i === 0 && state !== 'Uploading')
            ? 'Done'
            : state === 'Uploading'
              ? i === 0
                ? 'Sending'
                : 'Waiting'
              : i === 1
                ? state
                : 'Waiting'}
        </span>
      </div>
    ))}
    {state === 'Failed' && <button onClick={() => set(0, 'Processing')}>Retry conversion</button>}
  </div>
)

export const example6 = ([on, edited], set) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Photo desk</b>
      <button onClick={() => set(1, !edited)}>{edited ? 'Undo edit' : 'Crop locally'}</button>
    </div>
    <div className="w-art" style={{ marginInline: edited ? '15%' : 0 }} />
    {!on && <p className="w-error">Sharing is paused. Keep editing this draft here.</p>}
    <div className="w-line">
      Sharing<span className="w-chip">{on ? 'Ready' : 'Paused'}</span>
    </div>
  </div>
)

export const example7 = ([state]) => (
  <div className="w-paper" style={{ background: '#132a37', color: '#fff' }}>
    <b className="w-label">Platform 6 · Local</b>
    <div className="w-number">{state === 'Fresh' ? '10:29' : '10:25'}</div>
    <div style={{ color: state === 'Fresh' ? '#a8f1d2' : '#ffdc99' }}>
      {state === 'Fresh' ? 'Updated at 10:16' : state + ' · Last updated 10:05'}
    </div>
  </div>
)

export const example8 = ([state, show], set) => (
  <div className="w-paper">
    <b className="w-label">Street repairs</b>
    {state === 'Pending' ? (
      <p>Waiting for the repair desk to confirm…</p>
    ) : (
      <>
        <div className="w-ok">✓ Report received</div>
        <strong className="w-mono">Ref · LAMP-047</strong>
        <button aria-expanded={show} onClick={() => set(1, !show)}>
          Report details
        </button>
        {show && (
          <div>
            Streetlight 4 · Willow Lane
            <br />
            Keep your reference to check progress.
          </div>
        )}
      </>
    )}
  </div>
)
