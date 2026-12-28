import { example, flag, range, choice, outcome } from './caseKit.js'

export const delivery = {
  'integration-testing': example(
    'Repeat a booking',
    [
      flag('Repeat the request', true),
      flag('Reuse the request ID', true),
      flag('Check earlier bookings', true),
    ],
    (again, same, check) => {
      const count = again && (!same || !check) ? 2 : 1
      return outcome(
        count === 2 ? 'Two booking records' : 'One reservation saved',
        !again
          ? 'The first request created reservation B17. Repeat it to check the full service.'
          : !same
            ? 'A fresh ID looks like a new reservation. Retry the same operation with its first ID.'
            : check
              ? 'The second request found the earlier result and returned it.'
              : 'The service skipped its earlier result and created an extra record.',
        [
          ['Service calls', again ? '2' : '1'],
          ['First reply', 'B17'],
          ['Second reply', !again ? '—' : count === 1 ? 'B17' : 'B18'],
          ['Rows in database', String(count)],
        ],
        count === 2,
      )
    },
  ),
  playwright: example(
    'Back to a ticket list',
    [
      choice('Filter', 'Unassigned', 'Urgent', 'All'),
      range('Page', 2, 1, 4),
      flag('Restore list on Back', true),
    ],
    (filter, page, keep) => {
      const before = filter + ' · page ' + page
      const after = keep ? before : 'All · page 1'
      return outcome(
        before === after ? 'Browser check passed' : 'List position lost',
        'The test opens a record and goes back. It compares the visible page and filter with their starting values.',
        [
          ['Start', before],
          ['Visit', 'Ticket #' + (page * 10 - 2)],
          ['After Back', after],
        ],
        before !== after,
        { snippet: 'Expected “' + before + '”\nReceived “' + after + '”' },
      )
    },
  ),
  docker: example(
    'Package a report worker',
    [
      choice('Run in', 'Test', 'Production'),
      choice('Image', 'Build 42', 'Build 43'),
      flag('Read queue at startup', true),
    ],
    (env, version, config) => {
      const safe = config || env === 'Test'
      const queue = config ? env.toLowerCase() : 'test'
      return outcome(
        !safe
          ? 'Wrong queue selected'
          : version === 'Build 42'
            ? 'Tested package selected'
            : 'Different package selected',
        !safe
          ? 'This sample image has a fixed test queue. Load settings when the container starts.'
          : version === 'Build 42'
            ? 'The same packaged code can read a different queue setting when started.'
            : 'Build 43 has no test record in this exercise. Check it before release.',
        [
          ['Package', version],
          ['Container', env],
          ['Reads from', queue + '-reports'],
        ],
        !safe || version !== 'Build 42',
      )
    },
  ),
  kubernetes: example(
    'Replace a service copy',
    [
      range('Existing ready copies', 2, 0, 3),
      flag('New copy has started', true),
      flag('New copy passed readiness'),
    ],
    (ready, start, passed) => {
      const count = ready + Number(start && passed)
      return outcome(
        count + ' copies receiving requests',
        !start
          ? 'The new copy has not started. Its check cannot pass yet.'
          : !passed
            ? 'A running process may still be loading. Keep requests away until the check passes.'
            : 'The new copy can now take requests alongside the others.',
        [
          ['Running', String(ready + Number(start))],
          ['Waiting', start && !passed ? '1' : '0'],
          ['Ready', String(count)],
        ],
        count === 0,
      )
    },
  ),
  cicd: example(
    'Promote build 42',
    [
      flag('Tests passed', true),
      flag('Practice release worked', true),
      choice('Package to release', 'Build 42', 'Build 43'),
      flag('Team approved'),
    ],
    (tests, smoke, artifact, approve) => {
      const ok = tests && smoke && artifact === 'Build 42' && approve
      const why = !tests
        ? 'Fix the failing test first.'
        : !smoke
          ? 'The practice release failed its quick check.'
          : artifact !== 'Build 42'
            ? 'Build 43 has not passed these checks. Choose the package you tested.'
            : !approve
              ? 'This example team asks for a release review.'
              : 'The same package passed checks and review. The public copy can now change.'
      return outcome(
        ok ? 'Ready to publish' : 'Keep the current build',
        why,
        [
          ['Tested', tests ? 'Build 42' : 'Failed'],
          ['Practice site', tests && smoke ? 'Build 42' : 'No working release'],
          ['Public site', ok ? 'Build 42' : 'Build 41'],
        ],
        !ok,
      )
    },
  ),
  'github-actions': example(
    'Documentation changes',
    [choice('Event', 'Pull request', 'Push to main'), flag('Links work', true)],
    (event, ok) => {
      const publish = event === 'Push to main' && ok
      return outcome(
        !ok ? 'Broken link found' : publish ? 'Publish the handbook' : 'Check proposed changes',
        !ok
          ? 'The link check stops publication. The current site stays available.'
          : publish
            ? 'The trusted branch passed its checks. A separate job can publish the site.'
            : 'In this example the review job reads the project and reports errors. It has no permission to publish.',
        [
          ['Event', event],
          ['Link check', ok ? 'Passed' : 'Failed'],
          ['Publish job', publish ? 'Runs' : 'Skipped'],
        ],
        !ok,
      )
    },
  ),
  'aws-ec2': example(
    'Replace a converter',
    [
      choice('Machine setup', 'Saved image', 'Empty machine'),
      flag('Input in separate storage', true),
      flag('Replace the machine'),
    ],
    (setup, external, replace) => {
      const library = !replace || setup === 'Saved image',
        files = external || !replace
      return outcome(
        library && files ? 'Converter ready' : 'Recovery needed',
        !files
          ? 'Files kept only on the old temporary disk are missing in this exercise.'
          : !library
            ? 'The required conversion library was never installed on the new machine.'
            : 'A repeatable machine image restores the library. Separate storage keeps the input files available.',
        [
          ['Machine', replace ? 'New' : 'Original'],
          ['Library', library ? 'Installed' : 'Missing'],
          ['Files', files ? 'Available' : 'Unavailable'],
        ],
        !library || !files,
      )
    },
  ),
  'aws-s3': example(
    'Private report download',
    [
      flag('Report owner', true),
      range('Minutes after link was issued', 3, 0, 20),
      choice('Lifetime', '5 min', '15 min'),
    ],
    (owner, age, lifetime) => {
      const expired = age >= parseInt(lifetime, 10)
      return outcome(
        !owner ? 'No link issued' : expired ? 'Download link expired' : 'Link within its lifetime',
        !owner
          ? 'The app checks ownership before issuing a new link.'
          : expired
            ? 'The owner can request a fresh link. The report itself stays private.'
            : 'Someone with a still-valid link can use it. Share it only with the intended reader. This example creates no real URL.',
        [
          ['Report', 'report-12.pdf'],
          ['New link', owner ? 'Issued' : 'Denied'],
          ['Time left', owner ? Math.max(0, parseInt(lifetime, 10) - age) + ' min' : '—'],
        ],
        !owner || expired,
      )
    },
  ),
  vpc: example(
    'Trace a network route',
    [
      choice('Start', 'Visitor', 'App server'),
      choice('Destination', 'Website', 'Database'),
      flag('App may reach database', true),
    ],
    (from, to, db) => {
      const ok = to === 'Website' || (from === 'App server' && db)
      return outcome(
        ok ? 'Route available' : 'Connection blocked',
        to === 'Website'
          ? 'The public entrance forwards web requests to an app server.'
          : from === 'Visitor'
            ? 'The example database accepts only internal app traffic. Visitors must use the website.'
            : db
              ? 'The app can reach the private database. Each user still needs permission to read a record.'
              : 'The app lacks the required network access in this example.',
        [
          ['From', from],
          ['Through', to === 'Website' ? 'Public entrance' : 'Private route'],
          ['To', to],
        ],
        !ok,
      )
    },
  ),
  'load-balancers': example(
    'Traffic during an update',
    [
      range('New requests', 12, 1, 50),
      flag('Drain old server', true),
      flag('Replacement ready', true),
    ],
    (n, drain, ready) => {
      const a = drain ? 0 : ready ? Math.ceil(n / 2) : n
      const b = ready ? n - a : 0
      return outcome(
        a + b === 0 ? 'No ready destination' : 'Requests assigned',
        a + b === 0
          ? 'Keep the original server available until its replacement is ready.'
          : 'Two old downloads can finish on the first server. The chart counts only the new requests.',
        [
          ['Old server', String(a)],
          ['Replacement', String(b)],
          ['Waiting', String(n - a - b)],
        ],
        a + b === 0,
        {
          bars: [
            ['Original', (100 * a) / n],
            ['New', (100 * b) / n],
          ],
        },
      )
    },
  ),
  nginx: example(
    'Route a request',
    [choice('Address', '/logo.svg', '/api/orders', '/feed'), flag('Buffer the feed')],
    (url, buffer) => {
      const asset = url === '/logo.svg',
        feed = url === '/feed'
      const wait = feed && buffer
      return outcome(
        asset ? 'Serve a file' : feed ? 'Forward to live service' : 'Forward to app',
        wait
          ? 'Waiting for a full batch can delay a live update. Try switching buffering off for this stream.'
          : asset
            ? 'The logo can come from the static folder. The request never reaches the application.'
            : feed
              ? 'Updates are passed along as they arrive in this example.'
              : 'The app looks up the visitor’s order before replying.',
        [
          ['Request', 'GET ' + url],
          ['Destination', asset ? 'Static folder' : feed ? 'Event feed' : 'Order service'],
          [
            'Reply',
            wait
              ? 'Grouped updates'
              : feed
                ? 'One event at a time'
                : asset
                  ? 'Image'
                  : 'Order data',
          ],
        ],
        wait,
      )
    },
  ),
  netlify: example(
    'Publish the handbook',
    [
      choice('Git event', 'Pull request', 'Push to main'),
      flag('Build passes', true),
      choice('Publish folder', 'dist', 'wrong-folder'),
    ],
    (event, ok, folder) => {
      const valid = ok && folder === 'dist',
        main = event === 'Push to main'
      return outcome(
        !ok
          ? 'Build failed'
          : !valid
            ? 'Folder missing'
            : main
              ? 'Production updated'
              : 'Preview only',
        !valid
          ? 'The previous release remains active. Check the build and output folder.'
          : main
            ? 'A successful main build updates the public site. This is a local model of the release.'
            : 'In this example a review branch has a separate preview address. The public version stays the same.',
        [
          ['Build', ok ? 'Passed' : 'Failed'],
          ['Publishes', valid ? folder : 'Nothing'],
          ['Public site', main && valid ? 'New version' : 'Previous version'],
        ],
        !valid,
      )
    },
  ),
  render: example(
    'Background report',
    [
      flag('Request accepted', true),
      flag('Worker running', true),
      range('Rows processed', 60, 0, 100, '%', 5),
      flag('Save to durable storage', true),
    ],
    (received, running, n, saved) => {
      const done = received && n === 100
      const title = !received
        ? 'Waiting for request'
        : done
          ? saved
            ? 'Report ready'
            : 'Save still needed'
          : running
            ? 'Building report'
            : 'Job queued'
      return outcome(
        title,
        !received
          ? 'The web service must accept the job before a worker can start.'
          : done && !saved
            ? 'A file left only on the worker may disappear after a restart.'
            : done
              ? 'The worker saved a report that the web service can now offer to the visitor.'
              : 'Check the job number while the worker processes the file. The browser is free to do other work.',
        [
          ['Receipt', received ? '202 · Job 57' : 'None'],
          ['Progress', received ? n + '%' : '—'],
          ['Download', done && saved ? 'Ready' : 'Unavailable'],
        ],
        done && !saved,
      )
    },
  ),
}
