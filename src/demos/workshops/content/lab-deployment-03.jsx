// Accessibility regression checks · One independent export per handbook lesson.
export const example1 = ([ok, dest]) => (
  <div className="w-paper">
    <div className="w-inset">
      <span className="w-chip">{ok ? dest : 'Catalogue'} · Lark Library</span>
      <div className="w-card">
        <span className="w-label">Page heading</span>
        <b className="w-head">{dest}</b>
      </div>
    </div>
    <b className={ok ? 'w-ok' : 'w-error'}>
      {ok ? 'Tab describes the destination' : 'Previous tab title still shown'}
    </b>
    <code>await expect(page).toHaveTitle(/{dest}/)</code>
  </div>
)

export const example2 = (choice) => {
  const h = choice === 'Third-level heading' ? 3 : choice === 'Second-level heading' ? 2 : 0
  return {
    title:
      h === 3
        ? 'Subsection nested correctly'
        : h === 2
          ? 'Materials became a sibling'
          : 'Missing from the outline',
    tree:
      'H1 · Field guide\n└─ H2 · Making paper' +
      (h === 3 ? '\n   └─ H3 · Materials' : h === 2 ? '\n└─ H2 · Materials' : ''),
    code: h ? '<h' + h + '>Materials</h' + h + '>' : '<p class="large">Materials</p>',
    note: 'The intended relationship determines the heading level. Visual styling can be applied separately.',
  }
}

export const example3 = (root, quote) => ({
  title: root === 'English' && quote ? 'Both language cues present' : 'Review the language markup',
  code:
    '<html' +
    (root === 'Missing' ? '' : ' lang="' + (root === 'French' ? 'fr' : 'en') + '"') +
    '>\n<p>Welcome to the gallery.</p>\n<q' +
    (quote ? ' lang="fr"' : '') +
    '>La visite commence ici.</q>',
  check: [
    ['Main text identified as English', root === 'English'],
    ['French quote marked', quote],
  ],
  note: 'This panel inspects the intended markup. Actual speech depends on the reader, voices and device settings.',
})

export const example4 = (v) => {
  const labels =
    v === 'Missing' ? ['', ''] : v === 'Repeated' ? ['Menu', 'Menu'] : ['Site', 'In this chapter']
  return {
    title: v === 'Distinct' ? 'Navigation groups distinguishable' : 'Landmarks need clearer names',
    list: [
      'Navigation · ' + (labels[0] || 'unnamed'),
      'Main',
      'Navigation · ' + (labels[1] || 'unnamed'),
    ],
    code: labels[1] ? '<nav aria-label="' + labels[1] + '">' : '<nav>',
    note: 'These menus contain different destinations. Identical repeated sets of links can intentionally share a name.',
  }
}

export const example5 = ([h, clear]) => {
  const pos = clear ? h + 10 : 22
  return (
    <div className="w-paper">
      <div
        style={{
          position: 'relative',
          height: 175,
          border: '1px solid #bac2ca',
          borderRadius: 8,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: pos,
            left: 16,
            right: 16,
            padding: 6,
            height: 38,
            outline: '3px solid var(--wc)',
            borderRadius: 5,
          }}
        >
          Coupon field
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            width: '100%',
            background: '#293144',
            color: 'white',
            height: h,
            display: 'grid',
            placeItems: 'center',
            fontSize: 12,
          }}
        >
          Sticky footer
        </div>
      </div>
      <b>{h >= pos + 38 ? 'Completely covered' : h > pos ? 'Partly covered' : 'Field visible'}</b>
      <span className="w-note">
        Layout model. Verify real keyboard focus and scrolling with the footer open.
      </span>
    </div>
  )
}

export const example6 = (mode) => {
  const unique = mode === 'Unique'
  return {
    title: unique ? 'Second label targets passenger 2' : 'First matching ID wins',
    table: [
      ['Passenger', 'Label for', 'Input ID'],
      [1, 'mail-1', 'mail-1'],
      [2, unique ? 'mail-2' : 'mail-1', unique ? 'mail-2' : 'mail-1'],
    ],
    trail: ['Label 2', unique ? 'mail-2' : 'mail-1', unique ? 'Input 2' : 'Input 1'],
    note: 'The failing markup is represented as data to keep the handbook itself accessible. Test the real label click in a browser.',
  }
}

export const example7 = (row, col) => ({
  title: [row ? 'Bay' : 'Missing station', col ? 'Friday' : 'Missing day', '18'].join(' · '),
  table: [
    ['Station', 'Tue', 'Fri'],
    ['Pier', 12, 16],
    ['Bay', 14, 18],
  ],
  code:
    (row ? '<th scope="row">Bay</th>' : '<td>Bay</td>') +
    '\n' +
    (col ? '<th scope="col">Friday</th>' : '<td>Friday</td>'),
  note: 'The title illustrates the intended context for this cell. Actual announcements vary by combination.',
})

export const example8 = (delay, bell) => ({
  title: delay ? 'Captions ' + delay + ' s late' : bell ? 'Cues aligned' : 'Sound cue missing',
  table: [
    ['Event', 'Source', 'Caption'],
    ['Bell', '2 s', bell ? 2 + delay + ' s' : 'Absent'],
    ['Turn the page', '4 s', 4 + delay + ' s'],
  ],
  check: [
    ['Important sound included', bell],
    ['Speech starts with cue', delay === 0],
  ],
  note: 'The fictional cue sheet illustrates timing and coverage. Check reading speed, overlap and placement on the real video as well.',
})
