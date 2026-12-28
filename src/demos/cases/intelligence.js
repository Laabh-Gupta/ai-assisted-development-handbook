import { example, flag, range, choice, field, outcome } from './caseKit.js'

const scripts = {
  Shorter: 'Your package will arrive on Friday.',
  Warmer: 'Good news! Your package is on its way and should arrive on Friday.',
  Formal: 'We expect your package to arrive on Friday.',
}
const tickets = [
  ['Invoice paid twice', 'Billing', 'Billing'],
  ['Parcel yet to arrive', 'Delivery', 'Delivery'],
  ['Update my email', 'Other', 'Other'],
  ['Delivery fee charged twice', 'Billing', 'Delivery'],
]
const sheets = {
  Lite: ['USB-C, 5 V', '26 mm', 'Lite manual · p. 3'],
  Pro: ['USB-C, 9 V', '48 mm', 'Pro manual · p. 7'],
}
const counts = [42, 51, 36, 49, 47]
const distances = (values, actual) =>
  values.reduce((total, x, i) => total + Math.abs(x - actual[i]), 0) / values.length
const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

export const intelligence = {
  groq: example(
    'Route a support ticket',
    [
      choice('Ticket', 'Invoice', 'Parcel', 'Email', 'Delivery fee'),
      choice('Test run', 'Baseline', 'Candidate'),
    ],
    (category, run) => {
      const item = tickets[['Invoice', 'Parcel', 'Email', 'Delivery fee'].indexOf(category)]
      const guess = run === 'Baseline' && category === 'Delivery fee' ? 'Billing' : item[2]
      const ok = guess === item[1]
      return outcome(
        'Send to ' + guess,
        ok
          ? 'The chosen queue matches the expected team for this sample.'
          : 'This message mentions delivery, but it asks about a charge. A person should review the mismatch.',
        [
          ['Message', item[0]],
          ['Expected', item[1]],
          ['Matches in batch', run === 'Baseline' ? '4 of 4' : '3 of 4'],
        ],
        !ok,
        { snippet: 'Illustrative replies only · no provider call' },
      )
    },
  ),
  'ai-sdk': example(
    'Proposed rewrite',
    [
      choice('Style', ...Object.keys(scripts)),
      range('Reply received', 65, 0, 100, '%', 5),
      flag('Accept when complete'),
    ],
    (tone, n, apply) => {
      const original =
        'We would like to inform you that your package is expected to be delivered on Friday.'
      const edit = scripts[tone]
      const complete = n === 100
      return outcome(
        !complete ? 'Draft still arriving' : apply ? 'Change accepted' : 'Ready to compare',
        !complete
          ? 'Keep the saved paragraph while the suggestion is incomplete.'
          : apply
            ? 'The writer accepted the whole edit.'
            : 'Review the new wording before replacing the paragraph.',
        [
          ['Saved text', complete && apply ? edit : original],
          ['Incoming', n + '%'],
        ],
        false,
        { snippet: edit.slice(0, Math.floor((edit.length * n) / 100)) + (complete ? '' : '…') },
      )
    },
  ),
  langchain: example(
    'Find a manual passage',
    [
      choice('Camera', 'Lite', 'Pro'),
      choice('Question', 'Lens', 'Charging', 'Warranty'),
      flag('Show page reference', true),
    ],
    (device, question, cite) => {
      const found = question !== 'Warranty'
      const [power, lens, source] = sheets[device]
      const answer = question === 'Lens' ? 'Lens size · ' + lens : 'Power input · ' + power
      return outcome(
        found ? answer : 'No matching passage',
        !found
          ? 'This question is outside the two sample passages. Ask for a source before answering.'
          : cite
            ? 'The selected passage travels with the question. Open the matching page to check the answer.'
            : 'Without a page number the answer is harder to check.',
        [
          ['Find', device + ' · ' + question],
          ['Extract', found ? '1 passage' : '0 passages'],
          ['Cite', cite && found ? source : 'No citation'],
        ],
        !found || !cite,
      )
    },
  ),
  'whisper-speech-transcription': example(
    'Edit a transcript',
    [
      choice('Clip', '00:00', '00:04', '00:09'),
      field('Corrected name', 'Mira'),
      flag('Apply correction'),
    ],
    (time, name, approve) => {
      const lines = [
        'Welcome to Local Voices.',
        'Today we are joined by Myra.',
        'Let’s begin with the first sketch.',
      ]
      const active = lines[['00:00', '00:04', '00:09'].indexOf(time)]
      const change = approve && name.trim()
      const result = lines.map((line) => (change ? line.replace('Myra', () => name.trim()) : line))
      return outcome(
        change ? 'Correction applied' : 'Draft transcript',
        'A local transcript exercise. The name is in the second clip. No microphone or recording is used.',
        [
          ['Selected', time],
          ['Original', active],
          ['Spelling', change ? name.trim() : 'Myra'],
        ],
        false,
        { snippet: result.join('\n') },
      )
    },
  ),
  'llm-integration': example(
    'Ticket summary',
    [
      choice('Case', 'Missing parcel', 'Duplicate bill'),
      flag('Include order number'),
      choice('Review', 'Draft', 'Accept', 'Discard'),
    ],
    (topic, number, review) => {
      const parcel = topic === 'Missing parcel'
      const summary =
        (parcel ? 'Customer reports a missing parcel' : 'Customer reports a duplicate charge') +
        (number ? ' for order 412.' : '.')
      return outcome(
        review === 'Discard'
          ? 'Draft removed'
          : review === 'Draft'
            ? 'Awaiting review'
            : 'Summary saved',
        'Only the summary can change in this example. The support case stays open for a person to resolve.',
        [
          ['Case', 'Open'],
          ['Saved notes', review === 'Accept' ? '1' : '0'],
          ['Review', review],
        ],
        false,
        { snippet: review === 'Discard' ? 'No suggestion' : summary },
      )
    },
  ),
  'prompt-and-context-personalisation': example(
    'Recipe preferences',
    [
      choice('Units', 'Metric', 'US cups'),
      choice('Language', 'English', 'Spanish'),
      range('Servings', 3, 1, 8),
    ],
    (units, language, count) => {
      const metric = units === 'Metric',
        spanish = language === 'Spanish'
      const amount = metric
        ? Math.round((236.588 * count) / 2) + ' ml'
        : String(count / 2) +
          (spanish ? (count === 2 ? ' taza' : ' tazas') : count === 2 ? ' cup' : ' cups')
      return outcome(
        amount + (spanish ? ' de agua' : ' of water'),
        'This recipe uses half a US cup per serving. The rounded amount and the language change together.',
        [
          ['Shared', units + ' · ' + language],
          ['Servings', String(count)],
          ['Contact details', 'Excluded'],
        ],
        false,
        { snippet: JSON.stringify({ units, language, servings: count }, null, 2) },
      )
    },
  ),
  'structured-ai-workflows': example(
    'Check an invoice',
    [
      range('Notebooks at $8', 4, 1, 10),
      range('Pencils at $2', 3, 0, 8),
      range('Total read from invoice', 38, 0, 100, ' USD'),
    ],
    (books, pencils, total) => {
      const computed = books * 8 + pencils * 2
      const ok = computed === total
      return outcome(
        ok ? 'Totals match' : 'Send for review',
        ok
          ? 'Arithmetic checks out. A reviewer can still compare the extracted quantities with the original.'
          : 'Changing a quantity can expose a reading mistake. Keep the invoice for a human check.',
        [
          ['Books', '$' + books * 8],
          ['Pencils', '$' + pencils * 2],
          ['Expected total', '$' + computed],
          ['Difference', '$' + Math.abs(computed - total)],
        ],
        !ok,
      )
    },
  ),
  'agentic-ai': example(
    'Investigate a failed build',
    [
      flag('Allow reading test results', true),
      flag('Allow reading logs', true),
      range('Tool call limit', 2, 0, 4),
    ],
    (tests, logs, n) => {
      const first = n > 0 && tests,
        second = first && n > 1 && logs
      return outcome(
        second ? 'Fix proposed' : 'Investigation paused',
        second
          ? 'The fixture points to a missing title. Review the proposal before making any changes.'
          : 'A missing permission or a low limit stopped the assistant. The result should say what is still unknown.',
        [
          ['Test results', first ? '1 failure' : 'Unread'],
          ['Build log', second ? 'Expected a title' : 'Unread'],
          ['Calls used', Number(first) + Number(second) + ' of ' + n],
          ['Files changed', '0'],
        ],
        !second,
      )
    },
  ),
  opencv: example(
    'Straighten a document',
    [
      range('Top edge', 175, 100, 300, ' px', 5),
      range('Bottom edge', 240, 100, 300, ' px', 5),
      flag('All four corners visible', true),
    ],
    (top, bottom, ok) => {
      const width = Math.max(top, bottom)
      return outcome(
        ok ? 'Corners located' : 'Adjust the outline',
        ok
          ? 'The short edge stretches to the width of the long edge in this simple paper model. A real scanner maps all four corners.'
          : 'Without every corner, a document scanner could crop a word. Ask for a clearer picture.',
        [
          ['Top', top + ' px'],
          ['Bottom', bottom + ' px'],
          ['Output width', ok ? width + ' px' : 'Waiting'],
        ],
        !ok,
        {
          bars: [
            ['Top edge', (100 * top) / width],
            ['Bottom', (100 * bottom) / width],
            ['After', ok ? 100 : 0],
          ],
        },
      )
    },
  ),
  'scikit-learn': example(
    'Repair request test',
    [choice('Split by', 'Message', 'Incident'), flag('Keep follow-up messages', true)],
    (split, replies) => {
      const shared = replies && split === 'Message'
      return outcome(
        shared ? 'Same leak in both sets' : 'Separate test cases',
        shared
          ? 'A follow-up gives away part of an answer. Group messages from one incident to get a fairer check.'
          : 'The examples used for the final check refer to different incidents from the training examples.',
        [
          ['Training', 'Leaks A and B'],
          ['Test', shared ? 'Follow-up B and leak C' : 'Leaks C and D'],
          ['Shared incidents', shared ? '1' : '0'],
        ],
        shared,
      )
    },
  ),
  pytorch: example(
    'Packaging photo split',
    [
      range('Bottles in training', 8, 1, 10),
      range('Photos per bottle', 4, 1, 9),
      choice('Test photos', 'New bottles', 'Same bottles'),
    ],
    (objects, photos, test) => {
      const overlap = test === 'Same bottles'
      return outcome(
        objects * photos + ' training photos',
        overlap
          ? 'A model may recognise the exact bottle it saw earlier. Reserve different objects to check general use.'
          : 'Holding out new bottles gives a better check of how the model behaves on unfamiliar objects.',
        [
          ['Distinct training objects', String(objects)],
          ['Test subjects', overlap ? 'Previously seen' : 'New objects'],
          ['Shared objects', String(overlap ? objects : 0)],
        ],
        overlap,
      )
    },
  ),
  tensorflow: example(
    'Bike hire forecast',
    [range('Normal hires', 80, 30, 160, '', 5), flag('Weekend', true), flag('Rain forecast')],
    (base, weekend, rain) => {
      const predicted = Math.round(base * (weekend ? 1.25 : 1) * (rain ? 0.65 : 1))
      return outcome(
        predicted + ' bikes expected',
        'This teaching rule adds 25% for weekends and reduces the result by 35% for rain. A trained model would learn from earlier days.',
        [
          ['Base', String(base)],
          ['Forecast', String(predicted)],
          ['Recorded hires', '92'],
          ['Absolute miss', String(Math.abs(predicted - 92))],
        ],
      )
    },
  ),
  mlflow: example(
    'Compare two runs',
    [choice('Test period', 'Weekdays', 'First 3 days', 'Last 2 days'), flag('Show predictions')],
    (window, show) => {
      const select = (items) =>
        window === 'Weekdays'
          ? items
          : window === 'First 3 days'
            ? items.slice(0, 3)
            : items.slice(3)
      const a = [42, 53, 37, 60, 49],
        b = [45, 47, 39, 50, 47]
      const err1 = distances(select(a), select(counts)),
        err2 = distances(select(b), select(counts))
      return outcome(
        err1 === err2
          ? 'Equal error'
          : (err1 < err2 ? 'Run A' : 'Run B') + ' has the smaller error',
        'Average the size of each miss over the same days. A different comparison window can change which run looks best.',
        [
          ['Days', select(week).join(', ')],
          ['Run A', err1.toFixed(2) + ' off'],
          ['Run B', err2.toFixed(2) + ' off'],
        ],
        false,
        {
          snippet: show
            ? [
                'Real  ' + select(counts).join('  '),
                'A     ' + select(a).join('  '),
                'B     ' + select(b).join('  '),
              ].join('\n')
            : null,
        },
      )
    },
  ),
  dvc: example(
    'Dataset checkout',
    [
      choice('Project version', 'April', 'May'),
      choice('Local data', 'April', 'May'),
      flag('Retrieve matching data'),
    ],
    (commit, local, pull) => {
      const dataset = pull ? commit : local,
        same = dataset === commit
      return outcome(
        same ? 'Versions match' : 'Data mismatch',
        same
          ? 'The recorded version and the available sample agree. A teammate can repeat this step.'
          : 'The code expects a different set of labels. Retrieve the recorded version before comparing results.',
        [
          ['Recorded', commit],
          ['In workspace', dataset],
          ['Labelled images', dataset === 'April' ? '240' : '267'],
        ],
        !same,
      )
    },
  ),
  kserve: example(
    'Candidate rollout',
    [
      range('Traffic to candidate', 10, 0, 100, '%', 5),
      range('Errors per 100 candidate calls', 3, 0, 15),
    ],
    (split, errors) => {
      const projected = Math.round((100 - split) * 0.2 + (split * errors) / 10)
      const stop = split > 0 && errors > 2
      return outcome(
        stop
          ? 'Review before expanding'
          : split
            ? 'Within sample limit'
            : 'Only current version is active',
        'For this exercise the current model fails 2% of calls. Estimate the effect on 1,000 requests, then check the candidate separately.',
        [
          ['Current model', String((100 - split) * 10)],
          ['Candidate', String(split * 10)],
          ['Expected errors', String(projected)],
        ],
        stop,
        {
          bars: [
            ['Current', 100 - split],
            ['Candidate', split],
          ],
        },
      )
    },
  ),
  'model-deployment-and-monitoring': example(
    'Arrival estimates',
    [
      range('Missing postcodes', 2, 0, 30, '%'),
      range('Actual arrival', 31, 10, 90, ' min'),
      flag('Delivery complete', true),
    ],
    (missing, actual, finished) => {
      const late = finished && Math.abs(actual - 30) > 10
      return outcome(
        missing > 5
          ? 'Investigate input data'
          : late
            ? 'Check forecast accuracy'
            : finished
              ? 'Within the example limits'
              : 'Waiting for arrival',
        'These sample alerts use 5% missing postcodes and a 10-minute difference. The first can be checked immediately. The second needs the delivery time.',
        [
          ['Estimated', '30 min'],
          ['Arrived', finished ? actual + ' min' : 'Pending'],
          ['Miss', finished ? Math.abs(actual - 30) + ' min' : 'Unknown'],
        ],
        missing > 5 || late,
      )
    },
  ),
  'aws-sagemaker': example(
    'Overnight stock planning',
    [
      choice('Forecast version', 'April', 'May'),
      range('Shops', 6, 1, 20),
      range('Current stock', 52, 0, 200),
    ],
    (version, shops, stock) => {
      const need = shops * (version === 'April' ? 12 : 15)
      return outcome(
        'Order ' + Math.max(0, need - stock) + ' units',
        'This batch uses a fixed sample forecast per shop. Save the model version alongside each output so the team can explain a change.',
        [
          ['Version', version],
          ['Forecast per shop', String(need / shops)],
          ['Total expected demand', String(need)],
          ['In stock', String(stock)],
        ],
      )
    },
  ),
}
