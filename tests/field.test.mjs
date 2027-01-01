import assert from 'node:assert/strict'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import { readFileSync } from 'node:fs'
import { readBook } from '../scripts/handbook.mjs'
import { checkSkill } from '../scripts/check-skill.mjs'
import { exampleFiles } from '../scripts/preview-projects.mjs'
import { createSearch } from '../src/search/index.js'
import { skillInstallCommand, skillSourceKey } from '../src/search/sources.js'
import { exercises } from '../src/demos/exercises/index.js'
import { practiceHints } from '../src/demos/practiceHints.js'
import { demos, simulations } from '../src/demos/catalog.js'
import { starters } from './starter-data.mjs'

const book = readBook()
const github = book.items.filter((item) => item.sourceSkill)
const slider = book.items.find((item) => item.id === 'image-comparison-slider')
const find = createSearch(book)
const sorted = (obj) => Object.keys(obj).sort()
const sliderUrl = 'https://21st.dev/@minhxthanh/components/image-comparison-slider'

test('the published collection retains the full set of GitHub lessons with unique upstream skills', () => {
  const sources = new Set(),
    names = new Set(),
    projects = new Set()
  const ids = github.map((item) => item.id).sort()
  assert.ok(ids.length >= 206)
  assert.equal(new Set(github.map((item) => item.chapter)).size, 8)
  assert.deepEqual(sorted(exercises), ids)
  assert.deepEqual(sorted(practiceHints), ids)
  for (const item of github) {
    const {
      id,
      sources: [file, license],
    } = item
    const path = skillSourceKey(file.url)
    const command = skillInstallCommand(item)
    const prefix = file.url.split('/blob/')[0]
    projects.add(prefix)
    sources.add(path)
    names.add(item.sourceSkill)
    assert.ok(path && command, id)
    assert.match(
      file.url,
      /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[a-f0-9]{40}\/.+\/SKILL\.md$/,
    )
    assert.ok(license.url.startsWith(file.url.split('/').slice(0, 7).join('/') + '/'), id)
    assert.match(license.name, /licence/i)
    assert.ok(simulations.has(id))
    assert.equal(exercises[id].title, item.title)
    assert.equal(exercises[id].group, item.group)
    assert.ok(starters.get(id).commands.includes('# ' + command), id)
    assert.equal(skillSourceKey(command.split(' ').at(-1)), path, id)
    assert.equal(find(item.sourceSkill)[0].id, id)
    assert.deepEqual(
      find(file.url).map((row) => row.id),
      [id],
    )
  }
  assert.equal(sources.size, ids.length)
  assert.equal(names.size, ids.length)
  assert.ok(projects.size >= 18)
  assert.equal(skillInstallCommand(slider), '')
  assert.equal(slider.sources[0].url, sliderUrl)
  assert.ok(!simulations.has(slider.id))
})

test('the reader and both README files agree on totals, chapter links and source counts', () => {
  const root = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
  const index = readFileSync(new URL('../ReadMe%20stuff/README.md', import.meta.url), 'utf8')
  const skills = book.items.filter((item) => !item.code)
  const extra = skills.filter((item) => item.guide.startsWith('field-'))
  const guideCount = new Set(skills.map((item) => item.guide)).size
  const projects = new Map()
  for (const item of github) {
    const repo = item.sources[0].url.split('/blob/')[0]
    projects.set(repo, (projects.get(repo) || 0) + 1)
  }
  for (const [total, label] of [
    [book.chapters.length, 'chapters'],
    [skills.length, 'skills'],
    [Object.keys(demos).length, 'interactive examples'],
    [book.items.length - skills.length, 'production rules'],
    [book.recipes.length, 'walkthroughs'],
    [extra.length, 'additions'],
    [projects.size, 'GitHub projects'],
  ])
    assert.ok(root.includes(total + ' ' + label), 'Missing or outdated README count for ' + label)
  assert.ok(index.includes(skills.length + ' entries in ' + guideCount + ' guides'))
  assert.ok(index.includes('add ' + extra.length + ' lessons'))
  assert.ok(index.includes('These ' + github.length + ' lessons'))
  const rows = index.split('\n')
  for (const chapter of book.chapters) {
    const count =
      (chapter.ruleCount ? chapter.ruleCount + ' rules · ' : '') + chapter.skillCount + ' skills'
    assert.ok(
      root.includes('| ' + chapter.number + ' · ' + chapter.title + ' | ' + count + ' |'),
      chapter.title + ' total',
    )
    const section = extra.filter((item) => item.chapter === chapter.id)
    if (!section.length) continue
    const path = 'guides/field-' + chapter.id + '.md'
    assert.ok(root.includes('ReadMe%20stuff/' + path), path)
    assert.ok(index.includes('](' + path + ') | ' + section.length + ' |'), path)
  }
  for (const [project, total] of projects) {
    const match = rows.filter((row) => row.includes('](' + project + '/tree/'))
    assert.equal(match.length, 1, project)
    assert.ok(match[0].includes(') | ' + total + ' |'), project)
  }
  for (const [, id] of root.matchAll(/#\/skill\/([a-z0-9-]+)/g)) {
    assert.ok(
      skills.some((item) => item.id === id),
      id,
    )
  }
  assert.ok(
    root.includes(
      'assets/comparison.svg)](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/' +
        slider.id +
        ')',
    ),
  )
})

test('every choice, switch and slider produces a complete and meaningful result', () => {
  for (const [id, { fields, run }] of Object.entries(exercises)) {
    assert.equal(run.length, fields.length, id)
    const options = fields.map((field) => {
      if (field.kind === 'range') {
        const { min, max, step, initial } = field
        assert.ok(min <= initial && initial <= max && step > 0, id)
        assert.ok(Math.abs((initial - min) / step - Math.round((initial - min) / step)) < 1e-5, id)
        return [...new Set([min, initial, max])]
      }
      if (field.kind === 'flag') return [false, true]
      assert.ok(field.choices.includes(field.initial), id)
      return field.choices
    })
    const combinations = options.reduce(
      (rows, choices) => rows.flatMap((row) => choices.map((c) => [...row, c])),
      [[]],
    )
    const initial = run(...fields.map((field) => field.initial))
    const keys = sorted(initial)
    assert.ok(keys.length >= 2, id)
    const changed = new Set()
    for (const inputs of combinations) {
      const result = run(...inputs)
      assert.deepEqual(sorted(result), keys, id)
      for (const value of Object.values(result)) {
        assert.ok(
          typeof value === 'string'
            ? value.trim() && !/(?:undefined|NaN|Infinity)/.test(value)
            : typeof value === 'boolean' || Number.isFinite(value),
          id + ' ' + value,
        )
      }
      for (const [j, choices] of options.entries()) {
        if (
          choices.some(
            (value) =>
              JSON.stringify(run(...inputs.map((arg, i) => (i === j ? value : arg)))) !==
              JSON.stringify(result),
          )
        )
          changed.add(j)
      }
    }
    assert.equal(changed.size, fields.length, id)
  }
})

test('the standalone handbook examples and interactive lessons agree at their starting values', () => {
  for (const [id, { fields, run }] of Object.entries(exercises)) {
    // Evaluate only our own standalone local model. Setup, shell commands and upstream skills
    // are not part of the JavaScript sample. No modules, network or file APIs are injected.
    const starter = starters.get(id)
    assert.equal(starter.file, id + '.mjs')
    assert.equal(starter.language, 'js')
    assert.match(starter.code, /^\/\/ .+ · local teaching model/)
    assert.doesNotMatch(
      starter.code.replace(/^\/\/ .*$/gm, ''),
      /\b(?:import|require|fetch|process|eval|Function)\s*[(.]/,
    )
    const actual = runInNewContext(starter.code + '\nJSON.stringify(result)', Object.create(null), {
      timeout: 1000,
      contextCodeGeneration: { strings: false, wasm: false },
    })
    assert.deepEqual(JSON.parse(actual), run(...fields.map((f) => f.initial)), id)
  }
})

test('candidate lookup compares paths without downloading anything or hiding an existing component', () => {
  for (const url of [
    sliderUrl,
    sliderUrl + '?demo=1#preview',
    '21st.dev/%40minhxthanh/components/image-comparison-slider/',
    'https://21st.dev/community/components/minhxthanh/image-comparison-slider/default',
    'https://21st.dev/minhxthanh/image-comparison-slider/default',
  ]) {
    assert.deepEqual(
      find(url).map((row) => row.id),
      [slider.id],
    )
    assert.deepEqual(find(url, { kind: 'rule' }), [])
    assert.deepEqual(find(url, { ids: new Set(['html']) }), [])
  }
  const root = 'obra/superpowers',
    path = 'skills/test-driven-development'
  for (const url of [
    'https://github.com/' + root + '/tree/main/' + path,
    'https://raw.githubusercontent.com/' + root + '/main/' + path + '/SKILL.md',
    'https://github.com/' + root + '/blob/main/' + path + '/SKILL.md?plain=1',
  ]) {
    assert.deepEqual(
      find(url).map((row) => row.id),
      ['test-driven-development'],
    )
  }
  const lookalike = 'https://21st.dev/@someone-else/components/image-comparison-slider'
  assert.deepEqual(find(lookalike), [])
  assert.equal(checkSkill(book, lookalike).others[0].id, slider.id)
  assert.equal(checkSkill(book, 'Image-comparison Slider').matches[0].id, slider.id)
  assert.equal(checkSkill(book, 'test-driven-development').matches[0].id, 'test-driven-development')
  for (const text of [
    'https://21st.dev.evil.invalid/@minhxthanh/components/image-comparison-slider',
    'https://github.com/%FF',
    'https://github.com/obra/superpowers/blob/main/README.md',
  ])
    assert.equal(skillSourceKey(text), '')
  assert.equal(find('Pythn')[0].id, 'python')
  assert.equal(find('free github skills')[0].id, 'new')
})

test('the Markdown indexes include every new skill and the project packages isolate each lesson', () => {
  const startersIndex = readFileSync(
    new URL('../ReadMe%20stuff/starters/README.md', import.meta.url),
    'utf8',
  )
  for (const item of [...github, slider]) {
    assert.ok(startersIndex.includes('/#/skill/' + item.id + ')'), item.id)
    const files = exampleFiles(item)
    if (item === slider) {
      assert.ok(files['src/demos/Compare.jsx'] && files['src/demos/compare.css'])
    } else {
      const file = files['src/demos/exercises/index.js']
      assert.ok(file.includes(JSON.stringify(item.id)), item.id)
      assert.equal(file.split('run: ').length, 2, item.id)
      assert.ok(files['src/demos/practice.css'] && files['src/demos/Practice.jsx'])
    }
  }
})

test('everyday descriptions find the right exercise in the first three results', () => {
  for (const [query, id] of [
    ['login is lost when switching servers', 'scale-03'],
    ['switch to a backup ai provider when the first fails', 'choosing-an-ai-gateway-route'],
    ['send several commands to redis in one trip', 'redis-connection-reuse-and-pipelining'],
    ['firebase react page gives 404 on refresh', 'static-sites-on-firebase-hosting'],
    ['add my own support panel in stripe dashboard', 'stripe-dashboard-extensions'],
    ['can I drag a line across two photos to see what changed', 'image-comparison-slider'],
    ['flaky tests in my browser', 'reliable-end-to-end-tests'],
    ['how do i forward messages from my email domain', 'cloudflare-email-routing'],
    ['how to give a new coding assistant my project progress', 'coding-session-handoff'],
    ['build a hybrid search with both embeddings and keywords', 'hybrid-search'],
    ['what if production goes down', 'incident-response-runbooks'],
    ['what is the quality of my chatbot answers', 'llm-answer-evaluation'],
    ['try a second branch without losing my edits', 'parallel-work-with-git-worktrees'],
    ['what is making my python code slow', 'profiling-python-performance'],
    ['write error messages for a beginner', 'plain-language-editing'],
    ['where did this software bug start', 'systematic-debugging'],
  ]) {
    const matches = find(query)
      .slice(0, 3)
      .map((row) => row.id)
    assert.ok(matches.includes(id), query + ' → ' + matches.join(', '))
  }
})
