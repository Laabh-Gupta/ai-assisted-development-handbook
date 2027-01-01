[All examples](README.md) · [Chapter](../guides/lab-tools.md)

# Clear technical documentation

## Contents

[Writing a task-first heading](#writing-a-task-first-heading) · [Showing prerequisites before a procedure](#showing-prerequisites-before-a-procedure) · [Separating terminal input from output](#separating-terminal-input-from-output) · [Making placeholders unambiguous](#making-placeholders-unambiguous) · [Documenting an error with a recovery check](#documenting-an-error-with-a-recovery-check) · [Choosing a useful link label](#choosing-a-useful-link-label) · [Distinguishing requirements from optional advice](#distinguishing-requirements-from-optional-advice) · [Writing an upgrade note with a before and after](#writing-an-upgrade-note-with-a-before-and-after)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Writing a task-first heading

<!-- entry: writing-a-task-first-heading -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `writing-a-task-first-heading.jsx`

```jsx
export const renderExample = ([m]) => (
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
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './writing-a-task-first-heading.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Generic"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Heading style"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Generic","Task based"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Switch heading styles and find the section that explains how to save a CSV file. Use task verbs for procedures and stable nouns for references. Read the headings alone and check that neighbouring tasks are distinguishable.

[Lesson](../guides/lab-tools.md#writing-a-task-first-heading) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-a-task-first-heading) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-a-task-first-heading/SKILL.md) · [↑ Contents](#contents)

## Showing prerequisites before a procedure

<!-- entry: showing-prerequisites-before-a-procedure -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node showing-prerequisites-before-a-procedure.mjs
```

**File** · `showing-prerequisites-before-a-procedure.mjs`

```js
// Showing prerequisites before a procedure
const preview = (role, ws) => ({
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

const result = preview(
  "Viewer", // Workspace role · Viewer / Editor
  true, // Workspace selected
)
console.log(result)
```

**Apply** · Change the reader’s role and workspace status to see the first useful instruction. State the supported environment and permissions early. Include a small read-only check for the most common missing prerequisite.

[Lesson](../guides/lab-tools.md#showing-prerequisites-before-a-procedure) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/showing-prerequisites-before-a-procedure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/showing-prerequisites-before-a-procedure/SKILL.md) · [↑ Contents](#contents)

## Separating terminal input from output

<!-- entry: separating-terminal-input-from-output -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `separating-terminal-input-from-output.jsx`

```jsx
export const renderExample = ([fmt]) => (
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
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './separating-terminal-input-from-output.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState(["Transcript"])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Format"} <select value={values[0]} onChange={e => set(0, e.target.value)}>{["Transcript","Separate blocks"].map(v => <option key={v}>{v}</option>)}</select></label>
    </main>
  )
}
```

**Apply** · Change the presentation and inspect the text that a copy button would collect. Keep shell prompts out of copyable commands. Put example output in its own block and label any values that vary by environment.

[Lesson](../guides/lab-tools.md#separating-terminal-input-from-output) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-terminal-input-from-output) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-terminal-input-from-output/SKILL.md) · [↑ Contents](#contents)

## Making placeholders unambiguous

<!-- entry: making-placeholders-unambiguous -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node making-placeholders-unambiguous.mjs
```

**File** · `making-placeholders-unambiguous.mjs`

```js
// Making placeholders unambiguous
const preview = (name) => {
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

const result = preview(
  "river-7", // Workspace
)
console.log(result)
```

**Apply** · Change the sample identifier and inspect the example that would go into the guide. Name placeholders consistently, explain permitted values and provide a fully substituted example next to the template. Use fictional, non-sensitive names.

[Lesson](../guides/lab-tools.md#making-placeholders-unambiguous) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/making-placeholders-unambiguous) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/making-placeholders-unambiguous/SKILL.md) · [↑ Contents](#contents)

## Documenting an error with a recovery check

<!-- entry: documenting-an-error-with-a-recovery-check -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node documenting-an-error-with-a-recovery-check.mjs
```

**File** · `documenting-an-error-with-a-recovery-check.mjs`

```js
// Documenting an error with a recovery check
const preview = (s) => {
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

const result = preview(
  "Port in use", // Symptom · Port in use / No chapters / Unknown option
)
console.log(result)
```

**Apply** · Select the visible symptom and follow the investigation for that specific case. Use the exact stable part of the message as a heading. Include likely causes, a read-only check, the smallest corrective step and the expected result.

[Lesson](../guides/lab-tools.md#documenting-an-error-with-a-recovery-check) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/documenting-an-error-with-a-recovery-check) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/documenting-an-error-with-a-recovery-check/SKILL.md) · [↑ Contents](#contents)

## Choosing a useful link label

<!-- entry: choosing-a-useful-link-label -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-a-useful-link-label.mjs
```

**File** · `choosing-a-useful-link-label.mjs`

```js
// Choosing a useful link label
const preview = (m) => ({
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

const result = preview(
  "Repeated", // Labels · Repeated / Descriptive
)
console.log(result)
```

**Apply** · Compare the standalone links and find the downloadable spreadsheet. Read the links as a standalone list. Name the destination and include important file formats when a link starts a download.

[Lesson](../guides/lab-tools.md#choosing-a-useful-link-label) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-useful-link-label) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-useful-link-label/SKILL.md) · [↑ Contents](#contents)

## Distinguishing requirements from optional advice

<!-- entry: distinguishing-requirements-from-optional-advice -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distinguishing-requirements-from-optional-advice.mjs
```

**File** · `distinguishing-requirements-from-optional-advice.mjs`

```js
// Distinguishing requirements from optional advice
const preview = (lang, addon) => ({
  title: (lang === 'French' ? 2 : 1) + ' required for this setup',
  steps: [
    'Required · Install the base tool',
    ...(lang === 'French' ? ['Required for French · Add the French pack'] : []),
    ...(addon ? ['Optional · Install the editor extension'] : []),
  ],
  note: 'The example describes a fictional tool. A visible Optional label lets readers postpone customisation without guessing.',
})

const result = preview(
  "English", // Language · English / French
  true, // Show optional steps
)
console.log(result)
```

**Apply** · Choose a language and decide whether to include the extra editor feature. State required actions plainly, identify optional improvements and explain when a conditional step applies. Verify the shortest supported route through the guide.

[Lesson](../guides/lab-tools.md#distinguishing-requirements-from-optional-advice) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-requirements-from-optional-advice) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-requirements-from-optional-advice/SKILL.md) · [↑ Contents](#contents)

## Writing an upgrade note with a before and after

<!-- entry: writing-an-upgrade-note-with-a-before-and-after -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node writing-an-upgrade-note-with-a-before-and-after.mjs
```

**File** · `writing-an-upgrade-note-with-a-before-and-after.mjs`

```js
// Writing an upgrade note with a before and after
const preview = (s) => ({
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

const result = preview(
  3, // Old delay · 0–10s
)
console.log(result)
```

**Apply** · Choose the older delay and inspect the converted version-two setting. State the affected version range, old behaviour, replacement and a verification step. Include migration defaults and known exceptions when they matter.

[Lesson](../guides/lab-tools.md#writing-an-upgrade-note-with-a-before-and-after) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-an-upgrade-note-with-a-before-and-after) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-an-upgrade-note-with-a-before-and-after/SKILL.md) · [↑ Contents](#contents)
