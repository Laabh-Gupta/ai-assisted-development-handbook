import { locateSource, skillSourceKey } from './sources.js'
import { clean, tokenize, forms } from './words.js'
import { ruleTasks } from './ruleTasks.js'
import { skillTasks } from './skillTasks.js'
import { nearby } from './nearby.js'

const topics = {
  'ui-design': 'UI design systems interface visuals components',
  'ux-design': 'UX accessibility user experience research keyboard',
  frontend: 'web development HTML CSS motion design 3D animation',
  backend: 'backend APIs authentication identity security',
  databases: 'DB storage database SQL ETL data engineering',
  ai: 'ML LLM artificial intelligence machine learning',
  tools: 'languages engineering workflow coding editors',
  deployment: 'devops cloud testing release hosting infrastructure CI CD',
  production: 'production readiness checklist tools rules monitoring',
}
const chapterTasks = {
  'ui-design': 'Choose a look and find components for a website.',
  'ux-design': 'Make an app easier to navigate and use.',
  frontend: 'Build a web page with responsive styles and animations.',
  backend: 'Build a server and connect it to the frontend.',
  databases: 'Choose a database tool and learn how to store and query data.',
  ai: 'Choose tools for an AI or machine learning project.',
  tools: 'Pick a programming language, editor or development workflow.',
  deployment: 'Publish an app online and test it before release.',
  production: 'Check whether a web app is ready for production.',
}
const compact = (text) => clean(text).replaceAll(' ', '')
const distinct = (words) => [...new Set(words)]
// Extra technical terms that readers might know in place of a title.
const aliases = {
  'ui-ux-pro-max': 'dark mode light mode colour contrast accessibility design system',
  '21st-design-skill': 'component library inspiration',
  'emil-kowalskis-skills': 'interaction animation microinteraction',
  'perf-02': 'debouncing throttle autocomplete',
  'perf-03': 'lazy loading above fold LCP',
  'ux-01': 'skeleton loader placeholders',
  'ux-03': 'CLS core web vitals',
  'sec-03': 'RBAC IDOR authorisation resource ownership hackers',
  'sec-05': 'abuse prevention hackers repeated attempts',
  'sec-06': 'CSRF XSRF httponly',
  'ops-01': 'RPO RTO disaster recovery',
  'ops-03': 'OTel tracing spans',
  'ops-07': 'response time latency percentile',
  'scale-06': 'idempotency deduplication duplicate retry',
  'scale-02': 'async background processing jobs queue workers',
  'streaming-ai': 'typewriter progressive rendering SSE',
  rag: 'embeddings vector search retrieval grounding',
  'better-auth': 'account signup authentication',
  'llm-integration': 'artificial intelligence summarisation summarization',
  cicd: 'build test deployment pipeline',
  supabase: 'BaaS RLS',
  netlify: 'hosting static frontend deployment',
  javascript: 'ECMAScript DOM JS',
  docker: 'containerisation Dockerfile',
}
const destinations = new Map([
  ['skill', 'index'],
  ['skills', 'index'],
  ['rule', 'chapter-production'],
  ['rules', 'chapter-production'],
  ['production rule', 'chapter-production'],
  ['production rules', 'chapter-production'],
  ['ux', 'chapter-ux-design'],
  ['ui', 'chapter-ui-design'],
  ['db', 'chapter-databases'],
  ['database', 'chapter-databases'],
  ['ai', 'chapter-ai'],
  ['production', 'chapter-production'],
  ['demos', 'examples'],
  ['new skills', 'new'],
  ['github skills', 'new'],
  ['containerize', 'docker'],
  ['containerise', 'docker'],
  ['continuous integration', 'cicd'],
  ['continuous delivery', 'cicd'],
  ['api endpoints', 'rest-apis'],
  ['free github skills', 'new'],
  ['new skill', 'new'],
  ['newest skills', 'new'],
  ['latest skills', 'new'],
  ['examples', 'examples'],
])
const generic = new Set([
  'app',
  'user',
  'program',
  'new',
  'stop',
  'data',
  'page',
  'website',
  'time',
  'see',
  'look',
  'same',
  'issue',
  'take',
  'before',
  'after',
  'bad',
  'less',
  'result',
  'start',
  'end',
  'feel',
  'choose',
  'tool',
  'web',
])

function pages({ chapters, items, recipes }) {
  const chapterNames = Object.fromEntries(chapters.map((ch) => [ch.id, ch.title]))
  const entries = [...items, ...recipes].map((item) => {
    const kind = item.code ? 'rule' : item.chapter ? 'skill' : 'recipe'
    return {
      id: item.id,
      title: item.title,
      kind,
      detail: item.code || chapterNames[item.chapter] || 'Walkthrough',
      url: '#/' + kind + '/' + item.id,
      description: item.description,
      sourceSkill: item.sourceSkill,
      sourceOwner: item.sourceSkill ? item.sources[0]?.url.split('/')[3] : undefined,
      category: item.code ? item.group : '',
      tasks: item.workshop
        ? [item.find, item.description, ...(skillTasks[item.id] || [])]
        : skillTasks[item.id] || ruleTasks[item.id] || [],
      subject: [item.type, item.group, item.guide, chapterNames[item.chapter]],
      body: [
        item.technical,
        item.explanation,
        item.why,
        item.example,
        item.verify,
        ...(item.steps || []),
        item.body,
      ],
    }
  })
  return [
    {
      id: 'index',
      title: 'Skill index',
      url: '#/skills',
      detail: 'All skills',
      kind: 'index',
      description: 'Browse topics, tools and development skills.',
    },
    {
      id: 'examples',
      title: 'Interactive examples',
      url: '#/examples',
      detail: 'Gallery',
      kind: 'index',
      description: 'Try working demos and download the example projects.',
    },
    {
      id: 'new',
      title: 'New skills',
      url: '#/new',
      detail: 'Latest additions',
      kind: 'index',
      description:
        'Try original handbook exercises, GitHub skills and the featured 21st.dev component.',
      tasks: ['Find the newest free GitHub skills and try a fresh example.'],
    },
    ...chapters.map((ch) => ({
      id: 'chapter-' + ch.id,
      title: ch.title,
      url: '#/chapter/' + ch.id,
      kind: 'chapter',
      detail: 'Chapter ' + ch.number,
      description: ch.description,
      subject: [topics[ch.id]],
      tasks: [chapterTasks[ch.id]].filter(Boolean),
    })),
    ...entries,
  ]
}

function indexPage(page) {
  const weights = new Map()
  function index(text, value) {
    const words = tokenize(text)
    for (const word of words) weights.set(word, Math.max(weights.get(word) || 0, value))
    return words
  }
  const title = index(page.title, 1.7)
  const key = compact(page.title)
  if (key.length <= 26 && !weights.has(key)) weights.set(key, 1.6)
  const scenarios = (page.tasks || []).map((text) => ({ text, words: index(text, 1.35) }))
  index(page.description, 1.05)
  if (page.sourceSkill) index(page.sourceSkill + ' ' + page.sourceOwner, 1.13)
  if (aliases[page.id]) index(aliases[page.id], 1.38)
  if (page.category) index(page.category, 0.78)
  if (page.kind === 'rule')
    index(
      {
        sec: 'security',
        perf: 'performance',
        ux: 'user experience',
        ops: 'reliability',
        scale: 'scalability',
        data: 'data integrity',
        edge: 'request safety privacy',
        ship: 'release builds',
        care: 'service operations',
      }[page.id.split('-')[0]] || '',
      1.34,
    )
  index((page.subject || []).filter(Boolean).join(' '), 0.63)
  index((page.body || []).filter(Boolean).join(' '), 0.56)
  return {
    page,
    weights,
    key,
    slug: compact(page.id),
    sourceKey: page.sourceSkill ? compact(page.sourceSkill) : null,
    title,
    scenarios,
  }
}

// Only allow a small edit distance. Swapping adjacent letters counts as one
// mistake. A correct word never gets replaced by a similar-looking one.
function distance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return Infinity
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i),
    before
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    let best = i
    for (let j = 1; j <= b.length; j++) {
      let cost = Math.min(
        previous[j] + 1,
        row[j - 1] + 1,
        previous[j - 1] + Number(a[i - 1] !== b[j - 1]),
      )
      if (i > 1 && j > 1 && a[i - 2] === b[j - 1] && a[i - 1] === b[j - 2])
        cost = Math.min(cost, before[j - 2] + 1)
      row.push(cost)
      best = Math.min(best, cost)
    }
    if (best > limit) return Infinity
    before = previous
    previous = row
  }
  return previous[b.length]
}

function dictionary(rows) {
  const frequency = new Map()
  // Full text is searchable as written. Correct spelling against headings, names
  // and reader questions, so a stray word in a footnote cannot invent a topic.
  const searchableNames = new Set()
  for (const { weights } of rows)
    for (const [word, strength] of weights) {
      frequency.set(word, (frequency.get(word) || 0) + 1)
      if (strength >= 1) searchableNames.add(word)
    }
  const vocabulary = new Map([...frequency.keys()].map((word) => [word, word]))
  for (const [word, base] of forms) if (frequency.has(base)) vocabulary.set(word, base)
  const lookup = (word) => {
    if (frequency.has(word)) return [word]
    if (word.length < 3 || word.length > 32) return []
    const starts = []
    for (const [candidate, base] of vocabulary) if (candidate.startsWith(word)) starts.push(base)
    if (starts.length) return distinct(starts)
    if (word.length < 4 || /\d/.test(word)) return []
    let edits = word.length >= 9 ? 2 : 1
    const closest = new Set()
    for (const [candidate, base] of vocabulary) {
      if (
        candidate.length < 4 ||
        Math.abs(word.length - candidate.length) > edits ||
        !searchableNames.has(base)
      )
        continue
      // Avoid turning unrelated words into matches (e.g. "flutter" into
      // "clutter"). A transposed, extra or missing first letter is fine.
      if (word[0] !== candidate[0] && word[1] !== candidate[0] && word[0] !== candidate[1]) continue
      if (/\d/.test(candidate)) continue
      const cost = distance(word, candidate, edits)
      if (cost > edits) continue
      if (cost < edits) closest.clear()
      edits = cost
      closest.add(base)
    }
    return closest.size <= 5 ? [...closest] : []
  }
  return (query) => {
    const terms = []
    for (const word of distinct(tokenize(query)).slice(0, 28)) {
      const choices = lookup(word)
      if (!choices.length) continue
      const common = Math.max(...choices.map((key) => frequency.get(key)))
      const importance = (generic.has(word) ? 0.52 : 1) * Math.log(1 + rows.length / (1 + common))
      terms.push({
        choices,
        weight: Math.min(4, importance),
        quality: choices[0] === word ? 1 : 0.82,
      })
    }
    return terms
  }
}

// Reward distinctive words, then reward the ones that describe the same
// situation together. A stray word in a technical footnote carries little weight.
function score(row, terms, total) {
  let evidence = 0,
    coverage = 0
  const matched = new Map()
  for (const term of terms) {
    let strongest = 0
    for (const word of term.choices) {
      const weight = row.weights.get(word)
      if (!weight) continue
      matched.set(word, term)
      strongest = Math.max(strongest, weight)
    }
    if (!strongest) continue
    coverage += term.weight
    evidence += term.weight * term.quality * strongest
  }
  if (!coverage) return { score: 0 }
  function alignment(words) {
    const hits = new Set()
    let sum = 0,
      last = -2
    for (const word of words) {
      const term = matched.get(word)
      if (!term || hits.has(term)) {
        last = -2
        continue
      }
      const index = terms.indexOf(term)
      sum += term.weight * term.quality * (index === last + 1 ? 1.32 : 1)
      last = index
      hits.add(term)
    }
    return sum
  }
  let together = 0,
    snippet = row.scenarios[0]?.text || row.page.description
  for (const scenario of row.scenarios) {
    const overlap = alignment(scenario.words)
    if (overlap > together) {
      together = overlap
      snippet = scenario.text
    }
  }
  const title = alignment(row.title)
  const focus = Math.max(title, together)
  const score =
    ((evidence + 0.63 * focus + 0.19 * title) / total) * (0.38 + (0.62 * coverage) / total)
  return { score, snippet }
}

function format(row, snippet, related = false) {
  const { id, title, kind, url, detail, description } = row.page
  return {
    id,
    title,
    kind,
    url,
    detail,
    related,
    snippet: (snippet || description).replaceAll('`', ''),
  }
}

export function createSearch(book) {
  const catalog = pages(book)
  const browse = catalog.filter((page) => page.kind === 'chapter')
  const sections = new Map(),
    companionIds = new Map(),
    practiceLinks = new Map()
  for (const item of book.items) {
    if (item.practice?.length) {
      practiceLinks.set(item.id, item.practice)
      for (const id of item.practice) {
        if (!practiceLinks.has(id)) practiceLinks.set(id, [])
        practiceLinks.get(id).push(item.id)
      }
    }
    if (!item.workshop || item.code) continue
    if (!sections.has(item.workshop)) sections.set(item.workshop, [])
    const siblings = sections.get(item.workshop)
    siblings.push(item.id)
    companionIds.set(item.id, siblings)
  }
  let rows, byId, analyse
  return function findPages(value, { kind = 'all', ids } = {}) {
    const input = value.trim().slice(0, 640)
    if (!input) return browse
    // Index on the first search, not on the cover's initial render.
    if (skillSourceKey(input)) {
      const matches = new Set(locateSource(book.items, input).map((item) => item.id))
      return catalog
        .filter(
          (page) =>
            matches.has(page.id) &&
            (kind === 'all' || kind === page.kind) &&
            (!ids || ids.has(page.id)),
        )
        .map((page) => format({ page }, 'Source match · ' + page.description))
    }
    if (!rows) {
      rows = catalog.map(indexPage)
      byId = new Map(rows.map((row) => [row.page.id, row]))
      analyse = dictionary(rows)
    }
    const query = clean(input)
    if (!query) return []
    const key = query.replaceAll(' ', '')
    const code = query.match(/\b(perf|ux|sec|scale|ops|data|edge|ship|care) ?(\d{1,2})\b/)
    const codeId = code && code[1] + '-' + code[2].padStart(2, '0')
    // A short code stem should list its rules, not every word starting
    // with those letters (e.g. "section" when typing SEC).
    const group =
      /^(?:sec|perf|scale|ops|ux)0?$/.test(key) || /^(?:DATA|EDGE|SHIP|CARE)0?$/.test(input.trim())
    const terms = group ? [] : analyse(code ? query.replace(code[0], '') : query)
    const total = terms.reduce((sum, t) => sum + t.weight, 0)
    const type = query.match(/\b(skill|rule|recipe|walkthrough|chapter)s?\b/)
    const prefer = type?.[1] === 'walkthrough' ? 'recipe' : type?.[1]
    const browseType = type && type[0] === query ? prefer : null
    const isAllowed = ({ page }) =>
      (kind === 'all' || page.kind === kind) && (!ids || ids.has(page.id))
    const candidates = []
    let overall = 0
    for (const row of rows) {
      const { page } = row
      const exact =
        row.key === key ||
        row.sourceKey === key ||
        page.id === codeId ||
        row.slug === key ||
        destinations.get(query) === page.id
      const codePrefix = page.kind === 'rule' && key.length >= 2 && row.slug.startsWith(key)
      const prefix = !group && !browseType && key.length >= 2 && row.key.startsWith(key)
      const found = score(row, terms, total)
      let rank = found.score
      // A spelling correction that covers a whole name (e.g. Pythn → Python)
      // is stronger than a matching word in several specialist titles.
      if (terms.length === 1 && terms[0].quality < 1 && terms[0].choices.includes(row.key))
        rank += 0.45
      if (browseType === page.kind) rank = 1.5
      else if (prefer === page.kind) rank *= 1.4
      if (page.category && page.category.toLowerCase().startsWith(query) && query.length >= 4)
        rank += 0.85
      if (page.kind === 'rule') rank *= 1.04
      if (page.kind === 'recipe') rank *= 0.94
      if (prefix || codePrefix) rank = Math.max(rank, 1.7) + 0.35
      overall = Math.max(overall, rank)
      if (exact) rank += 5
      if (rank && isAllowed(row)) candidates.push({ row, rank, exact, snippet: found.snippet })
    }
    if (!candidates.length) return []
    candidates.sort((a, b) => b.rank - a.rank)
    const best = candidates[0]
    // Keep a quality floor across all scopes. Filtering a strong skill match
    // to rules should not promote a stray mention into a good result.
    const cut = Math.max(0.36, Math.min(overall, 2.15) * (terms.length > 1 ? 0.65 : 0.48))
    const results = candidates
      .filter((c) => c.exact || c.rank >= cut)
      .map((c) => format(c.row, c.snippet))
    if (
      !browseType &&
      results.length > 0 &&
      results.length < 5 &&
      (best.exact || best.rank >= 1.15)
    ) {
      const included = new Set(results.map((r) => r.id))
      const source = best.row.page.id
      const companions = companionIds.get(source)
      // Prefer adjacent lessons from the same short workshop after editorial links.
      const adjacent = companions
        ? companions
            .slice()
            .sort(
              (a, b) =>
                Math.abs(companions.indexOf(a) - companions.indexOf(source)) -
                Math.abs(companions.indexOf(b) - companions.indexOf(source)),
            )
        : []
      for (const id of [
        ...(practiceLinks.get(source) || []),
        ...(nearby.get(source) || []),
        ...adjacent,
      ]) {
        const row = byId.get(id)
        if (!row || included.has(id) || !isAllowed(row)) continue
        included.add(id)
        results.push(format(row, row.scenarios[0]?.text, true))
        if (results.length >= 5) break
      }
    }
    return results
  }
}
