import test from 'node:test'
import assert from 'node:assert/strict'
import { readBook } from '../scripts/handbook.mjs'
import { createSearch } from '../src/search/index.js'
import { skillTasks } from '../src/search/skillTasks.js'
import { ruleTasks } from '../src/search/ruleTasks.js'
import { nearby } from '../src/search/nearby.js'

const book = readBook()
const pages = [...book.items, ...book.recipes]
const find = createSearch(book)
const ids = (query, options) => find(query, options).map((page) => page.id)

test('every skill, rule and walkthrough has searchable tasks and an exact title match', () => {
  const tasks = {
    ...skillTasks,
    ...ruleTasks,
    ...Object.fromEntries(
      pages
        .filter((p) => p.workshop)
        .map((p) => [p.id, [p.find, p.description, ...(skillTasks[p.id] || [])]]),
    ),
  }
  assert.deepEqual(Object.keys(tasks).sort(), pages.map((i) => i.id).sort())
  for (const page of pages) {
    assert.equal(find(page.title)[0].id, page.id, page.title)
    assert.ok(tasks[page.id].length >= 2, page.id)
    for (const task of tasks[page.id]) {
      const direct = find(task).filter((r) => !r.related)
      assert.ok(
        direct.slice(0, 3).some((result) => result.id === page.id),
        page.id + ' · ' + task + ' → ' + direct.map((r) => r.id),
      )
    }
    if (page.code) {
      for (const q of [
        page.code,
        page.code.toLowerCase().replace('-', ' '),
        page.code.replace('-0', ''),
      ]) {
        assert.equal(find(q)[0].id, page.id, q)
      }
    }
  }
  for (const chapter of book.chapters)
    assert.equal(find(chapter.title)[0].id, 'chapter-' + chapter.id)
  assert.equal(find('SEC 5')[0].url, '#/rule/sec-05')
  assert.deepEqual(
    ids('SEC'),
    book.items.filter((i) => i.id.startsWith('sec-')).map((i) => i.id),
  )
  assert.equal(find('C++')[0].id, 'cplusplus-programming')
  assert.equal(find('C')[0].id, 'c')
  assert.equal(find('N + 1')[0].id, 'perf-06')
  assert.equal(find('ci cd')[0].id, 'cicd')
})

test('everyday requests surface the right page without the technical title', () => {
  const questions = [
    ['I want the edge of a card to light up when I move my mouse over it', 'glowcard'],
    ['a circle that fills as a file uploads', 'progress-ring'],
    ['like the green squares on github', 'activity-heatmap'],
    ['bars moving as i speak', 'live-waveform'],
    ['turn voice into text', 'whisper-speech-transcription'],
    ['how to get ai to answer from my own PDF files?', 'rag'],
    ['my API fires on every key press in the search box', 'perf-02'],
    ['DB slow when i ask for the same results again and again', 'perf-01'],
    ['download pictures only when i scroll to them', 'perf-03'],
    ['infinite scroll through thousands of records', 'perf-05'],
    ['buttons keep moving when pictures appear', 'ux-03'],
    ['the website looks broken on my phone', 'ux-04'],
    ['nothing to show when a search returns no matches', 'ux-05'],
    ['How do I hide my API key in the browser?', 'sec-02'],
    ['Stop visitors reading someone else’s data by changing the url', 'sec-03'],
    ['one user is flooding the endpoint with requests', 'sec-05'],
    ['site crashes with lots of people at once', 'scale-01'],
    ['send email without making visitors wait', 'scale-02'],
    ['the customer pressed pay twice and was charged again', 'scale-06'],
    ['customer made 2 payments', 'scale-06'],
    ['limit the number of api calls', 'sec-05'],
    ['find related documents from uploaded notes', 'rag'],
    ['how to make my website look nicer', 'taste-skill'],
    ['how can I get my web app ready for production', 'chapter-production'],
    ['database gets hit multiple times', 'perf-01'],
    ['can i recover data i deleted by accident', 'ops-01'],
    ['what if the server never responds', 'ops-04'],
    ['undo a release that broke the site', 'ops-06'],
  ]
  for (const [query, expected] of questions) {
    assert.equal(ids(query)[0], expected, query + ' → ' + ids(query))
  }
})

test('plain descriptions of workshop problems and production incidents reach a direct match', () => {
  for (const [query, expected] of [
    ['a photo cropped the face out of the picture', 'focal-points-in-image-crops'],
    ['warn before I lose unsaved changes', 'warning-about-an-unsaved-draft'],
    ['my cursor gets lost when I close a modal', 'returning-focus-after-a-dialog'],
    ['two people edited the same item and the last one erased the first change', 'data-03'],
    ['rename a database column while old code is still in use', 'data-04'],
    ['stop server without dropping requests', 'care-02'],
    ['jobs stuck in queue for too long', 'care-03'],
    ['get bad jobs out of a queue so good ones can run', 'care-04'],
    ['how long until we clear a queue', 'estimating-how-long-a-backlog-will-take-to-drain'],
    ['test a timeout without having to wait', 'testing-time-dependent-behaviour-with-a-fake-clock'],
    ['test around the exact cutoff', 'parameterising-boundary-tests'],
    [
      'the machine learning model sees a new category for the first time',
      'one-hot-encoding-with-unseen-categories',
    ],
    ['how many clusters should i choose', 'inspecting-the-elbow-in-cluster-cost'],
  ]) {
    const direct = find(query)
      .filter((r) => !r.related)
      .slice(0, 3)
      .map((r) => r.id)
    assert.ok(direct.includes(expected), query + ' → ' + direct)
  }
})

test('partial names, typos, adjacent transpositions and regional spelling are tolerated', () => {
  for (const [query, expected] of [
    ['animted tbas', 'animated-tabs'],
    ['glwo crad', 'glowcard'],
    ['REDDis', 'perf-01'],
    ['autentication', 'better-auth'],
    ['Pythn', 'python'],
    ['paginaton', 'perf-05'],
    ['postgressql', 'postgresql'],
    ['debonce', 'perf-02'],
    ['USERS get charegd twcie!', 'scale-06'],
    ['react js', 'reactjs'],
    ['progess circl', 'progress-ring'],
    ['unauthorized access', 'sec-03'],
    ['unauthorised access', 'sec-03'],
  ])
    assert.equal(ids(query)[0], expected, query + ' → ' + ids(query))
})

test('related links are valid, follow direct results and respect the selected scope', () => {
  const valid = new Set(pages.map((p) => p.id))
  for (const [id, others] of nearby) {
    assert.ok(valid.has(id), id)
    for (const other of others)
      assert.ok(other !== id && valid.has(other) && nearby.get(other).has(id))
  }
  const results = find('cards that glow on hover')
  assert.equal(results[0].related, false)
  assert.match(results[0].snippet, /glow|light/i)
  assert.ok(results.some((r) => r.related && r.id === 'magneticcursor'))
  for (const query of [
    'glowcard',
    'redis',
    'typing',
    'authentication',
    'UX-02',
    'database',
    'UI design',
    'PDF',
    'try again',
  ]) {
    const hits = find(query)
    assert.equal(new Set(hits.map((h) => h.url)).size, hits.length)
    const at = hits.findIndex((h) => h.related)
    if (at >= 0) assert.ok(hits.slice(at).every((h) => h.related))
    for (const kind of ['skill', 'rule', 'recipe']) {
      assert.ok(find(query, { kind }).every((r) => r.kind === kind))
    }
  }
  assert.deepEqual(ids('redis', { kind: 'recipe' }), ['redis-cache-aside'])
  assert.deepEqual(ids('cards that glow on hover', { kind: 'rule' }), [])
  assert.deepEqual(ids('magnetic', { ids: new Set(['magneticcursor', 'css']) }), ['magneticcursor'])
  assert.deepEqual(ids('too many requests', { ids: new Set() }), [])
  assert.deepEqual(
    ids('walkthroughs'),
    book.recipes.map((r) => r.id),
  )
  const scoped = find('glowcard', { ids: new Set(['glowcard', 'magneticcursor']) })
  assert.deepEqual(
    scoped.map((result) => [result.id, result.related]),
    [
      ['glowcard', false],
      ['magneticcursor', true],
    ],
  )
})

test('production check codes suggest practice skills without duplicate links', () => {
  for (const rule of book.items.filter((i) => i.code)) {
    const result = find(rule.code)
    assert.equal(result[0].id, rule.id)
    assert.equal(new Set(result.map((row) => row.id)).size, result.length, rule.id)
    for (const id of rule.practice) {
      assert.ok(
        result.some((row) => row.related && row.id === id),
        rule.id + ' → ' + id,
      )
    }
    const scoped = find(rule.code, { kind: 'rule' })
    assert.equal(scoped[0].id, rule.id)
    assert.ok(scoped.every((hit) => hit.kind === 'rule'))
  }
  assert.ok(ids('Resolving conflicting edits').includes('data-03'))
})

test('a precise practice topic offers related examples from the same workshop', () => {
  const item = book.items.find((p) => p.id === 'interpreting-negative-r-squared')
  const results = find(item.title)
  const siblings = book.items.filter((p) => p.workshop === item.workshop)
  assert.equal(results[0].id, item.id)
  assert.ok(results.some((r) => r.related && siblings.some((p) => p.id === r.id)))
  const scope = new Set([item.id, siblings[0].id])
  assert.deepEqual(ids(item.title, { ids: scope }), [item.id, siblings[0].id])
  assert.ok(ids('flatter').includes('recognising-when-npm-can-deduplicate-packages'))
})

test('empty input browses chapters while unrelated or malformed input stays empty', () => {
  assert.deepEqual(
    find('   ').map((row) => row.title),
    book.chapters.map((ch) => ch.title),
  )
  for (const noise of [
    'unfindable123',
    'zzzxxyyqq',
    'SEC 99',
    '???',
    'elephant',
    '2',
    'flutter',
    '+'.repeat(10000),
    '🔎',
  ]) {
    assert.deepEqual(ids(noise), [], noise.slice(0, 30))
  }
  assert.equal(find('  cÁche  ')[0].id, 'perf-01')
})
