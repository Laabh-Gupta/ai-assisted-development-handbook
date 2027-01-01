// Messaging and consumers · One independent export per handbook lesson.
export const example1 = (policy, crash) => {
  const saved = crash !== 'Before save',
    ack = policy === 'Before save' || crash === 'No crash'
  return {
    title:
      ack && !saved
        ? 'Order lost'
        : ack
          ? 'Work complete'
          : saved
            ? 'Replay may repeat saved work'
            : 'Eligible for redelivery',
    metrics: { Saved: saved ? 'Yes' : 'No', Acknowledged: ack ? 'Yes' : 'No' },
    note: 'The after-save crash in this model happens just before a late acknowledgement. Protect that window against duplicated effects.',
  }
}

export const example2 = (stage) => ({
  title: stage === 'Finished' ? 'Binding ready' : 'Still waiting for the bindery',
  check: [
    ['Publication confirmed', true],
    ['Worker started', stage !== 'Broker confirmed'],
    ['Result recorded', stage === 'Finished'],
  ],
  note: 'This example assumes the message reached its queue. Confirming publication and confirming the application outcome are separate events.',
})

export const example3 = (pattern) => {
  const keys = [
      'west.stage.ready',
      'east.stage.ready',
      'west.sound.ready',
      'west.stage.light.ready',
      'west',
    ],
    match = (k) => {
      const words = k.split('.')
      return pattern === 'west.#'
        ? words[0] === 'west'
        : words.length === 3 && pattern.split('.').every((v, i) => v === '*' || v === words[i])
    }
  return {
    title: keys.filter(match).length + ' routed events',
    table: [['Routing key', 'Delivery'], ...keys.map((k) => [k, match(k) ? 'Yes' : 'No'])],
    note: 'The preview implements the three listed bindings. Each dot separates one routing word.',
  }
}

export const example4 = (p) => ({
  title: 8 - p + ' parcels still available',
  slices: { 'Held by worker A': p, 'Available to B': 8 - p },
  tokens: Array.from({ length: 8 }, (_, i) => 'P' + (i + 1) + (i < p ? ' · A' : ' · ready')),
  note: 'A joins first and accepts up to its limit before B connects. Measure final throughput separately from this initial allocation.',
})

export const example5 = (kind) => {
  const seen = new Set(),
    rows = ['Stock', 'Ledger', 'Stock'].map((name) => {
      const k = kind === 'Event only' ? 'S17' : name + '/S17',
        duplicate = kind !== 'None' && seen.has(k)
      seen.add(k)
      return [name, 'S17', duplicate ? 'Skip' : 'Apply']
    })
  return {
    title: rows.filter((r) => r[2] === 'Apply').length + ' effects recorded',
    table: [['Consumer', 'Event', 'Action'], ...rows],
    note: 'A correctly scoped inbox permits one local effect for Stock and one for Ledger, despite three deliveries.',
  }
}

export const example6 = (path, available) => {
  const buffer = path === 'Outbox'
  return {
    title: available ? 'Event published' : buffer ? 'Pending relay' : 'Notification gap',
    trail: [
      buffer ? 'Save route + intent' : 'Save route',
      available ? 'Broker confirms' : 'Broker unavailable',
      available ? 'Complete' : buffer ? 'Retry from outbox' : 'No durable intent',
    ],
    metrics: { Routes: 1, 'Pending outbox rows': Number(!available && buffer) },
    note: 'An outbox makes the intent durable. A crash after publication can still lead to a repeat delivery.',
  }
}

export const example7 = (n) => ({
  title: n <= 6 ? 'Ignore old update' : n === 7 ? 'Apply movement' : 'Hold for missing events',
  metrics: { 'Last applied': 6, Incoming: n, 'New position': n === 7 ? 7 : 6 },
  tokens:
    n > 7 ? Array.from({ length: n - 7 }, (_, i) => 'Missing ' + (i + 7)) : ['No unresolved gap'],
  note: 'This policy is for ordered incremental movements on one train. Full snapshots may use different rules.',
})

export const example8 = (v) => {
  const data = v === 1 ? { pass: 'A9' } : v === 2 ? { ticketId: 'A9' } : { reference: 'A9' }
  return {
    title: v > 2 ? 'Hold unknown schema' : 'Ticket · ' + (v === 1 ? data.pass : data.ticketId),
    code: JSON.stringify({ type: 'admission', id: 'evt-18', version: v, data }, null, 2),
    note:
      v > 2
        ? 'No registered adapter understands this shape. Keep the message available for review.'
        : 'An explicit adapter converts the selected version into one internal ticket record.',
  }
}
