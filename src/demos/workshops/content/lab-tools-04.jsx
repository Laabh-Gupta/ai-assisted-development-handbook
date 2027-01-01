// npm project maintenance · One independent export per handbook lesson.
export const example1 = (kind, omit) => {
  const parser = kind === 'dependencies' || !omit
  return {
    title: parser ? 'Parser available' : 'Server import would fail',
    table: [
      ['Module', 'Section', 'Installed'],
      ['date reader', kind, parser ? 'Yes' : 'No'],
      ['formatter', 'devDependencies', omit ? 'No' : 'Yes'],
    ],
    note: 'This example is an unbundled server. Bundled browser output and libraries can have different runtime boundaries.',
  }
}

export const example2 = (n) => ({
  title: [2, 3, 4][n] + ' dependencies shown',
  code: 'npm ls --depth=' + n,
  tree:
    'publisher\n├─ renderer' +
    (n ? '\n│  └─ layout' : '') +
    (n === 2 ? '\n│     └─ type-helper' : '') +
    '\n└─ linter',
  note: 'Depth changes what the command displays. It leaves the installed tree untouched.',
})

export const example3 = (editor) => ({
  title: (editor ? 2 : 1) + ' requesting paths',
  code: 'npm explain colour-kit',
  list: ['colour-kit ← printer ← app', ...(editor ? ['colour-kit ← theme-editor ← app'] : [])],
  note: 'Explanation runs from the dependency toward the project. A package can remain necessary after one optional feature goes away.',
})

export const example4 = (r) => {
  const p = r.startsWith('Caret') ? '2.4.0' : r.startsWith('Only') ? '2.1.4' : '2.1.0'
  return {
    title: 'Wanted · ' + p,
    table: [
      ['Current', 'Wanted', 'Latest'],
      ['2.1.0', p, '3.0.0'],
    ],
    code: 'npm outdated',
    note: 'In this example all releases are stable. The latest distribution tag points outside every selected range.',
  }
}

export const example5 = (built, src) => ({
  title: built ? 'Entry point present' : 'Entry point missing',
  code: 'npm pack --dry-run --ignore-scripts',
  list: [
    'package.json',
    'README.md',
    ...(built ? ['dist/index.js'] : []),
    ...(src ? ['src/index.ts'] : []),
  ],
  note: 'This is a simplified file list with no ignore rules. Preview the actual archive contents, including types and licences, before release.',
})

export const example6 = (sep, fmt) => ({
  title: sep ? 'Forwarding is explicit' : 'Flag may be consumed by npm',
  code: 'npm run report ' + (sep ? '-- ' : '') + '--format=' + fmt,
  trail: [
    'npm run',
    sep ? 'End npm options' : 'npm option parsing',
    sep ? 'report receives --format=' + fmt : 'Check child arguments',
  ],
  note: 'This shows the intended forwarding boundary. Handling of unknown npm options varies with the installed client version.',
})

export const example7 = (r) => {
  const share = r !== 'Version 1'
  return {
    title: share ? 'One shared helper is possible' : 'Two major versions needed',
    tree: share
      ? 'app\n├─ helper 2.3.0\n├─ printer\n└─ editor'
      : 'app\n├─ helper 2.3.0\n├─ printer\n└─ editor\n   └─ helper 1.8.0',
    code: 'npm dedupe --dry-run',
    note: 'The example assumes ordinary dependencies with no peer conflicts. A real resolver also considers the rest of the graph.',
  }
}

export const example8 = (v) => ({
  title: v < 4 ? 'Declared compatible' : 'Outside the peer range',
  code: '"peerDependencies": { "editor-host": ">=2 <4" }',
  trail: ['Host ' + v, 'Plugin', 'Shared editor API'],
  check: [
    ['Host at least 2', v >= 2],
    ['Host below 4', v < 4],
  ],
  note: 'A version range describes intended compatibility. It still needs real tests with each supported host.',
})
