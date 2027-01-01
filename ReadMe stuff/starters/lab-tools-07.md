[All examples](README.md) · [Chapter](../guides/lab-tools.md)

# Python standard library tools

## Contents

[Declaring command options with argparse](#declaring-command-options-with-argparse) · [Replacing file extensions with pathlib](#replacing-file-extensions-with-pathlib) · [Parsing quoted CSV fields](#parsing-quoted-csv-fields) · [Serialising readable Unicode JSON](#serialising-readable-unicode-json) · [Counting repeated values with Counter](#counting-repeated-values-with-counter) · [Grouping consecutive records with itertools](#grouping-consecutive-records-with-itertools) · [Managing temporary files with a context manager](#managing-temporary-files-with-a-context-manager) · [Selecting Python logging levels](#selecting-python-logging-levels)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Declaring command options with argparse

<!-- entry: declaring-command-options-with-argparse -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node declaring-command-options-with-argparse.mjs
```

**File** · `declaring-command-options-with-argparse.mjs`

```js
// Declaring command options with argparse
const preview = (s) => ({
  title:
    s === 'xml'
      ? 'Usage error · invalid choice'
      : 'Selected format · ' + (s === 'Omitted' ? 'text' : s),
  code: "p.add_argument('--format', choices=['text', 'json'], default='text')",
  trail: [
    s === 'Omitted' ? 'convert' : 'convert --format ' + s,
    'parse_args()',
    s === 'xml' ? 'Stop' : 'Convert',
  ],
  note: 'The parser reports the accepted choices. Run the real script with --help to read its generated options.',
})

const result = preview(
  "Omitted", // Format option · Omitted / json / xml
)
console.log(result)
```

**Apply** · Change the supplied format and inspect whether the program would run. Add named options with argparse, declare choices and parse before starting work. Test both omitted and rejected values.

[Lesson](../guides/lab-tools.md#declaring-command-options-with-argparse) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/declaring-command-options-with-argparse) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/declaring-command-options-with-argparse/SKILL.md) · [↑ Contents](#contents)

## Replacing file extensions with pathlib

<!-- entry: replacing-file-extensions-with-pathlib -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node replacing-file-extensions-with-pathlib.mjs
```

**File** · `replacing-file-extensions-with-pathlib.mjs`

```js
// Replacing file extensions with pathlib
const preview = (name) => {
  const prefix = 'book.v1/art/',
    i = name.lastIndexOf('.'),
    stem = i > 0 ? name.slice(0, i) : name
  return {
    title: stem + '.webp',
    before: prefix + name,
    after: prefix + stem + '.webp',
    code: "Path(source).with_suffix('.webp')",
    note: 'Only the final suffix is replaced. A leading dot on this hidden filename is part of the name.',
  }
}

const result = preview(
  "cover.v2.png", // Source · cover.v2.png / front / .preview
)
console.log(result)
```

**Apply** · Switch source names and see which part of each path changes. Use Path.with_suffix for one extension and inspect suffixes for multi-part formats. Building a new path alone does not rename or convert a file.

[Lesson](../guides/lab-tools.md#replacing-file-extensions-with-pathlib) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/replacing-file-extensions-with-pathlib) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/replacing-file-extensions-with-pathlib/SKILL.md) · [↑ Contents](#contents)

## Parsing quoted CSV fields

<!-- entry: parsing-quoted-csv-fields -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node parsing-quoted-csv-fields.mjs
```

**File** · `parsing-quoted-csv-fields.mjs`

```js
// Parsing quoted CSV fields
const preview = (mode) => {
  const raw = '42,"Sea, Sky",2026',
    a = mode === 'CSV reader' ? ['42', 'Sea, Sky', '2026'] : raw.split(',')
  return {
    title: a.length + ' columns found',
    quote: raw,
    table: [['Position', 'Value'], ...a.map((v, i) => [i + 1, v])],
    code: 'next(csv.reader([row]))',
    note: 'The example compares the two outcomes for one known row. Use the standard parser for embedded quotes and multiline fields.',
  }
}

const result = preview(
  "Split on comma", // Parsing · Split on comma / CSV reader
)
console.log(result)
```

**Apply** · Compare a simple split with CSV-aware parsing and inspect which column contains the year. Use csv.reader or DictReader with the expected dialect and open text files with newline set to an empty string. Validate the number and names of fields.

[Lesson](../guides/lab-tools.md#parsing-quoted-csv-fields) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/parsing-quoted-csv-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/parsing-quoted-csv-fields/SKILL.md) · [↑ Contents](#contents)

## Serialising readable Unicode JSON

<!-- entry: serialising-readable-unicode-json -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node serialising-readable-unicode-json.mjs
```

**File** · `serialising-readable-unicode-json.mjs`

```js
// Serialising readable Unicode JSON
const preview = (ascii) => ({
  title: 'Decoded name · Malmö',
  code: 'json.dumps(city, ensure_ascii=' + (ascii ? 'True' : 'False') + ')',
  before: 'Malmö',
  after: ascii ? '"Malm\\u00f6"' : '"Malmö"',
  note: 'The storage representation changes. A JSON reader reconstructs the same string in this example.',
})

const result = preview(
  true, // ASCII escapes
)
console.log(result)
```

**Apply** · Switch ASCII escaping on and off and compare the file text with the decoded label. Use json.dumps with ensure_ascii set to False for human-readable UTF-8 files. Set the file encoding explicitly and test the round trip.

[Lesson](../guides/lab-tools.md#serialising-readable-unicode-json) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/serialising-readable-unicode-json) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/serialising-readable-unicode-json/SKILL.md) · [↑ Contents](#contents)

## Counting repeated values with Counter

<!-- entry: counting-repeated-values-with-counter -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node counting-repeated-values-with-counter.mjs
```

**File** · `counting-repeated-values-with-counter.mjs`

```js
// Counting repeated values with Counter
const preview = (fold) => {
  const a = ['Coffee', 'Tea', 'tea', 'Coffee', 'tea'],
    counts = {}
  for (const w of a) {
    const k = fold ? w.toLowerCase() : w
    counts[k] = (counts[k] || 0) + 1
  }
  return {
    title: Object.keys(counts).length + ' distinct labels',
    bars: counts,
    code: fold
      ? 'Counter(x.casefold() for x in orders).most_common()'
      : 'Counter(orders).most_common()',
    note: fold
      ? 'The tea spellings now share a count.'
      : 'Coffee and lowercase tea tie at two. The separate capitalised Tea still counts as its own key.',
  }
}

const result = preview(
  false, // Fold case
)
console.log(result)
```

**Apply** · Merge case variants and inspect the leading drink and its count. Normalise values only under an explicit policy, then use collections.Counter and most_common. Define tie ordering when downstream consumers depend on it.

[Lesson](../guides/lab-tools.md#counting-repeated-values-with-counter) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/counting-repeated-values-with-counter) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/counting-repeated-values-with-counter/SKILL.md) · [↑ Contents](#contents)

## Grouping consecutive records with itertools

<!-- entry: grouping-consecutive-records-with-itertools -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node grouping-consecutive-records-with-itertools.mjs
```

**File** · `grouping-consecutive-records-with-itertools.mjs`

```js
// Grouping consecutive records with itertools
const preview = (sort) => {
  const a = ['Blue', 'Blue', 'Red', 'Blue', 'Red']
  if (sort) a.sort()
  const groups = []
  for (const v of a) {
    if (groups.at(-1)?.[0] === v) groups.at(-1)[1]++
    else groups.push([v, 1])
  }
  return {
    title: groups.length + ' consecutive runs',
    tokens: a,
    table: [['Ink', 'Pages'], ...groups],
    code: 'itertools.groupby(' + (sort ? 'sorted(pages)' : 'pages') + ')',
    note: sort
      ? 'Each ink now has one group, at the cost of reordering pages.'
      : 'The stream keeps print order, so a colour can return in a later run.',
  }
}

const result = preview(
  false, // Sort by ink
)
console.log(result)
```

**Apply** · Sort by ink and compare the new group count with the original print runs. Use itertools.groupby on the original stream for consecutive runs or sort by the same key for whole-key groups. Consume each group before advancing the iterator.

[Lesson](../guides/lab-tools.md#grouping-consecutive-records-with-itertools) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grouping-consecutive-records-with-itertools) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grouping-consecutive-records-with-itertools/SKILL.md) · [↑ Contents](#contents)

## Managing temporary files with a context manager

<!-- entry: managing-temporary-files-with-a-context-manager -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node managing-temporary-files-with-a-context-manager.mjs
```

**File** · `managing-temporary-files-with-a-context-manager.mjs`

```js
// Managing temporary files with a context manager
const preview = (stage, save) => {
  const inside = stage === 'Inside block'
  return {
    title: inside ? 'Scratch space available' : save ? 'Final cover retained' : 'No lasting output',
    tree:
      'project/\n' +
      (save ? '└─ cover.png' : '└─ (no export)') +
      (inside ? '\nTemporary directory/\n├─ thumb.png\n└─ cover.png' : ''),
    code: 'with TemporaryDirectory() as folder:\n    build_cover(folder)',
    note: 'The preview models normal context-manager exit. A file handle left open can interfere with cleanup on some platforms.',
  }
}

const result = preview(
  "Inside block", // Stage · Inside block / After block
  true, // Save final copy
)
console.log(result)
```

**Apply** · Leave the temporary scope and choose whether the cover was saved outside it. Use tempfile.TemporaryDirectory as a context manager. Close open files and copy the intended output to a separate destination before leaving the scope.

[Lesson](../guides/lab-tools.md#managing-temporary-files-with-a-context-manager) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/managing-temporary-files-with-a-context-manager) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/managing-temporary-files-with-a-context-manager/SKILL.md) · [↑ Contents](#contents)

## Selecting Python logging levels

<!-- entry: selecting-python-logging-levels -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node selecting-python-logging-levels.mjs
```

**File** · `selecting-python-logging-levels.mjs`

```js
// Selecting Python logging levels
const preview = (l, h) => {
  const levels = ['Debug', 'Info', 'Warning', 'Error'],
    min = Math.max(levels.indexOf(l), levels.indexOf(h))
  return {
    title: 'First visible level · ' + levels[min],
    log: [
      'Debug · Reading column 2',
      'Info · Import began',
      'Warning · Blank line',
      'Error · Required header absent',
    ].slice(min),
    trail: ['Logger ' + l, 'Handler ' + h, 'Console'],
    note: 'This example uses one logger, one handler and no additional filters or propagation. Both thresholds must admit the record.',
  }
}

const result = preview(
  "Debug", // Logger · Debug / Info / Error
  "Info", // Handler · Info / Warning / Error
)
console.log(result)
```

**Apply** · Adjust both thresholds and inspect which sample messages pass through both filters. Set deliberate logger and handler levels and check propagation. Keep routine details at debug or info and reserve higher levels for actionable events.

[Lesson](../guides/lab-tools.md#selecting-python-logging-levels) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/selecting-python-logging-levels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/selecting-python-logging-levels/SKILL.md) · [↑ Contents](#contents)
