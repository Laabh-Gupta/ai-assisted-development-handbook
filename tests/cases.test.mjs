import test from 'node:test'
import assert from 'node:assert/strict'
import { readBook } from '../scripts/handbook.mjs'
import { cases } from '../src/demos/cases/index.js'
import { demos, caseHints, simulations } from '../src/demos/catalog.js'
import { flows } from '../src/flows.js'

test('every skill has a working example path and an explanation in both editions', () => {
  const { items } = readBook()
  for (const item of items.filter((item) => !item.code)) {
    assert.ok(demos[item.id]?.length > 25, item.id)
    assert.ok(item.explanation?.length > 100, item.id)
    assert.ok(item.technical?.length > 45, item.id)
    assert.notEqual(item.technical, item.description)
  }
  for (const id of simulations) assert.ok(demos[id], id)
  assert.deepEqual(Object.keys(cases).sort(), Object.keys(caseHints).sort())
})

function possibilities(spec) {
  if (spec.kind === 'flag') return [true, false]
  if (spec.kind === 'choice') return spec.choices
  if (spec.kind === 'range') return [spec.min, spec.initial, spec.max]
  return [spec.initial, '', 'A sample', '2028-02-29', '17']
}

test('every teaching model responds to changes and produces a complete result at its limits', () => {
  for (const [id, { inputs, evaluate }] of Object.entries(cases)) {
    assert.equal(flows[id]?.length, 3, id)
    const results = new Set()
    const permutations = inputs.reduce(
      (sets, input) => sets.flatMap((set) => possibilities(input).map((next) => [...set, next])),
      [[]],
    )
    for (const input of permutations) {
      const report = evaluate(...input)
      assert.ok(report.title && report.description && report.rows.length > 0, id)
      assert.ok(
        report.rows.every(([label, value]) => label && value != null && String(value).length),
        id,
      )
      for (const [, pct] of report.bars || [])
        assert.ok(Number.isFinite(pct) && pct >= 0 && pct <= 100, id)
      const snapshot = JSON.stringify(report)
      assert.doesNotMatch(snapshot, /undefined|NaN|Infinity/, id)
      results.add(snapshot)
    }
    assert.ok(results.size > 1, id)
  }
})

test('sample bookings, permissions, totals and releases react to the correct failure', () => {
  assert.match(cases.fastapi.evaluate(11, 11, false).title, /422/)
  assert.match(cases.fastapi.evaluate(11, 12, true).title, /409/)
  assert.match(cases.fastapi.evaluate(11, 12, false).title, /201/)
  assert.equal(cases.supabase.evaluate('Visitor', 'All homes').title, '0 of 4 expenses visible')
  assert.equal(cases.pandas.evaluate('Both', false, true).title, '$210 reported')
  assert.equal(cases.pandas.evaluate('Both', true, true).blocked, true)
  assert.equal(cases.pandas.evaluate('Both', true, false).title, '$330 reported')
  assert.equal(cases.python.evaluate('2024-02-29', '2026-02-29').title, '1 of 2 rows accepted')
  assert.equal(cases.netlify.evaluate('Push to main', false, 'dist').blocked, true)
  assert.equal(cases.netlify.evaluate('Push to main', true, 'dist').title, 'Production updated')
  assert.equal(cases.netlify.evaluate('Pull request', true, 'dist').title, 'Preview only')
})
