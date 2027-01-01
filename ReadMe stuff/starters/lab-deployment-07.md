[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# Package releases

## Contents

[Choosing a semantic version change](#choosing-a-semantic-version-change) · [Sorting prerelease identifiers](#sorting-prerelease-identifiers) · [Using build metadata to distinguish artifacts](#using-build-metadata-to-distinguish-artifacts) · [Mapping release tags to commits](#mapping-release-tags-to-commits) · [Separating package distribution channels](#separating-package-distribution-channels) · [Preparing a release asset list](#preparing-a-release-asset-list) · [Writing user-facing release entries](#writing-user-facing-release-entries) · [Retiring a deprecated public method](#retiring-a-deprecated-public-method)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Choosing a semantic version change

<!-- entry: choosing-a-semantic-version-change -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-a-semantic-version-change.mjs
```

**File** · `choosing-a-semantic-version-change.mjs`

```js
// Choosing a semantic version change
const preview = (c) => {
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

const result = preview(
  "Bug fix", // Change · Bug fix / New method / Removed method
)
console.log(result)
```

**Apply** · Choose how the API changes and inspect the next suggested package version. For a stable API following SemVer, classify compatibility first. Increment the appropriate major, minor or patch component and reset lower components.

[Lesson](../guides/lab-deployment.md#choosing-a-semantic-version-change) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-semantic-version-change) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-semantic-version-change/SKILL.md) · [↑ Contents](#contents)

## Sorting prerelease identifiers

<!-- entry: sorting-prerelease-identifiers -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sorting-prerelease-identifiers.mjs
```

**File** · `sorting-prerelease-identifiers.mjs`

```js
// Sorting prerelease identifiers
const preview = (mode) => {
  const a = ['3.1.0-rc.2', '3.1.0-rc.10', '3.1.0']
  if (mode === 'Plain text') a.sort()
  return {
    title: 'Last in order · ' + a.at(-1),
    list: a,
    note: 'The semantic order is shown for these three fixed versions. A complete comparator must also handle other identifiers and core version differences.',
  }
}

const result = preview(
  "Plain text", // Sort by · Plain text / Semantic version
)
console.log(result)
```

**Apply** · Switch between text order and semantic precedence and inspect the last item. Use a tested version library. Compare major, minor and patch first, then apply prerelease precedence and ignore build metadata when ordering.

[Lesson](../guides/lab-deployment.md#sorting-prerelease-identifiers) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sorting-prerelease-identifiers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sorting-prerelease-identifiers/SKILL.md) · [↑ Contents](#contents)

## Using build metadata to distinguish artifacts

<!-- entry: using-build-metadata-to-distinguish-artifacts -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node using-build-metadata-to-distinguish-artifacts.mjs
```

**File** · `using-build-metadata-to-distinguish-artifacts.mjs`

```js
// Using build metadata to distinguish artifacts
const preview = (suffix, higher) => ({
  title: higher ? 'Second version ranks higher' : 'Equal version precedence',
  table: [
    ['Core', 'Metadata'],
    ['1.6.2', 'linux.10'],
    [higher ? '1.6.3' : '1.6.2', suffix],
  ],
  code: '1.6.2+linux.10\n' + (higher ? '1.6.3' : '1.6.2') + '+' + suffix,
  note: 'A unique label helps identify a build, but it does not establish that the underlying files are identical.',
})

const result = preview(
  "mac.11", // Second build · mac.11 / linux.22
  false, // Higher patch
)
console.log(result)
```

**Apply** · Change the second build suffix and then raise its patch level. Use standard metadata syntax where the distribution channel supports it and keep an independent artifact identity. Publish changed released contents under a new version.

[Lesson](../guides/lab-deployment.md#using-build-metadata-to-distinguish-artifacts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-build-metadata-to-distinguish-artifacts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-build-metadata-to-distinguish-artifacts/SKILL.md) · [↑ Contents](#contents)

## Mapping release tags to commits

<!-- entry: mapping-release-tags-to-commits -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node mapping-release-tags-to-commits.mjs
```

**File** · `mapping-release-tags-to-commits.mjs`

```js
// Mapping release tags to commits
const preview = (p) => ({
  title: p === 'B' ? 'Tag matches tested code' : 'Retest or select the reviewed commit',
  tree: 'A ── B ── C   main\n' + (p === 'B' ? '     ↑' : '          ↑') + ' release tag',
  code: 'git show --no-patch v2.4.8\ngit rev-list -n 1 v2.4.8',
  metrics: { Tested: 'B', Tagged: p },
  note: 'The letters stand for full commit IDs. Inspect the actual resolved ID before announcing a release.',
})

const result = preview(
  "B", // Tag points to · B / C
)
console.log(result)
```

**Apply** · Select the tag target and see whether it matches the tested revision. Inspect the tag target and compare it with the tested commit before publication. Use an annotated tag for release context and keep published tags stable.

[Lesson](../guides/lab-deployment.md#mapping-release-tags-to-commits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mapping-release-tags-to-commits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mapping-release-tags-to-commits/SKILL.md) · [↑ Contents](#contents)

## Separating package distribution channels

<!-- entry: separating-package-distribution-channels -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-package-distribution-channels.mjs
```

**File** · `separating-package-distribution-channels.mjs`

```js
// Separating package distribution channels
const preview = (request, wrong) => {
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

const result = preview(
  "Default", // Requested channel · Default / Next
  false, // Latest points to preview
)
console.log(result)
```

**Apply** · Choose a channel and move the simulated latest tag to the candidate. Compare what a fresh user receives. Inspect the package’s distribution tags before and after a release. Publish prereleases through an explicit preview tag and test each installation path in isolation.

[Lesson](../guides/lab-deployment.md#separating-package-distribution-channels) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-package-distribution-channels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-package-distribution-channels/SKILL.md) · [↑ Contents](#contents)

## Preparing a release asset list

<!-- entry: preparing-a-release-asset-list -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node preparing-a-release-asset-list.mjs
```

**File** · `preparing-a-release-asset-list.mjs`

```js
// Preparing a release asset list
const preview = (missing) => {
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

const result = preview(
  "None", // Missing build · None / Windows x64 / macOS ARM
)
console.log(result)
```

**Apply** · Remove a platform build and inspect which user group would be left without an installer. Write down the intended platform matrix and compare expected file names with the artifacts produced from the reviewed revision. Open each package on a suitable test system.

[Lesson](../guides/lab-deployment.md#preparing-a-release-asset-list) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preparing-a-release-asset-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preparing-a-release-asset-list/SKILL.md) · [↑ Contents](#contents)

## Writing user-facing release entries

<!-- entry: writing-user-facing-release-entries -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node writing-user-facing-release-entries.mjs
```

**File** · `writing-user-facing-release-entries.mjs`

```js
// Writing user-facing release entries
const preview = (type) => {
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

const result = preview(
  "Fix", // Change · Fix / Feature / Rename
)
console.log(result)
```

**Apply** · Choose the implementation change and compare the commit subject with the release entry. Group release notes by impact, separate fixes from changes and link to a migration guide when action is required. Verify each public claim against the shipped revision.

[Lesson](../guides/lab-deployment.md#writing-user-facing-release-entries) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-user-facing-release-entries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-user-facing-release-entries/SKILL.md) · [↑ Contents](#contents)

## Retiring a deprecated public method

<!-- entry: retiring-a-deprecated-public-method -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node retiring-a-deprecated-public-method.mjs
```

**File** · `retiring-a-deprecated-public-method.mjs`

```js
// Retiring a deprecated public method
const preview = (v, c) => {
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

const result = preview(
  "1.3.0", // Release · 1.3.0 / 1.4.0 / 2.0.0
  "resizeImage", // Caller · resizeImage / resize
)
console.log(result)
```

**Apply** · Move through the versions and switch the caller from the old to the new name. Introduce and test the replacement, document the deprecation and maintain compatibility for the announced support period. Remove the old method in a planned breaking release.

[Lesson](../guides/lab-deployment.md#retiring-a-deprecated-public-method) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/retiring-a-deprecated-public-method) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/retiring-a-deprecated-public-method/SKILL.md) · [↑ Contents](#contents)
