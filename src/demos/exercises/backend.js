// Deterministic local examples. The standalone samples use the same inputs and functions.
export const backend = {
  'api-contract-design': {
    title: 'API contract design',
    group: 'API design and documentation',
    fields: [
      { label: 'Operation', kind: 'choice', choices: ['Reserve', 'Read'], initial: 'Reserve' },
      {
        label: 'Seat',
        kind: 'choice',
        choices: ['Available', 'Occupied', 'Missing'],
        initial: 'Available',
      },
    ],
    run: (action, seat) => ({
      Status: seat === 'Missing' ? 404 : action === 'Read' ? 200 : seat === 'Occupied' ? 409 : 201,
      Message:
        seat === 'Missing'
          ? 'Seat not found'
          : action === 'Read'
            ? seat
            : seat === 'Occupied'
              ? 'Pick another seat'
              : 'Seat reserved',
    }),
  },
  'openapi-specifications': {
    title: 'OpenAPI specifications',
    group: 'API design and documentation',
    fields: [
      {
        label: 'Resource',
        kind: 'choice',
        choices: ['products', 'books', 'orders'],
        initial: 'products',
      },
      { label: 'Identifier', kind: 'choice', choices: ['id', 'number', 'slug'], initial: 'id' },
    ],
    run: (resource, key) => ({
      Endpoint: 'GET /' + resource + '/{' + key + '}',
      Parameter: JSON.stringify({
        in: 'path',
        name: key,
        required: true,
        schema: { type: key === 'slug' ? 'string' : 'integer' },
      }),
      Responses: '200, 404',
    }),
  },
  'document-a-sentry-api-endpoint': {
    title: 'Document a Sentry API endpoint',
    group: 'API design and documentation',
    fields: [
      { label: 'Project', kind: 'choice', choices: ['Demo', 'Empty', 'Unknown'], initial: 'Demo' },
      { label: 'Include resolved', kind: 'flag', initial: false },
    ],
    run: (project, include) => ({
      Query: 'includeResolved=' + include,
      Status: project === 'Unknown' ? 404 : 200,
      Example:
        project === 'Unknown'
          ? 'Project not found'
          : project === 'Empty'
            ? '[]'
            : JSON.stringify(include ? [{ id: 1 }, { id: 2 }] : [{ id: 1 }]),
    }),
  },
  'typespec-api-operations': {
    title: 'TypeSpec API operations',
    group: 'API design and documentation',
    fields: [
      {
        label: 'Resource',
        kind: 'choice',
        choices: ['books', 'shows', 'orders'],
        initial: 'books',
      },
      {
        label: 'Action',
        kind: 'choice',
        choices: ['List', 'Create', 'Edit', 'Remove'],
        initial: 'List',
      },
    ],
    run: (resource, action) => ({
      Method: { List: 'GET', Create: 'POST', Edit: 'PATCH', Remove: 'DELETE' }[action],
      Path: '/' + resource + (['Edit', 'Remove'].includes(action) ? '/{id}' : ''),
      Body: action === 'Create' ? 'New resource' : action === 'Edit' ? 'Changed fields' : 'None',
    }),
  },
  'error-handling-patterns': {
    title: 'Error handling patterns',
    group: 'API design and documentation',
    fields: [
      {
        label: 'Problem',
        kind: 'choice',
        choices: ['Expired', 'Busy', 'Unexpected'],
        initial: 'Expired',
      },
      { label: 'Include reference', kind: 'flag', initial: true },
    ],
    run: (issue, ref) => ({
      Action: {
        Expired: 'Create a fresh export',
        Busy: 'Try again later',
        Unexpected: 'Contact support',
      }[issue],
      Status: { Expired: 410, Busy: 503, Unexpected: 500 }[issue],
      Reference: ref ? 'report-42' : 'No public reference',
    }),
  },
  'node-request-middleware': {
    title: 'Node request middleware',
    group: 'API design and documentation',
    fields: [
      { label: 'Signed in', kind: 'flag', initial: true },
      { label: 'Has title', kind: 'flag', initial: false },
    ],
    run: (signed, title) => ({
      Route: !signed
        ? 'Session check'
        : !title
          ? 'Session → Validate'
          : 'Session → Validate → Save',
      Status: !signed ? 401 : !title ? 422 : 201,
      Writes: Number(signed && title),
    }),
  },
  'ports-and-adapters': {
    title: 'Ports and adapters',
    group: 'Services and event flows',
    fields: [
      { label: 'Adapter', kind: 'choice', choices: ['Memory', 'Database'], initial: 'Memory' },
      { label: 'Party size', kind: 'range', min: 1, max: 12, initial: 6, step: 1, suffix: '' },
    ],
    run: (adapter, size) => ({
      Booking: size <= 8 ? 'Room available' : 'Exceeds capacity',
      Port: 'checkCapacity(' + size + ')',
      Adapter: adapter,
      Capacity: 8,
    }),
  },
  'service-boundaries': {
    title: 'Service boundaries',
    group: 'Services and event flows',
    fields: [
      { label: 'Change', kind: 'choice', choices: ['Stock', 'Description'], initial: 'Stock' },
      {
        label: 'Caller',
        kind: 'choice',
        choices: ['Catalogue', 'Warehouse'],
        initial: 'Catalogue',
      },
    ],
    run: (change, caller) => {
      const owner = change === 'Stock' ? 'Warehouse' : 'Catalogue'
      return {
        Owner: owner,
        Route: owner === caller ? 'Handle locally' : caller + ' → ' + owner,
        Writer: owner + ' only',
      }
    },
  },
  'cqrs-read-and-write-models': {
    title: 'CQRS read and write models',
    group: 'Services and event flows',
    fields: [
      { label: 'New orders', kind: 'range', min: 0, max: 8, initial: 3, step: 1, suffix: '' },
      { label: 'Summary updated', kind: 'flag', initial: false },
    ],
    run: (orders, ready) => ({
      Confirmed: 20 + orders,
      Visible: 20 + (ready ? orders : 0),
      Waiting: ready ? 0 : orders,
    }),
  },
  'event-store-design': {
    title: 'Event store design',
    group: 'Services and event flows',
    fields: [
      { label: 'Expected version', kind: 'range', min: 3, max: 6, initial: 5, step: 1, suffix: '' },
      { label: 'Copies requested', kind: 'range', min: 1, max: 4, initial: 2, step: 1, suffix: '' },
    ],
    run: (version, count) => {
      const ok = version === 5 && count <= 3
      return {
        Decision:
          version !== 5 ? 'Reload the stream' : ok ? 'Append reservation' : 'Insufficient copies',
        Version: ok ? 6 : 5,
        Remaining: ok ? 3 - count : 3,
      }
    },
  },
  'rebuild-a-projection': {
    title: 'Rebuild a projection',
    group: 'Services and event flows',
    fields: [
      { label: 'Processed events', kind: 'range', min: 1, max: 3, initial: 3, step: 1, suffix: '' },
      { label: 'Replay last', kind: 'flag', initial: true },
      { label: 'Use checkpoint', kind: 'flag', initial: true },
    ],
    run: (n, replay, checkpoint) => {
      const events = [5, -2, 4].slice(0, n)
      const sum = events.reduce((a, b) => a + b, 0)
      return {
        Tickets: sum + (replay && !checkpoint ? events[n - 1] : 0),
        Expected: sum,
        Offsets: events.map((v, i) => i + 1).join(', '),
        Checkpoint: checkpoint ? n : 'Disabled',
      }
    },
  },
  'saga-compensation': {
    title: 'Saga compensation',
    group: 'Services and event flows',
    fields: [
      { label: 'Shuttle available', kind: 'flag', initial: false },
      { label: 'Room release succeeds', kind: 'flag', initial: true },
    ],
    run: (shuttle, released) => ({
      Booking: shuttle ? 'Confirmed' : released ? 'Cancelled' : 'Needs attention',
      Room: shuttle ? 'Reserved' : released ? 'Released' : 'Waiting for release',
      Shuttle: shuttle ? 'Reserved' : 'Unavailable',
    }),
  },
  'durable-workflows': {
    title: 'Durable workflows',
    group: 'Services and event flows',
    fields: [
      { label: 'Completed steps', kind: 'range', min: 0, max: 3, initial: 2, step: 1, suffix: '' },
      { label: 'Worker restarted', kind: 'flag', initial: true },
    ],
    run: (n, restart) => {
      const steps = ['Check artwork', 'Prepare files', 'Send notice']
      return {
        Next: steps[n] || 'Complete',
        Recorded: n,
        History: restart ? 'Replay completed steps' : 'Continue in current worker',
        Key: n < 3 ? 'order-72-' + n : 'Finished',
      }
    },
  },
  'durable-objects-coordination': {
    title: 'Durable Objects coordination',
    group: 'Services and event flows',
    fields: [
      { label: 'Seats', kind: 'range', min: 0, max: 2, initial: 1, step: 1, suffix: '' },
      { label: 'First visitor', kind: 'choice', choices: ['Ari', 'Lee'], initial: 'Ari' },
    ],
    run: (seats, first) => {
      const queue = first === 'Ari' ? ['Ari', 'Lee'] : ['Lee', 'Ari']
      return {
        Accepted: queue.slice(0, seats).join(', ') || 'None',
        Waiting: queue.slice(seats).join(', ') || 'None',
        Owner: 'study-room-7',
      }
    },
  },
  'go-worker-pools': {
    title: 'Go worker pools',
    group: 'Concurrent work and cleanup',
    fields: [
      { label: 'Photos', kind: 'range', min: 1, max: 100, initial: 35, step: 1, suffix: '' },
      { label: 'Workers', kind: 'range', min: 1, max: 12, initial: 4, step: 1, suffix: '' },
    ],
    run: (jobs, workers) => ({
      Waves: Math.ceil(jobs / workers),
      'First wave': Math.min(jobs, workers),
      Waiting: Math.max(0, jobs - workers),
    }),
  },
  'rust-async-backpressure': {
    title: 'Rust async backpressure',
    group: 'Concurrent work and cleanup',
    fields: [
      { label: 'Events', kind: 'range', min: 1, max: 40, initial: 18, step: 1, suffix: '' },
      { label: 'Capacity', kind: 'range', min: 2, max: 20, initial: 8, step: 1, suffix: '' },
      { label: 'Policy', kind: 'choice', choices: ['Wait', 'Reject'], initial: 'Wait' },
    ],
    run: (events, limit, policy) => ({
      Buffered: Math.min(events, limit),
      Waiting: policy === 'Wait' ? Math.max(0, events - limit) : 0,
      Rejected: policy === 'Reject' ? Math.max(0, events - limit) : 0,
      Policy: policy,
    }),
  },
  'python-asyncio-concurrency': {
    title: 'Python asyncio concurrency',
    group: 'Concurrent work and cleanup',
    fields: [
      { label: 'Feeds', kind: 'range', min: 1, max: 50, initial: 12, step: 1, suffix: '' },
      { label: 'Concurrency', kind: 'range', min: 1, max: 10, initial: 3, step: 1, suffix: '' },
    ],
    run: (feeds, limit) => ({
      'Estimated time': Math.ceil(feeds / limit) * 200 + ' ms',
      Serial: feeds * 200 + ' ms',
      Peak: Math.min(feeds, limit),
    }),
  },
  'python-task-queues': {
    title: 'Python task queues',
    group: 'Concurrent work and cleanup',
    fields: [
      {
        label: 'Stop point',
        kind: 'choice',
        choices: ['Before save', 'After save', 'Acknowledged'],
        initial: 'Before save',
      },
      { label: 'Redeliver', kind: 'flag', initial: true },
    ],
    run: (stage, retry) => {
      const saved = stage !== 'Before save'
      return {
        Next:
          stage === 'Acknowledged'
            ? 'Complete'
            : !retry
              ? 'Waiting'
              : saved
                ? 'Reuse report and acknowledge'
                : 'Generate and save report',
        Reports: Number(saved || retry),
        Stored: saved ? 'Already saved' : 'No previous result',
      }
    },
  },
  'retry-delays-in-python': {
    title: 'Retry delays in Python',
    group: 'Concurrent work and cleanup',
    fields: [
      { label: 'Failed attempt', kind: 'range', min: 1, max: 6, initial: 3, step: 1, suffix: '' },
      {
        label: 'Failure',
        kind: 'choice',
        choices: ['Temporary', 'Invalid input'],
        initial: 'Temporary',
      },
    ],
    run: (n, reason) => ({
      Next:
        reason === 'Invalid input'
          ? 'Fix the request'
          : n === 6
            ? 'Stop retrying'
            : Math.min(4000, 250 * 2 ** (n - 1)) + ' ms',
      Attempt: n,
      Limit: 6,
    }),
  },
  'python-resource-cleanup': {
    title: 'Python resource cleanup',
    group: 'Concurrent work and cleanup',
    fields: [
      { label: 'Failure halfway', kind: 'flag', initial: true },
      { label: 'Use context manager', kind: 'flag', initial: true },
    ],
    run: (failed, managed) => ({
      Handle: managed || !failed ? 'Closed' : 'Still open',
      Outcome: failed ? 'Import failed' : 'Import complete',
      Cleanup: managed ? 'On block exit' : 'Success path only',
    }),
  },
  'cloudflare-worker-request-scope': {
    title: 'Cloudflare Worker request scope',
    group: 'Cloudflare services',
    fields: [
      {
        label: 'Store',
        kind: 'choice',
        choices: ['Shared variable', 'Request local'],
        initial: 'Shared variable',
      },
      { label: 'Overlap requests', kind: 'flag', initial: true },
    ],
    run: (scope, overlap) => ({
      First: overlap && scope === 'Shared variable' ? 'order-B' : 'order-A',
      Second: 'order-B',
      Isolation:
        overlap && scope === 'Shared variable' ? 'Crossed references' : 'Correct references',
    }),
  },
  'local-workers-development': {
    title: 'Local Workers development',
    group: 'Cloudflare services',
    fields: [
      { label: 'Binding configured', kind: 'flag', initial: true },
      { label: 'Sample product present', kind: 'flag', initial: false },
    ],
    run: (binding, product) => ({
      Result: !binding
        ? 'Configure local binding'
        : product
          ? 'Return sample item'
          : 'Product unavailable',
      Status: !binding ? 500 : product ? 200 : 404,
      Source: 'Local fixture',
    }),
  },
  'workers-cpu-profiling': {
    title: 'Workers CPU profiling',
    group: 'Cloudflare services',
    fields: [
      { label: 'CPU time', kind: 'range', min: 5, max: 100, initial: 35, step: 5, suffix: 'ms' },
      {
        label: 'Network wait',
        kind: 'range',
        min: 0,
        max: 450,
        initial: 150,
        step: 10,
        suffix: 'ms',
      },
    ],
    run: (cpu, wait) => ({
      Duration: cpu + wait + ' ms',
      'CPU share': Math.round((100 * cpu) / (cpu + wait)) + '%',
      Inspect: cpu > wait ? 'Transformation' : 'Network dependency',
    }),
  },
  'wrangler-environments': {
    title: 'Wrangler environments',
    group: 'Cloudflare services',
    fields: [
      { label: 'Target', kind: 'choice', choices: ['Preview', 'Staging'], initial: 'Preview' },
      { label: 'Binding available', kind: 'flag', initial: true },
    ],
    run: (target, bound) => ({
      Environment: target,
      Binding: bound ? 'CATALOG_' + target.toUpperCase() : 'Missing',
      Next: bound ? 'Inspect matching local data' : 'Stop and configure this target',
    }),
  },
  'cloudflare-email-routing': {
    title: 'Cloudflare email routing',
    group: 'Cloudflare services',
    fields: [
      {
        label: 'Alias',
        kind: 'choice',
        choices: ['support', 'sales', 'unknown'],
        initial: 'support',
      },
      { label: 'Target verified', kind: 'flag', initial: true },
    ],
    run: (alias, verified) => ({
      Route:
        alias === 'unknown'
          ? 'No matching alias'
          : verified
            ? alias + ' queue'
            : 'Hold for verification',
      Recipient: alias + '@example.test',
      Delivery: 'Simulated only',
    }),
  },
  'firebase-sign-in-state': {
    title: 'Firebase sign-in state',
    group: 'Identity and server boundaries',
    fields: [
      {
        label: 'Session',
        kind: 'choice',
        choices: ['Restoring', 'Ana', 'Mo', 'Signed out'],
        initial: 'Restoring',
      },
      { label: 'Saved bookmarks', kind: 'choice', choices: ['Ana', 'Mo', 'None'], initial: 'Ana' },
    ],
    run: (state, saved) => {
      const ready = ['Ana', 'Mo'].includes(state)
      return {
        'Saved under': saved,
        Screen:
          state === 'Restoring' ? 'Checking session' : ready ? 'Library for ' + state : 'Sign in',
        Bookmarks:
          ready && state === saved
            ? 'Use matching cache'
            : ready
              ? 'Load for current reader'
              : 'Keep hidden',
      }
    },
  },
  'firebase-server-rendering': {
    title: 'Firebase server rendering',
    group: 'Identity and server boundaries',
    fields: [
      { label: 'Page', kind: 'choice', choices: ['Account', 'Help'], initial: 'Account' },
      { label: 'Visitor', kind: 'choice', choices: ['Ana', 'Mo', 'Guest'], initial: 'Ana' },
    ],
    run: (page, user) => {
      const personal = page === 'Account'
      return {
        'Request context': user,
        Content: !personal ? 'Public help' : user === 'Guest' ? 'Sign in' : 'Summary for ' + user,
        'Cache policy': personal ? 'Private · no shared cache' : 'Public content eligible',
      }
    },
  },
  'signing-in-with-neon-auth': {
    title: 'Signing in with Neon Auth',
    group: 'Identity and server boundaries',
    fields: [
      { label: 'Site', kind: 'choice', choices: ['Preview', 'Live'], initial: 'Preview' },
      { label: 'Auth branch', kind: 'choice', choices: ['Live', 'Preview'], initial: 'Live' },
      { label: 'Origin listed', kind: 'flag', initial: true },
    ],
    run: (site, branch, listed) => ({
      Return: site === 'Preview' ? 'preview.example.com' : 'app.example.com',
      Service: branch + ' auth',
      Origin: listed ? 'Listed' : 'Unlisted',
      Check:
        site !== branch
          ? 'Align site and branch'
          : !listed
            ? 'Review trusted origins'
            : 'Ready for a sign-in test',
    }),
  },
  'a-first-api-with-neon-functions': {
    title: 'A first API with Neon Functions',
    group: 'Identity and server boundaries',
    fields: [
      { label: 'Suitable backend', kind: 'flag', initial: false },
      { label: 'Data source', kind: 'choice', choices: ['Preview', 'Live'], initial: 'Preview' },
      { label: 'Date', kind: 'choice', choices: ['Valid', 'Missing'], initial: 'Valid' },
    ],
    run: (existing, source, date) => ({
      Owner: existing ? 'Existing backend' : 'Neon Function',
      Database: source,
      Action:
        source === 'Live'
          ? 'Block preview access'
          : date === 'Missing'
            ? 'Request a date'
            : 'Read available times',
    }),
  },
  'migrating-a-firebase-extension': {
    title: 'Migrating a Firebase extension',
    group: 'Identity and server boundaries',
    fields: [
      {
        label: 'Active handlers',
        kind: 'choice',
        choices: ['Extension only', 'Both', 'Replacement only'],
        initial: 'Extension only',
      },
      { label: 'Event delivered twice', kind: 'flag', initial: true },
      { label: 'Shared duplicate check', kind: 'flag', initial: false },
    ],
    run: (mode, twice, guard) => {
      const calls = (mode === 'Both' ? 2 : 1) * (twice ? 2 : 1)
      return {
        Handlers: mode,
        Invocations: calls,
        Thumbnails: guard ? 1 : calls,
        Duplicates: guard ? 0 : calls - 1,
      }
    },
  },
  'stripe-dashboard-extensions': {
    title: 'Stripe Dashboard extensions',
    group: 'Stripe integrations',
    fields: [
      { label: 'Context', kind: 'choice', choices: ['Customer', 'Search'], initial: 'Customer' },
      { label: 'Read access', kind: 'flag', initial: true },
      {
        label: 'Delivery',
        kind: 'choice',
        choices: ['In transit', 'Delivered', 'None'],
        initial: 'In transit',
      },
    ],
    run: (page, read, delivery) => {
      const visible = page === 'Customer' && read
      return {
        Context: page,
        Access: read ? 'Read only' : 'Denied',
        Panel: !visible
          ? page === 'Search'
            ? 'Select a customer'
            : 'Access required'
          : delivery === 'None'
            ? 'No delivery yet'
            : delivery,
      }
    },
  },
  'stripe-sandbox-testing': {
    title: 'Stripe sandbox testing',
    group: 'Stripe integrations',
    fields: [
      { label: 'Key', kind: 'choice', choices: ['Sandbox A', 'Sandbox B'], initial: 'Sandbox A' },
      {
        label: 'Product',
        kind: 'choice',
        choices: ['Sandbox B', 'Sandbox A'],
        initial: 'Sandbox B',
      },
      {
        label: 'Webhook',
        kind: 'choice',
        choices: ['Sandbox A', 'Sandbox B'],
        initial: 'Sandbox A',
      },
    ],
    run: (key, product, hook) => ({
      Test: key,
      Catalogue: product === key ? 'Matches' : 'Different sandbox',
      Events: hook === key ? 'Correct destination' : 'Wrong destination',
      Decision: key === product && key === hook ? 'Rehearse checkout' : 'Fix test settings first',
    }),
  },
  'planning-a-stripe-checkout': {
    title: 'Planning a Stripe checkout',
    group: 'Stripe integrations',
    fields: [
      { label: 'Order', kind: 'choice', choices: ['Ticket', 'Membership'], initial: 'Ticket' },
      {
        label: 'Server status',
        kind: 'choice',
        choices: ['Paid', 'Pending', 'Failed'],
        initial: 'Paid',
      },
      { label: 'Already fulfilled', kind: 'flag', initial: false },
    ],
    run: (order, state, done) => ({
      Mode: order === 'Ticket' ? 'payment' : 'subscription',
      Status: state,
      Action: done
        ? 'Keep existing record'
        : state === 'Paid'
          ? 'Grant access once'
          : state === 'Pending'
            ? 'Wait for confirmation'
            : 'Offer another attempt',
      Later: order === 'Ticket' ? 'Track the order' : 'Handle renewal and cancellation',
    }),
  },
}
