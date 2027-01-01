[All examples](README.md) · [Chapter](../guides/lab-frontend.md)

# Network and offline behaviour

## Contents

[Classifying fetch failures](#classifying-fetch-failures) · [Cache-first offline assets](#cache-first-offline-assets) · [Stale while revalidate in a reader](#stale-while-revalidate-in-a-reader) · [A versioned service worker handover](#a-versioned-service-worker-handover) · [Persisting an offline outbox](#persisting-an-offline-outbox) · [Connectivity signals versus reachability](#connectivity-signals-versus-reachability) · [Resuming a partial file download](#resuming-a-partial-file-download) · [Handling storage quota limits](#handling-storage-quota-limits)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Classifying fetch failures

<!-- entry: classifying-fetch-failures -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node classifying-fetch-failures.mjs
```

**File** · `classifying-fetch-failures.mjs`

```js
// Classifying fetch failures
const preview = (reply) => {
  const [state, msg] = {
    '200 OK': ['Render', 'Show the new departures.'],
    404: ['HTTP error', 'No timetable for this route.'],
    'Network error': ['Transport error', 'Keep the last timetable and offer retry.'],
    'Invalid JSON': ['Decode error', 'The timetable format was unreadable.'],
    Cancelled: ['Cancelled', 'Keep the current view without an error.'],
  }[reply]
  return {
    title: state,
    trail: ['Request', reply, state],
    quote: msg,
    note: 'HTTP errors can produce a response object. Check its status before trusting the body.',
  }
}

const result = preview(
  "200 OK", // Reply · 200 OK / 404 / Network error / Invalid JSON / Cancelled
)
console.log(result)
```

**Apply** · Switch from a successful reply to missing data, a network problem and invalid JSON. Check response.ok before parsing the expected payload. Distinguish abort, transport, HTTP and decoding failures and preserve the last known good state.

[Lesson](../guides/lab-frontend.md#classifying-fetch-failures) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/classifying-fetch-failures) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/classifying-fetch-failures/SKILL.md) · [↑ Contents](#contents)

## Cache-first offline assets

<!-- entry: cache-first-offline-assets -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node cache-first-offline-assets.mjs
```

**File** · `cache-first-offline-assets.mjs`

```js
// Cache-first offline assets
const preview = (saved, online) => {
  const outcome = saved ? 'Show local map' : online ? 'Fetch and save map' : 'Offer offline help'
  return {
    title: outcome,
    trail: [
      'trail-v3.svg',
      saved ? 'Cache hit' : 'Cache miss',
      ...(saved ? [] : [online ? 'Network OK' : 'Offline']),
      outcome,
    ],
    metrics: { 'Network requests': saved || !online ? 0 : 1 },
    note: 'Static versioned artwork is a good fit for this model. Keep private or rapidly changing responses out of a public asset cache.',
  }
}

const result = preview(
  true, // Stored map
  false, // Network
)
console.log(result)
```

**Apply** · Toggle the stored copy and the connection. Trace which source supplies the map. Use a versioned cache for eligible public GET requests. Check the stored response before fetching, store only successful intended responses and handle a complete miss.

[Lesson](../guides/lab-frontend.md#cache-first-offline-assets) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cache-first-offline-assets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cache-first-offline-assets/SKILL.md) · [↑ Contents](#contents)

## Stale while revalidate in a reader

<!-- entry: stale-while-revalidate-in-a-reader -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node stale-while-revalidate-in-a-reader.mjs
```

**File** · `stale-while-revalidate-in-a-reader.mjs`

```js
// Stale while revalidate in a reader
const preview = (state) => ({
  title: 'Gallery guide · ' + state,
  before: 'Saved programme · 15:00',
  after:
    state === 'New edition'
      ? 'New programme · 15:30'
      : state === 'Failed'
        ? 'Saved programme · 15:00 · refresh failed'
        : 'Checked programme · 15:00',
  log: ['0 ms · render local copy', '5 ms · request update', '320 ms · ' + state],
  note: 'The display distinguishes old and confirmed data. Timing values are illustrative.',
})

const result = preview(
  "New edition", // Refresh · New edition / Unchanged / Failed
)
console.log(result)
```

**Apply** · Choose a refresh result and compare the initial line with the later screen. Return a usable cached response promptly, refresh separately and notify the view when the updated data is available. Never silently replace an active edit.

[Lesson](../guides/lab-frontend.md#stale-while-revalidate-in-a-reader) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stale-while-revalidate-in-a-reader) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stale-while-revalidate-in-a-reader/SKILL.md) · [↑ Contents](#contents)

## A versioned service worker handover

<!-- entry: a-versioned-service-worker-handover -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node a-versioned-service-worker-handover.mjs
```

**File** · `a-versioned-service-worker-handover.mjs`

```js
// A versioned service worker handover
const preview = (worker, dirty) => ({
  title:
    worker !== 'Waiting'
      ? 'Continue current session'
      : dirty
        ? 'Save draft before updating'
        : 'Offer update and reload',
  table: [
    ['Signal', 'State'],
    ['Installed worker', worker],
    ['Recipe draft', dirty ? 'Unsaved' : 'Saved'],
  ],
  note:
    worker === 'Waiting'
      ? 'A deliberate update can activate the waiting worker once data is safe.'
      : 'The current tab can keep working. There is no waiting release to apply.',
})

const result = preview(
  "Waiting", // Worker · Waiting / Installing / Current
  true, // Draft dirty
)
console.log(result)
```

**Apply** · Choose the worker state and whether a draft needs saving. Check when refresh becomes appropriate. Track the waiting worker, ask before refreshing an active task and handle controller changes once. Use compatible cache versions across clients.

[Lesson](../guides/lab-frontend.md#a-versioned-service-worker-handover) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/a-versioned-service-worker-handover) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/a-versioned-service-worker-handover/SKILL.md) · [↑ Contents](#contents)

## Persisting an offline outbox

<!-- entry: persisting-an-offline-outbox -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node persisting-an-offline-outbox.mjs
```

**File** · `persisting-an-offline-outbox.mjs`

```js
// Persisting an offline outbox
const preview = (count, reload, stored) => {
  const waiting = 3 - count,
    lost = reload && !stored ? waiting : 0
  return {
    title: waiting - lost + ' pending sightings',
    table: [
      ['Sighting', 'State'],
      ...['Fern', 'Moss', 'Iris'].map((x, i) => [
        x,
        i < count ? 'Confirmed' : lost ? 'Lost on reload' : 'Pending locally',
      ]),
    ],
    metrics: { Acknowledged: count, Lost: lost },
    note: 'The server records a unique operation ID. The outbox must retain unsent entries across reloads until an acknowledgement arrives.',
  }
}

const result = preview(
  1, // Confirmed · 0–3
  false, // Reload page
  true, // Persistent outbox
)
console.log(result)
```

**Apply** · Change the number of server acknowledgements and simulate a page reload. Use durable browser storage suited to the data, stable operation IDs and server deduplication. Remove a pending entry only after a matching acknowledgement.

[Lesson](../guides/lab-frontend.md#persisting-an-offline-outbox) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/persisting-an-offline-outbox) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/persisting-an-offline-outbox/SKILL.md) · [↑ Contents](#contents)

## Connectivity signals versus reachability

<!-- entry: connectivity-signals-versus-reachability -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node connectivity-signals-versus-reachability.mjs
```

**File** · `connectivity-signals-versus-reachability.mjs`

```js
// Connectivity signals versus reachability
const preview = (hint, result) => ({
  title:
    result === 'Success'
      ? 'Catalogue reachable'
      : result === 'Not checked'
        ? 'Service unconfirmed'
        : 'Catalogue unavailable',
  metrics: { 'Browser hint': hint, 'Service response': result },
  note:
    result === 'Success'
      ? 'The latest service response succeeded. Allow the request and handle future errors.'
      : 'Keep local reading available and let the reader retry. The device hint alone is inconclusive.',
})

const result = preview(
  "Online", // Browser hint · Online / Offline
  "Timed out", // Last check · Timed out / Success / Not checked
)
console.log(result)
```

**Apply** · Set the browser hint to online and fail the catalogue check. Then reverse the signals. Treat online and offline events as cues to refresh status. Verify an appropriate same-service response with a deadline and avoid disabling work solely from the flag.

[Lesson](../guides/lab-frontend.md#connectivity-signals-versus-reachability) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/connectivity-signals-versus-reachability) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/connectivity-signals-versus-reachability/SKILL.md) · [↑ Contents](#contents)

## Resuming a partial file download

<!-- entry: resuming-a-partial-file-download -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node resuming-a-partial-file-download.mjs
```

**File** · `resuming-a-partial-file-download.mjs`

```js
// Resuming a partial file download
const preview = (n, reply) => ({
  title:
    reply === 'Matching 206'
      ? 'Append ' + (1000 - n) + ' bytes'
      : reply === 'Full 200'
        ? 'Replace with full file'
        : 'Discard inconsistent range',
  code: 'Range: bytes=' + n + '-\nIf-Range: "guide-v4"',
  bars: { Saved: n, Missing: 1000 - n },
  unit: ' B',
  note:
    reply === 'Matching 206'
      ? 'Expected Content-Range starts at ' + n + ' and ends at 999 inclusive.'
      : 'Never concatenate a full or mismatched body with an existing prefix.',
})

const result = preview(
  400, // Saved bytes · 100–900
  "Matching 206", // Response · Matching 206 / Full 200 / Wrong offset
)
console.log(result)
```

**Apply** · Change how much was saved and choose whether the server honoured the range request. Request a byte range starting at the next missing offset and use a compatible validator. Check for a matching 206 response and Content-Range before appending. Replace on a full response.

[Lesson](../guides/lab-frontend.md#resuming-a-partial-file-download) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resuming-a-partial-file-download) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resuming-a-partial-file-download/SKILL.md) · [↑ Contents](#contents)

## Handling storage quota limits

<!-- entry: handling-storage-quota-limits -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node handling-storage-quota-limits.mjs
```

**File** · `handling-storage-quota-limits.mjs`

```js
// Handling storage quota limits
const preview = (free, rejected) => {
  const ok = free >= 90 && !rejected
  return {
    title: ok ? 'Lecture pack saved' : free < 90 ? 'More space needed' : 'Could not save pack',
    bars: { Available: free, Required: 90 },
    unit: ' MB',
    metrics: { 'Personal notes': 'Preserved' },
    note: ok
      ? 'Show the saved badge only after the write completes.'
      : 'Offer a smaller pack or let the reader choose removable cached media. The estimate is only a guide.',
  }
}

const result = preview(
  70, // Free space · 10–200MB
  false, // Write rejected
)
console.log(result)
```

**Apply** · Change free space and simulate an unexpected write failure. Inspect the suggested action. Check the storage estimate where available. Catch quota failures, preserve user-created data and offer a choice to remove regenerable cached files or reduce the download.

[Lesson](../guides/lab-frontend.md#handling-storage-quota-limits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-storage-quota-limits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-storage-quota-limits/SKILL.md) · [↑ Contents](#contents)
