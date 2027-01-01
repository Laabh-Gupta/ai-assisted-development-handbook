// Branching and collaboration · One independent export per handbook lesson.
export const example1 = (l, r) => ({
  title: l && r ? 'Branches diverged' : l ? 'Ahead only' : r ? 'Behind only' : 'Tips match',
  bars: { Ahead: l, Behind: r },
  code: "git rev-list --left-right --count 'HEAD...@{upstream}'\n" + l + '   ' + r,
  note: 'These counts use the locally stored upstream reference. Refresh it before relying on the result.',
})

export const example2 = (done) => ({
  title: done ? 'Two incoming commits visible' : 'Local view still at A',
  table: [
    ['Reference', 'Tip'],
    ['Remote main', 'C'],
    ['Local origin/main', done ? 'C' : 'A'],
    ['Checked-out main', 'A'],
  ],
  code: 'git fetch origin\ngit log --oneline HEAD..origin/main',
  note: 'The example uses the usual origin mapping. Fetch alone leaves the release guide open at revision A.',
})

export const example3 = (x) => {
  const tip = x === 'Main tip'
  return {
    title: tip ? 'Two differences' : 'Only the topic change',
    tree: 'A ── B  main · footer\n└─── C  topic · title',
    code: tip
      ? 'git diff main topic\n-title A\n+title C\n-footer B\n+footer A'
      : 'git diff main...topic\n-title A\n+title C',
    note: 'A is the only merge base in this simple history. Three-dot diff uses the right-hand branch as the proposed result.',
  }
}

export const example4 = (diverged) => ({
  title: diverged ? 'Fast-forward blocked' : 'Fast-forward available',
  tree: diverged ? 'A ── B ── C  topic\n└─── D       main' : 'A ── B ── C  topic\n↑ main',
  trail: diverged ? ['main D', 'Review divergence'] : ['main A', 'Advance to C'],
  note: diverged
    ? 'D is absent from the path to C. Review both lines before choosing an integration method.'
    : 'Moving the main pointer preserves all its earlier history on the path to C.',
})

export const example5 = (choice) => {
  const ours = choice !== 'Keep theirs',
    theirs = choice !== 'Keep ours'
  return {
    title: (ours ? 'Bay' : 'West') + ' Gallery closes at ' + (theirs ? '7' : '5'),
    code: '<<<<<<< ours\nBay Gallery closes at 5\n||||||| base\nWest Gallery closes at 5\n=======\nWest Gallery closes at 7\n>>>>>>> theirs',
    check: [
      ['Renamed gallery', ours],
      ['Later time', theirs],
    ],
    note: 'Both edits are compatible in this example. A conflict about the same fact may require a decision from its owner.',
  }
}

export const example6 = (dep) => ({
  title: dep ? 'Check the missing prerequisite' : 'Candidate for a focused backport',
  tree: 'Main    A ── B menu ── C label\nStable  A ── S' + (dep ? '' : ' ── C′ label'),
  check: [
    ['Label fix reviewed', true],
    ['Required helpers available', !dep],
  ],
  note: 'A replay usually creates a new commit on the stable branch. A clean patch application still needs tests on that branch.',
})

export const example7 = (revert) => ({
  title: revert ? 'Original palette restored' : 'New palette still active',
  trail: ['A · Original', 'B · Recolour', 'C · Help link', ...(revert ? ['D · Revert B'] : [])],
  metrics: { Palette: revert ? 'Ink' : 'Sand', 'Help link': 'Visible', Commits: revert ? 4 : 3 },
  note: 'The example assumes independent changes. A later edit to the same lines can require manual conflict resolution.',
})

export const example8 = (test) => ({
  title: test ? 'One edit and one addition' : 'One edited patch',
  code: 'git range-diff base..v1 base..v2',
  table: [
    ['Original', 'Revision', 'Patch'],
    ['1', '1', 'Same export logic'],
    ['2', '2', 'Label edited'],
    ...(test ? [['—', '3', 'New test']] : []),
  ],
  note: 'Pairing is based on patch similarity. Inspect the actual code when a large rewrite causes a surprising match.',
})
