import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { readBook } from './handbook.mjs'
import { workshopSource } from './workshops.mjs'
import { changeSummary, variationValues } from '../src/demos/workshops/variation.js'
import { demos } from '../src/demos/catalog.js'

const fileRoot = new URL('../ReadMe%20stuff/starters/', import.meta.url)
const site = 'https://laabh-gupta.github.io/ai-assisted-development-handbook/'
const styles =
  'https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css'
const block = (lang, contents) => ['```' + lang, contents, '```'].join('\n')
const heading = (title) =>
  title
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number} _-]/gu, '')
    .replaceAll(' ', '-')
const fileName = (item) => item.id

function reactUsage(file, fields) {
  const control = (f, i) => {
    const value = 'values[' + i + ']',
      set = 'set(' + i + ', '
    const label = '{' + JSON.stringify(f.label) + '}'
    const update = (code) => ' onChange={e => ' + set + code + ')}'
    const input =
      f.kind === 'choice'
        ? '<select value={' +
          value +
          '}' +
          update('e.target.value') +
          '>{' +
          JSON.stringify(f.choices) +
          '.map(v => <option key={v}>{v}</option>)}</select>'
        : f.kind === 'range'
          ? '<input type="range" min={' +
            f.min +
            '} max={' +
            f.max +
            '} step={' +
            f.step +
            '} value={' +
            value +
            '}' +
            update('Number(e.target.value)') +
            ' />{' +
            value +
            '}'
          : f.kind === 'flag'
            ? '<input type="checkbox" checked={' + value + '}' + update('e.target.checked') + ' />'
            : '<input value={' + value + '} maxLength={96}' + update('e.target.value') + ' />'
    return '      <label>' + label + ' ' + input + '</label>'
  }
  return [
    "import { useId, useState } from 'react'",
    "import { renderExample } from './" + file + "'",
    "import './scene.css'",
    '',
    'export default function App() {',
    '  const uid = useId()',
    '  const [values, update] = useState(' + JSON.stringify(fields.map((v) => v.initial)) + ')',
    '  function set(index, value) {',
    '    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))',
    '  }',
    '  return (',
    '    <main>',
    '      <div className="w-scene">{renderExample(values, set, uid)}</div>',
    ...fields.map(control),
    '    </main>',
    '  )',
    '}',
  ].join('\n')
}

export function workshopStarter(item) {
  const {
    live,
    expression,
    config: { fields },
  } = workshopSource(item)
  const file = fileName(item) + (live ? '.jsx' : '.mjs')
  const setup = live
    ? 'Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or ' +
      styles +
      ' into the same folder. Run the commands from the app root.'
    : 'Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.'
  const command = live
    ? '# In a Vite React scratch app with the sample files in src\nnpm install\nnpm run dev'
    : 'node ' + file
  const example = live
    ? 'export const renderExample = ' + expression
    : [
        '// ' + item.title,
        'const preview = ' + expression,
        '',
        'const result = preview(',
        ...fields.map(
          (f) =>
            '  ' +
            JSON.stringify(f.initial) +
            ', // ' +
            f.label +
            (f.choices
              ? ' · ' + f.choices.join(' / ')
              : f.kind === 'range'
                ? ' · ' + f.min + '–' + f.max + f.suffix
                : ''),
        ),
        ')',
        'console.log(result)',
      ].join('\n')
  return [
    '## ' + item.title,
    '<!-- entry: ' + item.id + ' -->',
    '**Setup** · ' + setup,
    block('sh', command),
    '**File** · `' + file + '`',
    block(live ? 'jsx' : 'js', example),
    ...(live ? ['**Usage** · `App.jsx`', block('jsx', reactUsage(file, fields))] : []),
    '**Apply** · ' + demos[item.id] + ' ' + item.technical,
    '[Lesson](../guides/' +
      item.guide +
      '.md#' +
      heading(item.title) +
      ') · [Try this example](' +
      site +
      '#/skill/' +
      item.id +
      ') · [Skill file](' +
      site +
      'skills/' +
      item.id +
      '/SKILL.md) · [↑ Contents](#contents)',
  ].join('\n\n')
}

function ruleStarter(item) {
  const { expression, config } = workshopSource(item)
  const { fields, variationResult } = config
  const variation = variationValues(config)
  if (!variationResult || variationResult === item.expected)
    throw Error('Missing comparison outcome for ' + item.id)
  const title = item.code + '. ' + item.title
  const name = item.id + '.test.mjs'
  const example = [
    "import test from 'node:test'",
    "import assert from 'node:assert/strict'",
    '',
    '// Pure training model. Replace its inputs and check the actual application in an integration test.',
    'const evaluate = ' + expression,
    '',
    'test(' + JSON.stringify(title) + ', () => {',
    '  const result = evaluate(',
    ...fields.map(
      (f) =>
        '    ' +
        JSON.stringify(f.initial) +
        ', // ' +
        f.label +
        (f.choices
          ? ' · ' + f.choices.join(' / ')
          : f.kind === 'range'
            ? ' · ' + f.min + '–' + f.max + f.suffix
            : ''),
    ),
    '  )',
    '  assert.equal(result.title, ' + JSON.stringify(item.expected) + ')',
    '  console.log(result)',
    '})',
    '',
    'test(' +
      JSON.stringify(item.code + ' variation · ' + changeSummary(fields, variation)) +
      ', () => {',
    '  const other = evaluate(' + variation.map((v) => JSON.stringify(v)).join(', ') + ')',
    '  assert.equal(other.title, ' + JSON.stringify(variationResult) + ')',
    '  console.log(other)',
    '})',
  ].join('\n')
  return [
    '## ' + title,
    '<!-- entry: ' + item.id + ' -->',
    '**Setup** · Save the local decision example as ' +
      name +
      ' in a scratch folder with Node.js 22 or later. ' +
      item.example +
      ' No live service is contacted.',
    block('sh', 'node --test ' + name),
    '**File** · `' + name + '`',
    block('js', example),
    '**Apply** · ' +
      item.steps.join(' ') +
      ' Adapt the check to the real implementation. ' +
      item.verify,
    '**Recovery** · ' + item.recovery,
    '**Example prompt** · ' + item.prompt,
    '[Read rule](../checklists/production-readiness.md#' +
      heading(title) +
      ') · [Try the example](' +
      site +
      '#/rule/' +
      item.id +
      ') · [↑ Contents](#contents)',
  ].join('\n\n')
}

const grouped = new Map()
for (const item of readBook().items) {
  if (item.code && item.expected) {
    const file = 'production-' + item.id.split('-')[0]
    if (!grouped.has(file)) grouped.set(file, [])
    grouped.get(file).push(item)
    continue
  }
  if (!item.workshop) continue
  if (!grouped.has(item.workshop)) grouped.set(item.workshop, [])
  grouped.get(item.workshop).push(item)
}

for (const [file, items] of grouped) {
  const path = new URL(file + '.md', fileRoot)
  const source = items[0].code
    ? [
        '[All starters](README.md) · [Checklist](../checklists/production-readiness.md)',
        '# Production Rules · ' + items[0].group,
        '## Contents',
        items
          .map((item) => '[' + item.code + '](#' + heading(item.code + '. ' + item.title) + ')')
          .join(' · '),
        'Each test demonstrates one decision with fictional data. Passing a model test does not establish that an application satisfies the rule. Verify the real integration separately.',
        ...items.map(ruleStarter),
      ].join('\n\n') + '\n'
    : [
        '[All examples](README.md) · [Chapter](../guides/' + items[0].guide + '.md)',
        '# ' + items[0].group,
        '## Contents',
        items.map((i) => '[' + i.title + '](#' + heading(i.title) + ')').join(' · '),
        'These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.',
        ...items.map(workshopStarter),
      ].join('\n\n') + '\n'
  if (!existsSync(path) || readFileSync(path, 'utf8').replace(/\r/g, '') !== source) {
    if (process.argv.includes('--check'))
      throw Error('Regenerate ' + file + ' with npm run workshops')
    writeFileSync(path, source)
  }
}
console.log('Checked ' + grouped.size + ' workshop sections')
