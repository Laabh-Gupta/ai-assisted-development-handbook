// Interactive checks for SEC rules. All data is local.
export const example1 = (verdict, upgrade) => {
  const ok = verdict === 'Accepted'
  return {
    title: !ok
      ? 'No credential change'
      : upgrade
        ? 'Ask library to update stored record'
        : 'Keep current record',
    trail: [
      'Library verifies',
      verdict,
      ...(ok ? [upgrade ? 'Supported upgrade' : 'No upgrade needed'] : []),
    ],
    note: 'Only a successful verification allows a library-managed upgrade. This diagram uses result flags and never requests a password.',
  }
}

export const example2 = (configured, allowed) => ({
  title: !allowed
    ? 'Request denied'
    : !configured
      ? 'Feature unavailable'
      : 'Backend may call provider',
  trail: [
    'Public browser',
    'Server checks access',
    ...(!allowed
      ? ['Stop']
      : configured
        ? ['Server integration', 'Return summary']
        : ['Configuration required']),
  ],
  metrics: { 'Private values in browser': 0 },
  note: 'This sketch contains no keys. A private integration should stay on the trusted server and fail safely if configuration is missing.',
})

export const example3 = (space, role) => ({
  title: space === 'Atlas' && role === 'Editor' ? 'Rename allowed' : 'Rename denied',
  check: [
    ['Same workspace', space === 'Atlas'],
    ['Editor role', role === 'Editor'],
  ],
  note: 'This local policy requires both conditions on each request. The server must establish membership and the resource owner independently.',
})

export const example4 = (name, order) => ({
  title: 'One bound search value',
  code:
    'SELECT display_name FROM members\nWHERE display_name = $1\nORDER BY ' +
    (order === 'Name' ? 'display_name' : 'joined_at'),
  metrics: { 'Parameter 1': name || '(empty string)' },
  note: 'The SQL text receives only a predefined sort expression. The driver sends the search value separately.',
})

export const example5 = (secure, http, host) => ({
  title: secure && http && host ? 'Sample settings aligned' : 'Review session settings',
  check: [
    ['HTTPS only', secure],
    ['Unavailable to page scripts', http],
    ['No parent-domain grant', host],
  ],
  code: [
    'Path=/',
    'SameSite=Lax',
    secure ? 'Secure' : '',
    http ? 'HttpOnly' : '',
    host ? '' : 'Domain=example.test',
  ]
    .filter(Boolean)
    .join(' · '),
  note: 'The preview reviews settings without creating a real cookie. State changes still need appropriate CSRF protection.',
})
