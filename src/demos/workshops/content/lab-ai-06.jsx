// Retrieval quality · One independent export per handbook lesson.
export const example1 = (k) => {
  const a = ['Setup', 'Glazing', 'Studio hours', 'Firing', 'Maintenance', 'Classes'].slice(0, k),
    rel = ['Setup', 'Firing', 'Maintenance'],
    n = a.filter((x) => rel.includes(x)).length
  return {
    title: n + ' of 3 relevant pages found',
    list: a.map((x) => x + (rel.includes(x) ? ' · useful' : ' · unrelated')),
    metrics: {
      Precision: Math.round((100 * n) / k) + '%',
      Recall: Math.round((100 * n) / 3) + '%',
    },
    note: 'The relevance labels are fixed for this question. More context helps only when it brings useful evidence.',
  }
}

export const example2 = (p) => ({
  title: 'Reciprocal rank · ' + (p <= 5 ? 1 / p : 0).toFixed(3),
  list: Array.from({ length: 5 }, (_, i) =>
    i + 1 === p
      ? 'Room booking guide ✓'
      : ['Campus map', 'Room photos', 'Team list', 'Cafe menu', 'Visitor pass'][i],
  ),
  note: 'Only the first five positions count in this task. The first answer that works ends the search.',
})

export const example3 = (o) => {
  const hits = o === 'Scattered' ? [1, 3, 5] : o === 'One missing' ? [1, 2] : [1, 2, 3],
    credit = hits.map((r, i) => (i + 1) / r)
  return {
    title: 'Average precision · ' + (credit.reduce((a, b) => a + b, 0) / 3).toFixed(3),
    table: [['Useful rank', 'Precision there'], ...hits.map((r, i) => [r, i + 1 + ' / ' + r])],
    note: 'There are three known useful reports. Any missing report contributes zero to this calculation.',
  }
}

export const example4 = (first) => {
  const grades = { Recipe: 3, Tip: 1, Advert: 0 },
    a =
      first === 'Recipe'
        ? ['Recipe', 'Tip', 'Advert']
        : first === 'Tip'
          ? ['Tip', 'Recipe', 'Advert']
          : ['Advert', 'Tip', 'Recipe'],
    g = a.map((x, i) => grades[x] / Math.log2(i + 2))
  return {
    title: 'nDCG at 3 · ' + (g.reduce((s, x) => s + x, 0) / (3 + 1 / Math.log2(3))).toFixed(3),
    table: [['Result', 'Grade', 'Credit'], ...a.map((x, i) => [x, grades[x], g[i].toFixed(2)])],
    note: 'This example uses linear gains. Keep the gain formula consistent when comparing systems.',
  }
}

export const example5 = (group) => {
  const pool = ['A1', 'A2', 'A3', 'B1', 'C1'],
    kept = pool.filter((x, i) => !group || pool.findIndex((y) => y[0] === x[0]) === i).slice(0, 3)
  return {
    title: new Set(kept.map((x) => x[0])).size + ' distinct sources',
    trail: kept.map((x) => x + ' · ' + { A: 'Leaflet', B: 'Bus times', C: 'Park map' }[x[0]]),
    code: 'Candidates · ' + pool.join('  '),
    note: 'Source diversity increases coverage here. Preserve multiple passages when the answer truly depends on them.',
  }
}

export const example6 = (state) => {
  const yes = 2 + Number(state === 'Relevant'),
    no = 1 + Number(state === 'Irrelevant'),
    unknown = 5 - yes - no
  return {
    title: 'Judged coverage · ' + (5 - unknown) * 20 + '%',
    slices: { Relevant: yes, Irrelevant: no, Unjudged: unknown },
    metrics: {
      'Lowest possible precision': yes * 20 + '%',
      'Highest possible precision': (yes + unknown) * 20 + '%',
    },
    note: 'These are bounds for the current five results. Gathering judgements narrows the uncertainty.',
  }
}

export const example7 = (n, rerank) => {
  const inPool = n >= 7,
    hit = inPool && rerank
  return {
    title: hit ? 'Warranty guide visible' : inPool ? 'Lost at final ranking' : 'Lost at retrieval',
    trail: [
      'Initial rank 7',
      inPool ? 'In ' + n + ' candidates' : 'Outside ' + n + ' candidates',
      hit ? 'Shown at 1' : 'Missing from top 3',
    ],
    check: [
      ['Correct guide retrieved', inPool],
      ['Correct guide displayed', hit],
    ],
    note: 'This ideal reranker moves a retrieved answer to first place. A real one also needs its own evaluation.',
  }
}

export const example8 = (name) => {
  const tasks = ['Hours', 'Directions', 'Access'],
    old = [2, 2, 1],
    next = name === 'Aggressive' ? [4, 3, 0] : [3, 2, 1],
    delta = next.map((x, i) => x - old[i])
  return {
    title: 'Net gain · ' + delta.reduce((s, x) => s + x, 0) + ' hits',
    table: [
      ['Query group', 'Old', 'New', 'Change'],
      ...tasks.map((t, i) => [t, old[i], next[i], delta[i]]),
    ],
    note:
      delta[2] < 0
        ? 'The access group has lost its only hit. Inspect that query before accepting the overall gain.'
        : 'All three groups preserved their earlier hit count or improved in this small test.',
  }
}
