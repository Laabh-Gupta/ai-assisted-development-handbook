// Classification decisions · One independent export per handbook lesson.
export const example1 = (actual, decision) => {
  const spam = actual === 'Spam',
    flag = decision === 'Flag'
  return {
    title: spam
      ? flag
        ? 'Correct flag'
        : 'Missed spam'
      : flag
        ? 'False alarm'
        : 'Correctly allowed',
    table: [
      ['Actual ↓', 'Flagged', 'Allowed'],
      ['Spam', 2 + Number(spam && flag), 1 + Number(spam && !flag)],
      ['Useful', 1 + Number(!spam && flag), 4 + Number(!spam && !flag)],
    ],
    note: 'Rows are the labels a human confirmed. Columns show the filter’s decisions. The totals include the new comment.',
  }
}

export const example2 = (cut) => {
  const a = [
      [95, true],
      [83, true],
      [73, false],
      [61, true],
      [39, false],
      [20, true],
    ],
    kept = a.filter(([s]) => s >= cut),
    hits = kept.filter(([, b]) => b).length
  return {
    title: hits + ' of 4 birds found',
    tokens: kept.map(([s, b]) => s + ' · ' + (b ? 'Bird' : 'Leaf')),
    bars: { Precision: Math.round((100 * hits) / kept.length), Recall: 25 * hits },
    unit: '%',
    total: 100,
    note:
      'The review list contains ' +
      kept.length +
      ' pictures. Precision uses that list as the denominator. Recall always uses all four birds.',
  }
}

export const example3 = (n) => ({
  title: 100 - n + '% accurate · ' + n + ' missed',
  bars: {
    'Overall accuracy': 100 - n,
    'Intact recall': 100,
    'Damage recall': 0,
    'Balanced accuracy': 50,
  },
  unit: '%',
  total: 100,
  note: 'Balanced accuracy averages the recall of the two classes. Every damaged parcel still needs a better decision.',
})

export const example4 = (t, f) => {
  const p = t / (t + f),
    r = t / 10
  return {
    title: 'F1 · ' + ((200 * t) / (10 + t + f)).toFixed(1) + '%',
    code: '2 × ' + t + ' / (2 × ' + t + ' + ' + f + ' + ' + (10 - t) + ')',
    metrics: {
      Precision: (100 * p).toFixed(1) + '%',
      Recall: (100 * r).toFixed(1) + '%',
      Missed: 10 - t,
    },
    note: 'The formula counts each good tag twice and includes both kinds of error once.',
  }
}

export const example5 = (n) => ({
  title: 'Weighted recall · ' + ((100 * (n + 5)) / (n + 10)).toFixed(1) + '%',
  table: [
    ['Class', 'Correct', 'Recall'],
    ['Books', n + ' / ' + n, '100%'],
    ['Maps', '5 / 10', '50%'],
  ],
  metrics: { 'Macro recall': '75%', 'Map share': (1000 / (n + 10)).toFixed(1) + '%' },
  note: 'A macro average gives one vote to each category. A weighted average gives more influence to the busier one.',
})

export const example6 = (n) => ({
  title:
    n === 80
      ? 'This band agrees'
      : Math.abs(n - 80) + ' points ' + (n < 80 ? 'too high' : 'too low'),
  bars: { Predicted: 80, Observed: n },
  total: 100,
  unit: '%',
  note: 'These are 100 observations in a single band. Review other bands and sampling uncertainty before changing the model.',
})

export const example7 = (min) => {
  const entries = [
      [98, true],
      [92, true],
      [85, false],
      [79, true],
      [65, false],
      [52, true],
    ],
    auto = entries.filter(([n]) => n >= min)
  return {
    title: 6 - auto.length + ' recordings need review',
    slices: { Automatic: auto.length, Review: 6 - auto.length },
    metrics: {
      Coverage: ((100 * auto.length) / 6).toFixed(0) + '%',
      'Errors accepted': auto.filter(([, ok]) => !ok).length,
    },
    note: 'The example uses known answers to count mistakes. A real queue needs a reviewer and a way to record corrections.',
  }
}

export const example8 = (s) => {
  const pairs = [90, s].flatMap((x) => [50, 20].map((y) => [x, y, x === y ? 0.5 : x > y ? 1 : 0]))
  const earned = pairs.reduce((a, p) => a + p[2], 0)
  return {
    title: 'AUC · ' + (earned / 4).toFixed(3),
    table: [['Saved', 'Skipped', 'Credit'], ...pairs],
    note:
      earned +
      ' points across four pairs. A ranking score alone cannot tell you where to set the decision threshold.',
  }
}
