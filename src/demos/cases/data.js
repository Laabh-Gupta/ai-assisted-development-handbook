import { example, flag, range, choice, outcome } from './caseKit.js'

const purchases = [
  ['Garden', 'Seedlings', 16],
  ['Island', 'Rice', 10],
  ['Garden', 'Laundry', 8],
  ['Hill', 'Gas', 23],
]
const runs = [
  [9, 12, 15],
  [6, null, 18],
  [21, 12, 27],
]
const versions = [
  ['Packed', 1],
  ['Dispatched', 2],
  ['Delivered', 3],
]

export const data = {
  supabase: example(
    'Household expenses',
    [
      choice('Account', 'Asha', 'Leo', 'Visitor'),
      choice('Viewing', 'All homes', 'Garden', 'Island', 'Hill'),
    ],
    (person, home) => {
      const member = { Asha: ['Garden', 'Hill'], Leo: ['Island'], Visitor: [] }[person]
      const rows = purchases.filter(
        ([name]) => member.includes(name) && (home === 'All homes' || name === home),
      )
      return outcome(
        rows.length + ' of 4 expenses visible',
        member.length
          ? 'The app checks membership before it applies your home filter.'
          : 'A guest has no membership. No purchase details are returned.',
        rows.length
          ? rows.map(([name, item, cost]) => [name + ' · ' + item, '$' + cost])
          : [['Purchases', 'No accessible rows']],
        !rows.length,
      )
    },
  ),
  mysql: example(
    'Recent orders',
    [
      range('Shop orders', 5000, 1000, 12000, '', 500),
      range('Orders to show', 5, 1, 20),
      flag('Use a customer and date index', true),
    ],
    (total, limit, index) => {
      const visited = index ? limit : total
      return outcome(
        visited.toLocaleString('en') + ' entries inspected',
        index
          ? 'In this simplified example the list is already sorted by customer and date. The count excludes the initial lookup.'
          : 'The example scans all receipts before sorting this customer’s orders. Both approaches return the same rows.',
        [
          ['Customer', 'A-19'],
          ['Order', 'Newest first'],
          ['Rows shown', String(limit)],
        ],
        false,
        {
          bars: [
            ['Scanned', (visited * 100) / total],
            ['Returned', (limit * 100) / total],
          ],
        },
      )
    },
  ),
  mongodb: example(
    'Order #438',
    [
      choice('Current address', '12 Park Road', '6 Lake Street'),
      flag('Store checkout address', true),
      range('Tracking updates', 3, 0, 20),
    ],
    (address, copy, count) => {
      const mismatch = !copy && address !== '12 Park Road'
      return outcome(
        mismatch ? 'Receipt changed unexpectedly' : 'Receipt matches checkout',
        mismatch
          ? 'The old order followed the customer’s move. Save the address used for this order.'
          : 'The customer can move while the old order keeps its delivery address. Tracking entries stay in a separate list.',
        [
          ['At checkout', '12 Park Road'],
          ['Today', address],
          ['Tracking records', String(count)],
        ],
        mismatch,
        {
          snippet: JSON.stringify({ order: 438, shipTo: copy ? '12 Park Road' : address }, null, 2),
        },
      )
    },
  ),
  numpy: example(
    'Sensor readings',
    [choice('Average by', 'Day', 'Hour'), choice('Missing value', 'Skip', 'Use zero')],
    (axis, missing) => {
      const grid = axis === 'Day' ? runs : runs[0].map((_, i) => runs.map((row) => row[i]))
      const rows = grid.map((list, i) => {
        const values = list.filter((n) => n !== null || missing === 'Use zero')
        const avg = values.reduce((n, v) => n + (v ?? 0), 0) / values.length
        return [
          axis + ' ' + (i + 1),
          list.map((n) => n ?? '–').join(', ') + '  →  ' + avg.toFixed(1),
        ]
      })
      return outcome(
        axis === 'Day' ? 'Across each row' : 'Down each column',
        'The dash is a missing measurement. Compare the second average when it is skipped and when it counts as zero.',
        rows,
      )
    },
  ),
  pandas: example(
    'Weekly revenue',
    [
      choice('Region', 'Both', 'East', 'West'),
      flag('Duplicate customer 7'),
      flag('Check for duplicates', true),
    ],
    (region, dup, check) => {
      const east = region === 'West' ? 0 : 120 + (dup ? 120 : 0),
        west = region === 'East' ? 0 : 90
      const stopped = dup && check
      return outcome(
        stopped ? 'Duplicate key caught' : '$' + (east + west) + ' reported',
        stopped
          ? 'Customer 7 appears twice. Correct the customer table before relying on the result.'
          : dup
            ? 'Order 7 joined twice. Watch the East total when you turn on the duplicate check.'
            : 'Each sale matches exactly one customer. The region filter changes which sales are counted.',
        [
          ['East', stopped ? 'Paused' : '$' + east],
          ['West', stopped ? 'Paused' : '$' + west],
          ['Input sales', '$120 + $90'],
        ],
        dup,
      )
    },
  ),
  jupyter: example(
    'Notebook cells',
    [range('Customers who returned', 67, 0, 100), flag('Run the calculation again')],
    (current, run) => {
      const old = !run && current !== 67
      return outcome(
        (run ? current : 67) + '% returned',
        old
          ? 'Only the first cell changed. Rerun the calculation to update the answer.'
          : 'The result uses the same figures as the input cell. In a real notebook, restart and run all cells to check the full sequence.',
        [
          ['Cell 1 · Input', current + ' of 100'],
          ['Cell 2 · Last run', run ? current + ' / 100' : '67 / 100'],
          ['Result', old ? 'Out of date' : 'Current'],
        ],
        old,
        { snippet: 'retention = returned / total * 100' },
      )
    },
  ),
  databricks: example(
    'Nightly sales job',
    [
      range('Receipts', 240, 50, 500, '', 10),
      range('Unreadable rows', 6, 0, 50),
      flag('Send errors to review', true),
    ],
    (count, errors, clean) => {
      const block = errors > 0 && !clean
      return outcome(
        block ? 'Publication paused' : count - errors + ' sales published',
        block
          ? 'A bad receipt cannot enter the clean table. Decide where to route the errors.'
          : 'The report uses readable receipts. Any rejected rows can be corrected separately.',
        [
          ['Incoming', String(count)],
          ['Review queue', String(clean ? errors : 0)],
          ['New report rows', String(block ? 0 : count - errors)],
        ],
        block,
        {
          bars: [
            ['Readable', ((count - errors) * 100) / count],
            ['Review', (errors * 100) / count],
          ],
        },
      )
    },
  ),
  pyspark: example(
    'Parcel counts',
    [
      range('Parcels', 600, 200, 2000, '', 100),
      range('Workers', 4, 1, 8),
      flag('Remove extra columns first', true),
    ],
    (n, workers, slim) => {
      const bytes = slim ? 32 : 256
      return outcome(
        Math.ceil(n / workers) + ' parcels at most per worker',
        'This even split keeps the region total the same. Here the example assigns 32 bytes per short row and 256 per full row.',
        [
          ['Workers', String(workers)],
          ['Data moved', ((n * bytes) / 1000).toFixed(1) + ' kB'],
          ['Count after combining', String(n)],
        ],
        false,
        {
          bars: Array.from({ length: workers }, (_, i) => [
            'Worker ' + (i + 1),
            ((Math.floor(n / workers) + Number(i < n % workers)) * 100) / n,
          ]),
        },
      )
    },
  ),
  'delta-tables': example(
    'Shipment history',
    [
      choice('Report version', 'Version 2', 'Version 1', 'Version 3'),
      choice('Incoming event', 'Delivered · 3', 'Packed · 1', 'Dispatched · 2'),
    ],
    (version, next) => {
      const [old, seq] = versions[Number(version.slice(-1)) - 1]
      const update = Number(next.slice(-1)) > seq
      return outcome(
        update ? 'Newer update accepted' : 'Keep the current record',
        update
          ? 'The same shipment has a newer event. The saved report can still refer to its earlier version.'
          : 'This update is old or already recorded. Repeating it should not move a parcel backwards.',
        [
          ['Saved report', old],
          ['Incoming', next],
          ['After merge', update ? next.split(' · ')[0] : old],
        ],
      )
    },
  ),
}
