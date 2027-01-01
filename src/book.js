import book from 'virtual:handbook'
import { createSearch } from './search/index.js'
export const { chapters, items, recipes } = book
export const skills = items.filter((item) => !item.code)
export const additions = skills.filter((item) => item.workshop || item.guide.startsWith('field-'))
export const chapterCount = (ch) =>
  [ch.ruleCount && count(ch.ruleCount, 'rule'), ch.skillCount && count(ch.skillCount, 'skill')]
    .filter(Boolean)
    .join(' · ')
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
  if (kind === 'new' && !id) return { kind, title: 'New skills' }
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

export const findPages = createSearch(book)
