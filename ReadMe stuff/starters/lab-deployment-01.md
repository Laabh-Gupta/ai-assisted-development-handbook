[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# Unit test design

## Contents

[Parameterising boundary tests](#parameterising-boundary-tests) · [Choosing fixture scope for mutable data](#choosing-fixture-scope-for-mutable-data) · [Testing the expected exception precisely](#testing-the-expected-exception-precisely) · [Giving file tests isolated temporary paths](#giving-file-tests-isolated-temporary-paths) · [Restoring environment settings after tests](#restoring-environment-settings-after-tests) · [Asserting command-line output with capture fixtures](#asserting-command-line-output-with-capture-fixtures) · [Distinguishing skipped and expected-failure tests](#distinguishing-skipped-and-expected-failure-tests) · [Checking log records without brittle text snapshots](#checking-log-records-without-brittle-text-snapshots)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Parameterising boundary tests

<!-- entry: parameterising-boundary-tests -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node parameterising-boundary-tests.mjs
```

**File** · `parameterising-boundary-tests.mjs`

```js
// Parameterising boundary tests
const preview = (rule) => {
  const fn = (n) => (rule === 'At least' ? n >= 10 : n > 10)
  return {
    title: fn(10) ? 'Three cases pass' : 'Boundary case fails',
    table: [
      ['People', 'Expected', 'Observed'],
      ...[9, 10, 11].map((n, i) => [n, i ? 'Free' : 'Paid', fn(n) ? 'Free' : 'Paid']),
    ],
    code: "@pytest.mark.parametrize('n, free', [(9, False), (10, True), (11, True)])",
    note: 'The cases define the policy independently of the implementation. Changing the comparison should affect the middle row.',
  }
}

const result = preview(
  "Strictly greater", // Implementation · Strictly greater / At least
)
console.log(result)
```

**Apply** · Switch the implementation from greater-than to greater-than-or-equal and inspect all three cases. Use pytest.mark.parametrize with descriptive case IDs and independently chosen expected results. Keep the assertion shared across rows.

[Lesson](../guides/lab-deployment.md#parameterising-boundary-tests) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/parameterising-boundary-tests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/parameterising-boundary-tests/SKILL.md) · [↑ Contents](#contents)

## Choosing fixture scope for mutable data

<!-- entry: choosing-fixture-scope-for-mutable-data -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-fixture-scope-for-mutable-data.mjs
```

**File** · `choosing-fixture-scope-for-mutable-data.mjs`

```js
// Choosing fixture scope for mutable data
const preview = (kind, first) => {
  const leak = kind === 'Shared' && first
  return {
    title: leak ? 'Reader finds an old note' : 'Reader starts empty',
    log: first
      ? ['Writer · added one', leak ? 'Reader · found one' : 'Reader · found zero']
      : ['Reader · found zero', 'Writer · added one'],
    code:
      '@pytest.fixture(scope="' +
      (kind === 'Shared' ? 'module' : 'function') +
      '")\ndef notes():\n    return []',
    note: 'A different order can hide the problem. Both tests should be able to rely on the same documented starting state.',
  }
}

const result = preview(
  "Shared", // Notebook · Shared / Fresh per test
  true, // Writer runs first
)
console.log(result)
```

**Apply** · Change the fixture scope and run the two imagined tests in the opposite order. Create a function-scoped fixture for mutable state or explicitly reset it between tests. Share only expensive resources whose state is isolated correctly.

[Lesson](../guides/lab-deployment.md#choosing-fixture-scope-for-mutable-data) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-fixture-scope-for-mutable-data) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-fixture-scope-for-mutable-data/SKILL.md) · [↑ Contents](#contents)

## Testing the expected exception precisely

<!-- entry: testing-the-expected-exception-precisely -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node testing-the-expected-exception-precisely.mjs
```

**File** · `testing-the-expected-exception-precisely.mjs`

```js
// Testing the expected exception precisely
const preview = (s) => {
  const type = s !== 'Key error',
    zone = s !== 'Missing date'
  return {
    title: type && zone ? 'Expected error confirmed' : 'Unexpected exception details',
    code: "with pytest.raises(ValueError, match='zone'):\n    parse_ticket(raw)",
    check: [
      ['ValueError raised', type],
      ['Message mentions zone', zone],
    ],
    quote: (type ? 'ValueError' : 'KeyError') + ' · missing ' + (zone ? 'zone' : 'date'),
    note: 'A test that accepted every exception would pass in all three cases, including the unrelated failures.',
  }
}

const result = preview(
  "Missing zone", // Raised · Missing zone / Missing date / Key error
)
console.log(result)
```

**Apply** · Choose an error type or a different message and see which check catches it. Limit pytest.raises to the operation that should fail. Specify the expected exception and match only meaningful stable details.

[Lesson](../guides/lab-deployment.md#testing-the-expected-exception-precisely) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-the-expected-exception-precisely) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-the-expected-exception-precisely/SKILL.md) · [↑ Contents](#contents)

## Giving file tests isolated temporary paths

<!-- entry: giving-file-tests-isolated-temporary-paths -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node giving-file-tests-isolated-temporary-paths.mjs
```

**File** · `giving-file-tests-isolated-temporary-paths.mjs`

```js
// Giving file tests isolated temporary paths
const preview = (kind, last) => {
  const own = kind === 'Per test',
    v = last === 'A' ? 'April' : 'May'
  return {
    title: own ? 'Two independent reports' : 'One report overwritten',
    tree: own ? 'tmp-A/report.txt → April\ntmp-B/report.txt → May' : 'shared/report.txt → ' + v,
    table: [
      ['Test', 'Expected', 'Reads'],
      ['A', 'April', own ? 'April' : v],
      ['B', 'May', own ? 'May' : v],
    ],
    note: 'The relative filename stays the same. The parent directory supplies isolation.',
  }
}

const result = preview(
  "Shared", // Paths · Shared / Per test
  "A", // Last writer · A / B
)
console.log(result)
```

**Apply** · Switch from a shared output folder to one folder per test and change the last writer. Use the tmp_path fixture and pass the directory into the code under test. Read back the actual bytes and avoid assumptions about the system temporary folder.

[Lesson](../guides/lab-deployment.md#giving-file-tests-isolated-temporary-paths) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/giving-file-tests-isolated-temporary-paths) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/giving-file-tests-isolated-temporary-paths/SKILL.md) · [↑ Contents](#contents)

## Restoring environment settings after tests

<!-- entry: restoring-environment-settings-after-tests -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node restoring-environment-settings-after-tests.mjs
```

**File** · `restoring-environment-settings-after-tests.mjs`

```js
// Restoring environment settings after tests
const preview = (restore, exists) => {
  const start = exists ? 'en' : 'Absent'
  return {
    title: 'Following test sees ' + (restore ? start : 'es'),
    trail: [start, 'During test · es', restore ? start : 'es'],
    code: "monkeypatch.setenv('REPORT_LANG', 'es')",
    note: 'A fixture can undo the test’s temporary environment modification. A program that already cached the value may need a separate reset.',
  }
}

const result = preview(
  true, // Restore at teardown
  true, // Initially set
)
console.log(result)
```

**Apply** · Toggle automatic restoration and the initial presence of the setting. Use monkeypatch.setenv or delenv before evaluating the setting. Avoid import-time caching when the test needs to observe a change.

[Lesson](../guides/lab-deployment.md#restoring-environment-settings-after-tests) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/restoring-environment-settings-after-tests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/restoring-environment-settings-after-tests/SKILL.md) · [↑ Contents](#contents)

## Asserting command-line output with capture fixtures

<!-- entry: asserting-command-line-output-with-capture-fixtures -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node asserting-command-line-output-with-capture-fixtures.mjs
```

**File** · `asserting-command-line-output-with-capture-fixtures.mjs`

```js
// Asserting command-line output with capture fixtures
const preview = (mode) => {
  const out = mode === 'Mixed output' ? '12\nDone\n' : mode === 'Correct' ? '12\n' : '',
    err = mode === 'Mixed output' ? '' : 'Done\n'
  return {
    title: mode === 'Correct' ? 'Output contract satisfied' : 'Capture mismatch',
    table: [
      ['Stream', 'Captured text'],
      ['stdout', JSON.stringify(out)],
      ['stderr', JSON.stringify(err)],
    ],
    check: [
      ['Count line only', out === '12\n'],
      ['Diagnostic present', err === 'Done\n'],
    ],
    code: 'captured = capsys.readouterr()',
    note: 'The escaped newline makes the line ending visible. A capture reads output generated up to that point.',
  }
}

const result = preview(
  "Correct", // Behaviour · Correct / Mixed output / Missing count
)
console.log(result)
```

**Apply** · Swap the message destination or omit the number and inspect which expectation fails. Use capsys.readouterr after the call for Python-level output. Assert expected line endings and inspect stderr independently from stdout.

[Lesson](../guides/lab-deployment.md#asserting-command-line-output-with-capture-fixtures) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/asserting-command-line-output-with-capture-fixtures) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/asserting-command-line-output-with-capture-fixtures/SKILL.md) · [↑ Contents](#contents)

## Distinguishing skipped and expected-failure tests

<!-- entry: distinguishing-skipped-and-expected-failure-tests -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distinguishing-skipped-and-expected-failure-tests.mjs
```

**File** · `distinguishing-skipped-and-expected-failure-tests.mjs`

```js
// Distinguishing skipped and expected-failure tests
const preview = (present, fixed) => ({
  title: !present
    ? 'SKIP · no decoder'
    : fixed
      ? 'XPASS strict · suite fails'
      : 'XFAIL · known defect',
  trail: !present
    ? ['Check decoder', 'Skip before execution']
    : ['Decoder ready', 'Run assertion', fixed ? 'Unexpected pass' : 'Expected failure'],
  code: "@pytest.mark.xfail(reason='Portrait issue 41', strict=True)",
  note: 'Remove an outdated marker once the fix is verified. A skipped test offers no evidence about the current assertion.',
})

const result = preview(
  false, // Decoder present
  false, // Portrait defect fixed
)
console.log(result)
```

**Apply** · Enable the decoder, then fix the defect while keeping the strict expectation. Use a conditionally justified skip for unavailable prerequisites and xfail with a reason for a known defect. Use strict mode when an unexpected pass should require review.

[Lesson](../guides/lab-deployment.md#distinguishing-skipped-and-expected-failure-tests) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-skipped-and-expected-failure-tests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-skipped-and-expected-failure-tests/SKILL.md) · [↑ Contents](#contents)

## Checking log records without brittle text snapshots

<!-- entry: checking-log-records-without-brittle-text-snapshots -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node checking-log-records-without-brittle-text-snapshots.mjs
```

**File** · `checking-log-records-without-brittle-text-snapshots.mjs`

```js
// Checking log records without brittle text snapshots
const preview = (mode, later) => {
  const n = mode === 'Twice' ? 2 : 1,
    lvl = mode === 'Info' ? 'INFO' : 'WARNING',
    matches = lvl === 'WARNING' ? n : 0
  return {
    title: matches === 1 ? 'One matching warning' : matches + ' matching warnings',
    log: Array.from(
      { length: n },
      () => (later ? '14:32' : '09:10') + ' ' + lvl + ' Skip empty row',
    ),
    code: "[r for r in caplog.records if r.levelname == 'WARNING' and r.getMessage() == 'Skip empty row']",
    note: 'The test selects stable event details. Time is displayed to the reader but excluded from the matching rule.',
  }
}

const result = preview(
  "Warning", // Emission · Warning / Info / Twice
  false, // Later timestamp
)
console.log(result)
```

**Apply** · Change the emitted level or print the warning twice. Check which condition no longer holds. Capture logs with caplog at the needed level. Check selected record attributes and reset capture between independent phases.

[Lesson](../guides/lab-deployment.md#checking-log-records-without-brittle-text-snapshots) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-log-records-without-brittle-text-snapshots) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-log-records-without-brittle-text-snapshots/SKILL.md) · [↑ Contents](#contents)
