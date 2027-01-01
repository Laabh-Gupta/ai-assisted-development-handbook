// Command line and file paths · One independent export per handbook lesson.
export const example1 = (q) => {
  const args = q === 'Quoted' ? ['Spring Posters/final.svg'] : ['Spring', 'Posters/final.svg']
  return {
    title: args.length + (args.length === 1 ? ' argument' : ' arguments'),
    code:
      'path="Spring Posters/final.svg"\nprintf "<%s>\\n" ' + (q === 'Quoted' ? '"$path"' : '$path'),
    tokens: args.map((x, i) => 'arg ' + (i + 1) + ' · ' + x),
    note: 'These sample names use the default Bash field separators. No command is executed by the page.',
  }
}

export const example2 = (v) => ({
  title: v === 'Bare name' ? 'Parsed as options' : 'Parsed as a filename',
  code:
    'reader ' +
    (v === 'Bare name' ? '-notes.txt' : v === 'End options' ? '-- -notes.txt' : './-notes.txt'),
  trail: ['Shell argument', v === 'Bare name' ? 'Option parser' : 'File input'],
  note: 'reader is an illustrative parser that supports --. Quoting alone would preserve the leading dash as part of the argument.',
})

export const example3 = (dots, q) => {
  const matches = q ? ['*.svg'] : [...(dots ? ['.draft.svg'] : []), 'bay.svg', 'sky.svg']
  return {
    title: q ? 'Literal pattern' : matches.length + ' matching files',
    tree: 'art/\n├─ .draft.svg\n├─ bay.svg\n├─ sky.svg\n└─ sky.txt',
    tokens: matches,
    note: q
      ? 'The program receives the star unchanged.'
      : 'Only names ending in .svg are selected in this example.',
  }
}

export const example4 = (start, fixed) => {
  const cwd = '/book' + (start === 'Project' ? '' : '/scripts'),
    p = (fixed ? '/book' : cwd) + '/assets/book.svg'
  return {
    title: p === '/book/assets/book.svg' ? 'Illustration found' : 'Wrong starting folder',
    code: 'pwd → ' + cwd + '\nResolved → ' + p,
    tree: '/book\n├─ assets/book.svg\n└─ scripts/build.sh',
    note: 'The path is resolved from the working directory unless the script supplies a stable base. This example assumes no symbolic links.',
  }
}

export const example5 = (to, merge) => {
  const clean = to === 'Standard error' && !merge
  return {
    title: clean ? 'Valid JSON file' : 'Unexpected extra text',
    code: 'report > result.json' + (merge ? ' 2>&1' : ''),
    before: 'Data plus a progress message',
    after: '{"rows":12}' + (clean ? '' : '\nFinished'),
    metrics: { Terminal: clean ? 'Finished' : 'Quiet' },
    note: 'Standard error is a separate channel. A progress message there does not by itself mean the command failed.',
  }
}

export const example6 = (p, f) => ({
  title: 'Pipeline status · ' + (f ? 3 : p ? 2 : 0),
  trail: ['Generate · 2', 'Filter · 0', 'Format · ' + (f ? 3 : 0)],
  code: (p ? 'set -o pipefail\n' : '') + 'generate | filter | format',
  note: p
    ? 'Bash uses the rightmost nonzero status, or zero when all stages succeed.'
    : 'Only the final command controls this pipeline status under the default shown here.',
})

export const example7 = (mode) => {
  const array = mode === 'Quoted array',
    args = array
      ? ['--title', 'High Tide', '--subtitle', '']
      : ['--title', 'High', 'Tide', '--subtitle']
  return {
    title: array ? 'Title and empty value preserved' : 'Word splitting changed the arguments',
    code: array
      ? 'args=(--title "High Tide" --subtitle "")\nbuild "${args[@]}"'
      : 'args="--title High Tide --subtitle "\nbuild $args',
    table: [['Position', 'Value'], ...args.map((x, i) => [i + 1, JSON.stringify(x)])],
    note: 'Both examples can have four arguments. Inspect the values themselves to catch a lost boundary.',
  }
}

export const example8 = (scope) => {
  const one = scope === 'One command'
  return {
    title: one ? 'Next build stays English' : 'Later builds inherit French',
    code:
      'export SITE_LANG=en\n' +
      (one ? 'SITE_LANG=fr preview' : 'export SITE_LANG=fr\npreview') +
      '\nbuild',
    table: [
      ['Step', 'SITE_LANG'],
      ['Initial shell', 'en'],
      ['Preview', 'fr'],
      ['Later build', one ? 'en' : 'fr'],
    ],
    note: 'preview and build stand for external programs. Other shells that are already running keep their own environments.',
  }
}
