// Match the Markdown starter index without downloading the examples to find an ID.
// The content tests check this routing against every entry in every source file.
export function starterFile(item) {
  if (item.workshop) return item.workshop + '.md'
  if (item.code) return 'production-' + item.id.split('-')[0] + '.md'
  if (!item.chapter) return 'walkthroughs.md'
  return (item.guide.startsWith('field-') ? item.guide : item.chapter) + '.md'
}
