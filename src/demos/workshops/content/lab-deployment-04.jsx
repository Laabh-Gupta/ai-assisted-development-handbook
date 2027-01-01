// Contract tests for APIs · One independent export per handbook lesson.
export const example1 = (v) => {
  const obj = {
    title: 'Atlas',
    ...(v === 'No author' ? {} : { author: 'Mira' }),
    ...(v === 'Extra publisher' ? { publisher: 'Oak' } : {}),
  }
  return {
    title: v === 'No author' ? 'Required field missing' : 'Consumer can render the card',
    code: JSON.stringify(obj, null, 2),
    check: [
      ['Reader contract', v !== 'No author'],
      ['Exact original snapshot', v === 'Original'],
    ],
    note: 'This client tolerates extra fields. A strict decoder may have a different contract and should be tested as it is used.',
  }
}

export const example2 = (v) => {
  const ref = v === 'Quoted number' ? '417' : 417,
    status = v === 'Pending' ? 'pending' : 'confirmed'
  return {
    title: v === 'New number' ? 'Both matchers pass' : 'Contract mismatch',
    code: JSON.stringify({ ref, status }),
    check: [
      ['Reference is numeric', typeof ref === 'number'],
      ['Status is confirmed', status === 'confirmed'],
    ],
    note: 'The reference can change without breaking the consumer. The status controls whether the confirmation page is shown.',
  }
}

export const example3 = (state, setup) => {
  const exists = state === 'Item exists',
    actual = setup && exists
  return {
    title: exists === actual ? 'Response matches state' : 'Setup does not match the contract',
    trail: [state, actual ? 'Insert sketch 14' : 'Empty fixture', 'GET /items/14'],
    metrics: { Expected: exists ? 200 : 404, Observed: actual ? 200 : 404 },
    note: 'The empty fixture happens to suit an absent-item test. Each interaction should deliberately prepare its own state.',
  }
}

export const example4 = (v) => {
  const method = v === 'Wrong method' ? 'POST' : 'GET',
    query = v !== 'Period missing'
  return {
    title: v === 'Correct' ? 'Request matches' : 'Mock should reject this request',
    before: 'GET /platforms/7?period=morning',
    after: method + ' /platforms/7' + (query ? '?period=morning' : ''),
    check: [
      ['GET method', method === 'GET'],
      ['Period specified', query],
    ],
    note: 'The controlled provider checks how the client asks for data. A separate provider verification checks the real implementation.',
  }
}

export const example5 = (kind) => {
  const a =
      kind === 'Empty'
        ? []
        : [{ title: 'Dawn' }, kind === 'Two tracks' ? { title: 'Harbour' } : { duration: 22 }],
    shape = a.every((x) => typeof x.title === 'string')
  return {
    title: a.length && shape ? 'Playable response' : 'Review the track list',
    code: JSON.stringify(a, null, 2),
    check: [
      ['At least one track', a.length > 0],
      ['Every provided item has a title', shape],
    ],
    note: 'Checking every item succeeds on an empty list because there is nothing to contradict it. The minimum count supplies a separate guarantee.',
  }
}

export const example6 = (mode) => {
  const known = mode !== 'Unknown reason',
    reason = known ? 'ON_LOAN' : 'OTHER'
  return {
    title: known ? 'Offer another camera' : 'Show general help',
    code:
      '409\n' +
      JSON.stringify({ reason, message: mode === 'Translated' ? 'En préstamo' : 'Unavailable' }),
    trail: ['HTTP 409', reason, known ? 'Alternatives' : 'Help'],
    note: 'This fictional API uses a stable code to choose the next action. The display message may change independently.',
  }
}

export const example7 = (kind) => {
  const ok = kind === 'Numeric cents'
  return {
    title: ok ? 'Both sides agree' : 'Provider verification fails',
    trail: ['Client test', 'Recorded agreement', 'Provider replay'],
    table: [
      ['Stage', 'Payload', 'Status'],
      ['Mock', 'cents = 420', 'Pass'],
      ['Provider', ok ? 'cents = 420' : 'label = 4.20', ok ? 'Pass' : 'Fail'],
    ],
    note: 'The provider replay checks the published requirement. A mock by itself cannot establish the service’s behaviour.',
  }
}

export const example8 = (v, mobile) => {
  const web = v !== 'Old only',
    old = v !== 'New only'
  return {
    title: web && (!mobile || old) ? 'Supported clients covered' : 'Incompatible client detected',
    table: [
      ['Consumer', 'Reads', 'Check'],
      ['Mobile 1', 'name', mobile ? (old ? 'Pass' : 'Fail') : 'Retired'],
      ['Web 2', 'displayName', web ? 'Pass' : 'Fail'],
    ],
    note: 'Retire a version only after confirming the support decision and actual traffic. This matrix illustrates the field requirement alone.',
  }
}
