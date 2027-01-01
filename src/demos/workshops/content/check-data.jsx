// Interactive checks for DATA rules. All data is local.
export const example1 = (atomic, fail) => {
  const stock = fail && atomic ? 10 : 9,
    job = fail ? 0 : 1
  return {
    title: fail
      ? atomic
        ? 'Both writes rolled back'
        : 'One lens unaccounted for'
      : 'Work order committed',
    slices: { Stock: stock, Assigned: job, Unaccounted: 10 - stock - job },
    log: [
      'Start with ten',
      'Remove one from shelf',
      fail ? 'Assignment failed' : 'Attach lens to order',
      fail && atomic ? 'Restore shelf count' : 'Keep final count',
    ],
    note: 'Stock plus assigned should always equal ten. Here the total is ' + (stock + job) + '.',
  }
}

export const example2 = (same, unique) => {
  const conflict = same && unique
  return {
    title: conflict
      ? 'Second claim conflicts'
      : same
        ? 'Duplicate reservation'
        : 'Both lockers reserved',
    table: [
      ['Claim', 'Key', 'Result'],
      ['A', 'West / 12', 'Created'],
      ['B', (same ? 'West' : 'East') + ' / 12', conflict ? 'Conflict' : 'Created'],
    ],
    code: 'UNIQUE (building_id, locker_number)',
    note: 'Both callers checked before either write. The storage rule makes the final decision.',
  }
}

export const example3 = (live, draft) => {
  const same = live === draft
  return {
    title: same ? '200 · saved' : '412 · precondition failed',
    code: 'If-Match: "rev-' + draft + '"',
    metrics: { 'Server revision': live, 'After request': same ? live + 1 : live },
    note: same
      ? 'The atomic comparison matched. The update advances one revision.'
      : 'The server version stays intact. Reload the current copy and offer a merge.',
  }
}

export const example4 = (pct, old, closed) => ({
  title: pct === 100 && !old && closed ? 'Ready for removal review' : 'Keep the old field',
  check: [
    ['All rows migrated', pct === 100],
    ['Old readers retired', !old],
    ['Rollback window closed', closed],
  ],
  trail: ['Add', 'Write both', 'Backfill ' + pct + '%', 'Switch', 'Retire'],
  note: 'A complete backfill alone cannot prove old clients have stopped reading the old field.',
})

export const example5 = (kind) => {
  const ids = kind === 'Duplicate' ? ['A', 'B', 'B', 'D'] : ['A', 'B', 'C', 'D'],
    quantity = kind === 'Wrong total' ? 21 : 20
  return {
    title: kind === 'Clean' ? 'Batch passes' : 'Hold for review',
    tokens: ids,
    table: [
      ['Measure', 'Expected', 'Imported'],
      ['Rows', 4, ids.length],
      ['Unique editions', 4, new Set(ids).size],
      ['Copies', 20, quantity],
    ],
    note:
      kind === 'Duplicate'
        ? 'Edition C is missing and B appears twice. Count alone would miss this.'
        : 'The edition set and the total number of copies are checked separately.',
  }
}

export const example6 = (zone) => {
  const event = new Date('2027-04-02T00:30:00Z')
  return {
    title: 'One instant in ' + zone,
    metrics: {
      UTC: event.toISOString(),
      Displayed: new Intl.DateTimeFormat('en-GB', {
        timeZone: zone,
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(event),
      'Epoch seconds': event.getTime() / 1000,
    },
    note: 'The display date can move across midnight. The epoch seconds stay identical.',
  }
}

export const example7 = (n, k) => {
  const base = Math.floor(n / k),
    extra = n % k,
    rows = Array.from({ length: k }, (_, i) => ['Department ' + (i + 1), base + Number(i < extra)])
  return {
    title: extra + (extra === 1 ? ' remainder unit distributed' : ' remainder units distributed'),
    slices: rows,
    metrics: { Input: n, Allocated: rows.reduce((sum, r) => sum + r[1], 0) },
    note: 'This sample gives one extra unit to the first few departments in a stable order. Choose the appropriate policy for your project.',
  }
}

export const example8 = (days, held) => {
  const rows = [
      ['A', 5, false],
      ['B', 14, false],
      ['C', 31, held],
    ],
    eligible = rows.filter(([, age, hold]) => !hold && age >= days)
  return {
    title: 'Dry run · ' + eligible.length + ' eligible',
    table: [
      ['Report', 'Age', 'Decision'],
      ...rows.map(([id, age, hold]) => [
        id,
        age + ' days',
        hold ? 'Hold' : age >= days ? 'Review expiry' : 'Keep',
      ]),
    ],
    note: 'No files are changed. A hold takes priority over the sample ' + days + ' day threshold.',
  }
}
