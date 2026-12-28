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
