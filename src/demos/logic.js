// These deterministic examples use local fixtures only.
export function dailyTotals(lines, payments) {
  const sum = (values) => values.reduce((a, b) => a + b, 0)
  const pairs = lines.flatMap((line) => payments.map((payment) => ({ line, payment })))
  return {
    joinedRows: pairs.length,
    raw: [sum(pairs.map((p) => p.line)), sum(pairs.map((p) => p.payment))],
    grouped: [sum(lines), sum(payments)],
  }
}
export function orderSeat(state, key, seat) {
  const match = state.find((entry) => entry.key === key)
  if (match)
    return {
      state,
      message:
        match.seat === seat
          ? 'Replayed booking ' + match.id + ' · ' + seat
          : 'Conflict · key already used for ' + match.seat,
    }
  if (state.some((entry) => entry.seat === seat))
    return { state, message: 'Conflict · ' + seat + ' is already booked' }
  const id = 'R' + (201 + state.length)
  return { state: [...state, { key, seat, id }], message: 'Created booking ' + id + ' · ' + seat }
}
export function percentile(samples, p) {
  if (!samples.length) return null
  const ordered = [...samples].sort((a, b) => a - b)
  return ordered[Math.max(0, Math.ceil(ordered.length * p) - 1)]
}
export const freshCache = {
  clock: 0,
  cache: null,
  source: 1,
  reads: 0,
  online: true,
  result: 'Ready for the first read',
}
export function cacheEvent(state, action) {
  const { clock, cache, source, reads, online } = state
  switch (action) {
    case 'read':
      if (online && cache && clock < cache.expires)
        return { ...state, result: 'Cache hit · served v' + cache.value }
      return {
        ...state,
        reads: reads + 1,
        cache: online ? { expires: clock + 30, value: source } : cache,
        result: (online ? 'Cache miss' : 'Database fallback') + ' · served v' + source,
      }
    case 'edit':
      return {
        ...state,
        source: source + 1,
        cache: null,
        result: 'Product updated · cached copy invalidated',
      }
    case 'advance':
      return {
        ...state,
        clock: clock + 30,
        cache: null,
        result: 'Clock advanced · any prior entry has expired',
      }
    case 'toggle':
      return {
        ...state,
        online: !online,
        cache: null,
        result: online ? 'Cache offline · database available' : 'Cache back online · empty',
      }
    case 'reset':
      return freshCache
    default:
      return state
  }
}
const manual = [
  { model: 'M1', subject: 'charging', answer: 'Use the USB-C port on the base.', page: 4 },
  { model: 'M2', subject: 'charging', answer: 'Place the unit on its charging dock.', page: 6 },
  {
    model: 'M2',
    subject: 'cleaning',
    answer: 'Remove the cover and wipe with a dry cloth.',
    page: 12,
  },
]
export function retrieve(model, subject) {
  return manual.find((row) => row.model === model && row.subject === subject)
}

// Opaque sample cursors are mapped to positions, never evaluated as code.
// In a service the server also verifies the caller owns the requested records.
const tickets = [
  ['T101', 'Repair an export', '09:20', 'Open', 'ri7Q'],
  ['T102', 'Update address', '09:20', 'Resolved', '5SbR'],
  ['T103', 'Renew membership', '09:25', 'Open', '2Ar9'],
  ['T104', 'Request a refund', '09:29', 'Assigned', 'Wi90'],
  ['T105', 'Reset preferences', '09:29', 'Open', 's5Ab'],
  ['T106', 'Sort saved items', '09:29', 'Resolved', 'Rw7E'],
  ['T107', 'Fix an invoice', '09:30', 'Assigned', 'p2Tm'],
].map(([id, title, at, status, cursor]) => ({ id, title, at, status, cursor }))

export function requestTicketPage(size, after = '') {
  const start = after ? tickets.findIndex((item) => item.cursor === after) + 1 : 0
  if (after && !start) return { status: 400, error: 'Unknown cursor. Return to the first page.' }
  if (!Number.isInteger(size) || size < 1 || size > 5)
    return { status: 400, error: 'Choose between one and five tickets.' }
  const records = tickets.slice(start, start + size)
  return {
    status: 200,
    items: records.map(({ id, title, at, status }) => ({ id, title, at, status })),
    nextCursor: start + size < tickets.length ? records.at(-1).cursor : null,
  }
}

export const events = [
  [87, '09:42', 'Edit', 'Nora renamed the cover'],
  [86, '09:42', 'Note', 'Rio suggested a heading'],
  [85, '09:42', 'Edit', 'Sam reordered pages'],
  [84, '09:40', 'Note', 'Laurel approved the caption'],
  [83, '09:39', 'Note', 'Sage left a question'],
  [82, '09:36', 'Edit', 'Mika uploaded a chart'],
  [81, '09:36', 'Edit', 'Flo added a paragraph'],
  [80, '09:31', 'Note', 'Dara started a review'],
].map(([id, at, kind, title]) => ({ id, at, kind, title }))
export function feedPage(records, filter, after = null) {
  // Sort by (time, id) newest first. A later insert above the cursor appears on refresh.
  if (after && after.filter !== filter) throw Error('Cursor belongs to a different filter')
  const eligible = records
    .filter(
      (row) =>
        (filter === 'All' || row.kind === filter) &&
        (!after || row.at < after.at || (row.at === after.at && row.id < after.id)),
    )
    .sort((a, b) => b.at.localeCompare(a.at) || b.id - a.id)
  const rows = eligible.slice(0, 2),
    tail = rows.at(-1)
  return {
    rows,
    cursor: eligible.length > rows.length ? { filter, at: tail.at, id: tail.id } : null,
  }
}
