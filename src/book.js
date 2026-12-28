import book from 'virtual:handbook'
export const { chapters, items, recipes } = book
export const skills = items.filter((item) => !item.code)
export const rules = items.filter((item) => item.code)
export const production = chapters.find((ch) => ch.id === 'production')
export const byId = Object.fromEntries([...items, ...recipes].map((item) => [item.id, item]))
export const chapterById = Object.fromEntries(chapters.map((ch) => [ch.id, ch]))
export const repoURL = 'https://github.com/Laabh-Gupta/ai-assisted-development-handbook'
export const chapterURL = (id) => '#/chapter/' + id
export const pageURL = (item) =>
  '#/' + (item.code ? 'rule' : item.chapter ? 'skill' : 'recipe') + '/' + item.id
export const number = (value) => String(value).padStart(2, '0')
export const count = (n, noun) => n + ' ' + noun + (n === 1 ? '' : 's')
export const firstLine = (text) => text.split(/(?<=[.!?]) (?=[A-Z])/)[0].replaceAll('`', '')
export const bookName = 'The AI-Assisted Development Handbook'
export function resolvePage(route) {
  const [kind, id, extra] = route.replace(/^#\/?/, '').split('/')
  if (extra !== undefined) return { kind: 'missing' }
  if ((!kind && !id) || route === '#chapters' || route === '#main')
    return { kind: 'home', title: bookName }
  if (kind === 'bookmarks' && !id) return { kind, title: 'Bookmarks' }
  if (kind === 'examples' && !id) return { kind, title: 'Interactive examples' }
  if (kind === 'skills' && !id) return { kind, title: 'Skill index' }
  if (kind === 'chapter' && Object.hasOwn(chapterById, id)) {
    const chapter = chapterById[id]
    return { kind, chapter, title: chapter.title }
  }
  if (Object.hasOwn(byId, id)) {
    const item = byId[id]
    if (pageURL(item) === route)
      return { kind, item, chapter: chapterById[item.chapter], title: item.title }
  }
  return { kind: 'missing', title: 'Page not found' }
}

const normalise = (value) => value.toLowerCase().replace(/[-/]/g, ' ').replace(/\s+/g, ' ').trim()
const topics = {
  'ui-design': 'design systems interface visuals components',
  'ux-design': 'ux accessibility user research keyboard',
  frontend: 'web development HTML CSS motion design 3D animation',
  backend: 'backend APIs authentication identity security',
  databases: 'DB storage database SQL ETL data engineering',
  ai: 'ML LLM artificial intelligence machine learning',
  tools: 'languages engineering workflow coding editors',
  deployment: 'devops cloud testing release hosting infrastructure CI CD',
  production: 'production readiness checklists tools rules monitoring',
}
const searchRows = [
  { title: 'Skill index', url: '#/skills', detail: 'All skills', body: 'Browse topics and tools' },
  {
    title: 'Interactive examples',
    url: '#/examples',
    detail: 'Try a demo',
    body: 'Browse live demos',
  },
  ...chapters.map((ch) => ({
    title: ch.title,
    url: chapterURL(ch.id),
    detail: 'Chapter ' + ch.number,
    body: ch.description + ' ' + topics[ch.id],
  })),
  ...[...items, ...recipes].map((item) => ({
    title: item.title,
    url: pageURL(item),
    detail: item.code
      ? item.code + ' · Production Rules'
      : item.chapter
        ? chapterById[item.chapter].title
        : 'Walkthrough',
    body: [
      item.description,
      item.technical,
      item.explanation,
      item.group,
      item.example,
      item.type,
      item.why,
      item.guide,
    ]
      .filter(Boolean)
      .join(' '),
  })),
].map((row) => ({
  ...row,
  key: normalise(row.title),
  text: normalise(row.title + ' ' + row.detail + ' ' + row.body),
}))
export function findPages(value) {
  const query = normalise(value)
  if (!query) return searchRows.slice(2, 2 + chapters.length)
  const tokens = query.split(' ')
  const rank = (row) =>
    row.key === query
      ? 0
      : row.key.startsWith(query)
        ? 1
        : row.key.includes(query)
          ? 2
          : normalise(row.detail).startsWith(query)
            ? 3
            : 4
  return searchRows
    .filter((row) => tokens.every((token) => row.text.includes(token)))
    .sort((a, b) => rank(a) - rank(b))
}
