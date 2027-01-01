import { test } from 'node:test'
import assert from 'node:assert/strict'
import { transformWithEsbuild } from 'vite'
import { readBook } from '../scripts/handbook.mjs'
import { parseStarters, buildPrompt, ruleExample } from '../src/prompts.js'
import { starters, starterDocuments } from './starter-data.mjs'
import { starterFile } from '../src/starterFile.js'

const { items, recipes } = readBook()
const pages = [...items, ...recipes]
const includes = (text, part, id) => {
  assert.ok(part?.length && text.includes(part), id + ' is missing ' + String(part).slice(0, 50))
}

test('each page has one matching original starter and a complete, self-contained prompt', () => {
  assert.deepEqual(new Set(starters.keys()), new Set(pages.map((item) => item.id)))
  assert.equal(new Set([...starters.values()].map((s) => s.code)).size, pages.length)
  for (const item of pages) {
    const starter = starters.get(item.id)
    const prompt = buildPrompt(item, starter)
    const { setup, file, apply, commands, code } = starter
    for (const value of [item.title, item.description, setup, file, apply, commands, code]) {
      includes(prompt, value, item.id)
    }
    assert.ok(commands.length > 5 && code.length > 70 && apply.length > 45, item.id)
    if (starter.language === 'jsx') {
      includes(prompt, starter.usage.file, item.id)
      includes(prompt, starter.usage.code, item.id)
      includes(starter.usage.code, "'./" + file + "'", item.id)
    }
    assert.match(prompt, /## Acceptance checks/)
    assert.ok(!prompt.includes('](../'), item.id)
    if (!item.code && item.chapter) {
      includes(prompt, item.explanation, item.id)
      includes(prompt, item.technical, item.id)
    }
    if (item.chapter) {
      includes(prompt, item.example, item.id)
      includes(prompt, item.verify, item.id)
    }
    if (item.prompt) {
      includes(prompt, item.prompt, item.id)
      includes(prompt, starter.recovery, item.id)
    }
    if (!item.chapter) assert.match(prompt, /## Walkthrough/)
    if (item.code) {
      assert.equal(item.recovery, starter.recovery, item.id)
      includes(prompt, item.code, item.id)
      includes(prompt, item.why, item.id)
      for (const step of item.steps) includes(prompt, step, item.id)
      assert.equal(prompt.includes('This is optional.'), item.type === 'Option')
    }
    for (const link of item.sources || []) includes(prompt, link.url, item.id)
  }
})

test('project context is opt-in, scoped to the supplied prompt and trimmed', () => {
  const item = items[0]
  const example = starters.get(item.id)
  const custom = buildPrompt(item, example, '   Use the existing OrderCard.  ')
  assert.match(custom, /## My project\nUse the existing OrderCard\.\n\n/)
  assert.doesNotMatch(buildPrompt(item, example), /OrderCard|## My project/)
  assert.doesNotMatch(buildPrompt(item, example, '   '), /## My project/)
})

test('starter parser rejects a missing block, duplicate ID and malformed code', () => {
  assert.throws(() => parseStarters({ a: 'No examples' }), /Missing entry/)
  const block = [
    '<!-- entry: sample -->',
    '**Setup** · Local',
    '```sh',
    'node x.js',
    '```',
    '**File** · `x.js`',
    '```js',
    'console.log(1)',
    '```',
    '**Apply** · Test',
  ].join('\n')
  assert.throws(() => parseStarters({ a: block, b: block }), /Duplicate/)
  assert.throws(() => parseStarters({ a: block.replace('**Apply**', '') }), /Incomplete/)
  assert.throws(() => parseStarters({ a: block.replace('```sh', 'oops') }), /invalid/)
  assert.equal(parseStarters({ a: block.replaceAll('\n', '\r\n') }).get('sample').file, 'x.js')
})

test('web snippets parse without running the instructions in the handbook', async () => {
  for (const [id, { code, language, file, usage }] of starters) {
    if (usage) {
      const result = await transformWithEsbuild(usage.code, usage.file, { loader: usage.language })
      assert.deepEqual(result.warnings, [], id)
    }
    if (['js', 'jsx', 'ts', 'tsx', 'css'].includes(language)) {
      const result = await transformWithEsbuild(code, file, { loader: language })
      assert.deepEqual(result.warnings, [], id)
    }
    if (language === 'json') assert.doesNotThrow(() => JSON.parse(code), id)
    if (language === 'html') {
      for (const match of code.matchAll(/<script(?: [^>]+)?>([\s\S]*?)<\/script>/g))
        await transformWithEsbuild(match[1], id + '.js', { loader: 'js' })
    }
  }
})

test('each article loads only the section containing its own commands and code', () => {
  const groups = new Map(
    Object.entries(starterDocuments).map(([path, text]) => [path, parseStarters({ [path]: text })]),
  )
  assert.deepEqual(new Set(pages.map(starterFile)), new Set(groups.keys()))
  for (const page of pages) {
    const file = starterFile(page)
    assert.deepEqual(groups.get(file).get(page.id), starters.get(page.id), page.id + ' → ' + file)
  }
})

test('every rule offers a distinct example prompt, with project context and recovery', () => {
  const prompts = new Set()
  for (const rule of items.filter((item) => item.code)) {
    const sample = starters.get(rule.id)
    const prompt = ruleExample(rule, sample, ' Local context only ')
    for (const value of [
      rule.code,
      rule.title,
      rule.prompt,
      rule.example,
      rule.verify,
      sample.recovery,
      'Local context only',
    ])
      includes(prompt, value, rule.id)
    assert.doesNotMatch(ruleExample(rule, sample), /Local context only|undefined/)
    prompts.add(prompt)
  }
  assert.equal(prompts.size, 64)
})
