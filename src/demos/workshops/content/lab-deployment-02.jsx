// Browser test patterns · One independent export per handbook lesson.
export const example1 = ([mode, reverse]) => {
  const a = reverse ? ['South', 'North'] : ['North', 'South'],
    selected = mode === 'Named row' ? 'North' : a[0]
  return (
    <div className="w-paper">
      <span className="w-label">Target · North</span>
      {a.map((x) => (
        <div
          key={x}
          className="w-line"
          style={{
            border: '2px solid ' + (selected === x ? 'var(--wc)' : 'transparent'),
            padding: 10,
            borderRadius: 9,
          }}
        >
          <b>{x}</b>
          <span className="w-chip">Edit</span>
        </div>
      ))}
      <code>
        {mode === 'Named row'
          ? "getByRole('row', { name: /North/ }).getByRole('button', { name: 'Edit' })"
          : "getByRole('button', { name: 'Edit' }).first()"}
      </code>
      <b>{selected === 'North' ? 'Correct track' : 'Wrong track selected'}</b>
    </div>
  )
}

export const example2 = (ms) => ({
  title:
    ms > 1500
      ? 'Both checks miss the deadline'
      : ms > 500
        ? 'Only the retrying check passes'
        : 'Both checks pass',
  bars: { 'Saved appears': ms, 'Fixed wait': 500, 'Assertion budget': 1500 },
  unit: ' ms',
  code: "await expect(page.getByRole('status')).toHaveText('Saved', { timeout: 1500 })",
  note: 'The timeline assumes ideal observation. Polling and scheduling add overhead near a real timeout boundary.',
})

export const example3 = ([s]) => (
  <div className="w-paper">
    <div className="w-line">
      <b>Today at Fern</b>
      <code>{s === 'Unavailable' ? '503' : '200'}</code>
    </div>
    {s === 'Menu' ? (
      <div className="w-card">
        <b>Lemon soup</b>
        <span>Soup of the day</span>
      </div>
    ) : s === 'Empty' ? (
      <p>Today’s menu has yet to be posted.</p>
    ) : (
      <div className="w-inset">
        <b className="w-error">Menu temporarily unavailable</b>
        <span>Try loading the menu again.</span>
      </div>
    )}
    <code>
      GET /api/menu → {s === 'Unavailable' ? 'service error' : s === 'Empty' ? '[]' : '[one dish]'}
    </code>
  </div>
)

export const example4 = (scope, login) => {
  const seen = scope === 'Same context' && login
  return {
    title: seen ? 'Unexpected signed-in page' : 'Guest welcome visible',
    tree:
      'Context A · ' +
      (login ? 'session present' : 'guest') +
      '\n' +
      (scope === 'Same context'
        ? '└─ Second page shares cookies'
        : 'Context B · independent cookies'),
    check: [['Guest test starts signed out', !seen]],
    note: 'The example uses a session cookie on one origin. Browser isolation alone cannot separate shared records on a server.',
  }
}

export const example5 = ([fixed, wrap]) => (
  <div className="w-paper">
    <div className="w-grid">
      {['Baseline', 'Current'].map((x, i) => (
        <div key={x} className="w-card">
          <span className="w-label">{x}</span>
          <b>Order {i === 1 && wrap && <br />}#248</b>
          <span className="w-note">{i === 1 && !fixed ? '09:42' : '09:41'}</span>
        </div>
      ))}
    </div>
    <b>
      {wrap ? 'Inspect title wrapping' : fixed ? 'Stable comparison' : 'Only the clock changed'}
    </b>
    <span className="w-note">
      Use the same clock input for both captures and keep the title visible to the comparison.
    </span>
  </div>
)

export const example6 = (n, recover) => {
  const ok = n > 0 && recover
  return {
    title: ok ? 'Flaky · passed on retry' : 'Failed · no successful attempt',
    log: ok
      ? ['Attempt 1 · failed', 'Attempt 2 · passed']
      : Array.from({ length: n + 1 }, (_, i) => 'Attempt ' + (i + 1) + ' · failed'),
    metrics: { Retries: n, Attempts: ok ? 2 : n + 1 },
    note: 'A recovered failure still deserves attention. Use traces from the affected runs to find the unstable condition.',
  }
}

export const example7 = (m) => {
  const click = m !== 'Button covered',
    ok = m === 'None'
  return {
    title: !click ? 'Inspect actionability' : ok ? 'Confirmation visible' : 'Inspect the response',
    log: [
      'Open editor',
      'Fill title',
      ...(!click
        ? ['Overlay intercepts click']
        : [
            'Click Save',
            ok ? 'Response 200' : 'Response 422',
            ok ? 'Saved appears' : 'Validation message appears',
          ]),
    ],
    metrics: {
      'Request sent': click ? 'Yes' : 'No',
      'Expected confirmation': ok ? 'Seen' : 'Missing',
    },
    note: 'The earliest unexpected event determines which part of the trace to inspect. These events are fictional.',
  }
}

export const example8 = (phone, broken) => ({
  title:
    phone && broken
      ? 'Phone project catches the bug'
      : phone
        ? 'Both projects pass'
        : 'Desktop only',
  table: [
    ['Project', 'Width', 'Result'],
    ['Desktop Chromium', '1280', 'Pass'],
    ...(phone ? [['Phone WebKit', '390', broken ? 'Menu missing' : 'Pass']] : []),
  ],
  note: 'A browser profile emulates selected properties of a device. Real hardware can still differ in performance and input behaviour.',
})
