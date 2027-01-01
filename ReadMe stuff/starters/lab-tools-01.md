[All examples](README.md) · [Chapter](../guides/lab-tools.md)

# Local Git history

## Contents

[Reading the two columns of Git status](#reading-the-two-columns-of-git-status) · [Comparing staged and unstaged diffs](#comparing-staged-and-unstaged-diffs) · [Staging individual changes in a file](#staging-individual-changes-in-a-file) · [Finding when a line was introduced](#finding-when-a-line-was-introduced) · [Tracing line history through formatting](#tracing-line-history-through-formatting) · [Narrowing a regression with Git bisect](#narrowing-a-regression-with-git-bisect) · [Locating earlier local branch positions](#locating-earlier-local-branch-positions) · [Explaining ignored files](#explaining-ignored-files)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Reading the two columns of Git status

<!-- entry: reading-the-two-columns-of-git-status -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-the-two-columns-of-git-status.mjs
```

**File** · `reading-the-two-columns-of-git-status.mjs`

```js
// Reading the two columns of Git status
const preview = (s, w) => ({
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

const result = preview(
  true, // Staged edit
  true, // Further edit
)
console.log(result)
```

**Apply** · Change which revisions exist and read the two status positions beside the filename. Use git status --short and inspect both columns. Treat untracked and conflicted paths as separate states with their own codes.

[Lesson](../guides/lab-tools.md#reading-the-two-columns-of-git-status) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-the-two-columns-of-git-status) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-the-two-columns-of-git-status/SKILL.md) · [↑ Contents](#contents)

## Comparing staged and unstaged diffs

<!-- entry: comparing-staged-and-unstaged-diffs -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node comparing-staged-and-unstaged-diffs.mjs
```

**File** · `comparing-staged-and-unstaged-diffs.mjs`

```js
// Comparing staged and unstaged diffs
const preview = (choice) => {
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

const result = preview(
  "Working edit", // Compare · Working edit / Next commit / All local changes
)
console.log(result)
```

**Apply** · Choose a diff command and read the title on either side of the comparison. Inspect git diff, git diff --cached and git diff HEAD for a tracked path in an existing repository. Read the deletion and addition together.

[Lesson](../guides/lab-tools.md#comparing-staged-and-unstaged-diffs) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-staged-and-unstaged-diffs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-staged-and-unstaged-diffs/SKILL.md) · [↑ Contents](#contents)

## Staging individual changes in a file

<!-- entry: staging-individual-changes-in-a-file -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node staging-individual-changes-in-a-file.mjs
```

**File** · `staging-individual-changes-in-a-file.mjs`

```js
// Staging individual changes in a file
const preview = (a, b) => ({
  title: Number(a) + Number(b) + ' of 2 hunks staged',
  code: 'git add -p -- guide.md\nHunk 1 · ' + (a ? 'y' : 'n') + '\nHunk 2 · ' + (b ? 'y' : 'n'),
  table: [
    ['Change', 'Next commit', 'Local file'],
    ['Spelling', a ? 'Yes' : 'No', 'Yes'],
    ['Footer', b ? 'Yes' : 'No', 'Yes'],
  ],
  note: 'The two blocks are far enough apart to be separate hunks. A real patch can also be split when nearby changes are separable.',
})

const result = preview(
  true, // Stage spelling fix
  false, // Stage new footer
)
console.log(result)
```

**Apply** · Choose each hunk separately and compare the staged and working lists. Review git add -p on a tracked file. Accept only the intended hunks, inspect the staged diff and check the staged version independently.

[Lesson](../guides/lab-tools.md#staging-individual-changes-in-a-file) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/staging-individual-changes-in-a-file) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/staging-individual-changes-in-a-file/SKILL.md) · [↑ Contents](#contents)

## Finding when a line was introduced

<!-- entry: finding-when-a-line-was-introduced -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node finding-when-a-line-was-introduced.mjs
```

**File** · `finding-when-a-line-was-introduced.mjs`

```js
// Finding when a line was introduced
const preview = (m) => {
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

const result = preview(
  "Occurrence count", // Search · Occurrence count / Changed lines / Commit message
)
console.log(result)
```

**Apply** · Switch the search mode and see which of three different edits survive. Use git log -S with a literal string and a scoped path. Use -G for matching changed lines when the number of occurrences stays the same.

[Lesson](../guides/lab-tools.md#finding-when-a-line-was-introduced) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-when-a-line-was-introduced) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-when-a-line-was-introduced/SKILL.md) · [↑ Contents](#contents)

## Tracing line history through formatting

<!-- entry: tracing-line-history-through-formatting -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node tracing-line-history-through-formatting.mjs
```

**File** · `tracing-line-history-through-formatting.mjs`

```js
// Tracing line history through formatting
const preview = (w) => ({
  title: w ? 'c12 · Set attempts to three' : 'c31 · Reformat configuration',
  code: 'git blame ' + (w ? '-w ' : '') + '-L 8,8 -- app.conf',
  before: 'attempts = 3',
  after: '    attempts = 3',
  note: 'This example changes indentation only. Line attribution points to a revision worth reading and says little about intent on its own.',
})

const result = preview(
  false, // Ignore whitespace
)
console.log(result)
```

**Apply** · Ignore whitespace and see which revision is credited with the value. Run git blame on a small line range and compare with -w. Open the identified commit and read its surrounding changes before drawing conclusions.

[Lesson](../guides/lab-tools.md#tracing-line-history-through-formatting) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracing-line-history-through-formatting) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracing-line-history-through-formatting/SKILL.md) · [↑ Contents](#contents)

## Narrowing a regression with Git bisect

<!-- entry: narrowing-a-regression-with-git-bisect -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node narrowing-a-regression-with-git-bisect.mjs
```

**File** · `narrowing-a-regression-with-git-bisect.mjs`

```js
// Narrowing a regression with Git bisect
const preview = (broken) => {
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

const result = preview(
  9, // First bad revision · 1–16
)
console.log(result)
```

**Apply** · Move the hidden first bad revision and follow how the midpoint checks narrow the range. Rehearse git bisect in a clean isolated worktree. Mark only reproducible outcomes, skip untestable revisions and finish the session with git bisect reset.

[Lesson](../guides/lab-tools.md#narrowing-a-regression-with-git-bisect) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/narrowing-a-regression-with-git-bisect) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/narrowing-a-regression-with-git-bisect/SKILL.md) · [↑ Contents](#contents)

## Locating earlier local branch positions

<!-- entry: locating-earlier-local-branch-positions -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node locating-earlier-local-branch-positions.mjs
```

**File** · `locating-earlier-local-branch-positions.mjs`

```js
// Locating earlier local branch positions
const preview = (s) => {
  const i = ['Latest', 'One move ago', 'Two moves ago'].indexOf(s),
    entries = ['Switch to release', 'Commit sketch draft', 'Commit outline']
  return {
    title: entries[i],
    code: "git show --stat 'HEAD@{" + i + "}'",
    log: entries.map((x, j) => (i === j ? '→ ' : '') + 'HEAD@{' + j + '} · ' + x),
    note: 'These positions describe one fictional local history. Record the commit ID before more actions change the position numbers.',
  }
}

const result = preview(
  "Latest", // Position · Latest / One move ago / Two moves ago
)
console.log(result)
```

**Apply** · Select a recent position and check the event and title before trusting it. Inspect git reflog and preview a candidate with git show before taking any recovery action. Entries are local and can expire.

[Lesson](../guides/lab-tools.md#locating-earlier-local-branch-positions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/locating-earlier-local-branch-positions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/locating-earlier-local-branch-positions/SKILL.md) · [↑ Contents](#contents)

## Explaining ignored files

<!-- entry: explaining-ignored-files -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node explaining-ignored-files.mjs
```

**File** · `explaining-ignored-files.mjs`

```js
// Explaining ignored files
const preview = (file) => {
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

const result = preview(
  "exports/mock.svg", // File · exports/mock.svg / run.log / art/icon.svg
)
console.log(result)
```

**Apply** · Try an export, a log and a source illustration. Compare the reported pattern. Use git check-ignore -v on the untracked path. Check whether Git already tracks the file before expecting an ignore rule to affect it.

[Lesson](../guides/lab-tools.md#explaining-ignored-files) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/explaining-ignored-files) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/explaining-ignored-files/SKILL.md) · [↑ Contents](#contents)
