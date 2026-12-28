// Comparison only. A pasted address is never fetched, opened or sent to a service.
const slug = (value) => value.toLowerCase().replace(/^@/, '')
export function skillSourceKey(value) {
  if (
    !/^(?:https?:\/\/)?(?:www\.|preview\.)?(?:21st\.dev|github\.com|raw\.githubusercontent\.com)\//i.test(
      value,
    )
  )
    return ''
  let link, parts
  try {
    link = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value)
    parts = link.pathname.split('/').filter(Boolean).map(decodeURIComponent)
  } catch {
    return ''
  }
  if (parts.some((part) => !part || /[\\/#?]/.test(part))) return ''
  const host = link.hostname.replace(/^www\./, '')
  if (host === '21st.dev' || host === 'preview.21st.dev') {
    let [author, kind, name] = parts
    if (parts[0] === 'community' && parts[1] === 'components') [author, name] = parts.slice(2)
    else if (kind !== 'components' && kind !== 'component') name = kind
    if (!author || !name || ['community', 'components', 'skills', 'templates'].includes(author))
      return ''
    return '21st.dev/' + slug(author) + '/' + slug(name)
  }
  const [owner, repository, ...tail] = parts
  if (!owner || !repository) return ''
  const repo = 'github.com/' + slug(owner) + '/' + slug(repository).replace(/\.git$/, '')
  if (host === 'github.com' && !tail.length) return repo
  const path =
    host === 'raw.githubusercontent.com'
      ? tail.slice(1)
      : ['tree', 'blob'].includes(tail[0])
        ? tail.slice(2)
        : []
  if (!path.length) return ''
  // Ignore branch or revision, keeping the exact skill directory within a collection.
  if (/^SKILL\.md$/i.test(path.at(-1))) path.pop()
  else if (host === 'raw.githubusercontent.com' || tail[0] === 'blob') return ''
  return [repo, ...path].join('/')
}

export function locateSource(items, value) {
  const key = skillSourceKey(value)
  if (!key) return []
  return items.filter(
    (item) => !item.code && item.sources?.some(({ url }) => skillSourceKey(url) === key),
  )
}

export function skillInstallCommand(item) {
  if (!item.sourceSkill) return ''
  const file = item.sources[0]?.url
  if (
    !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/blob\/[a-f0-9]{40}\/(?:[\w.-]+\/)*SKILL\.md$/.test(
      file,
    )
  )
    return ''
  return 'npx skills add ' + file.replace('/blob/', '/tree/').replace(/\/SKILL\.md$/, '')
}
