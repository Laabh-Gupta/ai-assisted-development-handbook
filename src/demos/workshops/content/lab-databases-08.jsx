// Searchable documents · One independent export per handbook lesson.
export const example1 = (config, q) => {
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

export const example2 = (raw) => {
  const tokens = raw.split(' ').filter((x) => !['the', 'and', 'of'].includes(x))
  return {
    title: tokens.length ? 'Ready to search' : 'Add a more specific word',
    code: "SELECT numnode(plainto_tsquery('english', $1))",
    before: raw,
    after: tokens.join(' · ') || '(no terms)',
    note: 'This fixture removes three common words. Real stop lists depend on the database dictionary and language.',
  }
}

export const example3 = (mode) => {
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

export const example4 = (word) => {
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

export const example5 = (w) => ({
  title: w === 3 ? 'Tie' : w > 3 ? 'Title match leads' : 'Body mentions lead',
  bars: { 'Marbling title': w, 'Three body mentions': 3 },
  unit: ' pts',
  code: "setweight(to_tsvector('english', title), 'A') ||\nsetweight(to_tsvector('english', body), 'D')",
  note: 'The chart uses a simple additive score to demonstrate weighting. PostgreSQL ranking functions use their own formula.',
})

export const example6 = (prefix) => {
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

export const example7 = (term, mode) => {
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

export const example8 = (auto, title) => {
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
