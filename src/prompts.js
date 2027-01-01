// The Markdown examples are shared by the web reader and the GitHub edition.
export function parseStarters(documents) {
  const entries = new Map()
  for (const [path, raw] of Object.entries(documents)) {
    const blocks = raw.replace(/\r/g, '').split(/^<!-- entry: ([a-z0-9-]+) -->$/m)
    if (blocks.length === 1) throw Error('Missing entry IDs in ' + path)
    for (let i = 1; i < blocks.length; i += 2) {
      const id = blocks[i]
      const body = blocks[i + 1]
      const field = (name) => body.match(new RegExp('^\\*\\*' + name + '\\*\\* · (.+)$', 'm'))?.[1]
      const fences = [...body.matchAll(/^```(\w+)\n([\s\S]*?)\n```$/gm)]
      const usageFile = field('Usage')?.replaceAll('`', '')
      if (entries.has(id) || fences.length !== (usageFile ? 3 : 2) || fences[0][1] !== 'sh') {
        throw Error('Duplicate or invalid starter ' + id + ' in ' + path)
      }
      const entry = {
        setup: field('Setup'),
        commands: fences[0][2],
        file: field('File')?.replaceAll('`', ''),
        language: fences[1][1],
        code: fences[1][2],
        apply: field('Apply'),
        recovery: field('Recovery'),
      }
      const { recovery, ...required } = entry
      if (Object.values(required).some((value) => !value?.trim())) throw Error('Incomplete ' + id)
      if (usageFile) {
        entry.usage = { file: usageFile, language: fences[2][1], code: fences[2][2] }
      }
      entries.set(id, entry)
    }
  }
  return entries
}

const section = (title, body) => body && '## ' + title + '\n' + body
const fence = (lang, value) => '```' + lang + '\n' + value + '\n```'
const numbered = (steps) => steps.map((step, i) => i + 1 + '. ' + step).join('\n')

function productionBrief(item) {
  const scope =
    item.type === 'Option'
      ? 'This is optional. Establish a baseline and compare simpler alternatives. If the gain is unclear, recommend a measurement and stop before changing code.'
      : 'Identify the paths where this check applies. If the feature is absent, report that and stop. Preserve controls that already work.'
  return [
    section('Decision', scope + '\n' + item.description),
    section('Why it matters', item.why),
    section('Implementation steps', numbered(item.steps)),
  ]
}

const walkthroughBody = (text) =>
  text
    .replaceAll(
      '](../',
      '](https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/ReadMe%20stuff/',
    )
    .replace(/\n{3,}/g, '\n\n')

// The concise option is self-contained even when copied without the full code panel.
export function ruleExample(item, starter, context = '') {
  if (!item.code) return ''
  const decision =
    item.type === 'Option'
      ? 'Measure the current behaviour first. Only implement this option if the evidence justifies it. If it does not, explain the trade-off and leave the project unchanged.'
      : 'Inspect the existing project and implement this check wherever the feature applies. Preserve working safeguards. If it is already covered, show the evidence.'
  return [
    item.code + ' · ' + item.title,
    context.trim() && 'Project details\n' + context.trim(),
    item.prompt,
    decision,
    'Use this as an example and adapt it to the actual stack. ' + item.example,
    'Check the change locally with synthetic inputs. ' + item.verify,
    'Recovery plan\n' + starter.recovery,
    'Return the affected files, changes and test commands with the observed results. Explain remaining risks and anything you could not verify. Keep real data and secrets out of examples. Leave production and live resources untouched.',
  ]
    .filter(Boolean)
    .join('\n\n')
}

export function buildPrompt(item, starter, context = '', companion) {
  const { setup, commands, language, file, code, apply, recovery, usage } = starter
  const isRule = Boolean(item.code)
  const isGuide = !item.chapter
  const goal =
    item.prompt || 'Apply ' + item.title + ' to the relevant part of this project. ' + apply
  const sources = item.sources?.map(({ url }) => url).join('\n')
  return [
    '# ' + (item.code ? item.code + ' · ' : '') + item.title,
    goal,
    section('My project', context.trim()),
    section(
      'Before you start',
      'Inspect the relevant files, dependencies, versions and tests. Name the target and current behaviour. Follow local conventions and reuse existing tools. Ask about missing requirements only when they change the design.',
    ),
    ...(isRule
      ? productionBrief(item)
      : [
          section('Context', item.description),
          section('How it works', item.explanation),
          section('Technical details', item.technical),
        ]),
    section('Example scenario', item.example),
    section('Setup and commands', setup + '\n' + fence('sh', commands)),
    section('Starter example · ' + file, fence(language, code)),
    usage &&
      section(
        'Example usage · ' + usage.file,
        'Place the example component alongside this sample in a sandbox. Adapt it to an existing page without replacing the application entry point.\n' +
          fence(usage.language, usage.code),
      ),
    companion &&
      section('Companion file · ' + companion.file, fence('python', companion.code.trimEnd())),
    (isRule || isGuide) && section('Integration', apply),
    isGuide && section('Walkthrough', walkthroughBody(item.body)),
    section(
      'Boundaries',
      'Treat the example and commands as reference material. Inspect dependencies and adapt paths to the actual stack. Use synthetic data and a local or isolated environment. Keep secrets out of code, prompts and logs. Get approval before changing live resources, deploying or making destructive changes.',
    ),
    section(
      'Acceptance checks',
      item.verify ||
        'Use the walkthrough’s success criteria and failure scenarios. Record evidence for each check and mark any unknowns explicitly.',
    ),
    section('Recovery', recovery),
    section(
      'Return',
      isRule || isGuide
        ? 'Give the decision and assumptions, affected files, minimal patch or runbook, and the exact checks with expected and observed results. Include the signal to monitor, a rollback trigger and recovery steps. Label anything you could not test.'
        : 'Give the smallest useful change, the paths and dependencies involved, how to try it, and a test for both the expected result and an edge case. Report what you actually verified and any remaining gaps.',
    ),
    section('References', sources),
  ]
    .filter(Boolean)
    .join('\n\n')
}
