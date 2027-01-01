[All examples](README.md) · [Chapter](../guides/lab-tools.md)

# Command line and file paths

## Contents

[Quoting paths with spaces in Bash](#quoting-paths-with-spaces-in-bash) · [Using an option terminator](#using-an-option-terminator) · [Matching files with shell globs](#matching-files-with-shell-globs) · [Understanding the working directory](#understanding-the-working-directory) · [Keeping standard output separate from diagnostics](#keeping-standard-output-separate-from-diagnostics) · [Reading pipeline exit status](#reading-pipeline-exit-status) · [Preserving argument boundaries in Bash arrays](#preserving-argument-boundaries-in-bash-arrays) · [Scoped environment variables](#scoped-environment-variables)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Quoting paths with spaces in Bash

<!-- entry: quoting-paths-with-spaces-in-bash -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node quoting-paths-with-spaces-in-bash.mjs
```

**File** · `quoting-paths-with-spaces-in-bash.mjs`

```js
// Quoting paths with spaces in Bash
const preview = (q) => {
  const args = q === 'Quoted' ? ['Spring Posters/final.svg'] : ['Spring', 'Posters/final.svg']
  return {
    title: args.length + (args.length === 1 ? ' argument' : ' arguments'),
    code:
      'path="Spring Posters/final.svg"\nprintf "<%s>\\n" ' + (q === 'Quoted' ? '"$path"' : '$path'),
    tokens: args.map((x, i) => 'arg ' + (i + 1) + ' · ' + x),
    note: 'These sample names use the default Bash field separators. No command is executed by the page.',
  }
}

const result = preview(
  "Unquoted", // Variable expansion · Unquoted / Quoted
)
console.log(result)
```

**Apply** · Switch between quoted and unquoted expansion and count the arguments received. Use double quotes around a path variable and inspect argument boundaries with printf. Keep the actual program and its arguments separate.

[Lesson](../guides/lab-tools.md#quoting-paths-with-spaces-in-bash) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quoting-paths-with-spaces-in-bash) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quoting-paths-with-spaces-in-bash/SKILL.md) · [↑ Contents](#contents)

## Using an option terminator

<!-- entry: using-an-option-terminator -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node using-an-option-terminator.mjs
```

**File** · `using-an-option-terminator.mjs`

```js
// Using an option terminator
const preview = (v) => ({
  title: v === 'Bare name' ? 'Parsed as options' : 'Parsed as a filename',
  code:
    'reader ' +
    (v === 'Bare name' ? '-notes.txt' : v === 'End options' ? '-- -notes.txt' : './-notes.txt'),
  trail: ['Shell argument', v === 'Bare name' ? 'Option parser' : 'File input'],
  note: 'reader is an illustrative parser that supports --. Quoting alone would preserve the leading dash as part of the argument.',
})

const result = preview(
  "Bare name", // Argument · Bare name / End options / Relative path
)
console.log(result)
```

**Apply** · Compare the bare name with two ways of passing it explicitly as a file. Check whether the target utility accepts -- before positional arguments. For a local relative file, an explicit ./ prefix can also disambiguate it.

[Lesson](../guides/lab-tools.md#using-an-option-terminator) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-an-option-terminator) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-an-option-terminator/SKILL.md) · [↑ Contents](#contents)

## Matching files with shell globs

<!-- entry: matching-files-with-shell-globs -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node matching-files-with-shell-globs.mjs
```

**File** · `matching-files-with-shell-globs.mjs`

```js
// Matching files with shell globs
const preview = (dots, q) => {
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

const result = preview(
  false, // Match dot files
  false, // Quote pattern
)
console.log(result)
```

**Apply** · Toggle hidden matches and then quote the wildcard. Inspect what the program receives. Preview a glob with printf and decide whether to enable dotglob or nullglob in a controlled scope. Quote the pattern when the receiving program should interpret it itself.

[Lesson](../guides/lab-tools.md#matching-files-with-shell-globs) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-files-with-shell-globs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-files-with-shell-globs/SKILL.md) · [↑ Contents](#contents)

## Understanding the working directory

<!-- entry: understanding-the-working-directory -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node understanding-the-working-directory.mjs
```

**File** · `understanding-the-working-directory.mjs`

```js
// Understanding the working directory
const preview = (start, fixed) => {
  const cwd = '/book' + (start === 'Project' ? '' : '/scripts'),
    p = (fixed ? '/book' : cwd) + '/assets/book.svg'
  return {
    title: p === '/book/assets/book.svg' ? 'Illustration found' : 'Wrong starting folder',
    code: 'pwd → ' + cwd + '\nResolved → ' + p,
    tree: '/book\n├─ assets/book.svg\n└─ scripts/build.sh',
    note: 'The path is resolved from the working directory unless the script supplies a stable base. This example assumes no symbolic links.',
  }
}

const result = preview(
  "Project", // Start · Project / Scripts folder
  false, // Use project root
)
console.log(result)
```

**Apply** · Change the starting folder, then anchor the file to the project root. Inspect pwd at the point of use. Supply an explicit project root or derive it from a known location before composing relative paths.

[Lesson](../guides/lab-tools.md#understanding-the-working-directory) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/understanding-the-working-directory) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/understanding-the-working-directory/SKILL.md) · [↑ Contents](#contents)

## Keeping standard output separate from diagnostics

<!-- entry: keeping-standard-output-separate-from-diagnostics -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node keeping-standard-output-separate-from-diagnostics.mjs
```

**File** · `keeping-standard-output-separate-from-diagnostics.mjs`

```js
// Keeping standard output separate from diagnostics
const preview = (to, merge) => {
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

const result = preview(
  "Standard output", // Progress goes to · Standard output / Standard error
  false, // Combine streams
)
console.log(result)
```

**Apply** · Change where the progress line goes and inspect the simulated file. Send status messages to file descriptor 2. Redirect standard output separately and combine streams only when a single human-readable log is intended.

[Lesson](../guides/lab-tools.md#keeping-standard-output-separate-from-diagnostics) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-standard-output-separate-from-diagnostics) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-standard-output-separate-from-diagnostics/SKILL.md) · [↑ Contents](#contents)

## Reading pipeline exit status

<!-- entry: reading-pipeline-exit-status -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-pipeline-exit-status.mjs
```

**File** · `reading-pipeline-exit-status.mjs`

```js
// Reading pipeline exit status
const preview = (p, f) => ({
  title: 'Pipeline status · ' + (f ? 3 : p ? 2 : 0),
  trail: ['Generate · 2', 'Filter · 0', 'Format · ' + (f ? 3 : 0)],
  code: (p ? 'set -o pipefail\n' : '') + 'generate | filter | format',
  note: p
    ? 'Bash uses the rightmost nonzero status, or zero when all stages succeed.'
    : 'Only the final command controls this pipeline status under the default shown here.',
})

const result = preview(
  false, // Use pipefail
  false, // Formatter fails
)
console.log(result)
```

**Apply** · Turn on pipefail and then make the last step fail as well. Enable pipefail where appropriate or inspect PIPESTATUS immediately. Account for commands that intentionally return a nonzero status for ordinary outcomes.

[Lesson](../guides/lab-tools.md#reading-pipeline-exit-status) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-pipeline-exit-status) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-pipeline-exit-status/SKILL.md) · [↑ Contents](#contents)

## Preserving argument boundaries in Bash arrays

<!-- entry: preserving-argument-boundaries-in-bash-arrays -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node preserving-argument-boundaries-in-bash-arrays.mjs
```

**File** · `preserving-argument-boundaries-in-bash-arrays.mjs`

```js
// Preserving argument boundaries in Bash arrays
const preview = (mode) => {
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

const result = preview(
  "Joined text", // Assembly · Joined text / Quoted array
)
console.log(result)
```

**Apply** · Switch to the array representation and check the count and final empty value. Construct an indexed array and use a quoted expansion of each element. Inspect the arguments with printf or a small diagnostic program.

[Lesson](../guides/lab-tools.md#preserving-argument-boundaries-in-bash-arrays) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-argument-boundaries-in-bash-arrays) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-argument-boundaries-in-bash-arrays/SKILL.md) · [↑ Contents](#contents)

## Scoped environment variables

<!-- entry: scoped-environment-variables -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node scoped-environment-variables.mjs
```

**File** · `scoped-environment-variables.mjs`

```js
// Scoped environment variables
const preview = (scope) => {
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

const result = preview(
  "One command", // Scope · One command / Export to session
)
console.log(result)
```

**Apply** · Change the scope of the language setting and inspect what the next build receives. Use NAME=value before an external command for a local override. Export deliberately when every later child process should inherit the setting.

[Lesson](../guides/lab-tools.md#scoped-environment-variables) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoped-environment-variables) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoped-environment-variables/SKILL.md) · [↑ Contents](#contents)
