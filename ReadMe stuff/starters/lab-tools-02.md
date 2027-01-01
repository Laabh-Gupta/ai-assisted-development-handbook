[All examples](README.md) · [Chapter](../guides/lab-tools.md)

# Branching and collaboration

## Contents

[Interpreting ahead and behind counts](#interpreting-ahead-and-behind-counts) · [Inspecting a remote update with fetch](#inspecting-a-remote-update-with-fetch) · [Finding the merge base for review](#finding-the-merge-base-for-review) · [Recognising a fast-forward merge](#recognising-a-fast-forward-merge) · [Reading a three-way merge conflict](#reading-a-three-way-merge-conflict) · [Backporting a focused change](#backporting-a-focused-change) · [Reverting a change on a shared branch](#reverting-a-change-on-a-shared-branch) · [Comparing two revisions of a patch series](#comparing-two-revisions-of-a-patch-series)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Interpreting ahead and behind counts

<!-- entry: interpreting-ahead-and-behind-counts -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node interpreting-ahead-and-behind-counts.mjs
```

**File** · `interpreting-ahead-and-behind-counts.mjs`

```js
// Interpreting ahead and behind counts
const preview = (l, r) => ({
  title: l && r ? 'Branches diverged' : l ? 'Ahead only' : r ? 'Behind only' : 'Tips match',
  bars: { Ahead: l, Behind: r },
  code: "git rev-list --left-right --count 'HEAD...@{upstream}'\n" + l + '   ' + r,
  note: 'These counts use the locally stored upstream reference. Refresh it before relying on the result.',
})

const result = preview(
  2, // Local only · 0–5
  1, // Upstream only · 0–5
)
console.log(result)
```

**Apply** · Change the local and remote commit counts. Compare the branch descriptions. Refresh the remote-tracking branch and compare git rev-list --left-right --count HEAD...@{upstream} using your shell’s quoting rules. Examine both histories before integrating.

[Lesson](../guides/lab-tools.md#interpreting-ahead-and-behind-counts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-ahead-and-behind-counts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-ahead-and-behind-counts/SKILL.md) · [↑ Contents](#contents)

## Inspecting a remote update with fetch

<!-- entry: inspecting-a-remote-update-with-fetch -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node inspecting-a-remote-update-with-fetch.mjs
```

**File** · `inspecting-a-remote-update-with-fetch.mjs`

```js
// Inspecting a remote update with fetch
const preview = (done) => ({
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

const result = preview(
  false, // Fetch completed
)
console.log(result)
```

**Apply** · Fetch the new history and look at the two local references. Use git fetch origin with the normal tracking configuration, then inspect git log HEAD..origin/main before deciding on integration.

[Lesson](../guides/lab-tools.md#inspecting-a-remote-update-with-fetch) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-a-remote-update-with-fetch) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-a-remote-update-with-fetch/SKILL.md) · [↑ Contents](#contents)

## Finding the merge base for review

<!-- entry: finding-the-merge-base-for-review -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node finding-the-merge-base-for-review.mjs
```

**File** · `finding-the-merge-base-for-review.mjs`

```js
// Finding the merge base for review
const preview = (x) => {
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

const result = preview(
  "Main tip", // Review from · Main tip / Shared base
)
console.log(result)
```

**Apply** · Compare the two branch tips and then review from the common base. Inspect git merge-base main topic. For a single common base, use git diff main...topic to view changes from that base to the topic tip.

[Lesson](../guides/lab-tools.md#finding-the-merge-base-for-review) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-the-merge-base-for-review) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-the-merge-base-for-review/SKILL.md) · [↑ Contents](#contents)

## Recognising a fast-forward merge

<!-- entry: recognising-a-fast-forward-merge -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node recognising-a-fast-forward-merge.mjs
```

**File** · `recognising-a-fast-forward-merge.mjs`

```js
// Recognising a fast-forward merge
const preview = (diverged) => ({
  title: diverged ? 'Fast-forward blocked' : 'Fast-forward available',
  tree: diverged ? 'A ── B ── C  topic\n└─── D       main' : 'A ── B ── C  topic\n↑ main',
  trail: diverged ? ['main D', 'Review divergence'] : ['main A', 'Advance to C'],
  note: diverged
    ? 'D is absent from the path to C. Review both lines before choosing an integration method.'
    : 'Moving the main pointer preserves all its earlier history on the path to C.',
})

const result = preview(
  false, // Separate change on main
)
console.log(result)
```

**Apply** · Give main a separate edit and see whether a fast-forward is still possible. Check ancestry using git merge-base --is-ancestor before relying on git merge --ff-only. Review divergent history with collaborators.

[Lesson](../guides/lab-tools.md#recognising-a-fast-forward-merge) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recognising-a-fast-forward-merge) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recognising-a-fast-forward-merge/SKILL.md) · [↑ Contents](#contents)

## Reading a three-way merge conflict

<!-- entry: reading-a-three-way-merge-conflict -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-a-three-way-merge-conflict.mjs
```

**File** · `reading-a-three-way-merge-conflict.mjs`

```js
// Reading a three-way merge conflict
const preview = (choice) => {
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

const result = preview(
  "Keep ours", // Resolution · Keep ours / Keep theirs / Combine
)
console.log(result)
```

**Apply** · Choose a resolution and compare it with both requested changes. Inspect the base and both versions with the diff3 conflict style. Edit a combined result, remove the markers and test before marking it resolved.

[Lesson](../guides/lab-tools.md#reading-a-three-way-merge-conflict) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-a-three-way-merge-conflict) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-a-three-way-merge-conflict/SKILL.md) · [↑ Contents](#contents)

## Backporting a focused change

<!-- entry: backporting-a-focused-change -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node backporting-a-focused-change.mjs
```

**File** · `backporting-a-focused-change.mjs`

```js
// Backporting a focused change
const preview = (dep) => ({
  title: dep ? 'Check the missing prerequisite' : 'Candidate for a focused backport',
  tree: 'Main    A ── B menu ── C label\nStable  A ── S' + (dep ? '' : ' ── C′ label'),
  check: [
    ['Label fix reviewed', true],
    ['Required helpers available', !dep],
  ],
  note: 'A replay usually creates a new commit on the stable branch. A clean patch application still needs tests on that branch.',
})

const result = preview(
  false, // Depends on new helper
)
console.log(result)
```

**Apply** · Change whether the correction depends on a new helper and inspect what can be applied. Read the patch and its prerequisites first. Use an isolated maintenance branch, record the original commit reference and run the older release’s tests.

[Lesson](../guides/lab-tools.md#backporting-a-focused-change) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/backporting-a-focused-change) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/backporting-a-focused-change/SKILL.md) · [↑ Contents](#contents)

## Reverting a change on a shared branch

<!-- entry: reverting-a-change-on-a-shared-branch -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reverting-a-change-on-a-shared-branch.mjs
```

**File** · `reverting-a-change-on-a-shared-branch.mjs`

```js
// Reverting a change on a shared branch
const preview = (revert) => ({
  title: revert ? 'Original palette restored' : 'New palette still active',
  trail: ['A · Original', 'B · Recolour', 'C · Help link', ...(revert ? ['D · Revert B'] : [])],
  metrics: { Palette: revert ? 'Ink' : 'Sand', 'Help link': 'Visible', Commits: revert ? 4 : 3 },
  note: 'The example assumes independent changes. A later edit to the same lines can require manual conflict resolution.',
})

const result = preview(
  false, // Include revert
)
console.log(result)
```

**Apply** · Add the inverse theme commit and inspect the help link and history. Inspect an ordinary non-merge commit and the work that followed it. Prepare its revert on a review branch and verify the resulting behaviour before publication.

[Lesson](../guides/lab-tools.md#reverting-a-change-on-a-shared-branch) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reverting-a-change-on-a-shared-branch) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reverting-a-change-on-a-shared-branch/SKILL.md) · [↑ Contents](#contents)

## Comparing two revisions of a patch series

<!-- entry: comparing-two-revisions-of-a-patch-series -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node comparing-two-revisions-of-a-patch-series.mjs
```

**File** · `comparing-two-revisions-of-a-patch-series.mjs`

```js
// Comparing two revisions of a patch series
const preview = (test) => ({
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

const result = preview(
  true, // New test patch
)
console.log(result)
```

**Apply** · Toggle the added test and inspect which patches match, change or appear for the first time. Keep the base and tip of each submission. Run git range-diff on the two ranges and inspect unmatched or edited patches alongside the final diff.

[Lesson](../guides/lab-tools.md#comparing-two-revisions-of-a-patch-series) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-two-revisions-of-a-patch-series) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-two-revisions-of-a-patch-series/SKILL.md) · [↑ Contents](#contents)
