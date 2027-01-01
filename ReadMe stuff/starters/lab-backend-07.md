[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# Messaging and consumers

## Contents

[Acknowledging work after persistence](#acknowledging-work-after-persistence) · [Publisher confirmation versus consumer completion](#publisher-confirmation-versus-consumer-completion) · [Routing messages by topic pattern](#routing-messages-by-topic-pattern) · [Queue prefetch and uneven work](#queue-prefetch-and-uneven-work) · [Inbox deduplication per subscriber](#inbox-deduplication-per-subscriber) · [Transactional outbox delivery](#transactional-outbox-delivery) · [Handling gaps in event order](#handling-gaps-in-event-order) · [Versioned event envelopes](#versioned-event-envelopes)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Acknowledging work after persistence

<!-- entry: acknowledging-work-after-persistence -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node acknowledging-work-after-persistence.mjs
```

**File** · `acknowledging-work-after-persistence.mjs`

```js
// Acknowledging work after persistence
const preview = (policy, crash) => {
  const saved = crash !== 'Before save',
    ack = policy === 'Before save' || crash === 'No crash'
  return {
    title:
      ack && !saved
        ? 'Order lost'
        : ack
          ? 'Work complete'
          : saved
            ? 'Replay may repeat saved work'
            : 'Eligible for redelivery',
    metrics: { Saved: saved ? 'Yes' : 'No', Acknowledged: ack ? 'Yes' : 'No' },
    note: 'The after-save crash in this model happens just before a late acknowledgement. Protect that window against duplicated effects.',
  }
}

const result = preview(
  "After save", // Acknowledge · After save / Before save
  "Before save", // Crash · Before save / After save / No crash
)
console.log(result)
```

**Apply** · Compare early and late acknowledgement and choose where the worker stops. Acknowledge after durable success. Use the broker’s documented failure behaviour and an idempotent handler to handle a crash between persistence and acknowledgement.

[Lesson](../guides/lab-backend.md#acknowledging-work-after-persistence) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/acknowledging-work-after-persistence) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/acknowledging-work-after-persistence/SKILL.md) · [↑ Contents](#contents)

## Publisher confirmation versus consumer completion

<!-- entry: publisher-confirmation-versus-consumer-completion -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node publisher-confirmation-versus-consumer-completion.mjs
```

**File** · `publisher-confirmation-versus-consumer-completion.mjs`

```js
// Publisher confirmation versus consumer completion
const preview = (stage) => ({
  title: stage === 'Finished' ? 'Binding ready' : 'Still waiting for the bindery',
  check: [
    ['Publication confirmed', true],
    ['Worker started', stage !== 'Broker confirmed'],
    ['Result recorded', stage === 'Finished'],
  ],
  note: 'This example assumes the message reached its queue. Confirming publication and confirming the application outcome are separate events.',
})

const result = preview(
  "Broker confirmed", // Milestone · Broker confirmed / Processing / Finished
)
console.log(result)
```

**Apply** · Switch between broker confirmation, an active worker and a completed binding. Track broker confirms and application results as different states. Handle unroutable messages separately and correlate the final outcome by a stable identifier.

[Lesson](../guides/lab-backend.md#publisher-confirmation-versus-consumer-completion) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/publisher-confirmation-versus-consumer-completion) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/publisher-confirmation-versus-consumer-completion/SKILL.md) · [↑ Contents](#contents)

## Routing messages by topic pattern

<!-- entry: routing-messages-by-topic-pattern -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node routing-messages-by-topic-pattern.mjs
```

**File** · `routing-messages-by-topic-pattern.mjs`

```js
// Routing messages by topic pattern
const preview = (pattern) => {
  const keys = [
      'west.stage.ready',
      'east.stage.ready',
      'west.sound.ready',
      'west.stage.light.ready',
      'west',
    ],
    match = (k) => {
      const words = k.split('.')
      return pattern === 'west.#'
        ? words[0] === 'west'
        : words.length === 3 && pattern.split('.').every((v, i) => v === '*' || v === words[i])
    }
  return {
    title: keys.filter(match).length + ' routed events',
    table: [['Routing key', 'Delivery'], ...keys.map((k) => [k, match(k) ? 'Yes' : 'No'])],
    note: 'The preview implements the three listed bindings. Each dot separates one routing word.',
  }
}

const result = preview(
  "west.*.ready", // Binding · west.*.ready / west.# / *.stage.ready
)
console.log(result)
```

**Apply** · Choose a subscription and see which event keys reach the sample queue. Document the routing-key segments. In a topic exchange an asterisk matches one segment and a hash matches zero or more. Test boundary cases with sample keys.

[Lesson](../guides/lab-backend.md#routing-messages-by-topic-pattern) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/routing-messages-by-topic-pattern) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/routing-messages-by-topic-pattern/SKILL.md) · [↑ Contents](#contents)

## Queue prefetch and uneven work

<!-- entry: queue-prefetch-and-uneven-work -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node queue-prefetch-and-uneven-work.mjs
```

**File** · `queue-prefetch-and-uneven-work.mjs`

```js
// Queue prefetch and uneven work
const preview = (p) => ({
  title: 8 - p + ' parcels still available',
  slices: { 'Held by worker A': p, 'Available to B': 8 - p },
  tokens: Array.from({ length: 8 }, (_, i) => 'P' + (i + 1) + (i < p ? ' · A' : ' · ready')),
  note: 'A joins first and accepts up to its limit before B connects. Measure final throughput separately from this initial allocation.',
})

const result = preview(
  5, // Prefetch · 1–8
)
console.log(result)
```

**Apply** · Change how many deliveries the first worker reserves. Count the jobs initially available to the second. Set a finite prefetch for manual acknowledgements. Compare throughput and idle time with representative job sizes before choosing a value.

[Lesson](../guides/lab-backend.md#queue-prefetch-and-uneven-work) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/queue-prefetch-and-uneven-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/queue-prefetch-and-uneven-work/SKILL.md) · [↑ Contents](#contents)

## Inbox deduplication per subscriber

<!-- entry: inbox-deduplication-per-subscriber -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node inbox-deduplication-per-subscriber.mjs
```

**File** · `inbox-deduplication-per-subscriber.mjs`

```js
// Inbox deduplication per subscriber
const preview = (kind) => {
  const seen = new Set(),
    rows = ['Stock', 'Ledger', 'Stock'].map((name) => {
      const k = kind === 'Event only' ? 'S17' : name + '/S17',
        duplicate = kind !== 'None' && seen.has(k)
      seen.add(k)
      return [name, 'S17', duplicate ? 'Skip' : 'Apply']
    })
  return {
    title: rows.filter((r) => r[2] === 'Apply').length + ' effects recorded',
    table: [['Consumer', 'Event', 'Action'], ...rows],
    note: 'A correctly scoped inbox permits one local effect for Stock and one for Ledger, despite three deliveries.',
  }
}

const result = preview(
  "Subscriber and event", // Key · Subscriber and event / Event only / None
)
console.log(result)
```

**Apply** · Change the deduplication key and inspect which deliveries apply a local effect. Combine a stable event ID with a subscriber identity in a unique inbox record. Persist the marker and local effect in the same transaction, and bound retention deliberately.

[Lesson](../guides/lab-backend.md#inbox-deduplication-per-subscriber) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inbox-deduplication-per-subscriber) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inbox-deduplication-per-subscriber/SKILL.md) · [↑ Contents](#contents)

## Transactional outbox delivery

<!-- entry: transactional-outbox-delivery -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node transactional-outbox-delivery.mjs
```

**File** · `transactional-outbox-delivery.mjs`

```js
// Transactional outbox delivery
const preview = (path, available) => {
  const buffer = path === 'Outbox'
  return {
    title: available ? 'Event published' : buffer ? 'Pending relay' : 'Notification gap',
    trail: [
      buffer ? 'Save route + intent' : 'Save route',
      available ? 'Broker confirms' : 'Broker unavailable',
      available ? 'Complete' : buffer ? 'Retry from outbox' : 'No durable intent',
    ],
    metrics: { Routes: 1, 'Pending outbox rows': Number(!available && buffer) },
    note: 'An outbox makes the intent durable. A crash after publication can still lead to a repeat delivery.',
  }
}

const result = preview(
  "Outbox", // Delivery · Outbox / Direct
  false, // Broker available
)
console.log(result)
```

**Apply** · Toggle broker availability and compare direct publication with an outbox. Write an outbox row in the same local transaction as the record. Relay it separately, mark confirmed deliveries and make consumers safe for duplicates.

[Lesson](../guides/lab-backend.md#transactional-outbox-delivery) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/transactional-outbox-delivery) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/transactional-outbox-delivery/SKILL.md) · [↑ Contents](#contents)

## Handling gaps in event order

<!-- entry: handling-gaps-in-event-order -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node handling-gaps-in-event-order.mjs
```

**File** · `handling-gaps-in-event-order.mjs`

```js
// Handling gaps in event order
const preview = (n) => ({
  title: n <= 6 ? 'Ignore old update' : n === 7 ? 'Apply movement' : 'Hold for missing events',
  metrics: { 'Last applied': 6, Incoming: n, 'New position': n === 7 ? 7 : 6 },
  tokens:
    n > 7 ? Array.from({ length: n - 7 }, (_, i) => 'Missing ' + (i + 7)) : ['No unresolved gap'],
  note: 'This policy is for ordered incremental movements on one train. Full snapshots may use different rules.',
})

const result = preview(
  7, // Incoming sequence · 4–10
)
console.log(result)
```

**Apply** · Send update six, seven or nine and compare the consumer decision. Track the last applied sequence per entity. Apply the immediate successor, ignore known repeats and defer gaps until recovery fills the missing sequence.

[Lesson](../guides/lab-backend.md#handling-gaps-in-event-order) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-gaps-in-event-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-gaps-in-event-order/SKILL.md) · [↑ Contents](#contents)

## Versioned event envelopes

<!-- entry: versioned-event-envelopes -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node versioned-event-envelopes.mjs
```

**File** · `versioned-event-envelopes.mjs`

```js
// Versioned event envelopes
const preview = (v) => {
  const data = v === 1 ? { pass: 'A9' } : v === 2 ? { ticketId: 'A9' } : { reference: 'A9' }
  return {
    title: v > 2 ? 'Hold unknown schema' : 'Ticket · ' + (v === 1 ? data.pass : data.ticketId),
    code: JSON.stringify({ type: 'admission', id: 'evt-18', version: v, data }, null, 2),
    note:
      v > 2
        ? 'No registered adapter understands this shape. Keep the message available for review.'
        : 'An explicit adapter converts the selected version into one internal ticket record.',
  }
}

const result = preview(
  1, // Revision · 1–3
)
console.log(result)
```

**Apply** · Select each schema revision. Inspect the normalised ticket result or review decision. Keep stable envelope fields separate from versioned data. Validate at the boundary, adapt supported old formats and route unknown versions to an observable review path.

[Lesson](../guides/lab-backend.md#versioned-event-envelopes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/versioned-event-envelopes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/versioned-event-envelopes/SKILL.md) · [↑ Contents](#contents)
