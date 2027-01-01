import assert from 'node:assert/strict'
import test from 'node:test'
import vm from 'node:vm'
import { readBook } from '../scripts/handbook.mjs'
import { skillDocument, workshopFiles, workshopSource } from '../scripts/workshops.mjs'
import { directory } from '../src/demos/workshops/directory.js'
import { inputs } from '../src/demos/workshops/inputs.js'
import { changeSummary, variationValues } from '../src/demos/workshops/variation.js'
import { starters } from './starter-data.mjs'

const book = readBook()
const pages = book.items.filter((page) => directory[page.id])
const lessons = pages.filter((item) => item.workshop)

test('each original skill has its own example, skill file, explanation, prompt and source', () => {
  assert.deepEqual(Object.keys(directory).sort(), pages.map((item) => item.id).sort())
  assert.deepEqual(Object.keys(inputs).sort(), Object.keys(directory).sort())
  for (const prop of [
    'title',
    'description',
    'technical',
    'example',
    'explanation',
    'verify',
    'find',
  ]) {
    const values = lessons.map((item) => item[prop])
    assert.equal(
      new Set(values).size,
      values.length,
      'Repeated ' + prop + ': ' + values.filter((v, i) => values.indexOf(v) !== i).join(', '),
    )
  }
  const snippets = new Map()
  for (const page of pages) {
    const { config, expression } = workshopSource(page)
    const files = workshopFiles(page)
    assert.ok(!snippets.has(expression), page.id + ' repeats ' + snippets.get(expression))
    snippets.set(expression, page.id)
    assert.ok(config.caption && config.fields.length && config.guide, page.id)
    const alternate = variationValues(config)
    assert.equal(alternate.length, config.fields.length, page.id)
    assert.ok(changeSummary(config.fields, alternate), page.id)
    for (const [j, field] of config.fields.entries()) {
      const value = alternate[j]
      assert.equal(typeof value, typeof field.initial, page.id)
      if (field.kind === 'choice') assert.ok(field.choices.includes(value), page.id)
      if (field.kind === 'range') {
        assert.ok(value >= field.min && value <= field.max, page.id)
        const steps = (value - field.min) / field.step
        assert.ok(Math.abs(steps - Math.round(steps)) < 0.00001, page.id)
      }
    }
    assert.ok(files['src/demos/workshops/example.jsx'].includes(expression))
    assert.ok(!expression.includes('dangerouslySetInnerHTML'), page.id)
    if (page.expected || page.workshop)
      assert.ok(starters.get(page.id).code.includes(expression), page.id)
    if (page.code) {
      assert.ok(files['IMPLEMENTATION.md'].includes(page.prompt) && !files['SKILL.md'], page.id)
      continue
    }
    const doc = skillDocument(page)
    assert.equal(doc, files['SKILL.md'])
    assert.match(doc, /^---\nname: [a-z0-9-]+\ndescription: ".+"\n---\n/)
    assert.ok(
      page.sources.length &&
        page.sources.every(
          (s) => s.url.startsWith('https://') && !s.url.includes('laabh-gupta.github.io'),
        ),
      page.id,
    )
    for (const part of [
      page.id,
      page.title,
      page.description,
      page.find,
      page.explanation,
      page.technical,
      page.example,
      page.verify,
      page.sources[0].url,
    ]) {
      assert.ok(doc.includes(part), page.id + ' lacks ' + part)
    }
    assert.equal(page.example, config.caption)
    assert.equal(page.verify, config.guide)
  }
})

function options(field) {
  if (field.kind === 'choice') return field.choices
  if (field.kind === 'flag') return [true, false]
  if (field.kind === 'text') return [field.initial, '', 'A sample', '17', '🪴', '  ']
  return [field.min, field.initial, field.max]
}

// Exercise only the repository's authored calculation exports, never Markdown,
// pasted examples, browser data or the contents of a downloaded skill.
test('worked examples handle boundaries, use each control and support a meaningful variation', () => {
  const context = vm.createContext(Object.create(null), {
    codeGeneration: { strings: false, wasm: false },
  })
  let count = 0
  for (const page of pages) {
    const {
      live,
      expression,
      config: { fields },
    } = workshopSource(page)
    if (live) continue
    const id = page.id
    const fn = new vm.Script('(' + expression + ')', { filename: id + '.js' }).runInContext(context)
    const initial = fields.map((f) => f.initial)
    const alternate = variationValues(inputs[id])
    const baseline = fn(...initial)
    const compared = fn(...alternate)
    if (page.expected) {
      assert.equal(baseline.title, page.expected, id)
      assert.equal(compared.title, inputs[id].variationResult, id)
      assert.notEqual(compared.title, baseline.title, id)
      assert.ok(starters.get(id).code.includes(JSON.stringify(compared.title)), id)
    }
    assert.notEqual(
      JSON.stringify(compared),
      JSON.stringify(baseline),
      id + ' has no alternate outcome',
    )
    const combinations = fields.reduce(
      (rows, f) => rows.flatMap((row) => options(f).map((v) => [...row, v])),
      [[]],
    )
    const active = new Set()
    for (const values of combinations) {
      const result = fn(...values)
      const message = id + ' at ' + JSON.stringify(values)
      assert.ok(result.title && result.note && Object.keys(result).length > 2, message)
      const text = JSON.stringify(result, (_, v) => {
        if (typeof v === 'number') assert.ok(Number.isFinite(v), message)
        assert.notEqual(v, undefined, message)
        return v
      })
      assert.doesNotMatch(text, /\b(?:undefined|NaN|Infinity)\b/, message)
      if (result.table)
        assert.ok(
          result.table.every((row) => row.length === result.table[0].length),
          message,
        )
      if (result.check)
        for (const [name, ok] of result.check) assert.ok(name && typeof ok === 'boolean', message)
      if (result.series)
        assert.ok(result.series.length && result.series.every(Number.isFinite), message)
      for (const kind of ['slices', 'bars']) {
        const data = result[kind]
        if (data)
          for (const [name, n] of Array.isArray(data) ? data : Object.entries(data))
            assert.ok(name && Number.isFinite(n) && (kind !== 'slices' || n >= 0), message)
      }
      fields.forEach((field, i) => {
        if (
          !active.has(i) &&
          options(field).some(
            (x) => JSON.stringify(fn(...values.map((v, j) => (i === j ? x : v)))) !== text,
          )
        )
          active.add(i)
      })
      count++
    }
    assert.equal(active.size, fields.length, id + ' has an unused control')
  }
  assert.ok(count > 0)
})
