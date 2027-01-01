// Background job behaviour · One independent export per handbook lesson.
export const example1 = (id, stage) => ({
  title: 'Operation ' + id + ' · ' + stage,
  code:
    '202 Accepted\nLocation: /operations/' +
    id +
    '\n\nGET /operations/' +
    id +
    '\n' +
    JSON.stringify({
      stage,
      ...(stage === 'Ready'
        ? { result: '/models/' + id }
        : stage === 'Failed'
          ? { reason: 'Invalid dimensions' }
          : {}),
    }),
  note: 'The first response acknowledges the task. The monitor resource reports the outcome separately.',
})

export const example2 = (gap, duration) => {
  const polls = Math.ceil(duration / gap),
    last = polls * gap
  return {
    title: polls + ' status checks',
    metrics: {
      Finished: duration + ' s',
      Observed: last + ' s',
      'Extra wait': last - duration + ' s',
    },
    code: 'Retry-After: ' + gap,
    note: 'Checks start after one interval. This model assumes negligible network time and stops when the completed status is observed.',
  }
}

export const example3 = (time) => {
  const done = Math.min(5, Math.ceil(time / 10)),
    finished = done === 5
  return {
    title: finished
      ? 'Completed before cancellation took effect'
      : 'Cancelled at ' + done * 10 + ' s',
    tokens: Array.from({ length: 5 }, (_, i) => 'Part ' + (i + 1) + (i < done ? ' ✓' : ' skipped')),
    metrics: { Requested: time + ' s', 'Parts complete': done },
    note: 'Each part takes ten seconds. This example lets the last completed part win a race with cancellation.',
  }
}

export const example4 = (n, size) => {
  const committed = n === 120 ? 120 : Math.floor(n / size) * size
  return {
    title: committed === 120 ? 'Already complete' : 'Resume at glyph ' + (committed + 1),
    slices: { Checkpointed: committed, 'Replay safely': n - committed, Unstarted: 120 - n },
    note: 'Only a full committed group or the final completed batch advances the checkpoint. Protect replayed writes from duplication.',
  }
}

export const example5 = (time, claim, writer) => {
  const owner = time < 30 ? 'A' : claim ? 'B' : 'None'
  return {
    title: owner === writer ? 'Write accepted' : 'Stale or absent claim',
    table: [
      ['Worker', 'Claim', 'Status'],
      ['A', '41', owner === 'A' ? 'Current' : 'Expired'],
      ['B', '42', owner === 'B' ? 'Current' : 'Inactive'],
    ],
    metrics: { Writer: writer, Owner: owner },
    note: 'A owns the first 30 seconds. B can acquire the next lease only when A has expired. The store checks ownership at write time.',
  }
}

export const example6 = (mode, n) => {
  const a = Array.from({ length: n }, (_, i) => 'A' + (i + 1)),
    b = ['B1', 'B2'],
    order = mode === 'First in' ? [...a, ...b] : a.flatMap((v, i) => (i < 2 ? [v, b[i]] : [v]))
  return {
    title: 'First B job · slot ' + (1 + order.indexOf('B1')),
    tokens: order,
    note: 'Studio A arrived first. This comparison assumes equal work per job and preserves order within each studio.',
  }
}

export const example7 = (duration, mode) => {
  let free = 0
  const rows = [0, 15, 30, 45].map((t) => {
    if (mode === 'Skip' && t < free) return [t, 'Skipped', '—']
    const start = Math.max(free, t)
    free = start + duration
    return [t, start, free]
  })
  return {
    title: 'Four scheduled refreshes · ' + mode,
    table: [['Due min', 'Start', 'Finish'], ...rows],
    note: 'A run ending exactly at the next start frees the slot. This example uses a single owner for the entire refresh.',
  }
}

export const example8 = (age, life) => {
  const ok = age < life
  return {
    title: ok ? 'Download available' : 'Result expired',
    metrics: {
      Job: 'Completed',
      File: ok ? 'Available' : 'Expired',
      'Hours left': Math.max(0, life - age),
    },
    trail: [
      'Generated',
      'Stored for ' + life + 'h',
      ok ? 'Authorised download' : 'Request new pack',
    ],
    note: 'The job history records a past success. The file follows its own retention policy.',
  }
}
