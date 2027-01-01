// Tool-calling workflows · One independent export per handbook lesson.
export const example1 = (q) => ({
  title: q.startsWith('Show')
    ? 'list_slots'
    : q.startsWith('Draft')
      ? 'draft_reservation'
      : 'Ask what the person needs',
  quote: q,
  table: [
    ['Tool', 'Purpose'],
    ['list_slots', 'Read availability'],
    ['draft_reservation', 'Prepare an unsent draft'],
  ],
  note: 'The route is scripted for three example phrases. Clear descriptions help a model choose, while the application still enforces allowed actions.',
})

export const example2 = (x) => {
  const value = x.trim(),
    error = !value
      ? 'Required'
      : !/^\d+$/.test(value)
        ? 'Use whole pixels'
        : Number(value) < 100 || Number(value) > 2000
          ? 'Choose 100–2000 pixels'
          : ''
  return {
    title: error ? 'Return field error' : 'Ready to render',
    code: JSON.stringify(
      error ? { field: 'width', issue: error } : { width: Number(value) },
      null,
      2,
    ),
    check: [
      ['Present', !!value],
      ['Whole pixels', /^\d+$/.test(value)],
      ['Within accepted range', !error],
    ],
    note: 'This form parses a numeric string before validation. The output shows the proposed tool input without performing an export.',
  }
}

export const example3 = (mode, blue) => {
  const calls = [
      ['r7', 'Red', 2],
      ['b4', 'Blue', 9],
    ],
    done = blue ? [calls[1], calls[0]] : calls
  return {
    title: blue && mode === 'Arrival' ? 'Stock assigned to wrong colour' : 'Both lookups match',
    trail: done.map(([id, , v]) => id + ' → ' + v),
    table: [
      ['Call', 'Paint', 'Shown stock'],
      ...calls.map(([id, c], i) => [
        id,
        c,
        (mode === 'Arrival' ? done[i] : done.find((r) => r[0] === id))[2],
      ]),
    ],
    note: 'Each reply carries the ID supplied with the request. Completion order alone has no connection to paint colour.',
  }
}

export const example4 = (m) => {
  const serial = m === 'Sequential'
  return {
    title: (serial ? 350 : 200) + ' ms to complete',
    table: [
      ['Lookup', 'Start ms', 'End ms'],
      ['Station ID', 0, 80],
      ['Timetable', 80, 200],
      ['Weather', serial ? 200 : 0, serial ? 350 : 150],
    ],
    trail: ['City', 'Station ID', 'Timetable'],
    note: 'The first two steps share a required value. Weather needs only the city, so its wait can overlap the other work.',
  }
}

export const example5 = (lang, g) => ({
  title: lang === 'English' ? 'Parcel weight' : 'Poids du colis',
  quote:
    lang === 'English' ? 'The parcel weighs ' + g + ' grams.' : 'Le colis pèse ' + g + ' grammes.',
  code: JSON.stringify({ structuredContent: { mass: g, unit: 'g' } }, null, 2),
  note: 'The next tool can read mass and unit directly. The translated sentence is available to the person using the app.',
})

export const example6 = (approved, day) => ({
  title: approved && day === 'Tuesday' ? 'Ready for authorised dispatch' : 'Review required',
  before: 'Writing club · Monday',
  after: 'Writing club · ' + day,
  check: [
    ['Tuesday proposal confirmed', approved],
    ['Arguments still match Tuesday', day === 'Tuesday'],
  ],
  note: 'This is a dry run. No calendar is connected. The app must enforce permissions and verify the current proposal on the server.',
})

export const example7 = (mode, max) => {
  const pages = mode === 'Normal' ? ['A', 'B', 'C'] : ['A', 'B', 'A'],
    seen = []
  let reason = 'End of results'
  for (const p of pages) {
    if (seen.includes(p)) {
      reason = 'Repeated page ' + p
      break
    }
    if (seen.length === max) {
      reason = 'Call budget reached'
      break
    }
    seen.push(p)
  }
  return {
    title: reason,
    log: seen.map((p, i) => 'Call ' + (i + 1) + ' · page ' + p),
    metrics: { Calls: seen.length, Limit: max },
    note: 'This catalogue is fixed for one search. A tool that intentionally polls for changing data needs a separate bounded policy.',
  }
}

export const example8 = (mode) => {
  const ok = mode === 'Created',
    lost = mode === 'Lost reply'
  return {
    title: ok ? 'Draft confirmed' : lost ? 'Outcome unknown' : 'Request needs correction',
    code: lost
      ? 'No response received'
      : JSON.stringify(
          ok ? { isError: false, draftId: 'D12' } : { isError: true, reason: 'Template missing' },
        ),
    steps: ok
      ? ['Show draft D12']
      : lost
        ? ['Look up the request status', 'Retry only if safe']
        : ['Choose an available template', 'Validate the corrected request'],
    note: 'A received reply can describe a failure. A missing reply cannot establish whether the service completed the work.',
  }
}
