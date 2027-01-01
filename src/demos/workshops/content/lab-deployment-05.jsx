// State, time and test data · One independent export per handbook lesson.
export const example1 = (s) => {
  const d = Number(s.slice(4, 6))
  return {
    title: d === 15 ? 'Due today' : d > 15 ? 'Overdue' : 'Due tomorrow',
    code:
      "vi.useFakeTimers()\nvi.setSystemTime(new Date('2027-04-" + d + 'T' + s.slice(7) + ":00Z'))",
    trail: [s + ' UTC', 'Compare calendar day', 'Due Apr 15'],
    note: 'The example uses UTC calendar days. If the library uses local dates, set and test that time zone separately.',
  }
}

export const example2 = (n) => ({
  title: n >= 750 ? 'Tip visible' : 'Tip still hidden',
  bars: { Elapsed: n, Deadline: 750 },
  unit: ' ms',
  metrics: { 'Callback count': Number(n >= 750) },
  code: 'vi.advanceTimersByTime(' + n + ')',
  note: 'The example assumes a single scheduled callback. Use the async timer helpers when the callback also queues promises.',
})

export const example3 = (cancel, t) => ({
  title: (cancel ? 2 : t) + ' total updates',
  log: [
    '1s · Update',
    '2s · Update and close',
    ...(cancel
      ? ['Timer cleared']
      : Array.from({ length: t - 2 }, (_, i) => i + 3 + 's · Unexpected update')),
  ],
  check: [['No calls after close', cancel]],
  note: 'Dispose of the real interval when the view leaves. Clearing it only in the test harness would hide the defect.',
})

export const example4 = (v) => {
  const id = v === 'Wrong chapter' ? 'A' : 'B',
    n = v === 'Duplicate' ? 2 : 1
  return {
    title: v === 'Correct' ? 'One correct bookmark' : 'Inspect the recorded calls',
    log: Array.from({ length: n }, (_, i) => 'Call ' + (i + 1) + ' · save(' + id + ', 42)'),
    check: [
      ['Called exactly once', n === 1],
      ['Expected chapter and time', id === 'B'],
    ],
    code: "expect(save).toHaveBeenCalledWith('B', 42)",
    note: 'Checking arguments and checking call count are separate assertions. One matching call can coexist with an extra write.',
  }
}

export const example5 = (twice, next) => {
  const ok = twice && next === 'Forecast'
  return {
    title: ok ? 'Forecast available' : 'Show temporary failure',
    log: ['Read 1 · rejected', ...(twice ? ['Read 2 · ' + next] : [])],
    code:
      "read.mockRejectedValueOnce(new Error('busy'))" +
      (twice
        ? ok
          ? "\n    .mockResolvedValueOnce({ sky: 'clear' })"
          : "\n    .mockRejectedValueOnce(new Error('busy'))"
        : ''),
    note: 'This sequence models a bounded retry of a read. A second write would require separate safety guarantees.',
  }
}

export const example6 = (method) => ({
  title: method === 'mockClear' ? 'Fake greeting still active' : 'Original greeting active',
  table: [
    ['Property', 'After cleanup'],
    ['Previous calls', 0],
    ['Next greeting', method === 'mockClear' ? 'Test hello' : 'Hello'],
    ['Spy attached', method === 'mockRestore' ? 'No' : 'Yes'],
  ],
  code: 'greetingSpy.' + method + '()',
  note: 'This illustration uses a Vitest spy on an existing object method. A standalone fake function has no original object property to restore.',
})

export const example7 = (choice) => {
  const base = { tags: [] },
    build = () => (choice === 'Shared nested list' ? { ...base } : { tags: [] }),
    a = build(),
    b = build()
  a.tags.push('review')
  return {
    title: b.tags.length ? 'Shared reference leaked' : 'Records are independent',
    code:
      choice === 'Shared nested list'
        ? 'const build = () => ({ ...template })'
        : 'const build = () => ({ tags: [] })',
    table: [
      ['Record', 'Tags'],
      ['A', a.tags.join(', ')],
      ['B', b.tags.join(', ') || 'None'],
    ],
    note: 'Object spread copies top-level references. A nested list needs its own construction when tests mutate it.',
  }
}

export const example8 = (mode) => ({
  title: mode === 'Reuse module' ? 'Week still starts Monday' : 'Week starts Sunday',
  trail: ['Load Monday', 'Set Sunday', mode],
  code:
    mode === 'Factory input'
      ? "makeCalendar({ weekStart: 'Sunday' })"
      : (mode === 'Fresh import' ? 'vi.resetModules()\n' : '') +
        "const calendar = await import('./calendar')",
  note: 'Existing references keep their old value. Resetting the module registry affects subsequent imports and is separate from resetting mock call history.',
})
