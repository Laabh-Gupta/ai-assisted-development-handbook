// Clear technical documentation · One independent export per handbook lesson.
export const example1 = ([m]) => (
  <div className="w-paper">
    <div className="w-label">Reports · On this page</div>
    {(m === 'Generic'
      ? ['File settings', 'Other options', 'Management']
      : ['Export a report to CSV', 'Invite another reader', 'Delete an old report']
    ).map((x, i) => (
      <div className="w-line" key={x}>
        <span>
          {i + 1}. {x}
        </span>
        <small>p. {4 + i * 2}</small>
      </div>
    ))}
    <div className="w-inset">
      Find the CSV instructions.{' '}
      {m === 'Generic'
        ? 'Which section would you try first?'
        : 'The first entry names the file type.'}
    </div>
  </div>
)

export const example2 = (role, ws) => ({
  title: !ws
    ? 'Choose a workspace'
    : role === 'Viewer'
      ? 'Editor access required'
      : 'Ready to follow the guide',
  check: [
    ['Workspace selected', ws],
    ['Editor role', role === 'Editor'],
  ],
  steps:
    ws && role === 'Editor'
      ? ['Open the issue', 'Review its preview', 'Use Publish']
      : ['Open workspace settings', 'Check your role before starting'],
  note: 'The prerequisite check is informational. The publishing service must enforce the actual permission.',
})

export const example3 = ([fmt]) => (
  <div className="w-paper">
    <b>Check your Node.js version</b>
    {fmt === 'Transcript' ? (
      <pre className="w-mono">{'$ node --version\nv22.14.0'}</pre>
    ) : (
      <>
        <span className="w-label">Run</span>
        <code>node --version</code>
        <span className="w-label">Example output</span>
        <code>v22.14.0</code>
      </>
    )}
    <div className="w-inset">
      {fmt === 'Transcript'
        ? 'Copying the whole block includes the prompt and output.'
        : 'Copy just the Run line. Your version can differ.'}
    </div>
  </div>
)

export const example4 = (name) => {
  const ok = /^[a-z][a-z0-9-]{0,30}$/.test(name)
  return {
    title: ok ? 'Example ready' : 'Choose a valid workspace ID',
    before: 'report --workspace WORKSPACE_ID',
    after: ok
      ? 'report --workspace ' + name
      : 'Start with a lowercase letter. Use up to 31 lowercase letters, digits or hyphens.',
    note: 'WORKSPACE_ID stands for the short project name. These rules belong to this fictional report command.',
  }
}

export const example5 = (s) => {
  const [test, fix, verify] =
    s === 'Port in use'
      ? [
          'Check the preview port',
          'Choose an available local port',
          'Confirm the preview opens there',
        ]
      : s === 'No chapters'
        ? [
            'Check the selected content folder',
            'Select the folder with chapter files',
            'Confirm the chapter count is positive',
          ]
        : [
            'Read the installed command help',
            'Use the supported flag spelling',
            'Confirm the option is accepted',
          ]
  return {
    title: s,
    steps: [test, fix, verify],
    note: 'The final instruction describes an observable result. If the check fails, collect the command version and the new error before trying another change.',
  }
}

export const example6 = (m) => ({
  title: m === 'Repeated' ? 'Three indistinguishable links' : 'Three identifiable destinations',
  list:
    m === 'Repeated'
      ? ['Click here', 'Click here', 'Click here']
      : [
          'Install the course tools',
          'Download the practice sheet (XLSX)',
          'Read the completed exercise',
        ],
  quote: 'Task · Find the spreadsheet without the surrounding paragraph.',
  note: 'Meaningful labels help anyone scanning the page or using a screen reader’s list of links.',
})

export const example7 = (lang, addon) => ({
  title: (lang === 'French' ? 2 : 1) + ' required for this setup',
  steps: [
    'Required · Install the base tool',
    ...(lang === 'French' ? ['Required for French · Add the French pack'] : []),
    ...(addon ? ['Optional · Install the editor extension'] : []),
  ],
  note: 'The example describes a fictional tool. A visible Optional label lets readers postpone customisation without guessing.',
})

export const example8 = (s) => ({
  title: 'Renderer 1 → 2 · Same waiting time',
  before: 'delaySeconds: ' + s,
  after: 'delayMs: ' + 1000 * s,
  steps: [
    'Rename the field',
    'Multiply the old value by 1,000',
    'Verify the preview still waits ' + s + ' seconds',
  ],
  note: 'Renaming the key alone would change the duration. A usable upgrade note covers both the name and its unit.',
})
