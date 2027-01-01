// Network and offline behaviour · One independent export per handbook lesson.
export const example1 = (reply) => {
  const [state, msg] = {
    '200 OK': ['Render', 'Show the new departures.'],
    404: ['HTTP error', 'No timetable for this route.'],
    'Network error': ['Transport error', 'Keep the last timetable and offer retry.'],
    'Invalid JSON': ['Decode error', 'The timetable format was unreadable.'],
    Cancelled: ['Cancelled', 'Keep the current view without an error.'],
  }[reply]
  return {
    title: state,
    trail: ['Request', reply, state],
    quote: msg,
    note: 'HTTP errors can produce a response object. Check its status before trusting the body.',
  }
}

export const example2 = (saved, online) => {
  const outcome = saved ? 'Show local map' : online ? 'Fetch and save map' : 'Offer offline help'
  return {
    title: outcome,
    trail: [
      'trail-v3.svg',
      saved ? 'Cache hit' : 'Cache miss',
      ...(saved ? [] : [online ? 'Network OK' : 'Offline']),
      outcome,
    ],
    metrics: { 'Network requests': saved || !online ? 0 : 1 },
    note: 'Static versioned artwork is a good fit for this model. Keep private or rapidly changing responses out of a public asset cache.',
  }
}

export const example3 = (state) => ({
  title: 'Gallery guide · ' + state,
  before: 'Saved programme · 15:00',
  after:
    state === 'New edition'
      ? 'New programme · 15:30'
      : state === 'Failed'
        ? 'Saved programme · 15:00 · refresh failed'
        : 'Checked programme · 15:00',
  log: ['0 ms · render local copy', '5 ms · request update', '320 ms · ' + state],
  note: 'The display distinguishes old and confirmed data. Timing values are illustrative.',
})

export const example4 = (worker, dirty) => ({
  title:
    worker !== 'Waiting'
      ? 'Continue current session'
      : dirty
        ? 'Save draft before updating'
        : 'Offer update and reload',
  table: [
    ['Signal', 'State'],
    ['Installed worker', worker],
    ['Recipe draft', dirty ? 'Unsaved' : 'Saved'],
  ],
  note:
    worker === 'Waiting'
      ? 'A deliberate update can activate the waiting worker once data is safe.'
      : 'The current tab can keep working. There is no waiting release to apply.',
})

export const example5 = (count, reload, stored) => {
  const waiting = 3 - count,
    lost = reload && !stored ? waiting : 0
  return {
    title: waiting - lost + ' pending sightings',
    table: [
      ['Sighting', 'State'],
      ...['Fern', 'Moss', 'Iris'].map((x, i) => [
        x,
        i < count ? 'Confirmed' : lost ? 'Lost on reload' : 'Pending locally',
      ]),
    ],
    metrics: { Acknowledged: count, Lost: lost },
    note: 'The server records a unique operation ID. The outbox must retain unsent entries across reloads until an acknowledgement arrives.',
  }
}

export const example6 = (hint, result) => ({
  title:
    result === 'Success'
      ? 'Catalogue reachable'
      : result === 'Not checked'
        ? 'Service unconfirmed'
        : 'Catalogue unavailable',
  metrics: { 'Browser hint': hint, 'Service response': result },
  note:
    result === 'Success'
      ? 'The latest service response succeeded. Allow the request and handle future errors.'
      : 'Keep local reading available and let the reader retry. The device hint alone is inconclusive.',
})

export const example7 = (n, reply) => ({
  title:
    reply === 'Matching 206'
      ? 'Append ' + (1000 - n) + ' bytes'
      : reply === 'Full 200'
        ? 'Replace with full file'
        : 'Discard inconsistent range',
  code: 'Range: bytes=' + n + '-\nIf-Range: "guide-v4"',
  bars: { Saved: n, Missing: 1000 - n },
  unit: ' B',
  note:
    reply === 'Matching 206'
      ? 'Expected Content-Range starts at ' + n + ' and ends at 999 inclusive.'
      : 'Never concatenate a full or mismatched body with an existing prefix.',
})

export const example8 = (free, rejected) => {
  const ok = free >= 90 && !rejected
  return {
    title: ok ? 'Lecture pack saved' : free < 90 ? 'More space needed' : 'Could not save pack',
    bars: { Available: free, Required: 90 },
    unit: ' MB',
    metrics: { 'Personal notes': 'Preserved' },
    note: ok
      ? 'Show the saved badge only after the write completes.'
      : 'Offer a smaller pack or let the reader choose removable cached media. The estimate is only a guide.',
  }
}
