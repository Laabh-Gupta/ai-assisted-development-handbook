import { example, flag, range, choice, field, outcome } from './caseKit.js'

export const server = {
  'mvc-architecture': example(
    'Library renewal',
    [range('Days overdue', 0, 0, 12), flag('Another reader is waiting')],
    (late, held) => {
      const ok = !late && !held
      const reason = held
        ? 'There is a hold for another reader.'
        : late
          ? 'Return the overdue copy to the desk.'
          : 'Your book is now due on 22 June.'
      return outcome(
        ok ? 'Renewed for 14 days' : 'Renewal declined',
        reason,
        [
          ['Controller', 'Request for copy 407'],
          ['Model', ok ? 'Renewal allowed' : 'No date change'],
          ['View', ok ? 'Due 22 June' : 'Due 8 June'],
        ],
        !ok,
      )
    },
  ),
  nodejs: example(
    'Thumbnail service',
    [range('Upload completed', 70, 0, 100, '% ', 5), flag('Worker available', true)],
    (n, free) => {
      const ready = n === 100
      return outcome(
        !ready ? 'Receiving file…' : free ? 'Thumbnail ready' : 'Waiting for a worker',
        !ready
          ? 'The service is taking the file in chunks. Other visitors can send requests in the meantime.'
          : free
            ? 'A separate worker made the small preview. The original file is still available.'
            : 'The upload has finished. Another worker can take job 43 later.',
        [
          ['Stored', n / 5 + ' of 20 MB'],
          ['Receipt', ready ? '202 · Job 43' : 'Not yet issued'],
          ['Thumbnail', ready ? (free ? '320 × 180 px' : 'Queued') : 'No job yet'],
        ],
        false,
        {
          bars: [
            ['Upload', n],
            ['Preview', ready && free ? 100 : 0],
          ],
        },
      )
    },
  ),
  fastify: example(
    'Public author profile',
    [field('Author number', '42'), flag('Include biography', true)],
    (id, bio) => {
      const valid = /^[1-9]\d{0,6}$/.test(id)
      const found = id === '42' || id === '17'
      const label = !valid
        ? '400 · Invalid number'
        : !found
          ? '404 · No matching author'
          : '200 · Public profile'
      const name = id === '42' ? 'Noor' : 'Inez'
      return outcome(
        label,
        found
          ? 'The reply includes only fields selected for the public page. A stored email never appears here.'
          : 'Try an author number such as 42 or 17. A word and an unknown number have different errors.',
        [
          ['Request', 'GET /authors/' + (id || '—')],
          ['Format check', valid ? 'Passed' : 'Stopped'],
          ['Database lookup', valid ? (found ? 'Found' : 'Missing') : 'Skipped'],
        ],
        !found,
        {
          snippet: JSON.stringify(
            found
              ? { name, ...(bio ? { bio: name === 'Noor' ? 'Illustrator' : 'Editor' } : {}) }
              : { error: label.slice(6) },
            null,
            2,
          ),
        },
      )
    },
  ),
  expressjs: example(
    'Create a team note',
    [
      field('Note', 'Bring the first sketch'),
      flag('Signed in', true),
      flag('Member of Team A', true),
    ],
    (value, signed, member) => {
      const body = value.trim()
      const status = !body
        ? '400 · Missing note'
        : !signed
          ? '401 · Sign in'
          : !member
            ? '403 · Access denied'
            : '201 · Note created'
      return outcome(
        status,
        !body
          ? 'An empty note stops at the first check.'
          : !signed
            ? 'The app must know who is making this request.'
            : !member
              ? 'Signing in alone does not give access to this workspace.'
              : 'The service accepts this note only after all three checks pass.',
        [
          ['Message', body || 'Empty'],
          ['Identity', !body ? 'Skipped' : signed ? 'Member 7' : 'Missing'],
          ['Workspace', !body || !signed ? 'Skipped' : member ? 'Team A' : 'No membership'],
        ],
        !status.startsWith('201'),
      )
    },
  ),
  fastapi: example(
    'Book the meeting room',
    [
      range('Start hour', 10, 8, 18, ':00'),
      range('End hour', 12, 8, 18, ':00'),
      flag('Room already booked'),
    ],
    (start, end, busy) => {
      const valid = end > start
      return outcome(
        !valid ? '422 · Check the times' : busy ? '409 · Room taken' : '201 · Room booked',
        !valid
          ? 'The end must be later than the start. Skip the availability check.'
          : busy
            ? 'The times make sense, but someone else has the room.'
            : 'Both checks passed. The reservation can now be recorded.',
        [
          ['Booking', start + ':00 – ' + end + ':00'],
          ['Length', valid ? end - start + ' h' : 'Invalid'],
          ['Available', valid ? (busy ? 'No' : 'Yes') : 'Not checked'],
        ],
        !valid || busy,
      )
    },
  ),
  uvicorn: example(
    'Live event feed',
    [
      range('Opened connections', 6, 1, 12),
      range('Visitors who left', 2, 0, 12),
      flag('Clean up after disconnect', true),
    ],
    (opened, left, clean) => {
      const ended = Math.min(opened, left),
        lost = clean ? 0 : ended
      return outcome(
        opened - ended + ' watching',
        lost
          ? 'The feed keeps preparing updates for absent viewers. Enable cleanup to release those subscriptions.'
          : 'Only connected viewers need updates. The single status page can still reply.',
        [
          ['Disconnected', String(ended)],
          ['Subscriptions', String(opened - ended + lost)],
          ['Wasted subscriptions', String(lost)],
        ],
        lost > 0,
        {
          bars: [
            ['In use', (100 * (opened - ended)) / opened],
            ['Left open', (100 * lost) / opened],
          ],
        },
      )
    },
  ),
  'spring-boot': example(
    'Return a purchase',
    [
      range('Days since purchase', 14, 0, 60),
      choice('Return policy', '14 days', '30 days'),
      flag('Already refunded'),
    ],
    (days, policy, paid) => {
      const cutoff = parseInt(policy, 10),
        ok = !paid && days <= cutoff
      return outcome(
        paid ? 'Refund already recorded' : ok ? 'Return accepted' : 'Return window closed',
        paid
          ? 'The second request reuses the old decision. No extra refund is made.'
          : ok
            ? 'This store includes the final day of its return window.'
            : 'The return request arrived after the last eligible day.',
        [
          ['Policy', policy],
          ['Days elapsed', String(days)],
          ['New refunds', ok ? '1' : '0'],
        ],
        !ok,
      )
    },
  ),
  gunicorn: example(
    'Report workers',
    [
      range('Workers', 3, 1, 8),
      range('Long reports', 3, 0, 10),
      flag('Queue slow reports separately'),
    ],
    (workers, jobs, queue) => {
      const free = queue ? workers : Math.max(0, workers - jobs)
      return outcome(
        free ? 'A worker can reply now' : 'Next visitor must wait',
        queue
          ? 'A separate queue handles reports. The web workers can take short requests.'
          : 'In this example a worker takes one request at a time. Each long report keeps one busy.',
        [
          ['Available', free + ' of ' + workers],
          ['Busy', String(workers - free)],
          ['Waiting reports', String(queue ? jobs : Math.max(0, jobs - workers))],
        ],
        !free,
        {
          bars: [
            ['Busy', (100 * (workers - free)) / workers],
            ['Available', (100 * free) / workers],
          ],
        },
      )
    },
  ),
  'better-auth': example(
    'Open a notebook',
    [choice('Session', 'Active', 'Expired', 'Signed out'), flag('Member of the notebook', true)],
    (session, member) => {
      const signed = session === 'Active',
        ok = signed && member
      return outcome(
        !signed ? 'Sign in again' : !member ? 'Ask the owner for access' : 'Notebook opened',
        !signed
          ? 'No current session means no private notes.'
          : !member
            ? 'A valid session identifies you. The owner still controls who can open this notebook.'
            : 'The server recognised the current session and found this person on the notebook’s list.',
        [
          ['Session', session],
          ['Notebook access', signed ? (member ? 'Allowed' : 'Denied') : 'Skipped'],
          ['Private notes', ok ? '2 visible' : 'None returned'],
        ],
        !ok,
      )
    },
  ),
  'spring-security': example(
    'Publish an edit',
    [
      choice('Role', 'Editor', 'Reader'),
      choice('Publication', 'Daily Post', 'Weekend'),
      flag('Signed in', true),
    ],
    (role, publication, logged) => {
      const ok = logged && role === 'Editor' && publication === 'Daily Post'
      return outcome(
        ok ? 'Edit allowed' : 'Edit stopped',
        !logged
          ? 'Sign in before editing.'
          : role !== 'Editor'
            ? 'Reading a draft and editing it use separate permissions.'
            : !ok
              ? 'This editor belongs to Daily Post. Weekend has a different team.'
              : 'Both the editing role and the publication match the policy.',
        [
          ['Editor account', logged ? 'Daily Post · ' + role : 'No session'],
          ['Target', publication],
          ['Changes saved', ok ? '1' : '0'],
        ],
        !ok,
      )
    },
  ),
  jwt: example(
    'Read a report',
    [
      choice('Verification', 'Passed', 'Expired', 'Wrong service', 'Untrusted issuer'),
      flag('Report access granted', true),
    ],
    (result, granted) => {
      const checked = result === 'Passed',
        ok = checked && granted
      return outcome(
        !checked
          ? '401 · Invalid pass'
          : !granted
            ? '403 · Report restricted'
            : '200 · Report available',
        !checked
          ? 'A failed verification stops the request before any report is read.'
          : !granted
            ? 'The identity is known. Permission to see this report is still required.'
            : 'Both checks passed. This model uses fictional outcomes and handles no real credentials.',
        [
          ['Verification', result],
          ['Permission check', !checked ? 'Skipped' : granted ? 'Passed' : 'Denied'],
          ['Report data', ok ? 'Sample total · 14' : 'Withheld'],
        ],
        !ok,
      )
    },
  ),
}
