// Lists and tables · One independent export per handbook lesson.
export const example1 = ([by, rev], set) => {
  const rows = [
    ['Peas', 9],
    ['Leek', 14],
    ['Cress', 4],
  ].sort((a, b) => (by === 'Days' ? a[1] - b[1] : a[0].localeCompare(b[0])) * (rev ? -1 : 1))
  return (
    <div className="w-card">
      <table>
        <caption>Seed tray</caption>
        <thead>
          <tr>
            {['Crop', 'Days'].map((k) => (
              <th key={k} aria-sort={k === by ? (rev ? 'descending' : 'ascending') : undefined}>
                <button
                  onClick={() => {
                    set(0, k)
                    set(1, k === by ? !rev : false)
                  }}
                >
                  {k}
                  {by === k ? (rev ? ' ↓' : ' ↑') : ''}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, d]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{d}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const example2 = ([pinned]) => (
  <div className="w-card">
    <div className="w-line">
      <span className={pinned ? 'w-chip' : 'w-note'}>
        {pinned ? 'Station names pinned' : 'Names scroll with the grid'}
      </span>
      <button
        onClick={(e) => {
          const pane = e.currentTarget.parentElement.nextElementSibling
          pane.scrollLeft = pane.scrollWidth
        }}
      >
        See 10 am
      </button>
    </div>
    <div className="w-scroll" tabIndex={0} role="region" aria-label="Station schedule">
      <table style={{ minWidth: 760 }}>
        <colgroup>
          <col style={{ width: 70 }} />
          <col span={4} />
          <col style={{ width: 79 }} />
        </colgroup>
        <thead>
          <tr>
            {['Station', '6 am', '7 am', '8 am', '9 am', '10 am'].map((t) => (
              <th
                key={t}
                scope="col"
                style={
                  t === 'Station' && pinned
                    ? { position: 'sticky', insetInlineStart: 0, background: 'var(--wt)' }
                    : {}
                }
              >
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['FM 1', 'Jazz', 'Soul', 'News', 'Folk', 'Country'],
            ['FM 9', 'News', 'Pop', 'House', 'Talk', 'Rock'],
          ].map(([s, ...slots]) => (
            <tr key={s}>
              <th
                scope="row"
                style={{
                  position: pinned ? 'sticky' : 'static',
                  insetInlineStart: 0,
                  background: pinned ? 'var(--wt)' : 'var(--wp)',
                }}
              >
                {s}
              </th>
              {slots.map((t) => (
                <td key={t}>{t}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)

export const example3 = ([open], set) => (
  <div className="w-paper">
    <b>Stage plan</b>
    {[
      ['Nila', '09:10', 'Two chairs and a lapel mic'],
      ['Omar', '10:00', 'A lectern with a reading light'],
      ['Lee', '12:15', 'HDMI adapter and a stool'],
    ].map(([name, time, note]) => (
      <div key={name} className="w-stack">
        <button
          aria-expanded={open === name}
          onClick={() => set(0, name === open ? 'None' : name)}
          style={{ justifyContent: 'space-between' }}
        >
          {name} · {time}
          <span>{open === name ? '−' : '+'}</span>
        </button>
        {open === name && <div className="w-inset">{note}</div>}
      </div>
    ))}
  </div>
)

export const example4 = ([branch]) => {
  const rows = [
    ['East', 'Fiction', 12],
    ['West', 'Maps', 7],
    ['East', 'Poetry', 6],
  ].filter((r) => branch === 'All' || r[0] === branch)
  return (
    <div className="w-card">
      <table>
        <caption>Book drive</caption>
        <thead>
          <tr>
            <th>Branch</th>
            <th>Box</th>
            <th>Books</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([b, t, n]) => (
            <tr key={t}>
              <td>{b}</td>
              <td>{t}</td>
              <td>{n}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th colSpan={2}>Shown</th>
            <td>
              <b>{rows.reduce((a, x) => a + x[2], 0)}</b>
            </td>
          </tr>
        </tfoot>
      </table>
      <div className="w-note">All locations · 25 books</div>
    </div>
  )
}

export const example5 = ([diff, second], set) => {
  const data = [
      ['Mount', 'Q', 'Q'],
      ['Weight', '620 g', second === 'Travel' ? '430 g' : '620 g'],
      ['Sensor', '24 MP', '24 MP'],
    ],
    rows = data.filter((r) => !diff || r[1] !== r[2])
  return (
    <div className="w-card">
      <table>
        <caption>Camera bodies</caption>
        <thead>
          <tr>
            <th>Spec</th>
            <th>Studio</th>
            <th>{second}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, a, b]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <b>These specifications match</b>}
      <button onClick={() => set(0, !diff)}>
        {diff ? 'Show all 3 specs' : 'Differences only'}
      </button>
    </div>
  )
}

export const example6 = ([group, latest]) => {
  const days = [
    ['Mon 6', ['08:30 · Sow peas', '11:20 · Fill tank']],
    ['Tue 7', ['09:10 · Turn soil']],
  ]
  return (
    <div className="w-paper">
      <b>Allotment diary · April</b>
      {(latest ? days.reverse() : days).map(([date, jobs]) => (
        <div className="w-stack" key={date}>
          {group && <b className="w-label">{date}</b>}
          {jobs.map((job) => (
            <div key={job} style={{ borderLeft: '3px solid var(--wc)', paddingLeft: 8 }}>
              {!group && date + ' · '}
              {job}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export const example7 = ([bands, lane]) => (
  <div className="w-card">
    <table>
      <caption>50 m heat</caption>
      <thead>
        <tr>
          <th>Lane</th>
          <th>Runner</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        {['Eden', 'Flo', 'Rio', 'Paz', 'Ali'].map((x, i) => (
          <tr
            key={x}
            style={{
              background: bands && i % 2 ? '#e7ecf1' : 'white',
              fontWeight: i + 1 === lane ? 770 : 460,
            }}
          >
            <th scope="row">
              {i + 1 === lane ? '→ ' : ''}
              {i + 1}
            </th>
            <td>{x}</td>
            <td>{[7.2, 7.1, 7.4, 6.9, 7.3][i]} s</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export const example8 = ([status, rain]) => (
  <div className="w-paper">
    <b className="w-label">Ridge station · 06:00</b>
    <div className="w-number">
      {status === 'Reporting' ? rain + ' mm' : status === 'No signal' ? 'Unknown' : 'Offline'}
    </div>
    <div>
      {status !== 'Reporting'
        ? status + ' · excluded from totals'
        : rain === 0
          ? 'No rain measured'
          : 'Measured rainfall'}
    </div>
  </div>
)
