// Collection APIs · One independent export per handbook lesson.
export const example1 = (tie, reverse) => {
  const rows = [
    ['C', 70],
    ['A', 70],
    ['B', 70],
    ['D', 81],
  ]
  if (reverse) rows.reverse()
  rows.sort((a, b) => b[1] - a[1] || (tie ? a[0].localeCompare(b[0]) : 0))
  return {
    title: 'Order · ' + rows.map((x) => x[0]).join(' → '),
    table: [['Player', 'Points'], ...rows],
    code: 'ORDER BY points DESC' + (tie ? ', player_id ASC' : ''),
    note: 'The identifier breaks display ties consistently. Equal scores can still share a competition rank.',
  }
}

export const example2 = (n) => {
  const all = Array.from({ length: 8 + n }, (_, i) => 8 + n - i)
  return {
    title: n + ' new issues above page one',
    table: [
      ['Method', 'Issue numbers'],
      ['Already seen', '8, 7, 6'],
      ['Skip first 3', all.slice(3, 6).join(', ')],
      [
        'After ID 6',
        all
          .filter((x) => x < 6)
          .slice(0, 3)
          .join(', '),
      ],
    ],
    note: 'The boundary uses the last issue number already seen. Newer issues land before that boundary.',
  }
}

export const example3 = (medium, sort) => {
  const ok = medium === 'Oils' && sort === 'Title'
  return {
    title: ok ? 'Continue from saved position' : 'Restart the collection',
    table: [
      ['Request', 'Medium', 'Order'],
      ['Token context', 'Oils', 'Title'],
      ['Now', medium, sort],
    ],
    note: 'This shows the server’s associated context. The browser treats the continuation itself as an opaque value.',
  }
}

export const example4 = (size, n) => {
  const bad = size < 0,
    limit = bad ? 0 : Math.min(size || 10, 25),
    count = Math.min(limit, n)
  return {
    title: bad ? 'Invalid page size' : count + ' studios returned',
    metrics: {
      Requested: size,
      Applied: bad ? 'Rejected' : limit,
      Continuation: !bad && count < n ? 'Yes' : 'No',
    },
    note: 'Default 10, maximum 25. Actual results may be fewer if the collection ends.',
  }
}

export const example5 = (mode, veg) => {
  const tags = veg ? ['quick', 'veggie'] : ['quick'],
    items = [
      ['Soup', 'quick', 'veggie'],
      ['Stew', 'veggie'],
      ['Toast', 'quick'],
    ],
    hits = items.filter((row) =>
      mode === 'Any' ? tags.some((t) => row.includes(t)) : tags.every((t) => row.includes(t)),
    )
  return {
    title: hits.length + ' recipe matches',
    code: 'GET /recipes?' + tags.map((t) => 'tag=' + t).join('&') + '&mode=' + mode.toLowerCase(),
    list: hits.map((r) => r[0] + ' · ' + r.slice(1).join(' + ')),
    note: 'Every selected tag travels as a separate parameter. The server keeps the collection of values intact.',
  }
}

export const example6 = (times, summary) => {
  const obj = {
    id: 'c18',
    name: 'Willow',
    ...(times ? { hours: '08–16' } : {}),
    ...(summary ? { summary: 'Small courtyard, six tables and takeaway service.' } : {}),
  }
  return {
    title: Object.keys(obj).length + ' selected fields',
    code:
      'GET /cafes/c18?fields=' + Object.keys(obj).join(',') + '\n' + JSON.stringify(obj, null, 2),
    metrics: { 'Summary builds': Number(summary) },
    note: 'A field mask controls representation size. Access policy still determines which fields may be requested.',
  }
}

export const example7 = (mode) => {
  const by = { A: 'Azure', B: 'Brick', C: 'Coral' },
    ids = { Missing: ['C', 'Z', 'A'], Repeated: ['A', 'C', 'A'], Reversed: ['C', 'B', 'A'] }[mode]
  return {
    title: 'Request · ' + ids.join(' / '),
    tokens: Object.keys(by)
      .filter((k) => ids.includes(k))
      .map((k) => 'Store · ' + k),
    table: [
      ['Position', 'Code', 'Result'],
      ...ids.map((k, i) => [i + 1, k, by[k] || 'Unavailable']),
    ],
    note: 'Returning one outcome per requested position is part of this batch contract. The storage order can differ.',
  }
}

export const example8 = (mode) => {
  const results = [
    'Saved',
    mode === 'Complete' ? 'Saved' : 'Busy',
    mode === 'Mixed' ? 'Missing label' : 'Saved',
  ]
  return {
    title: results.filter((x) => x === 'Saved').length + ' of 3 saved',
    table: [
      ['Shelf', 'Result', 'Next action'],
      ...results.map((x, i) => [
        'S' + (8 + i),
        x,
        x === 'Busy' ? 'Retry later' : x === 'Saved' ? 'None' : 'Edit label',
      ]),
    ],
    note: 'This contract allows independent success. A single transaction would need a different failure response.',
  }
}
