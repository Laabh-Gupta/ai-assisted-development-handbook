// Calendars and time zones · One independent export per handbook lesson.
export const example1 = (month, policy) => {
  const date = month === 'January' ? '2025-01-15' : '2025-07-15',
    hour = policy === 'Fixed UTC-5' || month === 'January' ? 15 : 14,
    instant = new Date(date + 'T' + hour + ':00:00Z')
  return {
    title: month + ' class',
    metrics: {
      UTC: hour + ':00',
      'New York': new Intl.DateTimeFormat('en-GB', {
        timeZone: 'America/New_York',
        hour: '2-digit',
        minute: '2-digit',
      }).format(instant),
    },
    note: 'This fixture uses the 2025 offsets for New York. Resolve future dates with the zone database rather than copying a fixed offset.',
  }
}

export const example2 = (choice) => {
  const early = choice === 'Earlier'
  return {
    title: 'Selected · ' + (early ? '05:30' : '06:30') + ' UTC',
    table: [
      ['Occurrence', 'Local', 'Offset'],
      ['Earlier', '01:30', 'UTC−04'],
      ['Later', '01:30', 'UTC−05'],
    ],
    code: '2025-11-02T01:30:00' + (early ? '-04:00' : '-05:00'),
    note: 'Both descriptions are valid on this date in America/New_York. Store the chosen instant with explicit context.',
  }
}

export const example3 = (hour, policy) => {
  const gap = hour === 2
  return {
    title:
      gap && policy === 'Reject' ? 'Choose another time' : 'Schedule 0' + (gap ? 3 : hour) + ':30',
    trail: ['01:59', 'Clock jumps', '03:00'],
    metrics: { Requested: '0' + hour + ':30', Zone: 'America/New_York' },
    note: gap
      ? 'The local clock skips 02:30. This example makes the chosen gap policy explicit.'
      : 'This time exists and requires no gap adjustment.',
  }
}

export const example4 = (day) => {
  const [a, b] = {
    Spring: ['03-09T05', '03-10T04'],
    Normal: ['06-12T04', '06-13T04'],
    Autumn: ['11-02T04', '11-03T05'],
  }[day].map((t) => new Date('2025-' + t + ':00:00Z'))
  return {
    title: (b - a) / 3600000 + ' hours in this local day',
    table: [
      ['Boundary', 'UTC'],
      ['Include from', a.toISOString()],
      ['Exclude from', b.toISOString()],
    ],
    code: 'recorded_at >= start AND recorded_at < next_start',
    note: 'These UTC instants correspond to local midnight boundaries in New York. One fixed 24-hour window cannot describe all three dates.',
  }
}

export const example5 = (n, closed) => {
  const names = [
      'Sat 5',
      'Sun 6',
      'Mon 7',
      'Tue 8',
      'Wed 9',
      'Thu 10',
      'Fri 11',
      'Sat 12',
      'Sun 13',
      'Mon 14',
    ],
    log = []
  let count = 0
  for (let i = 0; count < n; i++) {
    const open = i % 7 > 1 && !(i === 2 && closed)
    if (open) count++
    log.push(names[i] + (open ? ' · day ' + count : ' · closed'))
  }
  return {
    title: 'Finish ' + names[log.length - 1] + ' June',
    log,
    note: 'Friday is the receipt day. The first following open date counts as workday one.',
  }
}

export const example6 = (time, mode) => {
  const valid = mode === 'Exclusive' ? time < 90000 : time <= 90000
  return {
    title: valid ? 'Draft link available' : 'Draft link expired',
    code: 'now() ' + (mode === 'Exclusive' ? '<' : '<=') + ' 90000',
    metrics: { 'Fake time': time + ' ms', 'Relative to expiry': time - 90000 + ' ms' },
    note: 'The fake clock makes the exact equality case repeatable. The contract decides which comparison is correct.',
  }
}

export const example7 = (shift) => ({
  title: 'Clock correction · ' + shift + ' ms',
  table: [
    ['Measurement', 'Elapsed'],
    ['Wall clock', 350 + shift + ' ms'],
    ['Monotonic', '350 ms'],
  ],
  note: 'The adjustment changes the wall-clock subtraction. The monotonic interval measures the work itself inside this process.',
})

export const example8 = (zone) => ({
  title: 'Reader in ' + zone,
  before: new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: zone }).format(
    new Date('2027-05-15T00:00:00Z'),
  ),
  after: '15 May 2027',
  code: '{"anniversary":"2027-05-15"}',
  note: 'The first value treats a date as a UTC instant. The second keeps the intended calendar date unchanged.',
})
