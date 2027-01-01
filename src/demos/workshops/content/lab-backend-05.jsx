// Evolving API contracts · One independent export per handbook lesson.
export const example1 = (p) => {
  const full = p === 'Class full',
    code = full ? 409 : 422
  return {
    title: 'HTTP ' + code + ' · ' + p,
    code: JSON.stringify(
      {
        type: 'https://example.org/problems/' + (full ? 'capacity' : 'deadline'),
        title: p,
        status: code,
        detail: full ? 'All 12 places are taken.' : 'Registration closed on 10 June.',
      },
      null,
      2,
    ),
    note: 'Use application/problem+json. This service distinguishes a capacity conflict from a failed date requirement.',
  }
}

export const example2 = (op) => {
  const old = { name: 'Vale', phone: 'desk 4' },
    patch = op === 'Omit' ? {} : { phone: op === 'Remove' ? null : 'desk 7' },
    next = { ...old, ...patch }
  if (patch.phone === null) delete next.phone
  return {
    title: 'Merge patch · ' + op,
    code: JSON.stringify(patch),
    before: JSON.stringify(old),
    after: JSON.stringify(next),
    note: 'Omit means leave the current value alone. Removal drops the property from the resulting object.',
  }
}

export const example3 = (track) => {
  const a = ['Stone', track, 'Dusk'],
    ok = track === 'Dawn'
  return {
    title: ok ? 'Two operations applied' : 'Test failed · no changes',
    code: '[{"op":"test","path":"/1","value":"Dawn"},\n {"op":"replace","path":"/1","value":"Rain"}]',
    before: a.join(' / '),
    after: (ok ? ['Stone', 'Rain', 'Dusk'] : a).join(' / '),
    note: 'Index 1 means the second track. The test protects this specific edit against an unexpected current value.',
  }
}

export const example4 = (add, reader) => {
  const record = { route: 'N7', ...(add ? { platform: 3 } : {}) },
    reject = add && reader === 'Strict'
  return {
    title: reject ? 'Existing client rejects response' : 'Route displayed · N7',
    code: JSON.stringify(record),
    metrics: { Reader: reader, 'Unknown fields': Number(add) },
    note: reject
      ? 'Review or version the contract before sending this shape to that client.'
      : 'The original route field and its type are preserved.',
  }
}

export const example5 = (value) => {
  const known = {
      Loaned: ['On loan', 'Request renewal'],
      Returned: ['Checked in', 'View history'],
    },
    result = known[value] || ['Status unavailable', 'Refresh details']
  return {
    title: result[0],
    table: [
      ['Server value', 'Old app action'],
      [value, result[1]],
    ],
    note: known[value]
      ? 'The client recognises this status.'
      : 'The fallback keeps the item visible while avoiding assumptions about its state.',
  }
}

export const example6 = (route, sunset) => {
  const old = route === 'Legacy'
  return {
    title: '200 OK · ' + route,
    code: old
      ? 'Deprecation: @1798761600\nLink: </migration/stops>; rel="deprecation"' +
        (sunset ? '\nSunset: Thu, 01 Jul 2027 00:00:00 GMT' : '')
      : 'GET /v2/stops',
    note: old
      ? 'Deprecation begins 1 January 2027 UTC. A separate sunset describes a planned end of service.'
      : 'The current route needs no migration notice.',
  }
}

export const example7 = (mode) => {
  const source = ['9007199254740992', '9007199254740993'],
    decoded = source.map((x) => (mode === 'Number' ? String(Number(x)) : x))
  return {
    title: new Set(decoded).size + ' distinct keys after parsing',
    table: [['Original', 'Browser value'], ...source.map((x, i) => [x, decoded[i]])],
    note: 'Both IDs above the safe integer range survive as strings. Converting these two to Number merges them.',
  }
}

export const example8 = (mode) => {
  const x =
      mode === 'Old'
        ? { venue: 'Hall A' }
        : mode === 'New'
          ? { location: 'Hall A' }
          : { venue: 'Hall A', location: mode === 'Conflict' ? 'Hall B' : 'Hall A' },
    conflict = x.venue && x.location && x.venue !== x.location
  return {
    title: conflict ? 'Conflicting field values' : 'One canonical location',
    before: JSON.stringify(x),
    after: conflict
      ? 'Reject and explain mismatch'
      : JSON.stringify({ location: x.location ?? x.venue }),
    note: 'Handle old names at the boundary so internal code uses just one name.',
  }
}
