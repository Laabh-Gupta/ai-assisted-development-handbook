import { buildPrompt, parseStarters, ruleExample } from '../src/prompts.js'
import { readFileSync } from 'node:fs'
import { directory } from '../src/demos/workshops/directory.js'
import { inputs } from '../src/demos/workshops/inputs.js'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/\r/g, '')
const canonical = 'https://laabh-gupta.github.io/ai-assisted-development-handbook/'

// Read a single named export as text. Examples are compiled as regular JSX by Vite.
// Never evaluate the source of a user-provided Markdown file.
export function workshopSource(item) {
  const [topic, index, live] = directory[item.id]
  if (
    (item.code ? topic !== 'check-' + item.id.split('-')[0] : item.workshop !== topic) ||
    !/^[a-z0-9-]+$/.test(topic)
  )
    throw Error('Topic mismatch ' + item.id)
  const file = read('../src/demos/workshops/content/' + topic + '.jsx')
  const exports = file.split(/^export const example(\d+) = /m)
  const start = exports.findIndex((v, i) => i % 2 === 1 && v === String(index))
  if (start < 1) throw Error('Missing scene ' + item.id)
  const expression = exports[start + 1].trim().replace(/;$/, '')
  return { live, expression, config: inputs[item.id] }
}

// Include the same two prompts as the reader, without private project notes.
const ruleSources = new Map()
export function ruleFiles(item) {
  const section = 'production-' + item.id.split('-')[0] + '.md'
  if (!ruleSources.has(section))
    ruleSources.set(
      section,
      parseStarters({ [section]: read('../ReadMe%20stuff/starters/' + section) }),
    )
  const starter = ruleSources.get(section).get(item.id)
  return {
    'EXAMPLE-PROMPT.md': ruleExample(item, starter) + '\n',
    'IMPLEMENTATION.md': buildPrompt(item, starter) + '\n',
  }
}

export function workshopFiles(item) {
  const { live, expression, config } = workshopSource(item)
  const main = 'export const render = ' + expression + '\n'
  return {
    'src/demos/workshops/example.jsx': main,
    'src/demos/workshops/load.js':
      "import { render } from './example.jsx'\nconst example = Promise.resolve({ ..." +
      JSON.stringify(config, null, 2) +
      ', live: ' +
      live +
      ', render })\nexport const loadExercise = () => example\n',
    ...(item.workshop ? { 'SKILL.md': skillDocument(item) } : ruleFiles(item)),
  }
}

export function skillDocument(item) {
  if (!item.workshop || !/^[a-z0-9-]{1,63}$/.test(item.id))
    throw Error('Unknown workshop ' + item.id)
  const trigger = (item.description + ' Use when the task resembles “' + item.find + '”').replace(
    /[<>]/g,
    '',
  )
  return [
    '---',
    'name: ' + item.id,
    'description: ' + JSON.stringify(trigger),
    '---',
    '',
    '# ' + item.title,
    '',
    item.explanation,
    '',
    '## Apply it',
    '',
    item.technical,
    '',
    '## Worked example',
    '',
    item.example,
    '',
    '## Check the result',
    '',
    item.verify,
    '',
    ...item.sources.map((s) => '[' + s.name + '](' + s.url + ')'),
    '',
    '[Interactive lesson](' +
      canonical +
      '#/skill/' +
      item.id +
      ') · The AI-Assisted Development Handbook by Laabh Gupta · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)',
    '',
  ].join('\n')
}
