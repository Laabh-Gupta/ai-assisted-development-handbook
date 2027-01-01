// Interactive checks for EDGE rules. All data is local.
export const example1 = (n, t) => {
  const ok = t === 'Number' && n >= 1 && n <= 4
  return {
    title: ok ? 'Accept request' : 'Reject before write',
    code: JSON.stringify({ quantity: t === 'Number' ? n : String(n) }),
    check: [
      ['Numeric type', t === 'Number'],
      ['Quantity from 1 to 4', n >= 1 && n <= 4],
    ],
    metrics: { 'Write calls': Number(ok) },
    note: 'This contract requires a number. A quoted digit is text and needs an explicit conversion policy.',
  }
}

export const example2 = (size, known) => {
  const excess = size > 64
  return {
    title: excess ? '413 · body too large' : 'Within the limit',
    bars: { Submitted: size, Limit: 64 },
    unit: ' KiB',
    trail:
      excess && known
        ? ['Read length', 'Reject early']
        : ['Read bounded stream', excess ? 'Stop at limit' : 'Parse body'],
    note: 'The 64 KiB limit is illustrative. The stream is always bounded even if a length header is present.',
  }
}

export const example3 = (stage, format, who) => {
  const safe = format && stage === 'Approved',
    allow = safe && who === 'Owner'
  return {
    title: allow
      ? 'Owner download allowed'
      : !safe
        ? 'File remains private'
        : 'Viewer lacks permission',
    trail: [
      'Private intake',
      format ? 'Type accepted' : 'Unsupported',
      safe ? 'Reviewed' : format ? 'Review · ' + stage : 'Not published',
    ],
    check: [
      ['Accepted format', format],
      ['Review complete and approved', stage === 'Approved'],
      ['Viewer owns the file', who === 'Owner'],
    ],
    note: 'This example uses fictional review outcomes. No file is read or uploaded.',
  }
}

export const example4 = (session, proof) => ({
  title: !session
    ? 'Sign-in required'
    : proof === 'Valid'
      ? 'Continue to permission check'
      : 'Reject change',
  trail: [
    'Preferences request',
    session ? 'Session present' : 'No session',
    session && proof === 'Valid' ? 'Proof confirmed' : 'Stop',
  ],
  note: 'This is a decision diagram only. Let maintained framework middleware validate the request proof.',
})

export const example5 = (client, auth) => {
  const staff = client === 'Staff'
  return {
    title: !auth
      ? 'Sign-in still required'
      : staff
        ? 'Staff app can read'
        : 'No cross-origin read grant',
    table: [
      ['Check', 'Decision'],
      ['Origin', staff ? 'Allowed' : 'Unlisted'],
      ['Account', auth ? 'Signed in' : 'Signed out'],
    ],
    code: staff
      ? 'Access-Control-Allow-Origin: https://staff.example\nVary: Origin'
      : 'No matching allow-origin header',
    note: 'This simplified example assumes an authorised staff account when signed in. The server evaluates access independently of browser sharing.',
  }
}

export const example6 = (comment) => ({
  title: 'Plain text · ' + comment.length + ' code units',
  quote: comment || 'Empty comment',
  code: '<p>{comment}</p>',
  note: 'React renders this value as text in a paragraph. Angle brackets in the comment remain ordinary visible characters.',
})

export const example7 = (scheme, valid) => ({
  title: scheme === 'HTTPS' && valid ? 'Sample transport checks pass' : 'Review transport settings',
  check: [
    ['Page uses HTTPS', true],
    ['Asset uses HTTPS', scheme === 'HTTPS'],
    ['Certificate is current', valid],
  ],
  code: 'https://site.example\n' + scheme.toLowerCase() + '://images.example/cover.png',
  note: 'These are sample configuration values. The preview makes no network request and cannot inspect a real certificate.',
})

export const example8 = (kind) => {
  const header = {
    Ticket: 'no-store',
    Preferences: 'private, max-age=60',
    'Public logo': 'public, max-age=3600',
  }[kind]
  return {
    title: 'Storage policy · ' + kind,
    code: 'Cache-Control: ' + header,
    table: [
      ['Location', 'Storage'],
      ['Browser', kind === 'Ticket' ? 'Disallowed' : 'Permitted'],
      ['Shared cache', kind === 'Public logo' ? 'Permitted' : 'Disallowed'],
    ],
    note: 'A corrected header controls future responses. Review any copies that may have been stored earlier.',
  }
}
