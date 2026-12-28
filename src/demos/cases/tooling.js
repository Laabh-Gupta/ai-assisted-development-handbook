import { example, flag, range, choice, field, outcome } from './caseKit.js'

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const time = Date.parse(value + 'T00:00:00Z')
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value
}

export const tooling = {
  'anthropic-skills': example(
    'Basket test instructions',
    [
      flag('Add a second item', true),
      flag('Remove all items', true),
      flag('Reload the page', true),
    ],
    (add, remove, reload) => {
      const steps = ['Start with one notebook.']
      if (add) steps.push('Add a pencil. Expect two items.')
      if (remove) steps.push('Remove all items. Expect an empty basket.')
      if (reload)
        steps.push(
          'Reload. Expect ' + (remove ? 'an empty basket.' : add ? 'two items.' : 'one notebook.'),
        )
      return outcome(
        steps.length + ' steps in the brief',
        'Change a step and watch the expected result change too. This prepares a test for an assistant to run in your own project.',
        [
          ['Final count', String(remove ? 0 : add ? 2 : 1)],
          ['Checks persistence', reload ? 'Yes' : 'No'],
        ],
        false,
        { snippet: steps.map((s, i) => i + 1 + '. ' + s).join('\n') },
      )
    },
  ),
  pstack: example(
    'Debug a jumping log',
    [
      choice('Reader position', 'Earlier line', 'At bottom'),
      flag('Follow only at the bottom'),
      range('New lines', 3, 0, 15),
    ],
    (position, fix, add) => {
      const start = position === 'At bottom' ? 80 : 32
      const end = !add || (fix && start < 80) ? start : 80 + add
      const jumps = end !== start && start < 80
      return outcome(
        jumps ? 'Reading position lost' : 'Expected position kept',
        jumps
          ? 'New output dragged the reader away from line 32. Reproduce the jump first, then change the follow rule.'
          : 'A reader at the bottom should see new lines. Someone studying an earlier one should stay there.',
        [
          ['Started at', 'Line ' + start],
          ['After update', 'Line ' + end],
          ['Regression check', jumps ? 'Failed' : 'Passed'],
        ],
        jumps,
      )
    },
  ),
  ecc: example(
    'Pick guidance for a change',
    [flag('API design', true), flag('Database review'), flag('Browser checks', true)],
    (api, db, browser) => {
      const tasks = [
        api && 'Define the empty response.',
        db && 'Check the invoice filter query.',
        browser && 'Clear a filter in the browser.',
      ].filter(Boolean)
      return outcome(
        tasks.length + ' review areas selected',
        'Pick only the parts that match this change. This draft describes review work without installing any skills or enabling hooks.',
        [
          ['Feature', 'Invoice filter'],
          ['Automatic actions', 'None'],
        ],
        false,
        { snippet: tasks.join('\n') || 'Choose a review area to start.' },
      )
    },
  ),
  agile: example(
    'Test a calendar idea',
    [
      range('People who missed a free slot', 3, 0, 5),
      range('People who wanted a week view', 1, 0, 5),
    ],
    (find, week) => {
      return outcome(
        find === week
          ? 'Gather another observation'
          : find > week
            ? 'Try clearer availability'
            : 'Try a week view',
        'Five organisers used the calendar. One person may report both issues. These observations suggest what to test next, without committing to a feature.',
        [
          ['Participants', '5'],
          ['Missed a slot', String(find)],
          ['Asked for a week', String(week)],
        ],
        false,
        {
          bars: [
            ['Find slots', 20 * find],
            ['Week view', 20 * week],
          ],
        },
      )
    },
  ),
  scrum: example(
    'Reschedule a booking',
    [flag('Date picker', true), flag('Availability check', true), flag('Booking confirmation')],
    (date, check, confirm) => {
      const ok = date && check && confirm
      return outcome(
        ok ? 'Ready to demonstrate' : 'The goal is incomplete',
        !date
          ? 'A customer cannot select another date yet.'
          : !check
            ? 'Two people could choose the same slot.'
            : !confirm
              ? 'A customer can choose a date but cannot tell whether it was saved.'
              : 'Show the whole journey, including what happens when two people choose the same time.',
        [
          ['Sprint goal', 'Move a booking'],
          ['Completed parts', Number(date) + Number(check) + Number(confirm) + ' of 3'],
        ],
        !ok,
      )
    },
  ),
  waterfall: example(
    'Supplier export',
    [field('Product code', 'BOX7'), range('Units', 24, 1, 300), flag('Pad to agreed width', true)],
    (code, n, pad) => {
      const id = pad ? code.padEnd(6, ' ') : code,
        qty = pad ? String(n).padStart(3, '0') : String(n)
      const ok = /^[A-Z0-9]{1,6}$/.test(code) && id.length === 6 && qty.length === 3
      return outcome(
        ok ? 'Sample accepted' : 'Format mismatch',
        'The supplier expects a six-place product field followed by three digits. The dots below show spaces.',
        [
          ['Agreed width', '6 + 3'],
          ['Actual width', id.length + ' + ' + qty.length],
        ],
        !ok,
        { snippet: '123456789\n' + (id + qty).replaceAll(' ', '·') },
      )
    },
  ),
  python: example(
    'Check import dates',
    [field('Date on line 2', '2026-02-29'), field('Date on line 3', '2026-03-01')],
    (...values) => {
      const allowed = values.filter(validDate).length
      return outcome(
        allowed + ' of 2 rows accepted',
        'This local example follows the same date rule as a Python import. Try 2028-02-29 to check a leap year.',
        values.map((value, i) => [
          'Line ' + (i + 2),
          validDate(value) ? 'Accepted' : 'Invalid date',
        ]),
        allowed !== 2,
        { snippet: 'date\n' + values.filter(validDate).join('\n') },
      )
    },
  ),
  java: example(
    'Parcel status',
    [
      choice('Current', 'Queued', 'Sent', 'Delivered'),
      choice('Requested', 'Send', 'Deliver', 'Cancel'),
    ],
    (before, action) => {
      const after = {
        Queued: { Send: 'Sent', Cancel: 'Cancelled' },
        Sent: { Deliver: 'Delivered' },
        Delivered: {},
      }[before][action]
      return outcome(
        after ? 'Change accepted' : 'Change refused',
        'In this shop a queued parcel can ship or be cancelled. Only a sent parcel can become delivered.',
        [
          ['Before', before],
          ['Requested', action],
          ['After', after || before],
        ],
        !after,
      )
    },
  ),
  c: example(
    'Read a sensor',
    [
      range('First byte', 1, 0, 5),
      range('Second byte', 2, 0, 255),
      choice('High byte', 'First', 'Second'),
      flag('Incomplete record'),
    ],
    (a, b, order, cut) => {
      const high = order === 'First' ? a : b,
        low = order === 'First' ? b : a
      return outcome(
        cut ? 'Need both bytes' : ((high * 256 + low) / 10).toFixed(1) + ' °C',
        'The fictional sensor stores tenths of a degree. Multiply the high byte by 256, add the other byte and divide by ten. A wrong order can produce an implausible reading.',
        [
          ['Record', cut ? String(a) : a + ', ' + b],
          ['Bytes read', cut ? '1' : '2'],
        ],
        cut,
        { snippet: cut ? 'Stop before decoding.' : '(' + high + ' × 256 + ' + low + ') ÷ 10' },
      )
    },
  ),
  'cplusplus-programming': example(
    'Thumbnail memory',
    [range('Images', 8, 1, 20), range('Damaged files', 2, 0, 8), flag('Automatic cleanup', true)],
    (count, bad, auto) => {
      const failures = Math.min(count, bad),
        lost = auto ? 0 : failures
      return outcome(
        lost ? lost * 4 + ' MB still held' : 'All buffers released',
        'Each picture uses a sample 4 MB buffer. The broken version returns early on damaged files and skips its manual cleanup.',
        [
          ['Thumbnails', String(count - failures)],
          ['Interrupted', String(failures)],
          ['Buffers released', count - lost + ' of ' + count],
        ],
        lost > 0,
      )
    },
  ),
  typescript: example(
    'Upload states',
    [choice('Status', 'Sending', 'Done', 'Failed', 'Idle'), flag('Always show download')],
    (status, force) => {
      const done = status === 'Done',
        error = status === 'Failed',
        ok = done || !force
      return outcome(
        ok ? 'Action fits the state' : 'Missing download link',
        ok
          ? 'The information in each state determines which control is safe to show.'
          : 'A download needs a URL. Check for the finished state before reading it.',
        [
          ['State', status],
          [
            'Action',
            force || done
              ? 'Download'
              : error
                ? 'Retry'
                : status === 'Idle'
                  ? 'Choose file'
                  : 'Wait',
          ],
        ],
        !ok,
        {
          snippet: JSON.stringify(
            {
              status,
              ...(done
                ? { url: '/example.pdf' }
                : error
                  ? { reason: 'Busy' }
                  : status === 'Sending'
                    ? { progress: 45 }
                    : {}),
            },
            null,
            2,
          ),
        },
      )
    },
  ),
  git: example(
    'Prepare a commit',
    [flag('Fix the filter', true), flag('Include a test', true), flag('Reformat unrelated files')],
    (fix, test, style) => {
      const selected = [fix && 'filter.js', test && 'filter.test.js', style && 'layout.css'].filter(
        Boolean,
      )
      return outcome(
        !selected.length
          ? 'Nothing staged'
          : style && (fix || test)
            ? 'Split the changes'
            : fix && !test
              ? 'Add the test'
              : test && !fix
                ? 'Test only'
                : 'One clear change',
        'Choose what belongs in the next snapshot. This exercise affects only the list below. No files are staged on your machine.',
        [
          ['In this commit', String(selected.length)],
          ['Left for later', String(3 - selected.length)],
        ],
        style && (fix || test),
        { snippet: selected.map((f) => '+ ' + f).join('\n') || 'No selected files' },
      )
    },
  ),
  github: example(
    'Review a settings page',
    [flag('Before and after images', true), flag('Keyboard results'), flag('Issue link', true)],
    (shots, keys, issue) => {
      const notes = [
        !shots && 'Add comparison images',
        !keys && 'Show the keyboard check',
        !issue && 'Link the original issue',
      ].filter(Boolean)
      return outcome(
        notes.length ? 'Review evidence missing' : 'Ready for a reviewer',
        'This example team asks for three details on design changes. Reviewers can see exactly what remains to check.',
        [
          ['Screenshots', shots ? 'Attached' : 'Missing'],
          ['Keyboard', keys ? 'Checked' : 'Unknown'],
          ['Issue', issue ? '#42' : 'Missing'],
        ],
        !!notes.length,
        {
          snippet: notes.length
            ? notes.join('\n')
            : 'Review #42 · Compare settings before and after.',
        },
      )
    },
  ),
  bun: example(
    'Check a release build',
    [
      choice('Where the app runs', 'Node', 'Bun'),
      flag('Locked install', true),
      flag('Run tests on Node'),
    ],
    (engine, locked, node) => {
      const tested = node || engine === 'Bun'
      return outcome(
        !locked ? 'Versions could change' : !tested ? 'One check left' : 'Example checks covered',
        !locked
          ? 'Use the package versions chosen by this project before comparing results.'
          : !tested
            ? 'The project builds with Bun but runs on Node. Try the server checks on its actual runtime.'
            : 'The plan includes checks on the runtime this project uses.',
        [
          ['Build tool', 'Bun'],
          ['Release runtime', engine],
          ['Runtime check', tested ? 'Included' : 'Missing'],
        ],
        !locked || !tested,
        {
          snippet:
            (locked ? 'bun install --frozen-lockfile' : 'bun install') +
            '\nbun run build\n' +
            (engine === 'Node' ? (node ? 'npm test' : '# Node check missing') : 'bun test'),
        },
      )
    },
  ),
  'vs-code': example(
    'Step through a test',
    [range('Items', 4, 1, 12), range('Paused on line', 2, 1, 3), flag('Apply discount', true)],
    (qty, line, discount) => {
      const current = qty * 5,
        net = current - (discount ? 2 : 0)
      return outcome(
        'Paused on line ' + line,
        'Each line shows which values have been calculated so far. Move the pause point to the last line to see the final price.',
        [
          ['quantity', String(qty)],
          ['subtotal', line > 1 ? '$' + current : 'Not set'],
          ['total', line > 2 ? '$' + net : 'Not set'],
        ],
        false,
        {
          snippet: [
            'const subtotal = quantity * 5',
            'const total = subtotal - ' + (discount ? 2 : 0),
            'return total',
          ]
            .map((s, i) => (i + 1 === line ? '→ ' : '  ') + s)
            .join('\n'),
        },
      )
    },
  ),
  'intellij-idea': example(
    'Rename a method',
    [field('New method name', 'listOrders'), flag('Review plain-text settings')],
    (raw, strings) => {
      const valid = /^[a-z][a-zA-Z0-9]{0,32}$/.test(raw)
      const name = valid ? raw : 'getOrders'
      return outcome(
        !valid
          ? 'Check the name'
          : strings || name === 'getOrders'
            ? 'References agree'
            : 'One setting left to check',
        'This sample team uses short names that start with a lowercase letter. Code references update together, while a plain-text setting needs a separate check.',
        [
          ['Controller', name + '()'],
          ['Test', name + '()'],
          ['Settings', strings ? name : 'getOrders'],
        ],
        !valid || (!strings && name !== 'getOrders'),
      )
    },
  ),
}
