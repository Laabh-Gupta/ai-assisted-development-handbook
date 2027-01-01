// Local Git history · One independent export per handbook lesson.
export const example1 = (s, w) => ({
  title:
    s && w
      ? 'Two versions of one file'
      : s
        ? 'Staged only'
        : w
          ? 'Unstaged only'
          : 'Working tree clean',
  code:
    '$ git status --short\n' +
    (s || w ? (s ? 'M' : ' ') + (w ? 'M' : ' ') + ' chapter.md' : '(no entries)'),
  table: [
    ['Position', 'Compared with', 'Changed'],
    ['Left', 'Last commit', s ? 'Yes' : 'No'],
    ['Right', 'Staging area', w ? 'Yes' : 'No'],
  ],
  note: 'The staged revision is the one ready to enter a normal commit. A later working edit stays local until you stage it.',
})

export const example2 = (choice) => {
  const [cmd, a, b] =
    choice === 'Working edit'
      ? ['', 'River', 'Ocean']
      : choice === 'Next commit'
        ? [' --cached', 'Lake', 'River']
        : [' HEAD', 'Lake', 'Ocean']
  return {
    title: a + ' → ' + b,
    code: 'git diff' + cmd + ' -- title.txt\n-' + a + '\n+' + b,
    trail: ['HEAD · Lake', 'Index · River', 'File · Ocean'],
    note: 'The example shows only the changed lines. None of these three comparisons alters a file.',
  }
}

export const example3 = (a, b) => ({
  title: Number(a) + Number(b) + ' of 2 hunks staged',
  code: 'git add -p -- guide.md\nHunk 1 · ' + (a ? 'y' : 'n') + '\nHunk 2 · ' + (b ? 'y' : 'n'),
  table: [
    ['Change', 'Next commit', 'Local file'],
    ['Spelling', a ? 'Yes' : 'No', 'Yes'],
    ['Footer', b ? 'Yes' : 'No', 'Yes'],
  ],
  note: 'The two blocks are far enough apart to be separate hunks. A real patch can also be split when nearby changes are separable.',
})

export const example4 = (m) => {
  const key = m === 'Occurrence count' ? '-S' : m === 'Changed lines' ? '-G' : '--grep=',
    logs =
      key === '-S'
        ? ['c1 · Add species']
        : key === '-G'
          ? ['c2 · Improve label', 'c1 · Add species']
          : ['c3 · Mention Sunbird in release log']
  return {
    title: logs.length + (logs.length === 1 ? ' matching commit' : ' matching commits'),
    code: 'git log --oneline ' + key + 'Sunbird -- birds.md',
    log: logs,
    note: 'c1 added “Sunbird”. c2 changed “Sunbird” to “Sunbird (adult)”. c3 edited a date in the same file with Sunbird in the commit message.',
  }
}

export const example5 = (w) => ({
  title: w ? 'c12 · Set attempts to three' : 'c31 · Reformat configuration',
  code: 'git blame ' + (w ? '-w ' : '') + '-L 8,8 -- app.conf',
  before: 'attempts = 3',
  after: '    attempts = 3',
  note: 'This example changes indentation only. Line attribution points to a revision worth reading and says little about intent on its own.',
})

export const example6 = (broken) => {
  let lo = 0,
    hi = 16
  const log = []
  while (hi - lo > 1) {
    const x = Math.floor((lo + hi) / 2)
    if (x < broken) lo = x
    else hi = x
    log.push('r' + x + ' · ' + (x < broken ? 'good' : 'bad') + ' → ' + lo + '…' + hi)
  }
  return {
    title: 'First failure · r' + hi,
    log,
    note: 'This straight history assumes one persistent change and a stable test. Intermittent failures can discard the wrong part of history.',
  }
}

export const example7 = (s) => {
  const i = ['Latest', 'One move ago', 'Two moves ago'].indexOf(s),
    entries = ['Switch to release', 'Commit sketch draft', 'Commit outline']
  return {
    title: entries[i],
    code: "git show --stat 'HEAD@{" + i + "}'",
    log: entries.map((x, j) => (i === j ? '→ ' : '') + 'HEAD@{' + j + '} · ' + x),
    note: 'These positions describe one fictional local history. Record the commit ID before more actions change the position numbers.',
  }
}

export const example8 = (file) => {
  const rule = file.startsWith('exports')
    ? '.gitignore:4:exports/'
    : file.endsWith('.log')
      ? '.gitignore:2:*.log'
      : ''
  return {
    title: rule ? 'Ignored by a pattern' : 'No ignore rule matched',
    code: 'git check-ignore -v -- ' + file + '\n' + (rule ? rule + '  ' + file : '(no output)'),
    tree: 'project/\n├─ .gitignore\n├─ art/icon.svg\n├─ exports/mock.svg\n└─ run.log',
    note: 'All three examples are new files. Adding an ignore rule leaves previously tracked files in the index.',
  }
}
