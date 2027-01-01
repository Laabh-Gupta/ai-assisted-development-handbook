// Resilient service design · One independent export per handbook lesson.
export const example1 = (n, reserve) => {
  const used = Math.min(n, reserve ? 6 : 8)
  return {
    title: 8 - used + ' slots available for checkout',
    slices: { Covers: used, 'Free for checkout': 8 - used },
    metrics: { 'Cover requests waiting': n - used },
    note: reserve
      ? 'Six slots can process covers. The other two protect checkout but may sit idle.'
      : 'All eight slots are shared. A burst of slow work can occupy the entire pool.',
  }
}

export const example2 = (n, max) => {
  const now = Math.min(n, 4),
    queued = Math.min(n - now, max),
    no = n - now - queued
  return {
    title: no ? no + ' requests declined' : 'All requests admitted',
    slices: { Running: now, Waiting: queued, Declined: no },
    note: no
      ? 'Return a clear temporary overload response. Retrying immediately would add more demand.'
      : 'A small queue absorbs this burst without an unbounded wait.',
  }
}

export const example3 = (a, b, c) => ({
  title: a * b * c + ' downstream attempts at most',
  bars: { 'After client': a, 'After gateway': a * b, 'After worker': a * b * c },
  metrics: { 'Worker alone': c },
  note: 'The calculation assumes every call fails and each layer exhausts its allowance. Deadlines and cancellation can lower the actual count.',
})

export const example4 = (limit, count) => {
  const waves = Math.ceil(count / limit)
  return {
    title: waves * 80 + ' ms idealised time',
    log: Array.from(
      { length: waves },
      (_, i) => 'Wave ' + (i + 1) + ' · ' + Math.min(limit, count - i * limit) + ' calls',
    ),
    metrics: { 'Peak in flight': Math.min(count, limit) },
    note: 'Each lookup lasts 80 ms with no overhead or variation. Test the chosen limit against actual downstream capacity.',
  }
}

export const example5 = (status, core) => {
  const obj = core
    ? {
        title: 'Ink',
        reviewStatus: status,
        ...(status === 'Unavailable'
          ? {}
          : { reviews: status === 'Empty' ? [] : ['Beautiful maps'] }),
      }
    : { error: 'book_unavailable' }
  return {
    title: core ? '200 · ' + status.toLowerCase() + ' reviews' : '503 · book unavailable',
    code: JSON.stringify(obj, null, 2),
    note: 'Only the review data is optional. Readers should see a retry opportunity for missing reviews and a distinct invitation for an empty list.',
  }
}

export const example6 = (age, live) => ({
  title: live
    ? 'Current programme'
    : age <= 6
      ? 'Saved programme · ' + age + 'h old'
      : 'Programme unavailable',
  check: [
    ['Current feed available', live],
    ['Saved copy within six hours', age <= 6],
  ],
  note: 'This example concerns public programme text. A ticket purchase would require a fresh server decision.',
})

export const example7 = (n, p) => {
  const all = 100 * (p / 100) ** n
  return {
    title: all.toFixed(2) + '% complete under this model',
    bars: { 'One service': p, 'All required': +all.toFixed(2) },
    unit: '%',
    total: 100,
    code: 'P(all) = (' + p + '/100)^' + n,
    note: 'The estimate assumes statistically independent outcomes and equal rates. Shared incidents can make the formula misleading.',
  }
}

export const example8 = (a, b, d) => {
  const launch = a > d,
    t = launch ? Math.min(a, d + b) : a
  return {
    title: 'First usable result · ' + t + ' ms',
    metrics: { Calls: launch ? 2 : 1, 'Time saved': a - t + ' ms' },
    log: [
      '0 ms · primary started',
      ...(launch ? [d + ' ms · backup started'] : []),
      t + ' ms · ' + (t === a ? 'primary' : 'backup') + ' wins',
    ],
    note: 'The two replicas return equivalent data in this model. Stop or cancel the losing read where possible.',
  }
}
