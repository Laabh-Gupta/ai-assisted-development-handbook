// HTTP cache decisions · One independent export per handbook lesson.
export const example1 = (prior, local) => {
  const age = prior + local
  return {
    title: age < 120 ? 120 - age + ' seconds fresh' : 'Freshness expired',
    bars: { 'Current age': age, Lifetime: 120 },
    unit: ' s',
    code: 'Age: ' + prior + '\nCache-Control: max-age=120',
    note:
      'The simplified age is ' +
      prior +
      ' + ' +
      local +
      ' seconds. Real caches also account for dates and transfer delays.',
  }
}

export const example2 = (rev, saved) => {
  const same = saved === 'Yes' && rev === 4
  return {
    title: same ? '304 Not Modified' : '200 OK',
    code: (saved === 'Yes' ? 'If-None-Match: "menu-4"\n' : '') + 'ETag: "menu-' + rev + '"',
    metrics: { 'New body': same ? '0 B' : '12 KiB' },
    note: same
      ? 'Use the saved menu body with refreshed metadata.'
      : 'The current menu and its validator travel together.',
  }
}

export const example3 = (vary, lang) => {
  const hit = !vary || lang === 'en',
    shown = hit ? 'en' : lang
  return {
    title: shown === lang ? 'Correct translation' : 'Wrong language reused',
    table: [
      ['Read', 'Language', 'Result'],
      ['First', 'en', 'Welcome'],
      ['Next', lang, shown === 'en' ? 'Welcome' : 'Bienvenue'],
    ],
    code: vary ? 'Vary: Accept-Language' : 'Same cache key for all languages',
    note: hit
      ? 'The cache reuses its first variant.'
      : 'A new language needs its own stored representation.',
  }
}

export const example4 = (t, ttl) => ({
  title: 'Response age · ' + t + ' s',
  code: 'Cache-Control: public, max-age=30, s-maxage=' + ttl,
  table: [
    ['Cache', 'Limit', 'Status'],
    ['Browser', '30s', t < 30 ? 'Fresh' : 'Stale'],
    ['Shared', ttl + 's', t < ttl ? 'Fresh' : 'Stale'],
  ],
  note: 'A stale browser copy may be checked against an intermediary that still has a fresh shared response.',
})

export const example5 = (rule, changed) => {
  const store = rule === 'no-cache'
  return {
    title: 'Cache-Control: ' + rule,
    trail: [
      store ? 'Save with validator' : 'Do not store',
      store ? 'Revalidate on return' : 'New request',
      store && !changed ? '304 · reuse' : '200 · receive body',
    ],
    note: store
      ? 'The stored version needs confirmation before every reuse.'
      : 'The reader starts the next visit without a reusable stored response from this exchange.',
  }
}

export const example6 = (age, up) => ({
  title:
    age < 60 ? 'Use fresh chart' : up ? 'Revalidate before reuse' : '504 · validation unavailable',
  code: 'Cache-Control: max-age=60, must-revalidate',
  metrics: { Age: age + ' seconds', Origin: up ? 'Reachable' : 'Unavailable' },
  note: 'The example keeps the stored chart but cannot reuse it after expiry until validation succeeds.',
})

export const example7 = (clear, commit) => {
  const n = commit ? 4 : 3,
    d = commit && clear ? 4 : 3
  return {
    title: n === d ? 'Counts agree' : 'Summary is stale',
    table: [
      ['Application key', 'Displayed books'],
      ['shelf/7', n],
      ['dashboard/total', d],
    ],
    log: commit
      ? ['Commit book', 'Expire shelf', clear ? 'Expire dashboard' : 'Dashboard untouched']
      : ['Write failed', 'No invalidation'],
    note: 'HTTP caching cannot infer every application dependency between unrelated URLs. Keep the summary dependency explicit.',
  }
}

export const example8 = (n, group, join) => {
  const keys = group === 'One' ? 1 : 2,
    calls = join ? keys : n
  return {
    title: calls + (calls === 1 ? ' origin call' : ' origin calls'),
    bars: { Readers: n, 'Origin requests': calls, 'Waiting on a peer': n - calls },
    note:
      'All readers arrive before any refill completes. This model shares work in one cache instance across ' +
      keys +
      ' distinct keys.',
  }
}
