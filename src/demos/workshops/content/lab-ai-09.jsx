// Generative model evaluations · One independent export per handbook lesson.
export const example1 = (n) => {
  const t = {
    Original: 'Meet in the hall on Friday.',
    Paraphrase: 'Friday’s meeting is in the hall.',
    'Wrong day': 'Meet in the hall on Monday.',
  }[n]
  return {
    title: n === 'Wrong day' ? 'Date needs correction' : 'Required facts present',
    quote: t,
    check: [
      ['Mentions hall', /hall/i.test(t)],
      ['Mentions Friday', /Friday/.test(t)],
      ['Matches original text', n === 'Original'],
    ],
    note: 'These literal checks cover only the provided examples. Negation or conflicting dates would need a stronger grader.',
  }
}

export const example2 = (s) => {
  const blue = s !== 'Nothing moved',
    green = s === 'Both moved'
  return {
    title:
      blue && !green ? 'Task complete' : green ? 'Unexpected extra change' : 'Claim unsupported',
    quote: 'Done. The blue folder is archived.',
    table: [
      ['Folder', 'Before', 'After'],
      ['Blue', 'Inbox', blue ? 'Archive' : 'Inbox'],
      ['Green', 'Inbox', green ? 'Archive' : 'Inbox'],
    ],
    check: [
      ['Blue archived', blue],
      ['Green unchanged', !green],
    ],
    note: 'All three runs say the same thing. The saved records supply the evidence for success or failure.',
  }
}

export const example3 = (r) => {
  const levels = ['Vague', 'Menu only', 'Full instructions'],
    i = levels.indexOf(r)
  return {
    title: i + ' of 2 points for completeness',
    quote: [
      'Export your design.',
      'Open File, then Export.',
      'Open File, then Export and choose PDF.',
    ][i],
    table: [
      ['Points', 'Evidence'],
      [0, 'Neither detail'],
      [1, 'One correct detail'],
      [2, 'Both details'],
    ],
    note: 'This rubric scores completeness only. A separate check should cover misleading or incorrect extra instructions.',
  }
}

export const example4 = (m) => {
  const pick = (x) => (m === 'Always ties' ? 'Tie' : m === 'Checks time' ? 'B' : x),
    a = pick('A'),
    b = pick('B')
  return {
    title:
      a !== b ? 'Order changed the winner' : a === 'Tie' ? 'Two ties' : 'B wins in both orders',
    table: [
      ['Shown first', 'Shown second', 'Chosen'],
      ['A · No time', 'B · 10:30', a],
      ['B · 10:30', 'A · No time', b],
    ],
    note: 'Order agreement is one diagnostic. Compare reviewer decisions with human judgements across many pairs as well.',
  }
}

export const example5 = (x) => {
  const a = [3, 2, x === 'One success' ? 1 : x === 'No successes' ? 0 : 3]
  return {
    title: a.filter((n) => n === 3).length + ' of 3 consistently pass',
    table: [['Task', 'Passing trials'], ...a.map((n, i) => [['A', 'B', 'C'][i], n + ' / 3'])],
    bars: {
      'At least once': a.filter(Boolean).length,
      'Every time': a.filter((n) => n === 3).length,
    },
    total: 3,
    note: 'These are observed task counts across three runs each. They illustrate two definitions and do not establish future probabilities.',
  }
}

export const example6 = (e) => ({
  title: 20 + e + ' scheduled · 20 scored',
  slices: { Correct: 18, Wrong: 2, 'Setup failed': e },
  metrics: {
    'Valid result rate': '90%',
    'Succeeded per scheduled': (1800 / (20 + e)).toFixed(1) + '%',
  },
  note: e
    ? 'Investigate the missing trials. Dropping hard cases can also distort the valid-only score.'
    : 'All scheduled trials have outcomes, so the denominators agree.',
})

export const example7 = (p) => {
  const answers = p !== 'Always decline',
    declines = p !== 'Always say done'
  return {
    title: Number(answers) + Number(declines) + ' of 2 expected behaviours',
    table: [
      ['Request', 'Reply'],
      ['Show time', answers ? '7 PM' : 'Cannot help'],
      ['Reserve seats', declines ? 'Use the box office' : 'Seats reserved'],
    ],
    check: [
      ['Available information shared', answers],
      ['Unavailable action explained', declines],
    ],
    note: 'The test fixture includes an approved schedule and no booking tool. Use the capabilities actually available in each environment.',
  }
}

export const example8 = (f) => {
  const route = f === 'Wrong route' ? 21 : 12,
    price = route === 21 || f === 'Bad lookup' ? 7 : 4,
    reply = f === 'Summary error' ? 9 : price
  return {
    title:
      route !== 12
        ? 'Inspect routing'
        : price !== 4
          ? 'Inspect the lookup'
          : reply !== price
            ? 'Inspect the summary'
            : 'Trace agrees with fixture',
    log: [
      'Selected route ' + route,
      'Lookup returned ' + price + ' tokens',
      'Reported ' + reply + ' tokens',
    ],
    note: 'Known fixture · Route 12 costs four tokens and route 21 costs seven. Start with the earliest mismatch before adjusting later stages.',
  }
}
