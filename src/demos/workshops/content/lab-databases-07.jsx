// Working with JSON data · One independent export per handbook lesson.
export const example1 = (mode, key) => {
  const value = { station: 'Hill', temperature: 18 }[key]
  return {
    title: mode + ' extraction · ' + key,
    code: 'SELECT payload ' + (mode === 'JSON' ? '->' : '->>') + " '" + key + "' FROM weather",
    metrics: {
      Value: mode === 'JSON' ? JSON.stringify(value) : String(value),
      'SQL type': mode === 'JSON' ? 'jsonb' : 'text',
    },
    note: 'The source column is jsonb. A visible number can travel as text after extraction.',
  }
}

export const example2 = (mode) => {
  const present = mode !== 'Missing',
    doc = present ? { lens: mode === 'Named' ? 'Macro' : null } : {}
  return {
    title: 'Profile · ' + mode,
    code: JSON.stringify(doc),
    table: [
      ['Expression', 'Result'],
      ["doc ? 'lens'", String(present)],
      [
        "jsonb_typeof(doc -> 'lens')",
        present ? (mode === 'Named' ? 'string' : 'null') : 'SQL NULL',
      ],
      ["doc ->> 'lens'", mode === 'Named' ? 'Macro' : 'SQL NULL'],
    ],
    note: 'Checking presence first keeps the distinction available for later decisions.',
  }
}

export const example3 = (i) => {
  const stops = [{ address: { city: 'Pune' } }, { address: { city: 'Kochi' } }]
  return {
    title: stops[i]?.address.city || 'No stop at index ' + i,
    code: "SELECT plan #>> '{stops," + i + ",address,city}' FROM route",
    trail: ['stops', 'Index ' + i, 'address', 'city'],
    note: 'The array is zero-based and contains only Pune and Kochi. A missing path gives SQL NULL.',
  }
}

export const example4 = (n) => {
  const items = ['Bun', 'Roll', 'Tart', 'Twist'].slice(0, n)
  return {
    title: n + ' expanded rows',
    code: "SELECT pos, item FROM receipt\nCROSS JOIN LATERAL jsonb_array_elements(body->'items') WITH ORDINALITY AS x(item,pos)",
    quote: JSON.stringify({ items }),
    table: [['Position', 'Pastry'], ...items.map((x, i) => [i + 1, x])],
    note: 'Ordinality begins at one, while JSON array indexes start at zero. A cross join has no child row for an empty list.',
  }
}

export const example5 = (size, colour) => {
  const bikes = [
      [
        'Comet',
        [
          ['Green', 'S'],
          ['Blue', 'M'],
        ],
      ],
      ['Nova', [['Green', 'M']]],
    ],
    ok = (v) => v.some(([c, s]) => c === colour && s === size)
  return {
    title: colour + ' · ' + size,
    code: "variants @> '" + JSON.stringify([{ colour, size }]) + "'::jsonb",
    table: [
      ['Frame', 'Variants', 'Same pair'],
      ...bikes.map(([name, v]) => [
        name,
        v.map((x) => x.join(' ')).join(', '),
        ok(v) ? 'Yes' : 'No',
      ]),
    ],
    note: 'Each candidate object contains both requirements. The SQL shows fixed example values. Bind dynamic input.',
  }
}

export const example6 = (size, exists) => {
  const doc = exists ? { theme: { size: 16, contrast: 'high' }, saved: 2 } : { saved: 2 },
    next = exists ? { ...doc, theme: { ...doc.theme, size } } : doc
  return {
    title: exists ? 'Theme size · ' + size : 'Theme object missing',
    before: JSON.stringify(doc),
    after: JSON.stringify(next),
    code: "jsonb_set(prefs, '{theme,size}', to_jsonb(" + size + '), true)',
    note: 'The last argument allows a new final key. Earlier path components must already exist for this operation.',
  }
}

export const example7 = (n) => ({
  title: 'One chapter · ' + n + ' exercises',
  code: "COALESCE(jsonb_agg(jsonb_build_object('id', e.id) ORDER BY e.id) FILTER (WHERE e.id IS NOT NULL), '[]'::jsonb)",
  quote: JSON.stringify({
    chapter: 'Ink',
    exercises: Array.from({ length: n }, (_, i) => ({ id: i + 7 })),
  }),
  note: 'Order the children explicitly and remove the empty row introduced by a left join.',
})

export const example8 = (kind, missing) => {
  const values = ['100', '20', '3'].sort(
    kind === 'Text' ? undefined : (a, b) => Number(a) - Number(b),
  )
  return {
    title: kind + ' ordering',
    tokens: [...values.map((x) => x + 'g'), ...(missing ? ['Unknown'] : [])],
    code:
      "ORDER BY (attributes->>'grams')" + (kind === 'Numeric' ? '::numeric' : '') + ' NULLS LAST',
    note: 'The sample has validated numeric values and an optional missing key. Free-form text would need a validation step before casting.',
  }
}
