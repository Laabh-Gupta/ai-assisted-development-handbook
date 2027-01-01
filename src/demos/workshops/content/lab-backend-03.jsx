// Validating request bodies · One independent export per handbook lesson.
export const example1 = (mode) => {
  const exists = mode !== 'Omitted',
    str = ['Blank', 'Present'].includes(mode),
    ok = mode === 'Present'
  return {
    title: ok ? 'Credit accepted' : 'Credit incomplete',
    code: JSON.stringify(exists ? { credit: str ? (ok ? 'Ola' : '') : null } : {}),
    check: [
      ['Key present', exists],
      ['String value', str],
      ['Nonblank credit', ok],
    ],
    note: 'Presence, type and meaningful content are separate decisions. This contract needs all three.',
  }
}

export const example2 = (locker, street) => {
  const matches = Number(locker) + Number(street)
  return {
    title:
      matches === 1 ? 'One route selected' : matches ? 'Ambiguous delivery' : 'Missing destination',
    table: [
      ['Schema', 'Match'],
      ['Locker', locker ? 'Yes' : 'No'],
      ['Street', street ? 'Yes' : 'No'],
    ],
    metrics: { 'Matching branches': matches },
    note: 'oneOf requires exactly one successful branch. An inclusive anyOf would accept both.',
  }
}

export const example3 = (reading, unit) => {
  const value = reading === 'Zero' ? 0 : 18,
    present = reading !== 'Absent'
  return {
    title: present && !unit ? 'Unit required' : 'Dependency satisfied',
    code: JSON.stringify({
      note: 'Harbour',
      ...(present ? { speed: value } : {}),
      ...(unit ? { unit: 'km/h' } : {}),
    }),
    note: 'The condition tests the presence of speed. Testing its truthiness would miss a valid zero.',
  }
}

export const example4 = (field, strict) => {
  const extra = field !== 'nickname',
    reject = extra && strict
  return {
    title: reject ? 'Unknown field · ' + field : 'Update accepted',
    code: JSON.stringify({ [field]: 'Sam', colour: 'teal' }),
    before: 'Lin · navy',
    after: reject ? 'Lin · navy' : (extra ? 'Lin' : 'Sam') + ' · teal',
    note: extra
      ? 'A permissive handler may silently ignore the misspelling. Explicit field mapping is still required.'
      : 'Both supplied names are part of the writable contract.',
  }
}

export const example5 = (choice) => {
  const a = {
      Repeated: ['B', 'C', 'B'],
      Distinct: ['A', 'B', 'C'],
      Empty: [],
      'Too many': ['A', 'B', 'C', 'D'],
    }[choice],
    unique = new Set(a).size === a.length
  return {
    title: a.length >= 1 && a.length <= 3 && unique ? 'Sessions accepted' : 'Check session codes',
    tokens: a.length ? a : ['Empty array'],
    check: [
      ['At least one', a.length >= 1],
      ['No more than three', a.length <= 3],
      ['Each code unique', unique],
    ],
    note: 'This model compares exact codes. Case-insensitive matching would need a documented normalisation step.',
  }
}

export const example6 = (kind, detail) => {
  const need = { Booklet: 'Pages', Poster: 'Dimensions' }[kind]
  return {
    title: !need
      ? 'Unknown print type'
      : detail === need
        ? 'Valid ' + kind.toLowerCase()
        : 'Expected ' + need.toLowerCase(),
    trail: ['Read kind', kind, need ? 'Validate ' + need : 'Reject'],
    code: JSON.stringify({
      kind,
      ...(detail === 'Dimensions' ? { width: 40, height: 60 } : { pages: 24 }),
    }),
    note: 'The kind chooses a branch before its fields are checked. Extra field values cannot change the requested format.',
  }
}

export const example7 = (mode) => {
  const obj = mode === 'Omitted' ? {} : { reminders: mode === 'Zero' ? 0 : 3 }
  return {
    title: 'Reminder preference · ' + mode,
    code: JSON.stringify(obj),
    table: [
      ['Fallback', 'Emails'],
      ['value || 2', obj.reminders || 2],
      ['value ?? 2', obj.reminders ?? 2],
    ],
    note: 'A nullish fallback preserves zero. Decide separately whether an explicit empty value should be rejected.',
  }
}

export const example8 = (row, field) => ({
  title: 'Stop ' + row + ' · enter ' + field,
  code: JSON.stringify({ code: 'required', pointer: '/stops/' + (row - 1) + '/' + field }, null, 2),
  trail: ['stops', 'Index ' + (row - 1), field],
  note: 'The client converts a zero-based index to a readable row label. It can focus that input without parsing the error text.',
})
