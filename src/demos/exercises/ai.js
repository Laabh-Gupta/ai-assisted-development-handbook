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
  'redis-agent-memory': {
    title: 'Redis agent memory',
    group: 'Agent memory and routing',
    fields: [
      { label: 'Reader', kind: 'choice', choices: ['Ari', 'Jo'], initial: 'Ari' },
      {
        label: 'Days since save',
        kind: 'range',
        min: 0,
        max: 45,
        initial: 12,
        step: 1,
        suffix: '',
      },
      { label: 'Preference removed', kind: 'flag', initial: false },
    ],
    run: (user, days, removed) => {
      const exists = !removed && days < 30
      return {
        Reader: user,
        Record: removed ? 'Deleted' : exists ? 'Active' : 'Expired',
        'Remaining days': exists ? 30 - days : 0,
        Exercise: exists && user === 'Ari' ? 'Short' : 'Default',
      }
    },
  },
  'redis-agent-playbooks': {
    title: 'Redis agent playbooks',
    group: 'Agent memory and routing',
    fields: [
      {
        label: 'Request',
        kind: 'choice',
        choices: ['Shipping time', 'Change address', 'Other'],
        initial: 'Shipping time',
      },
      {
        label: 'Version',
        kind: 'choice',
        choices: ['Published', 'Draft', 'Withdrawn'],
        initial: 'Published',
      },
    ],
    run: (request, version) => {
      const live = version === 'Published' && request !== 'Other'
      return {
        Request: request,
        Entry: version,
        Guidance: !live
          ? 'No approved match'
          : request === 'Shipping time'
            ? 'Use reviewed FAQ'
            : 'Open address procedure',
        Next: !live
          ? 'Ask a teammate'
          : request === 'Shipping time'
            ? 'Cite the policy'
            : 'Verify identity and confirm change',
      }
    },
  },
  'routing-a-message-by-intent': {
    title: 'Routing a message by intent',
    group: 'Agent memory and routing',
    fields: [
      {
        label: 'Message',
        kind: 'choice',
        choices: ['Parcel late', 'Return my order', 'Delivery or return'],
        initial: 'Parcel late',
      },
      {
        label: 'Minimum score',
        kind: 'range',
        min: 50,
        max: 100,
        initial: 75,
        step: 5,
        suffix: '',
      },
    ],
    run: (text, limit) => {
      const [tracking, returns] = {
        'Parcel late': [92, 21],
        'Return my order': [17, 88],
        'Delivery or return': [76, 74],
      }[text]
      const unsure = Math.abs(tracking - returns) < 10 || Math.max(tracking, returns) < limit
      return {
        Tracking: tracking,
        Returns: returns,
        Threshold: limit,
        Route: unsure ? 'Ask a follow-up' : tracking > returns ? 'Tracking' : 'Returns',
      }
    },
  },
  'mcp-tool-access-through-a-gateway': {
    title: 'MCP tool access through a gateway',
    group: 'Agent memory and routing',
    fields: [
      {
        label: 'Role',
        kind: 'choice',
        choices: ['Research', 'Editor', 'Unassigned'],
        initial: 'Research',
      },
      {
        label: 'Tool',
        kind: 'choice',
        choices: ['Read catalogue', 'Prepare draft'],
        initial: 'Read catalogue',
      },
      { label: 'Service permits', kind: 'flag', initial: true },
    ],
    run: (role, tool, allowed) => {
      const route = role === 'Editor' || (role === 'Research' && tool === 'Read catalogue')
      return {
        Role: role,
        Requested: tool,
        Gateway: route ? 'Forward' : 'Block',
        Service: !route ? 'Not called' : allowed ? 'Allowed' : 'Denied',
      }
    },
  },
  'semantic-caching-with-redis': {
    title: 'Semantic caching with Redis',
    group: 'Agent memory and routing',
    fields: [
      { label: 'Match score', kind: 'range', min: 0, max: 100, initial: 92, step: 1, suffix: '' },
      { label: 'Same FAQ scope', kind: 'flag', initial: true },
      { label: 'Still current', kind: 'flag', initial: true },
    ],
    run: (score, same, fresh) => ({
      Score: score,
      Scope: same ? 'Matches' : 'Different',
      Age: fresh ? 'Current' : 'Expired',
      Decision: same && fresh && score >= 85 ? 'Reuse public answer' : 'Request a fresh answer',
    }),
  },
  'choosing-an-ai-gateway-route': {
    title: 'Choosing an AI gateway route',
    group: 'Agent memory and routing',
    fields: [
      { label: 'Task', kind: 'choice', choices: ['Summary', 'Search index'], initial: 'Summary' },
      {
        label: 'Available route',
        kind: 'choice',
        choices: ['Text', 'Vectors', 'Both'],
        initial: 'Text',
      },
      { label: 'Preview enabled', kind: 'flag', initial: true },
    ],
    run: (task, route, enabled) => {
      const need = task === 'Summary' ? 'Text' : 'Vectors'
      return {
        Required: need,
        Available: route,
        Decision: !enabled
          ? 'Check environment access'
          : route === need || route === 'Both'
            ? 'Route available'
            : 'Choose a compatible model',
      }
    },
  },
  'firebase-ai-logic-responses': {
    title: 'Firebase AI Logic responses',
    group: 'Agent memory and routing',
    fields: [
      { label: 'Network', kind: 'choice', choices: ['Online', 'Offline'], initial: 'Online' },
      {
        label: 'Reply',
        kind: 'choice',
        choices: ['Waiting', 'Text', 'Empty', 'Blocked'],
        initial: 'Waiting',
      },
    ],
    run: (network, reply) => {
      const online = network === 'Online'
      return {
        Draft: 'Still editable',
        Connection: network,
        Result: !online
          ? 'No request sent'
          : reply === 'Text'
            ? 'A morning in the hills'
            : reply === 'Waiting'
              ? 'Suggesting a title…'
              : reply === 'Blocked'
                ? 'Suggestion unavailable'
                : 'No title returned',
        Action: !online
          ? 'Retry when connected'
          : reply === 'Waiting'
            ? 'Wait or keep editing'
            : reply === 'Text'
              ? 'Accept or edit'
              : 'Keep your own title',
      }
    },
  },
}
