// Package releases · One independent export per handbook lesson.
export const example1 = (c) => {
  const [next, level] =
    c === 'Bug fix'
      ? ['2.4.8', 'Patch']
      : c === 'New method'
        ? ['2.5.0', 'Minor']
        : ['3.0.0', 'Major']
  return {
    title: level + ' change',
    before: '2.4.7',
    after: next,
    quote: c,
    note: 'This example follows a stable library’s declared API contract. Content editions and applications can document a different version policy.',
  }
}

export const example2 = (mode) => {
  const a = ['3.1.0-rc.2', '3.1.0-rc.10', '3.1.0']
  if (mode === 'Plain text') a.sort()
  return {
    title: 'Last in order · ' + a.at(-1),
    list: a,
    note: 'The semantic order is shown for these three fixed versions. A complete comparator must also handle other identifiers and core version differences.',
  }
}

export const example3 = (suffix, higher) => ({
  title: higher ? 'Second version ranks higher' : 'Equal version precedence',
  table: [
    ['Core', 'Metadata'],
    ['1.6.2', 'linux.10'],
    [higher ? '1.6.3' : '1.6.2', suffix],
  ],
  code: '1.6.2+linux.10\n' + (higher ? '1.6.3' : '1.6.2') + '+' + suffix,
  note: 'A unique label helps identify a build, but it does not establish that the underlying files are identical.',
})

export const example4 = (p) => ({
  title: p === 'B' ? 'Tag matches tested code' : 'Retest or select the reviewed commit',
  tree: 'A ── B ── C   main\n' + (p === 'B' ? '     ↑' : '          ↑') + ' release tag',
  code: 'git show --no-patch v2.4.8\ngit rev-list -n 1 v2.4.8',
  metrics: { Tested: 'B', Tagged: p },
  note: 'The letters stand for full commit IDs. Inspect the actual resolved ID before announcing a release.',
})

export const example5 = (request, wrong) => {
  const rc = '2.0.0-rc.1',
    latest = wrong ? rc : '1.8.0'
  return {
    title: 'Selected · ' + (request === 'Next' ? rc : latest),
    table: [
      ['Tag', 'Points to'],
      ['latest', latest],
      ['next', rc],
    ],
    check: [['Stable remains the default', !wrong]],
    note: 'The example assumes a fresh install with the default npm tag and no existing lockfile. Existing locked projects can resolve differently.',
  }
}

export const example6 = (missing) => {
  const builds = ['Windows x64', 'macOS x64', 'macOS ARM']
  return {
    title: missing === 'None' ? 'All three platform files present' : 'Missing · ' + missing,
    check: builds.map((n) => [n + ' installer', n !== missing]),
    list: [
      'Source archive',
      ...builds.filter((x) => x !== missing).map((x) => 'Harbour-2.3-' + x.replace(' ', '-')),
    ],
    note: 'Presence is the first check. Launch and test the right binary on each supported platform before declaring it ready.',
  }
}

export const example7 = (type) => {
  const [section, commit, note] =
    type === 'Fix'
      ? ['Fixed', 'Reset title mapping', 'Saved PDFs now use the notebook title on every page.']
      : type === 'Feature'
        ? ['Added', 'Add writer option', 'You can now export a notebook as plain text.']
        : [
            'Changed',
            'Rename export key',
            'Scripts using export-notes should switch to notes export before upgrading.',
          ]
  return {
    title: section,
    before: commit,
    after: note,
    check: [
      ['Impact described', true],
      ['No migration needed', type !== 'Rename'],
    ],
    note:
      type === 'Rename'
        ? 'Include a tested command example in the migration guide for scripts using the old name.'
        : 'The reader can see the practical outcome without needing the implementation history.',
  }
}

export const example8 = (v, c) => {
  const old = v !== '2.0.0',
    fresh = v !== '1.3.0',
    supported = c === 'resizeImage' ? old : fresh
  return {
    title: supported ? 'Call supported' : 'Call unavailable',
    table: [
      ['Method', 'Status'],
      ['resizeImage', old ? (fresh ? 'Deprecated' : 'Supported') : 'Removed'],
      ['resize', fresh ? 'Supported' : 'Unavailable'],
    ],
    code: c + '(photo, 320)',
    note: 'Version 1.4.0 supports both forms. That overlap is the migration window for this fictional library.',
  }
}
