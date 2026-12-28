import { pathToFileURL } from 'node:url'
import { readBook } from './handbook.mjs'
import { createSearch } from '../src/search/index.js'
import { locateSource, skillSourceKey } from '../src/search/sources.js'

const normalize = (value) => (value || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '')
export function checkSkill(book, input, context = '') {
  const query = input.trim()
  const key = skillSourceKey(query)
  const canonical = normalize(query)
  const matches = key
    ? locateSource(book.items, query)
    : book.items.filter(
        (item) =>
          !item.code &&
          canonical &&
          [item.title, item.id, item.sourceSkill].some((s) => normalize(s) === canonical),
      )
  const suggestions = context.trim() || (key ? key.split('/').at(-1).replace(/[-_]/g, ' ') : query)
  const others = createSearch(book)(suggestions, { kind: 'skill' })
    .filter((row) => !matches.some((item) => item.id === row.id))
    .slice(0, 5)
  return { matches, others }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [candidate, ...details] = process.argv.slice(2)
  if (!candidate?.trim()) {
    console.log('npm run skills:check -- "<skill name or source URL>" [description]')
    process.exitCode = 2
  } else {
    const { matches, others } = checkSkill(readBook(), candidate, details.join(' '))
    const show = (row) =>
      console.log(
        '  ' +
          row.title +
          '  https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/' +
          row.id,
      )
    console.log(
      matches.length
        ? 'Already in the handbook'
        : 'No exact name or source match. Check for a similar lesson before adding it.',
    )
    matches.forEach(show)
    if (others.length) {
      console.log('\nRelated lessons for review')
      others.forEach(show)
    }
  }
}
