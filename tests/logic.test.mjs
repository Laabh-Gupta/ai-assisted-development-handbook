import test from 'node:test'
import assert from 'node:assert/strict'
import {
  cacheEvent,
  freshCache,
  percentile,
  dailyTotals,
  retrieve,
  orderSeat,
} from '../src/demos/logic.js'

test('a warm cache avoids reads, while edits, expiry and outages change the next read', () => {
  const first = cacheEvent(freshCache, 'read')
  const second = cacheEvent(first, 'read')
  assert.equal(first.reads, 1)
  assert.equal(second.reads, 1)
  assert.match(second.result, /hit/)
  const edited = cacheEvent(cacheEvent(second, 'edit'), 'read')
  assert.equal(edited.reads, 2)
  assert.equal(edited.cache.value, 2)
  const expired = cacheEvent(cacheEvent(edited, 'advance'), 'read')
  assert.equal(expired.reads, 3)
  assert.equal(expired.cache.expires, 60)
  const down = cacheEvent(cacheEvent(expired, 'toggle'), 'read')
  assert.equal(down.cache, null)
  assert.equal(down.reads, 4)
  assert.equal(cacheEvent(down, 'reset'), freshCache)
})
test('a booking replay returns the original ID and conflicting uses leave state unchanged', () => {
  const created = orderSeat([], 'a', 'B12')
  const replay = orderSeat(created.state, 'a', 'B12')
  assert.equal(replay.state.length, 1)
  assert.match(replay.message, /Replayed booking R201/)
  for (const [key, seat] of [
    ['b', 'B12'],
    ['a', 'B13'],
  ]) {
    const next = orderSeat(replay.state, key, seat)
    assert.match(next.message, /Conflict/)
    assert.equal(next.state, created.state)
  }
  assert.equal(orderSeat(replay.state, 'b', 'B13').state.length, 2)
})
test('grouped totals preserve amounts even with a refund', () => {
  assert.deepEqual(dailyTotals([12, 18, 10], [24, 16]), {
    joinedRows: 6,
    raw: [80, 120],
    grouped: [40, 40],
  })
  assert.deepEqual(dailyTotals([12, 18, 10], [24, 16, -4]).grouped, [40, 36])
})
test('retrieval is constrained to the selected model', () => {
  assert.equal(retrieve('M1', 'cleaning'), undefined)
  assert.equal(retrieve('M2', 'cleaning').page, 12)
  assert.equal(retrieve('M2', 'repair'), undefined)
})
test('nearest-rank p95 has a predictable boundary', () => {
  const data = (slow) => Array.from({ length: 100 }, (_, i) => (i < slow ? 800 : 120))
  assert.equal(percentile(data(5), 0.95), 120)
  assert.equal(percentile(data(6), 0.95), 800)
  assert.equal(percentile([], 0.95), null)
})
