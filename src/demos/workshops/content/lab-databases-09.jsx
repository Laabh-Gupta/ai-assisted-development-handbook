// Data cleaning and reshaping · One independent export per handbook lesson.
export const example1 = (kind) => {
  const raw = ['007', '7', '012'],
    ids = raw.map((x) => (kind === 'Text' ? x : String(Number(x))))
  return {
    title: new Set(ids).size + ' distinct branches after import',
    table: [['Raw', 'Imported'], ...raw.map((x, i) => [x, ids[i]])],
    code: 'pd.read_csv("branches.csv", dtype={"store_id": "string"})',
    note: 'Choose the identifier type while reading the original file. Once the zeroes are lost, guessing their width can be unsafe.',
  }
}

export const example2 = (policy) => {
  const custom = policy === 'Explicit markers',
    values = ['NA', 'EU', '-', '']
  return {
    title: custom ? 'Region code retained' : 'NA interpreted as missing',
    table: [
      ['Source', 'Read as'],
      ...values.map((v) => [
        v || '(blank)',
        !v || (custom ? v === '-' : v === 'NA') ? 'Missing' : v,
      ]),
    ],
    code: 'pd.read_csv("areas.csv", keep_default_na=False, na_values={"region": ["-", ""]})',
    note: 'The sample policy applies to one known supplier. Verify the meaning of special markers for each incoming column.',
  }
}

export const example3 = (mode, first) => {
  const rows = first
      ? [
          [3, 14],
          [2, 12],
        ]
      : [
          [2, 12],
          [3, 14],
        ],
    winner = mode === 'Last arrival' ? rows[1] : rows.find((r) => r[0] === 3)
  return {
    title: 'Kept revision ' + winner[0] + ' · ' + winner[1] + ' credits',
    table: [['Version', 'Price'], ...rows],
    code: 'df.sort_values(["revision", "row_id"]).drop_duplicates("sku", keep="last")',
    note: 'The authoritative revision is 3. File order is an unreliable proxy for the time of a change.',
  }
}

export const example4 = (copies, n) => ({
  title: copies === 1 ? 'Many-to-one check passes' : 'Duplicate venue key',
  bars: { Orders: n, 'Unchecked merge rows': n * copies },
  metrics: { 'Original total': 10 * n, 'Unchecked total': 10 * n * copies },
  code: 'orders.merge(venues, on="venue_id", validate="many_to_one")',
  note: 'Each order is worth ten credits. A validation error should stop this report before the inflated result is used.',
})

export const example5 = (n) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr'].slice(0, n),
    rows = months.flatMap((m, i) => [
      ['Asha', m, 8 + i],
      ['Bela', m, 14 - i],
    ])
  return {
    title: rows.length + ' monthly measurements',
    code: 'df.melt(id_vars="grower", var_name="month", value_name="crates")',
    table: [['Grower', 'Month', 'Crates'], ...rows],
    note: 'Each month label becomes a value and each original delivery remains associated with one grower.',
  }
}

export const example6 = (fn, second) => ({
  title: 'Till report · ' + fn,
  table: [
    ['Till', 'Mon', 'Tue'],
    ['North', fn === 'sum' ? 10 + second : (10 + second) / 2, 8],
  ],
  tokens: ['Mon · 10', 'Mon · ' + second, 'Tue · 8'],
  code: 'df.pivot_table(index="till", columns="day", values="sales", aggfunc="' + fn + '")',
  note: 'The business question determines whether shifts add together or contribute to an average.',
})

export const example7 = (limit, group) => {
  let last,
    age = 0
  const rows = [
    ['A', 70],
    ['A', null],
    ['A', null],
    ['B', null],
    ['B', 42],
  ].map(([id, x], i) => {
    if (group && i === 3) {
      last = null
      age = 0
    }
    if (x !== null) {
      last = x
      age = 0
    } else age++
    return [id, x ?? '—', age <= limit ? (last ?? '—') : '—']
  })
  return {
    title: group ? 'Isolated panel histories' : 'One shared history',
    table: [['Panel', 'Seen', 'Filled'], ...rows],
    code: 'df.groupby("panel")["brightness"].ffill(limit=' + limit + ')',
    note: 'Rows are already time ordered. A limit counts consecutive missing rows. It does not measure elapsed minutes for irregular input.',
  }
}

export const example8 = (item) => {
  const rows = ['4', '12', item === 'Blank' ? '' : item].map((x) => [
    x || '(blank)',
    x === '' ? 'Missing' : Number.isFinite(Number(x)) ? Number(x) : 'Review',
  ])
  return {
    title: rows.filter((r) => r[1] === 'Review').length + ' entries to review',
    table: [['Source', 'Parsed'], ...rows],
    code: 'parsed = pd.to_numeric(raw, errors="coerce")\ninvalid = raw.notna() & raw.ne("") & parsed.isna()',
    note: 'Conversion creates a missing value for invalid text. Comparing to the original separates a typo from a genuine blank.',
  }
}
