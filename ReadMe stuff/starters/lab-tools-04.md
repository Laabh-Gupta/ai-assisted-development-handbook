[All examples](README.md) · [Chapter](../guides/lab-tools.md)

# npm project maintenance

## Contents

[Choosing dependency sections in package files](#choosing-dependency-sections-in-package-files) · [Inspecting an installed dependency tree](#inspecting-an-installed-dependency-tree) · [Tracing why a package is installed](#tracing-why-a-package-is-installed) · [Reading current, wanted and latest versions](#reading-current-wanted-and-latest-versions) · [Checking package contents before distribution](#checking-package-contents-before-distribution) · [Passing arguments through npm scripts](#passing-arguments-through-npm-scripts) · [Recognising when npm can deduplicate packages](#recognising-when-npm-can-deduplicate-packages) · [Declaring a peer dependency for a plugin](#declaring-a-peer-dependency-for-a-plugin)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Choosing dependency sections in package files

<!-- entry: choosing-dependency-sections-in-package-files -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-dependency-sections-in-package-files.mjs
```

**File** · `choosing-dependency-sections-in-package-files.mjs`

```js
// Choosing dependency sections in package files
const preview = (kind, omit) => {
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

const result = preview(
  "devDependencies", // Parser section · devDependencies / dependencies
  true, // Omit dev tools
)
console.log(result)
```

**Apply** · Move the date parser between sections and choose an install mode. Trace imports from the deployed entry point. Place runtime dependencies and development-only tools in the appropriate package.json sections and test an isolated runtime installation.

[Lesson](../guides/lab-tools.md#choosing-dependency-sections-in-package-files) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-dependency-sections-in-package-files) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-dependency-sections-in-package-files/SKILL.md) · [↑ Contents](#contents)

## Inspecting an installed dependency tree

<!-- entry: inspecting-an-installed-dependency-tree -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node inspecting-an-installed-dependency-tree.mjs
```

**File** · `inspecting-an-installed-dependency-tree.mjs`

```js
// Inspecting an installed dependency tree
const preview = (n) => ({
  title: [2, 3, 4][n] + ' dependencies shown',
  code: 'npm ls --depth=' + n,
  tree:
    'publisher\n├─ renderer' +
    (n ? '\n│  └─ layout' : '') +
    (n === 2 ? '\n│     └─ type-helper' : '') +
    '\n└─ linter',
  note: 'Depth changes what the command displays. It leaves the installed tree untouched.',
})

const result = preview(
  0, // Tree depth · 0–2
)
console.log(result)
```

**Apply** · Increase the displayed depth and follow where the type helper enters the tree. Start with npm ls --depth=0, then expand a relevant section or inspect the full logical tree. Check missing or invalid entries in the output.

[Lesson](../guides/lab-tools.md#inspecting-an-installed-dependency-tree) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-an-installed-dependency-tree) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-an-installed-dependency-tree/SKILL.md) · [↑ Contents](#contents)

## Tracing why a package is installed

<!-- entry: tracing-why-a-package-is-installed -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node tracing-why-a-package-is-installed.mjs
```

**File** · `tracing-why-a-package-is-installed.mjs`

```js
// Tracing why a package is installed
const preview = (editor) => ({
  title: (editor ? 2 : 1) + ' requesting paths',
  code: 'npm explain colour-kit',
  list: ['colour-kit ← printer ← app', ...(editor ? ['colour-kit ← theme-editor ← app'] : [])],
  note: 'Explanation runs from the dependency toward the project. A package can remain necessary after one optional feature goes away.',
})

const result = preview(
  true, // Include theme editor
)
console.log(result)
```

**Apply** · Remove the optional editor from the model and inspect which parent still requests colour-kit. Use npm explain with a package name or installed path and review every requesting chain. Change dependencies through the owning manifest and lockfile.

[Lesson](../guides/lab-tools.md#tracing-why-a-package-is-installed) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracing-why-a-package-is-installed) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracing-why-a-package-is-installed/SKILL.md) · [↑ Contents](#contents)

## Reading current, wanted and latest versions

<!-- entry: reading-current-wanted-and-latest-versions -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-current-wanted-and-latest-versions.mjs
```

**File** · `reading-current-wanted-and-latest-versions.mjs`

```js
// Reading current, wanted and latest versions
const preview = (r) => {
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

const result = preview(
  "Caret 2.1.0", // Range · Caret 2.1.0 / Only 2.1 patches / Exact 2.1.0
)
console.log(result)
```

**Apply** · Change the allowed range and compare Wanted with Latest. Inspect npm outdated and read the requested range in package.json. Review migration guidance before changing a major-version constraint.

[Lesson](../guides/lab-tools.md#reading-current-wanted-and-latest-versions) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-current-wanted-and-latest-versions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-current-wanted-and-latest-versions/SKILL.md) · [↑ Contents](#contents)

## Checking package contents before distribution

<!-- entry: checking-package-contents-before-distribution -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-package-contents-before-distribution.mjs
```

**File** · `checking-package-contents-before-distribution.mjs`

```js
// Checking package contents before distribution
const preview = (built, src) => ({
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

const result = preview(
  false, // Build output exists
  false, // Include source folder
)
console.log(result)
```

**Apply** · Toggle the local build and the files list. Inspect which files reach the simulated archive. Use a narrow files list and review npm pack --dry-run --ignore-scripts after a trusted build. Check the entry point and any type declarations against that list.

[Lesson](../guides/lab-tools.md#checking-package-contents-before-distribution) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-package-contents-before-distribution) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-package-contents-before-distribution/SKILL.md) · [↑ Contents](#contents)

## Passing arguments through npm scripts

<!-- entry: passing-arguments-through-npm-scripts -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node passing-arguments-through-npm-scripts.mjs
```

**File** · `passing-arguments-through-npm-scripts.mjs`

```js
// Passing arguments through npm scripts
const preview = (sep, fmt) => ({
  title: sep ? 'Forwarding is explicit' : 'Flag may be consumed by npm',
  code: 'npm run report ' + (sep ? '-- ' : '') + '--format=' + fmt,
  trail: [
    'npm run',
    sep ? 'End npm options' : 'npm option parsing',
    sep ? 'report receives --format=' + fmt : 'Check child arguments',
  ],
  note: 'This shows the intended forwarding boundary. Handling of unknown npm options varies with the installed client version.',
})

const result = preview(
  false, // Use separator
  "csv", // Format · csv / json
)
console.log(result)
```

**Apply** · Add the argument separator and switch the chosen format. Place -- before flags intended for the script. Confirm the child program’s received arguments and keep quoting appropriate for the current shell.

[Lesson](../guides/lab-tools.md#passing-arguments-through-npm-scripts) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/passing-arguments-through-npm-scripts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/passing-arguments-through-npm-scripts/SKILL.md) · [↑ Contents](#contents)

## Recognising when npm can deduplicate packages

<!-- entry: recognising-when-npm-can-deduplicate-packages -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node recognising-when-npm-can-deduplicate-packages.mjs
```

**File** · `recognising-when-npm-can-deduplicate-packages.mjs`

```js
// Recognising when npm can deduplicate packages
const preview = (r) => {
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

const result = preview(
  "Version 1", // Editor needs · Version 1 / Any stable 2.x
)
console.log(result)
```

**Apply** · Change the editor’s constraint and compare the possible installed shapes. Inspect npm dedupe --dry-run and the lockfile diff. Check peer constraints and run tests before accepting a flatter dependency tree.

[Lesson](../guides/lab-tools.md#recognising-when-npm-can-deduplicate-packages) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recognising-when-npm-can-deduplicate-packages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recognising-when-npm-can-deduplicate-packages/SKILL.md) · [↑ Contents](#contents)

## Declaring a peer dependency for a plugin

<!-- entry: declaring-a-peer-dependency-for-a-plugin -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node declaring-a-peer-dependency-for-a-plugin.mjs
```

**File** · `declaring-a-peer-dependency-for-a-plugin.mjs`

```js
// Declaring a peer dependency for a plugin
const preview = (v) => ({
  title: v < 4 ? 'Declared compatible' : 'Outside the peer range',
  code: '"peerDependencies": { "editor-host": ">=2 <4" }',
  trail: ['Host ' + v, 'Plugin', 'Shared editor API'],
  check: [
    ['Host at least 2', v >= 2],
    ['Host below 4', v < 4],
  ],
  note: 'A version range describes intended compatibility. It still needs real tests with each supported host.',
})

const result = preview(
  3, // Host major · 2–4
)
console.log(result)
```

**Apply** · Select the host version and compare it with the declared range. Declare a tested peer range and keep a development copy for local tests. Verify representative supported hosts and report incompatible combinations clearly.

[Lesson](../guides/lab-tools.md#declaring-a-peer-dependency-for-a-plugin) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/declaring-a-peer-dependency-for-a-plugin) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/declaring-a-peer-dependency-for-a-plugin/SKILL.md) · [↑ Contents](#contents)
