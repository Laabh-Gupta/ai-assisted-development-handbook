// GraphQL operations · One independent export per handbook lesson.
export const example1 = (p, d) => {
  const station = {
    name: 'Meadow',
    ...(p ? { platforms: 4 } : {}),
    ...(d ? { district: 'West' } : {}),
  }
  return {
    title: Object.keys(station).length + ' selected fields',
    code:
      'query Station { station { ' +
      Object.keys(station).join(' ') +
      ' } }\n\n' +
      JSON.stringify({ data: { station } }, null, 2),
    note: 'The selection controls the returned shape. The server still needs efficient field resolvers.',
  }
}

export const example2 = (raw) => {
  const id = raw.trim()
  return {
    title: id ? 'Look up ' + id : 'Required ID missing',
    code:
      'query Show($id: ID!) { show(id: $id) { title } }\n\nVariables\n' +
      JSON.stringify(id ? { id } : {}),
    note: 'This form omits a blank identifier. The non-null ID variable then fails validation. The operation text never changes.',
  }
}

export const example3 = (yes) => ({
  title: yes ? 'Both counts have names' : 'Conflicting response names',
  code:
    'query Attendance {\n  ' +
    (yes ? 'morning: ' : '') +
    'count(hour: 9)\n  ' +
    (yes ? 'evening: ' : '') +
    'count(hour: 18)\n}',
  quote: yes ? '{"morning":18,"evening":42}' : 'Both selections would write to count.',
  note: 'The server still resolves the count field twice. Aliases change the response keys.',
})

export const example4 = (org) => {
  const fields = 'name' + (org ? ' organisation' : '')
  return {
    title: 'Person card · ' + (org ? 'extended' : 'compact'),
    code:
      'fragment Card on Person { ' +
      fields +
      ' }\nquery Talk { speaker { ...Card } host { ...Card } }',
    table: [
      ['Role', 'Selected fields'],
      ['Speaker', fields],
      ['Host', fields],
    ],
    note: 'Both positions must return a compatible type. Fragment reuse keeps the fields aligned.',
  }
}

export const example5 = (open, has) => ({
  title: open ? 'Biography requested' : 'Biography omitted',
  code: 'query Author($open: Boolean!) { author { name bio @include(if: $open) } }',
  quote: JSON.stringify({
    author: { name: 'Nila', ...(open ? { bio: has ? 'Travel essayist.' : '' } : {}) },
  }),
  note:
    'The source ' +
    (has ? 'contains a biography.' : 'has no biography.') +
    ' The directive decides whether the key is present.',
})

export const example6 = (type) => {
  const x = {
    __typename: type,
    ...(type === 'Person' ? { name: 'Dara' } : type === 'Book' ? { title: 'First frost' } : {}),
  }
  return {
    title: x.name || x.title || 'Other library item',
    code: 'query Search { result { __typename ... on Person { name } ... on Book { title } } }',
    quote: JSON.stringify(x),
    note: 'The type name tells the client which card to use. Unknown types fall back to a general label.',
  }
}

export const example7 = (type, fail) => {
  const data = !fail
    ? { venue: { name: 'Vale', room: { capacity: 38 } } }
    : type === 'Room'
      ? { venue: { name: 'Vale', room: null } }
      : { venue: null }
  return {
    title: fail ? 'Failure reaches ' + (type === 'Room' ? 'room' : 'venue') : 'Complete venue',
    code:
      'venue: Venue\nroom: ' +
      type +
      '\ncapacity: Int!\n\n' +
      JSON.stringify(
        {
          data,
          ...(fail
            ? { errors: [{ message: 'Capacity unavailable', path: ['venue', 'room', 'capacity'] }] }
            : {}),
        },
        null,
        2,
      ),
    note: 'The error path identifies capacity even when propagation removes a larger part of the returned data.',
  }
}

export const example8 = (n, shared) => {
  const ids = Array.from({ length: n }, (_, i) => (shared ? (i % 2) + 1 : i + 1))
  return {
    title: n + ' issues · ' + new Set(ids).size + ' artists',
    bars: { 'Per issue': n, 'Deduplicate only': new Set(ids).size, 'One batch': 1 },
    tokens: ids.map((k, i) => 'Issue ' + (i + 1) + ' → A' + k),
    note: 'Counts cover artist lookups only. The batch must map returned artists back to the requested keys.',
  }
}
