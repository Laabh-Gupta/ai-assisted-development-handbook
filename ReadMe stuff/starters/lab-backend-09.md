[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# Calendars and time zones

## Contents

[Scheduling with a named time zone](#scheduling-with-a-named-time-zone) · [Ambiguous times during the autumn clock change](#ambiguous-times-during-the-autumn-clock-change) · [Nonexistent times during the spring clock change](#nonexistent-times-during-the-spring-clock-change) · [Querying one local calendar day](#querying-one-local-calendar-day) · [Business days with a holiday calendar](#business-days-with-a-holiday-calendar) · [Testing time-dependent behaviour with a fake clock](#testing-time-dependent-behaviour-with-a-fake-clock) · [Measuring elapsed time with a monotonic clock](#measuring-elapsed-time-with-a-monotonic-clock) · [Calendar dates without time zone drift](#calendar-dates-without-time-zone-drift)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Scheduling with a named time zone

<!-- entry: scheduling-with-a-named-time-zone -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node scheduling-with-a-named-time-zone.mjs
```

**File** · `scheduling-with-a-named-time-zone.mjs`

```js
// Scheduling with a named time zone
const preview = (month, policy) => {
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

const result = preview(
  "January", // Month · January / July
  "Named zone", // Schedule · Named zone / Fixed UTC-5
)
console.log(result)
```

**Apply** · Compare winter and summer and switch between a fixed offset and a named-zone rule. Store the wall time, calendar rule and regional zone together. Resolve each occurrence for its own date with an up-to-date time-zone library.

[Lesson](../guides/lab-backend.md#scheduling-with-a-named-time-zone) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scheduling-with-a-named-time-zone) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scheduling-with-a-named-time-zone/SKILL.md) · [↑ Contents](#contents)

## Ambiguous times during the autumn clock change

<!-- entry: ambiguous-times-during-the-autumn-clock-change -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node ambiguous-times-during-the-autumn-clock-change.mjs
```

**File** · `ambiguous-times-during-the-autumn-clock-change.mjs`

```js
// Ambiguous times during the autumn clock change
const preview = (choice) => {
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

const result = preview(
  "Earlier", // Occurrence · Earlier / Later
)
console.log(result)
```

**Apply** · Choose the earlier occurrence and then the later one. Compare the UTC result. Detect repeated local times using the zone library. Require or document an earlier or later occurrence policy and record the chosen instant.

[Lesson](../guides/lab-backend.md#ambiguous-times-during-the-autumn-clock-change) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ambiguous-times-during-the-autumn-clock-change) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ambiguous-times-during-the-autumn-clock-change/SKILL.md) · [↑ Contents](#contents)

## Nonexistent times during the spring clock change

<!-- entry: nonexistent-times-during-the-spring-clock-change -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node nonexistent-times-during-the-spring-clock-change.mjs
```

**File** · `nonexistent-times-during-the-spring-clock-change.mjs`

```js
// Nonexistent times during the spring clock change
const preview = (hour, policy) => {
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

const result = preview(
  2, // Hour · 1–3
  "Reject", // Policy · Reject / Shift by gap
)
console.log(result)
```

**Apply** · Select an hour around the jump and compare rejecting the gap with shifting by one hour. Check possible instants or round-trip through the named zone. Reject a gap or apply an agreed shift policy and display the effective result.

[Lesson](../guides/lab-backend.md#nonexistent-times-during-the-spring-clock-change) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nonexistent-times-during-the-spring-clock-change) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nonexistent-times-during-the-spring-clock-change/SKILL.md) · [↑ Contents](#contents)

## Querying one local calendar day

<!-- entry: querying-one-local-calendar-day -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node querying-one-local-calendar-day.mjs
```

**File** · `querying-one-local-calendar-day.mjs`

```js
// Querying one local calendar day
const preview = (day) => {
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

const result = preview(
  "Spring", // Day · Spring / Normal / Autumn
)
console.log(result)
```

**Apply** · Compare a spring-change day, a normal day and an autumn-change day. Resolve local midnight and the next local midnight separately, convert both to instants and query the half-open interval between them.

[Lesson](../guides/lab-backend.md#querying-one-local-calendar-day) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/querying-one-local-calendar-day) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/querying-one-local-calendar-day/SKILL.md) · [↑ Contents](#contents)

## Business days with a holiday calendar

<!-- entry: business-days-with-a-holiday-calendar -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node business-days-with-a-holiday-calendar.mjs
```

**File** · `business-days-with-a-holiday-calendar.mjs`

```js
// Business days with a holiday calendar
const preview = (n, closed) => {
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

const result = preview(
  2, // Workdays · 1–5
  false, // Monday closed
)
console.log(result)
```

**Apply** · Close the following Monday and change the number of working days required. Select the business zone and calendar version, define whether the starting date counts and advance by local calendar dates. Make exceptional days explicit.

[Lesson](../guides/lab-backend.md#business-days-with-a-holiday-calendar) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/business-days-with-a-holiday-calendar) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/business-days-with-a-holiday-calendar/SKILL.md) · [↑ Contents](#contents)

## Testing time-dependent behaviour with a fake clock

<!-- entry: testing-time-dependent-behaviour-with-a-fake-clock -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node testing-time-dependent-behaviour-with-a-fake-clock.mjs
```

**File** · `testing-time-dependent-behaviour-with-a-fake-clock.mjs`

```js
// Testing time-dependent behaviour with a fake clock
const preview = (time, mode) => {
  const valid = mode === 'Exclusive' ? time < 90000 : time <= 90000
  return {
    title: valid ? 'Draft link available' : 'Draft link expired',
    code: 'now() ' + (mode === 'Exclusive' ? '<' : '<=') + ' 90000',
    metrics: { 'Fake time': time + ' ms', 'Relative to expiry': time - 90000 + ' ms' },
    note: 'The fake clock makes the exact equality case repeatable. The contract decides which comparison is correct.',
  }
}

const result = preview(
  90000, // Clock · 89997–90003ms
  "Exclusive", // Boundary · Exclusive / Inclusive
)
console.log(result)
```

**Apply** · Move the fake clock across the final millisecond and change the comparison operator. Use an injectable clock for time comparisons. Advance it to just before, exactly at and just after expiry. Restore real timers after each test.

[Lesson](../guides/lab-backend.md#testing-time-dependent-behaviour-with-a-fake-clock) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/testing-time-dependent-behaviour-with-a-fake-clock) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/testing-time-dependent-behaviour-with-a-fake-clock/SKILL.md) · [↑ Contents](#contents)

## Measuring elapsed time with a monotonic clock

<!-- entry: measuring-elapsed-time-with-a-monotonic-clock -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node measuring-elapsed-time-with-a-monotonic-clock.mjs
```

**File** · `measuring-elapsed-time-with-a-monotonic-clock.mjs`

```js
// Measuring elapsed time with a monotonic clock
const preview = (shift) => ({
  title: 'Clock correction · ' + shift + ' ms',
  table: [
    ['Measurement', 'Elapsed'],
    ['Wall clock', 350 + shift + ' ms'],
    ['Monotonic', '350 ms'],
  ],
  note: 'The adjustment changes the wall-clock subtraction. The monotonic interval measures the work itself inside this process.',
})

const result = preview(
  -500, // Wall adjustment · -1000–1000ms
)
console.log(result)
```

**Apply** · Move the clock backwards and compare both reported durations. Use the platform’s monotonic duration API for intervals in the same process. Keep wall time for dated log events and coordination between systems.

[Lesson](../guides/lab-backend.md#measuring-elapsed-time-with-a-monotonic-clock) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/measuring-elapsed-time-with-a-monotonic-clock) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/measuring-elapsed-time-with-a-monotonic-clock/SKILL.md) · [↑ Contents](#contents)

## Calendar dates without time zone drift

<!-- entry: calendar-dates-without-time-zone-drift -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node calendar-dates-without-time-zone-drift.mjs
```

**File** · `calendar-dates-without-time-zone-drift.mjs`

```js
// Calendar dates without time zone drift
const preview = (zone) => ({
  title: 'Reader in ' + zone,
  before: new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: zone }).format(
    new Date('2027-05-15T00:00:00Z'),
  ),
  after: '15 May 2027',
  code: '{"anniversary":"2027-05-15"}',
  note: 'The first value treats a date as a UTC instant. The second keeps the intended calendar date unchanged.',
})

const result = preview(
  "America/Los_Angeles", // Zone · America/Los_Angeles / Europe/Paris / Asia/Tokyo
)
console.log(result)
```

**Apply** · Change the display zone and compare a plain calendar field with the midnight conversion. Use a plain date type or an explicitly validated calendar string across the API and storage. Convert to an instant only when a time and zone are actually required.

[Lesson](../guides/lab-backend.md#calendar-dates-without-time-zone-drift) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/calendar-dates-without-time-zone-drift) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/calendar-dates-without-time-zone-drift/SKILL.md) · [↑ Contents](#contents)
