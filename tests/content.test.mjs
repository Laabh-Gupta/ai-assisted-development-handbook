import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, dirname, relative } from 'node:path'
import { readBook } from '../scripts/handbook.mjs'
import { demos } from '../src/demos/catalog.js'
import { flows } from '../src/flows.js'

const book = readBook()
const skills = book.items.filter((i) => !i.code)
const rules = book.items.filter((i) => i.code)
const ids = book.items.map((item) => item.id)
const recipeIds = book.recipes.map((r) => r.id)

test('each skill and each rule has exactly one chapter and an address', () => {
  assert.equal(book.chapters.length, 9)
  // Retain the original catalogue while allowing new source guides to grow.
  assert.equal(skills.filter((s) => !s.guide.startsWith('field-') && !s.workshop).length, 116)
  assert.ok(skills.length >= 1000)
  assert.ok(book.chapters.every((chapter) => chapter.skillCount > 0))
  for (const key of ['title', 'description', 'example', 'explanation', 'technical', 'verify']) {
    const unique = new Set()
    for (const skill of skills) {
      const value = skill[key].trim().toLowerCase().replace(/\s+/g, ' ')
      assert.ok(value && !unique.has(value), 'Repeated ' + key + ' for ' + skill.id)
      unique.add(value)
    }
  }
  assert.equal(rules.length, 64)
  assert.equal(recipeIds.length, 4)
  assert.equal(new Set([...ids, ...recipeIds]).size, ids.length + recipeIds.length)
  assert.deepEqual(
    book.chapters.flatMap((c) => c.ids),
    ids,
  )
  assert.deepEqual(
    book.chapters.flatMap((c) => c.groups.flatMap((g) => g.ids)),
    ids,
  )
  for (const entry of book.items) {
    assert.match(entry.id, /^[a-z0-9-]+$/)
    assert.ok(entry.description && entry.verify && entry.example, entry.title)
    for (const link of entry.sources) assert.equal(new URL(link.url).protocol, 'https:')
    if (entry.recipe) assert.ok(recipeIds.includes(entry.recipe), entry.title)
    for (const key of entry.related ?? []) assert.ok(ids.includes(key), key)
  }
})
test('every rule links to a practice skill with a return path', () => {
  const index = new Map(skills.map((item) => [item.id, item]))
  for (const rule of rules) {
    assert.ok(rule.practice.length >= 1 && rule.practice.length <= 2, rule.id)
    assert.equal(new Set(rule.practice).size, rule.practice.length, rule.id)
    for (const id of rule.practice) {
      const skill = index.get(id)
      assert.equal(
        skill?.related.filter((ruleId) => ruleId === rule.id).length,
        1,
        rule.id + ' → ' + id,
      )
    }
  }
})

test('every production rule has a reason, steps, example, verification and its own prompt', () => {
  assert.equal(new Set(rules.map((r) => r.prompt)).size, rules.length)
  for (const r of rules) {
    assert.match(r.code, /^(PERF|UX|SEC|SCALE|OPS|DATA|EDGE|SHIP|CARE)-\d\d$/)
    assert.ok(
      r.why.length > 40 &&
        r.steps.length >= 2 &&
        r.steps.every((s) => s.length > 25) &&
        r.recovery.length > 35 &&
        r.prompt.length > 100,
      r.id,
    )
    assert.ok(r.type === 'Check' || r.type === 'Option')
  }
  for (const recipe of book.recipes) {
    assert.ok(recipe.prompt && recipe.body && recipe.related.length, recipe.id)
    for (const key of recipe.related) assert.ok(ids.includes(key), key)
  }
})
test('skills have a demonstration or a three-step diagram and no orphaned assets', () => {
  for (const item of skills) assert.ok(demos[item.id] || flows[item.id]?.length === 3, item.id)
  for (const id of [...Object.keys(flows), ...Object.keys(demos)]) assert.ok(ids.includes(id), id)
  for (const item of skills.filter((s) => s.chapter === 'ui-design' || s.chapter === 'ux-design'))
    assert.ok(demos[item.id])
})
test('the handbook indexes and package metadata agree on the Pages release', () => {
  const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
  const { version } = JSON.parse(read('package.json'))
  const lock = JSON.parse(read('package-lock.json'))
  assert.equal(lock.version, version)
  assert.equal(lock.packages[''].version, version)
  assert.equal(read('CHANGELOG.md').match(/^## (\S+)/m)[1], 'v' + version)
  for (const path of ['README.md', 'ReadMe stuff/README.md']) {
    const index = read(path)
    assert.equal(index.match(/\[v([\d.]+)(?: release notes)?\]\((?:\.\.\/)?CHANGELOG\.md\)/)?.[1], version, path)
    assert.ok(index.includes('](https://laabh-gupta.github.io/ai-assisted-development-handbook/)'), path)
    assert.doesNotMatch(index, /ai-assisted-development-handbook\.netlify\.app/)
  }
})

test('relative links, illustrations and Markdown heading anchors resolve', () => {
  const root = fileURLToPath(new URL('..', import.meta.url))
  const base = resolve(root, 'ReadMe stuff')
  const paths = readdirSync(base, { recursive: true })
    .filter((f) => f.endsWith('.md'))
    .map((f) => resolve(base, f))
  paths.push(resolve(root, 'README.md'), resolve(root, 'CHANGELOG.md'))
  const contents = (path) =>
    readFileSync(path, 'utf8')
      .replace(/\r/g, '')
      .replace(/^```[\s\S]*?^```/gm, '')
  const headings = new Map(
    paths.map((path) => [
      path,
      new Set(
        [...contents(path).matchAll(/^#{1,6} (.+)$/gm)].map((m) =>
          m[1]
            .toLowerCase()
            .replace(/[^\p{Letter}\p{Number} _-]/gu, '')
            .replaceAll(' ', '-'),
        ),
      ),
    ]),
  )
  let total = 0
  for (const path of paths) {
    for (const [, dest] of contents(path).matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      if (dest.startsWith('https://') || dest.startsWith('http://')) continue
      const [location, anchor] = decodeURIComponent(dest).split('#')
      const target = location ? resolve(dirname(path), location) : path
      assert.ok(existsSync(target), relative(root, path) + ' links to missing file ' + dest)
      if (anchor)
        assert.ok(
          headings.get(target)?.has(anchor),
          relative(root, path) + ' links to missing heading ' + dest,
        )
      total++
    }
  }
  assert.ok(total > 500)
})
