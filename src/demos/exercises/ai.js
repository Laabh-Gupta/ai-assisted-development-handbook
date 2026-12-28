// Deterministic local examples. The standalone samples use the same inputs and functions.
export const ai = {
  'embedding-and-chunk-design': {
    title: 'Embedding and chunk design',
    group: 'Search and ranking',
    fields: [
      {
        label: 'Passage length',
        kind: 'range',
        min: 200,
        max: 800,
        initial: 400,
        step: 50,
        suffix: 'tokens',
      },
      {
        label: 'Overlap',
        kind: 'range',
        min: 0,
        max: 150,
        initial: 50,
        step: 10,
        suffix: 'tokens',
      },
    ],
    run: (length, overlap) => {
      const count = 1 + Math.ceil((2400 - length) / (length - overlap))
      return {
        Passages: count,
        'Repeated tokens': (count - 1) * overlap,
        'Tokens to encode': 2400 + (count - 1) * overlap,
      }
    },
  },
  'similarity-search': {
    title: 'Similarity search',
    group: 'Search and ranking',
    fields: [
      { label: 'Minimum score', kind: 'range', min: 0, max: 100, initial: 60, step: 5, suffix: '' },
      { label: 'Result limit', kind: 'range', min: 1, max: 3, initial: 3, step: 1, suffix: '' },
    ],
    run: (min, limit) => {
      const hits = [
        ['Edit order', 95],
        ['Cancel order', 78],
        ['Gift wrap', 43],
      ]
        .filter(([, score]) => score >= min)
        .slice(0, limit)
      return {
        Matches: hits.length,
        Articles: hits.map(([title]) => title).join(' · ') || 'No close match',
        'Lowest score': hits.at(-1)?.[1] ?? 'None',
      }
    },
  },
  'hybrid-search': {
    title: 'Hybrid search',
    group: 'Search and ranking',
    fields: [
      {
        label: 'Search',
        kind: 'choice',
        choices: ['E14 card refused', 'Why did payment fail?', 'E14'],
        initial: 'E14 card refused',
      },
      {
        label: 'Keyword weight',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 50,
        step: 5,
        suffix: '%',
      },
    ],
    run: (query, weight) => {
      const scores =
        query === 'E14'
          ? [100, 80, 0, 55]
          : query === 'E14 card refused'
            ? [96, 70, 36, 94]
            : [0, 68, 35, 96]
      const blend = (i) => Math.round((scores[i] * weight + scores[i + 1] * (100 - weight)) / 100)
      const a = blend(0),
        b = blend(2)
      return {
        'Error E14': a,
        'Payment help': b,
        'First result': a === b ? 'Tied' : a > b ? 'Error E14' : 'Payment help',
      }
    },
  },
  'vector-index-tuning': {
    title: 'Vector index tuning',
    group: 'Search and ranking',
    fields: [
      {
        label: 'Candidates checked',
        kind: 'choice',
        choices: ['Small', 'Medium', 'Large'],
        initial: 'Small',
      },
      { label: 'Time budget', kind: 'range', min: 5, max: 60, initial: 25, step: 5, suffix: 'ms' },
    ],
    run: (size, budget) => {
      const [found, ms] = { Small: [7, 8], Medium: [9, 21], Large: [10, 47] }[size]
      return {
        'Recall at ten': found * 10 + '%',
        'Run time': ms + ' ms',
        'Within both targets':
          found >= 9 && ms <= budget ? 'Yes' : ms > budget ? 'Too slow' : 'Too few matches',
      }
    },
  },
  'recommendation-feed-ranking': {
    title: 'Recommendation feed ranking',
    group: 'Search and ranking',
    fields: [
      {
        label: 'Feed policy',
        kind: 'choice',
        choices: ['Highest score', 'Mix topics'],
        initial: 'Highest score',
      },
      { label: 'Already read the top essay', kind: 'flag', initial: false },
    ],
    run: (policy, read) => {
      const pool = [
        ['Colour', 96, 'Design'],
        ['Spacing', 88, 'Design'],
        ['SQL', 81, 'Data'],
      ].filter((_, i) => !read || i > 0)
      const selected = pool
        .filter((item, i) => i === 0 || policy === 'Highest score' || item[2] !== pool[0][2])
        .slice(0, 2)
      return {
        Eligible: pool.length,
        Feed: selected.map((p) => p[0]).join(' → '),
        Topics: new Set(selected.map((p) => p[2])).size,
      }
    },
  },
  'llm-answer-evaluation': {
    title: 'LLM answer evaluation',
    group: 'Model quality and evaluation',
    fields: [
      { label: 'Ordinary misses', kind: 'range', min: 0, max: 10, initial: 1, step: 1, suffix: '' },
      { label: 'One critical error', kind: 'flag', initial: true },
    ],
    run: (misses, critical) => {
      const passed = 20 - misses - Number(critical)
      return {
        Passed: passed + ' of 20',
        'Pass rate': passed * 5 + '%',
        Decision: critical
          ? 'Review critical answer'
          : passed >= 18
            ? 'Meets sample target'
            : 'Review misses',
      }
    },
  },
  'training-dataset-curation': {
    title: 'Training dataset curation',
    group: 'Model quality and evaluation',
    fields: [
      {
        label: 'Repeated threads',
        kind: 'range',
        min: 0,
        max: 60,
        initial: 24,
        step: 2,
        suffix: '',
      },
      {
        label: 'Evaluation share',
        kind: 'range',
        min: 10,
        max: 40,
        initial: 20,
        step: 5,
        suffix: '%',
      },
    ],
    run: (repeats, share) => {
      const unique = 200 - 12 - repeats
      const held = Math.round((unique * share) / 100)
      return { Kept: unique, Training: unique - held, Evaluation: held, Excluded: 200 - unique }
    },
  },
  'model-evaluation-harness': {
    title: 'Model evaluation harness',
    group: 'Model quality and evaluation',
    fields: [
      { label: 'Easy passes', kind: 'range', min: 0, max: 20, initial: 19, step: 1, suffix: '' },
      { label: 'Hard passes', kind: 'range', min: 0, max: 10, initial: 8, step: 1, suffix: '' },
    ],
    run: (easy, hard) => ({
      Total: easy + hard + ' / 30',
      'Change from baseline': easy + hard - 25,
      'Easy change': easy - 16,
      'Hard change': hard - 9,
      Decision:
        hard < 9 ? 'Hard cases regressed' : easy < 16 ? 'Easy cases regressed' : 'Both targets met',
    }),
  },
  'machine-learning-pipeline': {
    title: 'Machine learning pipeline',
    group: 'Model quality and evaluation',
    fields: [
      { label: 'Date column present', kind: 'flag', initial: true },
      { label: 'Mean error', kind: 'range', min: 0, max: 25, initial: 8, step: 1, suffix: 'units' },
      { label: 'Review approved', kind: 'flag', initial: false },
    ],
    run: (valid, error, approved) => ({
      Training: valid ? 'Completed' : 'Blocked by schema',
      Evaluation: !valid ? 'Skipped' : error > 10 ? 'Error too high' : 'Passed',
      Release:
        !valid || error > 10
          ? 'Keep previous model'
          : approved
            ? 'Ready to release'
            : 'Waiting for review',
    }),
  },
  'reusable-prompt-patterns': {
    title: 'Reusable prompt patterns',
    group: 'Assistant instructions and tools',
    fields: [
      {
        label: 'Reader',
        kind: 'choice',
        choices: ['Support lead', 'Engineer'],
        initial: 'Support lead',
      },
      { label: 'Format', kind: 'choice', choices: ['Two bullets', 'JSON'], initial: 'Two bullets' },
      { label: 'Example included', kind: 'flag', initial: true },
    ],
    run: (reader, format, example) => ({
      Task: 'Summarize the report for a ' + reader.toLowerCase() + '.',
      Return:
        format === 'JSON'
          ? 'JSON with symptom and nextCheck'
          : 'Two bullets for symptom and next check',
      Example: example
        ? format === 'JSON'
          ? JSON.stringify({ symptom: 'Blank page', nextCheck: 'Check logs' })
          : 'Blank page · Check logs'
        : 'No example',
      Fallback: 'Mark missing facts as unknown.',
    }),
  },
  'prompt-improvement-workshop': {
    title: 'Prompt improvement workshop',
    group: 'Assistant instructions and tools',
    fields: [
      { label: 'Specify audience', kind: 'flag', initial: true },
      {
        label: 'Maximum words',
        kind: 'range',
        min: 20,
        max: 120,
        initial: 60,
        step: 10,
        suffix: '',
      },
      { label: 'Handle missing input', kind: 'flag', initial: false },
    ],
    run: (audience, words, empty) => ({
      Prompt:
        'Summarize the merged fixes' +
        (audience ? ' for customers' : '') +
        ' in at most ' +
        words +
        ' words.' +
        (empty ? ' If none are listed, say no fixes were supplied.' : ''),
      Specified: [audience && 'reader', 'length', empty && 'fallback'].filter(Boolean).join(' · '),
      'Still missing':
        [!audience && 'reader', !empty && 'fallback'].filter(Boolean).join(' · ') ||
        'All three covered',
    }),
  },
  'typescript-mcp-tools': {
    title: 'TypeScript MCP tools',
    group: 'Assistant instructions and tools',
    fields: [
      {
        label: 'Order number',
        kind: 'choice',
        choices: ['ORD-42', 'ORD-99', 'Malformed'],
        initial: 'ORD-42',
      },
      { label: 'Caller owns order', kind: 'flag', initial: true },
    ],
    run: (id, allowed) => {
      const valid = /^ORD-\d+$/.test(id)
      const visible = valid && allowed && id === 'ORD-42'
      return {
        Tool: 'lookup_order',
        Input: valid ? 'Valid ID' : 'Invalid format',
        Response: !valid ? 'Use ORD and a number' : visible ? 'Dispatched' : 'Order unavailable',
        'Fields returned': visible ? 'status' : 'None',
      }
    },
  },
  'stateful-cloudflare-agents': {
    title: 'Stateful Cloudflare agents',
    group: 'Assistant instructions and tools',
    fields: [
      { label: 'Book', kind: 'choice', choices: ['Wildlife', 'Space'], initial: 'Wildlife' },
      {
        label: 'Page turn',
        kind: 'choice',
        choices: ['New event', 'Repeated event'],
        initial: 'New event',
      },
      { label: 'Pages to advance', kind: 'range', min: 1, max: 8, initial: 2, step: 1, suffix: '' },
    ],
    run: (book, event, step) => {
      const page = book === 'Wildlife' ? 12 : 41
      return {
        Instance: 'reader-7 / ' + book,
        'Saved page': page,
        'Resume on': page + (event === 'New event' ? step : 0),
        Event: event === 'New event' ? 'Applied once' : 'Already handled',
      }
    },
  },
  'authoring-an-agent-skill': {
    title: 'Authoring an agent skill',
    group: 'Assistant instructions and tools',
    fields: [
      {
        label: 'Description',
        kind: 'choice',
        choices: ['Review release notes', 'Review anything'],
        initial: 'Review release notes',
      },
      {
        label: 'Request',
        kind: 'choice',
        choices: ['Review an icon', 'Review release notes'],
        initial: 'Review an icon',
      },
      { label: 'Finish check present', kind: 'flag', initial: true },
    ],
    run: (scope, request, check) => {
      const match = scope === 'Review anything' || scope === request
      return {
        Selected: match ? 'Yes' : 'No',
        Routing: match === (request === 'Review release notes') ? 'As intended' : 'Too broad',
        'Completion rule': check ? 'Check each change against a merged fix' : 'Missing',
      }
    },
  },
}
