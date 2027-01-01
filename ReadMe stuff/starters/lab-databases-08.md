[All examples](README.md) · [Chapter](../guides/lab-databases.md)

# Searchable documents

## Contents

[Normalising words for full-text search](#normalising-words-for-full-text-search) · [Stop words and empty search queries](#stop-words-and-empty-search-queries) · [Phrase matching by word position](#phrase-matching-by-word-position) · [Combining required and excluded search terms](#combining-required-and-excluded-search-terms) · [Boosting titles in document ranking](#boosting-titles-in-document-ranking) · [Prefix queries for autocomplete](#prefix-queries-for-autocomplete) · [Choosing full-text versus substring search](#choosing-full-text-versus-substring-search) · [Keeping a stored search vector current](#keeping-a-stored-search-vector-current)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Normalising words for full-text search

<!-- entry: normalising-words-for-full-text-search -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node normalising-words-for-full-text-search.mjs
```

**File** · `normalising-words-for-full-text-search.mjs`

```js
// Normalising words for full-text search
const preview = (config, q) => {
  const examples = ['run', 'running', 'runs', 'runway'],
    stem = (s) => (config === 'English' && ['run', 'running', 'runs'].includes(s) ? 'run' : s)
  return {
    title: 'Query token · ' + stem(q),
    code:
      "to_tsvector('" +
      config.toLowerCase() +
      "', caption) @@ plainto_tsquery('" +
      config.toLowerCase() +
      "', $1)",
    table: [
      ['Word', 'Demo token', 'Match'],
      ...examples.map((x) => [x, stem(x), stem(x) === stem(q) ? 'Yes' : 'No']),
    ],
    note: 'This small dictionary illustrates one word family. Inspect the tokens from the actual database configuration for your content.',
  }
}

const result = preview(
  "English", // Dictionary · English / Simple
  "run", // Query · run / runs
)
console.log(result)
```

**Apply** · Switch the dictionary and see which captions match the same root. Use a consistent text search configuration for both documents and queries. Test common terms and actual product names before choosing a stemming dictionary.

[Lesson](../guides/lab-databases.md#normalising-words-for-full-text-search) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/normalising-words-for-full-text-search) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/normalising-words-for-full-text-search/SKILL.md) · [↑ Contents](#contents)

## Stop words and empty search queries

<!-- entry: stop-words-and-empty-search-queries -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node stop-words-and-empty-search-queries.mjs
```

**File** · `stop-words-and-empty-search-queries.mjs`

```js
// Stop words and empty search queries
const preview = (raw) => {
  const tokens = raw.split(' ').filter((x) => !['the', 'and', 'of'].includes(x))
  return {
    title: tokens.length ? 'Ready to search' : 'Add a more specific word',
    code: "SELECT numnode(plainto_tsquery('english', $1))",
    before: raw,
    after: tokens.join(' · ') || '(no terms)',
    note: 'This fixture removes three common words. Real stop lists depend on the database dictionary and language.',
  }
}

const result = preview(
  "the and of", // Input · the and of / the moon / moon and tide
)
console.log(result)
```

**Apply** · Choose a phrase with only stop words, then include a specific noun. Inspect the remaining tokens. Inspect the parsed query before executing it. Offer a useful suggestion or an explicit alternate match mode when no meaningful tokens remain.

[Lesson](../guides/lab-databases.md#stop-words-and-empty-search-queries) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stop-words-and-empty-search-queries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stop-words-and-empty-search-queries/SKILL.md) · [↑ Contents](#contents)

## Phrase matching by word position

<!-- entry: phrase-matching-by-word-position -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node phrase-matching-by-word-position.mjs
```

**File** · `phrase-matching-by-word-position.mjs`

```js
// Phrase matching by word position
const preview = (mode) => {
  const notes = ['red kite overhead', 'red balloon near kite', 'kite beside red cloth']
  return {
    title: mode === 'Phrase' ? 'One phrase match' : 'Three word matches',
    table: [
      ['Note', 'Match'],
      ...notes.map((t) => [t, mode === 'All words' || t.includes('red kite') ? 'Yes' : 'No']),
    ],
    code:
      (mode === 'All words' ? 'plainto_tsquery' : 'phraseto_tsquery') + "('english', 'red kite')",
    note: 'The phrase requires the two positions in sequence. The broader query only requires both terms.',
  }
}

const result = preview(
  "All words", // Mode · All words / Phrase
)
console.log(result)
```

**Apply** · Compare an all-words query with a phrase query across three observation notes. Keep positional information in the search vector. Use phraseto_tsquery for a phrase and check how the chosen dictionary handles intervening words.

[Lesson](../guides/lab-databases.md#phrase-matching-by-word-position) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/phrase-matching-by-word-position) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/phrase-matching-by-word-position/SKILL.md) · [↑ Contents](#contents)

## Combining required and excluded search terms

<!-- entry: combining-required-and-excluded-search-terms -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node combining-required-and-excluded-search-terms.mjs
```

**File** · `combining-required-and-excluded-search-terms.mjs`

```js
// Combining required and excluded search terms
const preview = (word) => {
  const dishes = ['rice flour', 'rice milk', 'coconut rice', 'milk tea'],
    q = 'rice' + (word === 'nothing' ? '' : ' -' + word),
    hits = dishes.filter((x) => x.includes('rice') && !x.includes(word))
  return {
    title: hits.length + ' menu entries',
    code: "websearch_to_tsquery('simple', $1)",
    quote: q,
    list: hits,
    note: 'This fixture uses exact ingredient names. Parameterise the user query and document the supported exclusion syntax.',
  }
}

const result = preview(
  "milk", // Exclude · milk / coconut / nothing
)
console.log(result)
```

**Apply** · Select the excluded ingredient and follow how the results change. Use a supported query parser and bound input. Distinguish web-style syntax from explicit operators and present the active exclusions beside results.

[Lesson](../guides/lab-databases.md#combining-required-and-excluded-search-terms) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/combining-required-and-excluded-search-terms) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/combining-required-and-excluded-search-terms/SKILL.md) · [↑ Contents](#contents)

## Boosting titles in document ranking

<!-- entry: boosting-titles-in-document-ranking -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node boosting-titles-in-document-ranking.mjs
```

**File** · `boosting-titles-in-document-ranking.mjs`

```js
// Boosting titles in document ranking
const preview = (w) => ({
  title: w === 3 ? 'Tie' : w > 3 ? 'Title match leads' : 'Body mentions lead',
  bars: { 'Marbling title': w, 'Three body mentions': 3 },
  unit: ' pts',
  code: "setweight(to_tsvector('english', title), 'A') ||\nsetweight(to_tsvector('english', body), 'D')",
  note: 'The chart uses a simple additive score to demonstrate weighting. PostgreSQL ranking functions use their own formula.',
})

const result = preview(
  2, // Title points · 1–8
)
console.log(result)
```

**Apply** · Increase the title weight until the specialised page outranks the broader article. Build a vector from separately weighted title and body terms. Compare rankings on representative queries and avoid presenting an arbitrary score as a probability.

[Lesson](../guides/lab-databases.md#boosting-titles-in-document-ranking) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/boosting-titles-in-document-ranking) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/boosting-titles-in-document-ranking/SKILL.md) · [↑ Contents](#contents)

## Prefix queries for autocomplete

<!-- entry: prefix-queries-for-autocomplete -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node prefix-queries-for-autocomplete.mjs
```

**File** · `prefix-queries-for-autocomplete.mjs`

```js
// Prefix queries for autocomplete
const preview = (prefix) => {
  const source = ['ceramic', 'ceramics', 'concert', 'art', 'artisan'],
    matches = source.filter((x) => x.startsWith(prefix))
  return {
    title: 'Prefix · ' + prefix,
    tokens: matches,
    metrics: {
      'Exact term': source.filter((x) => x === prefix).length,
      'Prefix results': matches.length,
    },
    code: "to_tsquery('simple', '" + prefix + ":*')",
    note: 'The SQL uses one of three fixed safe terms. Real input needs controlled construction before adding the prefix operator.',
  }
}

const result = preview(
  "cer", // Prefix · cer / ceramic / art
)
console.log(result)
```

**Apply** · Choose a prefix and compare the suggested terms with a whole-word lookup. Build prefix queries from validated normalised terms using a supported parser. Bound very short prefixes, limit results and keep query operators out of raw input.

[Lesson](../guides/lab-databases.md#prefix-queries-for-autocomplete) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prefix-queries-for-autocomplete) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/prefix-queries-for-autocomplete/SKILL.md) · [↑ Contents](#contents)

## Choosing full-text versus substring search

<!-- entry: choosing-full-text-versus-substring-search -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-full-text-versus-substring-search.mjs
```

**File** · `choosing-full-text-versus-substring-search.mjs`

```js
// Choosing full-text versus substring search
const preview = (term, mode) => {
  const full = 'motor axle AX520Z',
    q = term.toLowerCase(),
    hit =
      mode === 'Word' ? full.toLowerCase().split(' ').includes(q) : full.toLowerCase().includes(q)
  return {
    title: hit ? 'Matching part' : 'No matching token',
    quote: full,
    code:
      mode === 'Word'
        ? "to_tsvector('simple', label) @@ plainto_tsquery('simple', $1)"
        : 'position(lower($1) in lower(label)) > 0',
    note: 'The model splits this sample on spaces. Inspect the actual search parser for code tokens and punctuation.',
  }
}

const result = preview(
  "520", // Term · 520 / motor / AX520Z
  "Word", // Mode · Word / Substring
)
console.log(result)
```

**Apply** · Search for 520 with each method and compare that with the complete word motor. Separate word search from literal fragment matching. For frequent substring queries evaluate a suitable trigram index and escape wildcard characters for literal input.

[Lesson](../guides/lab-databases.md#choosing-full-text-versus-substring-search) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-full-text-versus-substring-search) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-full-text-versus-substring-search/SKILL.md) · [↑ Contents](#contents)

## Keeping a stored search vector current

<!-- entry: keeping-a-stored-search-vector-current -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node keeping-a-stored-search-vector-current.mjs
```

**File** · `keeping-a-stored-search-vector-current.mjs`

```js
// Keeping a stored search vector current
const preview = (auto, title) => {
  const token = (auto ? title : 'Beaches').toLowerCase()
  return {
    title: title.toLowerCase() === token ? 'Search reflects the title' : 'Stale search entry',
    table: [
      ['Displayed title', 'Indexed term'],
      [title, token],
    ],
    code: "search_doc tsvector GENERATED ALWAYS AS\n(to_tsvector('simple', coalesce(title, ''))) STORED",
    note: 'The fixed simple configuration keeps the lowercased word in this example. Generated data is maintained during the row update.',
  }
}

const result = preview(
  true, // Refresh automatically
  "Wetlands", // Title · Wetlands / Beaches
)
console.log(result)
```

**Apply** · Rename the guide and toggle automatic vector maintenance. Compare the title with the searchable tokens. Use a stored generated column with a fixed text search configuration where appropriate. Check immutability requirements, index the vector and test every write path.

[Lesson](../guides/lab-databases.md#keeping-a-stored-search-vector-current) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-a-stored-search-vector-current) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-a-stored-search-vector-current/SKILL.md) · [↑ Contents](#contents)
