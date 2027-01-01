// Unit test design · One independent export per handbook lesson.
export const example1 = (rule) => {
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

export const example2 = (kind, first) => {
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

export const example3 = (s) => {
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

export const example4 = (kind, last) => {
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

export const example5 = (restore, exists) => {
  const start = exists ? 'en' : 'Absent'
  return {
    title: 'Following test sees ' + (restore ? start : 'es'),
    trail: [start, 'During test · es', restore ? start : 'es'],
    code: "monkeypatch.setenv('REPORT_LANG', 'es')",
    note: 'A fixture can undo the test’s temporary environment modification. A program that already cached the value may need a separate reset.',
  }
}

export const example6 = (mode) => {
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

export const example7 = (present, fixed) => ({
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

export const example8 = (mode, later) => {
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
