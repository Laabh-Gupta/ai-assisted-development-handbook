[All examples](README.md) · [Chapter](../guides/lab-backend.md)

# HTTP cache decisions

## Contents

[Calculating HTTP freshness from response age](#calculating-http-freshness-from-response-age) · [Conditional reads with entity tags](#conditional-reads-with-entity-tags) · [Separating cached language variants](#separating-cached-language-variants) · [Separate browser and shared cache lifetimes](#separate-browser-and-shared-cache-lifetimes) · [Revalidation versus no storage](#revalidation-versus-no-storage) · [Respecting mandatory cache revalidation](#respecting-mandatory-cache-revalidation) · [Invalidating cached views after writes](#invalidating-cached-views-after-writes) · [Sharing one cache refill across requests](#sharing-one-cache-refill-across-requests)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Calculating HTTP freshness from response age

<!-- entry: calculating-http-freshness-from-response-age -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node calculating-http-freshness-from-response-age.mjs
```

**File** · `calculating-http-freshness-from-response-age.mjs`

```js
// Calculating HTTP freshness from response age
const preview = (prior, local) => {
  const age = prior + local
  return {
    title: age < 120 ? 120 - age + ' seconds fresh' : 'Freshness expired',
    bars: { 'Current age': age, Lifetime: 120 },
    unit: ' s',
    code: 'Age: ' + prior + '\nCache-Control: max-age=120',
    note:
      'The simplified age is ' +
      prior +
      ' + ' +
      local +
      ' seconds. Real caches also account for dates and transfer delays.',
  }
}

const result = preview(
  45, // Incoming age · 0–120s
  30, // Time on device · 0–120s
)
console.log(result)
```

**Apply** · Increase the incoming age and the time on the reader’s device. Use the current age calculated by a compliant cache. For the simplified exercise add the incoming Age to residence time and compare it with max-age.

[Lesson](../guides/lab-backend.md#calculating-http-freshness-from-response-age) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/calculating-http-freshness-from-response-age) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/calculating-http-freshness-from-response-age/SKILL.md) · [↑ Contents](#contents)

## Conditional reads with entity tags

<!-- entry: conditional-reads-with-entity-tags -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node conditional-reads-with-entity-tags.mjs
```

**File** · `conditional-reads-with-entity-tags.mjs`

```js
// Conditional reads with entity tags
const preview = (rev, saved) => {
  const same = saved === 'Yes' && rev === 4
  return {
    title: same ? '304 Not Modified' : '200 OK',
    code: (saved === 'Yes' ? 'If-None-Match: "menu-4"\n' : '') + 'ETag: "menu-' + rev + '"',
    metrics: { 'New body': same ? '0 B' : '12 KiB' },
    note: same
      ? 'Use the saved menu body with refreshed metadata.'
      : 'The current menu and its validator travel together.',
  }
}

const result = preview(
  4, // Menu revision · 1–8
  "Yes", // Local copy · Yes / No
)
console.log(result)
```

**Apply** · Change the menu revision and compare the network body transferred for the two replies. Return an ETag for the selected representation. Compare If-None-Match according to HTTP semantics and send the correct metadata with a 304 response.

[Lesson](../guides/lab-backend.md#conditional-reads-with-entity-tags) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-reads-with-entity-tags) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-reads-with-entity-tags/SKILL.md) · [↑ Contents](#contents)

## Separating cached language variants

<!-- entry: separating-cached-language-variants -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separating-cached-language-variants.mjs
```

**File** · `separating-cached-language-variants.mjs`

```js
// Separating cached language variants
const preview = (vary, lang) => {
  const hit = !vary || lang === 'en',
    shown = hit ? 'en' : lang
  return {
    title: shown === lang ? 'Correct translation' : 'Wrong language reused',
    table: [
      ['Read', 'Language', 'Result'],
      ['First', 'en', 'Welcome'],
      ['Next', lang, shown === 'en' ? 'Welcome' : 'Bienvenue'],
    ],
    code: vary ? 'Vary: Accept-Language' : 'Same cache key for all languages',
    note: hit
      ? 'The cache reuses its first variant.'
      : 'A new language needs its own stored representation.',
  }
}

const result = preview(
  true, // Vary language
  "fr", // Next language · fr / en
)
console.log(result)
```

**Apply** · Load the English version first, then ask for French with and without the variation header. Send Vary for request fields that determine a cacheable representation. Avoid varying on unnecessary high-cardinality headers and test each supported choice.

[Lesson](../guides/lab-backend.md#separating-cached-language-variants) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-cached-language-variants) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-cached-language-variants/SKILL.md) · [↑ Contents](#contents)

## Separate browser and shared cache lifetimes

<!-- entry: separate-browser-and-shared-cache-lifetimes -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node separate-browser-and-shared-cache-lifetimes.mjs
```

**File** · `separate-browser-and-shared-cache-lifetimes.mjs`

```js
// Separate browser and shared cache lifetimes
const preview = (t, ttl) => ({
  title: 'Response age · ' + t + ' s',
  code: 'Cache-Control: public, max-age=30, s-maxage=' + ttl,
  table: [
    ['Cache', 'Limit', 'Status'],
    ['Browser', '30s', t < 30 ? 'Fresh' : 'Stale'],
    ['Shared', ttl + 's', t < ttl ? 'Fresh' : 'Stale'],
  ],
  note: 'A stale browser copy may be checked against an intermediary that still has a fresh shared response.',
})

const result = preview(
  45, // Age · 0–150s
  120, // Shared lifetime · 60–180s
)
console.log(result)
```

**Apply** · Move the age between the two limits and check each cache independently. Use s-maxage for a shared cache override and max-age for browsers. Keep personal content out of a shared caching policy.

[Lesson](../guides/lab-backend.md#separate-browser-and-shared-cache-lifetimes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separate-browser-and-shared-cache-lifetimes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separate-browser-and-shared-cache-lifetimes/SKILL.md) · [↑ Contents](#contents)

## Revalidation versus no storage

<!-- entry: revalidation-versus-no-storage -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node revalidation-versus-no-storage.mjs
```

**File** · `revalidation-versus-no-storage.mjs`

```js
// Revalidation versus no storage
const preview = (rule, changed) => {
  const store = rule === 'no-cache'
  return {
    title: 'Cache-Control: ' + rule,
    trail: [
      store ? 'Save with validator' : 'Do not store',
      store ? 'Revalidate on return' : 'New request',
      store && !changed ? '304 · reuse' : '200 · receive body',
    ],
    note: store
      ? 'The stored version needs confirmation before every reuse.'
      : 'The reader starts the next visit without a reusable stored response from this exchange.',
  }
}

const result = preview(
  "no-cache", // Directive · no-cache / no-store
  false, // Content changed
)
console.log(result)
```

**Apply** · Compare the two policies on a second visit when the server reports no change. Use no-cache to require successful validation before reuse. Use no-store for content that must not be stored by compliant caches, and review earlier copies separately.

[Lesson](../guides/lab-backend.md#revalidation-versus-no-storage) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/revalidation-versus-no-storage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/revalidation-versus-no-storage/SKILL.md) · [↑ Contents](#contents)

## Respecting mandatory cache revalidation

<!-- entry: respecting-mandatory-cache-revalidation -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node respecting-mandatory-cache-revalidation.mjs
```

**File** · `respecting-mandatory-cache-revalidation.mjs`

```js
// Respecting mandatory cache revalidation
const preview = (age, up) => ({
  title:
    age < 60 ? 'Use fresh chart' : up ? 'Revalidate before reuse' : '504 · validation unavailable',
  code: 'Cache-Control: max-age=60, must-revalidate',
  metrics: { Age: age + ' seconds', Origin: up ? 'Reachable' : 'Unavailable' },
  note: 'The example keeps the stored chart but cannot reuse it after expiry until validation succeeds.',
})

const result = preview(
  70, // Age · 0–120s
  false, // Origin online
)
console.log(result)
```

**Apply** · Move past the deadline and take the origin offline. Check the response offered by the cache. For a response marked must-revalidate, allow ordinary fresh reuse but require successful validation once stale. Handle an unavailable origin explicitly.

[Lesson](../guides/lab-backend.md#respecting-mandatory-cache-revalidation) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/respecting-mandatory-cache-revalidation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/respecting-mandatory-cache-revalidation/SKILL.md) · [↑ Contents](#contents)

## Invalidating cached views after writes

<!-- entry: invalidating-cached-views-after-writes -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node invalidating-cached-views-after-writes.mjs
```

**File** · `invalidating-cached-views-after-writes.mjs`

```js
// Invalidating cached views after writes
const preview = (clear, commit) => {
  const n = commit ? 4 : 3,
    d = commit && clear ? 4 : 3
  return {
    title: n === d ? 'Counts agree' : 'Summary is stale',
    table: [
      ['Application key', 'Displayed books'],
      ['shelf/7', n],
      ['dashboard/total', d],
    ],
    log: commit
      ? ['Commit book', 'Expire shelf', clear ? 'Expire dashboard' : 'Dashboard untouched']
      : ['Write failed', 'No invalidation'],
    note: 'HTTP caching cannot infer every application dependency between unrelated URLs. Keep the summary dependency explicit.',
  }
}

const result = preview(
  false, // Invalidate summary
  true, // Write succeeds
)
console.log(result)
```

**Apply** · Expire just the shelf and then include the dashboard. Compare the visible counts. Track the extra application cache keys or tags that depend on a record. Invalidate after commit and provide a bounded freshness fallback for missed notifications.

[Lesson](../guides/lab-backend.md#invalidating-cached-views-after-writes) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/invalidating-cached-views-after-writes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/invalidating-cached-views-after-writes/SKILL.md) · [↑ Contents](#contents)

## Sharing one cache refill across requests

<!-- entry: sharing-one-cache-refill-across-requests -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node sharing-one-cache-refill-across-requests.mjs
```

**File** · `sharing-one-cache-refill-across-requests.mjs`

```js
// Sharing one cache refill across requests
const preview = (n, group, join) => {
  const keys = group === 'One' ? 1 : 2,
    calls = join ? keys : n
  return {
    title: calls + (calls === 1 ? ' origin call' : ' origin calls'),
    bars: { Readers: n, 'Origin requests': calls, 'Waiting on a peer': n - calls },
    note:
      'All readers arrive before any refill completes. This model shares work in one cache instance across ' +
      keys +
      ' distinct keys.',
  }
}

const result = preview(
  40, // Simultaneous readers · 2–80
  "One", // Routes · One / Two
  true, // Coalesce
)
console.log(result)
```

**Apply** · Increase the callers, then split them between two route keys. Compare origin work. Use per-key request coalescing in the correct scope. Bound waiting, clear the pending task on failure and share only equivalent responses with matching access scope.

[Lesson](../guides/lab-backend.md#sharing-one-cache-refill-across-requests) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sharing-one-cache-refill-across-requests) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sharing-one-cache-refill-across-requests/SKILL.md) · [↑ Contents](#contents)
