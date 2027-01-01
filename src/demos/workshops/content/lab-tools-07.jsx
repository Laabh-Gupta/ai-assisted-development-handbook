// Python standard library tools · One independent export per handbook lesson.
export const example1 = (s) => ({
  title:
    s === 'xml'
      ? 'Usage error · invalid choice'
      : 'Selected format · ' + (s === 'Omitted' ? 'text' : s),
  code: "p.add_argument('--format', choices=['text', 'json'], default='text')",
  trail: [
    s === 'Omitted' ? 'convert' : 'convert --format ' + s,
    'parse_args()',
    s === 'xml' ? 'Stop' : 'Convert',
  ],
  note: 'The parser reports the accepted choices. Run the real script with --help to read its generated options.',
})

export const example2 = (name) => {
  const prefix = 'book.v1/art/',
    i = name.lastIndexOf('.'),
    stem = i > 0 ? name.slice(0, i) : name
  return {
    title: stem + '.webp',
    before: prefix + name,
    after: prefix + stem + '.webp',
    code: "Path(source).with_suffix('.webp')",
    note: 'Only the final suffix is replaced. A leading dot on this hidden filename is part of the name.',
  }
}

export const example3 = (mode) => {
  const raw = '42,"Sea, Sky",2026',
    a = mode === 'CSV reader' ? ['42', 'Sea, Sky', '2026'] : raw.split(',')
  return {
    title: a.length + ' columns found',
    quote: raw,
    table: [['Position', 'Value'], ...a.map((v, i) => [i + 1, v])],
    code: 'next(csv.reader([row]))',
    note: 'The example compares the two outcomes for one known row. Use the standard parser for embedded quotes and multiline fields.',
  }
}

export const example4 = (ascii) => ({
  title: 'Decoded name · Malmö',
  code: 'json.dumps(city, ensure_ascii=' + (ascii ? 'True' : 'False') + ')',
  before: 'Malmö',
  after: ascii ? '"Malm\\u00f6"' : '"Malmö"',
  note: 'The storage representation changes. A JSON reader reconstructs the same string in this example.',
})

export const example5 = (fold) => {
  const a = ['Coffee', 'Tea', 'tea', 'Coffee', 'tea'],
    counts = {}
  for (const w of a) {
    const k = fold ? w.toLowerCase() : w
    counts[k] = (counts[k] || 0) + 1
  }
  return {
    title: Object.keys(counts).length + ' distinct labels',
    bars: counts,
    code: fold
      ? 'Counter(x.casefold() for x in orders).most_common()'
      : 'Counter(orders).most_common()',
    note: fold
      ? 'The tea spellings now share a count.'
      : 'Coffee and lowercase tea tie at two. The separate capitalised Tea still counts as its own key.',
  }
}

export const example6 = (sort) => {
  const a = ['Blue', 'Blue', 'Red', 'Blue', 'Red']
  if (sort) a.sort()
  const groups = []
  for (const v of a) {
    if (groups.at(-1)?.[0] === v) groups.at(-1)[1]++
    else groups.push([v, 1])
  }
  return {
    title: groups.length + ' consecutive runs',
    tokens: a,
    table: [['Ink', 'Pages'], ...groups],
    code: 'itertools.groupby(' + (sort ? 'sorted(pages)' : 'pages') + ')',
    note: sort
      ? 'Each ink now has one group, at the cost of reordering pages.'
      : 'The stream keeps print order, so a colour can return in a later run.',
  }
}

export const example7 = (stage, save) => {
  const inside = stage === 'Inside block'
  return {
    title: inside ? 'Scratch space available' : save ? 'Final cover retained' : 'No lasting output',
    tree:
      'project/\n' +
      (save ? '└─ cover.png' : '└─ (no export)') +
      (inside ? '\nTemporary directory/\n├─ thumb.png\n└─ cover.png' : ''),
    code: 'with TemporaryDirectory() as folder:\n    build_cover(folder)',
    note: 'The preview models normal context-manager exit. A file handle left open can interfere with cleanup on some platforms.',
  }
}

export const example8 = (l, h) => {
  const levels = ['Debug', 'Info', 'Warning', 'Error'],
    min = Math.max(levels.indexOf(l), levels.indexOf(h))
  return {
    title: 'First visible level · ' + levels[min],
    log: [
      'Debug · Reading column 2',
      'Info · Import began',
      'Warning · Blank line',
      'Error · Required header absent',
    ].slice(min),
    trail: ['Logger ' + l, 'Handler ' + h, 'Console'],
    note: 'This example uses one logger, one handler and no additional filters or propagation. Both thresholds must admit the record.',
  }
}
