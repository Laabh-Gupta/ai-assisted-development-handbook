import test from 'node:test'
import assert from 'node:assert/strict'
import { events, feedPage, requestTicketPage } from '../src/demos/logic.js'
import { entryPoint } from '../src/demos/registry.js'
import { demos } from '../src/demos/catalog.js'

test('standalone component lessons have a unique interaction and distinct guidance', () => {
  const components = new Map()
  const hints = new Map()
  for (const [id, hint] of Object.entries(demos)) {
    const [file, fn] = entryPoint(id)
    if (['Practice', 'CaseStudy', 'Workshop'].includes(file)) continue
    const key = file + '/' + fn
    assert.ok(!components.has(key), id + ' repeats ' + components.get(key))
    assert.ok(!hints.has(hint), id + ' repeats ' + hints.get(hint))
    components.set(key, id)
    hints.set(hint, id)
  }
})

test('opaque ticket cursors reject unknown positions and enforce page size', () => {
  for (const size of [1, 2, 3, 4, 5]) {
    const ids = []
    let cursor
    do {
      const page = requestTicketPage(size, cursor)
      assert.equal(page.status, 200)
      assert.ok(page.items.length <= size && page.items.length > 0)
      ids.push(...page.items.map((t) => t.id))
      assert.ok(ids.length <= 7, 'cursor failed to make progress')
      cursor = page.nextCursor
    } while (cursor)
    assert.deepEqual(ids, ['T101', 'T102', 'T103', 'T104', 'T105', 'T106', 'T107'])
  }
  for (const size of [0, -1, 1.5, 6]) assert.equal(requestTicketPage(size).status, 400)
  assert.equal(requestTicketPage(3, 'bad-token').status, 400)
})

test('feed cursor follows timestamp ties without repeats when a newer edit arrives', () => {
  const newer = [{ id: 88, kind: 'Edit', title: 'New', at: '09:43' }, ...events]
  for (const filter of ['All', 'Edit', 'Note']) {
    let { rows, cursor } = feedPage(events, filter)
    const ids = rows.map((item) => item.id)
    assert.throws(() => feedPage(events, 'Other', cursor), /filter/)
    while (cursor) {
      const page = feedPage(newer, filter, cursor)
      ids.push(...page.rows.map((item) => item.id))
      cursor = page.cursor
      assert.ok(ids.length <= events.length)
    }
    assert.deepEqual(
      ids,
      events.filter((row) => filter === 'All' || row.kind === filter).map((r) => r.id),
    )
  }
  assert.equal(feedPage(newer, 'All').rows[0].id, 88)
})
