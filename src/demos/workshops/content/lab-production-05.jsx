// Responding to an outage · One independent export per handbook lesson.
export const example1 = (n, u) => ({
  title: u + (u === 1 ? ' affected attendee' : ' affected attendees'),
  bars: { People: u, 'Failed attempts': (n + 1) * u },
  code: u + ' × (1 initial + ' + n + ' retries)',
  note: 'Everyone in this synthetic group retries equally. When only request counts are available, report attempts and make the uncertainty about people explicit.',
})

export const example2 = (feature, backup) => ({
  title:
    feature === 'Registration'
      ? backup
        ? 'Coordinate with event support'
        : 'Start immediate coordination'
      : 'Route to the feature team',
  table: [
    ['Signal', 'Observation'],
    ['Affected task', feature],
    ['Alternative', backup ? 'Confirmed' : 'Unavailable'],
    ['Timing', 'Event in progress'],
  ],
  note: 'This fictional club uses registration as its core journey. Adapt the decision to your own impact, support coverage and escalation agreement.',
})

export const example3 = (v) => ({
  title:
    v === 'Not checked'
      ? 'Cause unconfirmed'
      : v === 'Both versions'
        ? 'Check shared dependencies'
        : 'Investigate version differences',
  log: ['10:00 · Release starts', '10:07 · Save latency rises', '10:12 · ' + v],
  quote: 'Hypothesis · The new editor slowed saves.',
  note:
    v === 'Only new version'
      ? 'This pattern supports the hypothesis. Check whether both groups received comparable traffic before claiming causation.'
      : 'The timeline alone cannot establish the cause. Keep alternative explanations open.',
})

export const example4 = (action, undo) => {
  const narrow = action === 'Pause recommendations'
  return {
    title: !undo
      ? 'Define recovery first'
      : narrow
        ? 'Review the narrower option'
        : 'Review wider customer impact',
    check: [
      ['Core catalogue remains available', narrow],
      ['Undo steps identified', undo],
    ],
    steps: [
      action,
      'Observe catalogue success and response time',
      'Reassess at the agreed checkpoint',
    ],
    note: 'The panel compares a fictional decision. It changes no service. A real action needs an authorised owner and a monitored recovery plan.',
  }
}

export const example5 = (label) => {
  const delta = Number(label.at(-1)),
    action = 750 - delta * 60,
    alert = 620,
    fmt = (n) => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0')
  return {
    title: Math.abs(action - alert) + ' min ' + (action >= alert ? 'after' : 'before') + ' alert',
    log: [
      [alert, 'Alert'],
      [action, 'Reported action'],
    ]
      .sort((a, b) => a[0] - b[0])
      .map(([t, k]) => fmt(t) + ' UTC · ' + k),
    code: '12:30 ' + label + ' → ' + fmt(action) + ' UTC',
    note: 'The example uses a single calendar day and explicit offsets. In real logs keep the date as well to handle midnight correctly.',
  }
}

export const example6 = (p, t) => ({
  title: 'Draft update · 14:00 UTC',
  quote:
    (p === 'Investigating'
      ? 'Photo exports are delayed. We are checking the processing queue.'
      : 'Exports are completing again. We are checking that older requests also finish.') +
    ' You can still view saved photos. We will update you by 14:' +
    String(t).padStart(2, '0') +
    ' UTC.',
  metrics: { Phase: p, 'Next check': '14:' + t + ' UTC' },
  note: 'This fictional message is a local draft. The time is a commitment to communicate again, separate from any estimate of repair.',
})

export const example7 = (n) => {
  const rate = 2000 / n
  return {
    title:
      rate < 10
        ? 'Lower observed error rate'
        : rate === 10
          ? 'Failure rate unchanged'
          : 'Higher observed error rate',
    table: [
      ['Window', 'Errors', 'Attempts', 'Rate'],
      ['Before', 40, 400, '10%'],
      ['After', 20, n, rate.toFixed(1) + '%'],
    ],
    bars: { Before: 10, After: Number(rate.toFixed(2)) },
    unit: '%',
    note: 'These are comparable-duration intervals. Check user mix, sample size and other changes before assigning credit to the mitigation.',
  }
}

export const example8 = (owner, evidence) => ({
  title: !owner
    ? 'Assign responsibility'
    : evidence === 'Replay passed'
      ? 'Ready for closure review'
      : 'Verification outstanding',
  quote: 'Detect a stalled export queue in the rehearsal and route the alert to the duty team.',
  check: [
    ['Owner assigned', owner],
    ['Change recorded', evidence !== 'Idea'],
    ['Controlled replay reached duty team', evidence === 'Replay passed'],
  ],
  metrics: { Owner: owner ? 'Export team' : 'Unassigned', Review: 'Next service review' },
  note: 'The verification step should leave a traceable result. Release completion and proof that the action works are separate milestones.',
})
