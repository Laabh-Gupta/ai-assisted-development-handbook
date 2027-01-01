import { readdirSync, readFileSync } from 'node:fs'

const root = new URL('../ReadMe%20stuff/', import.meta.url)
const read = (file) => readFileSync(new URL(file, root), 'utf8').replace(/\r/g, '')
const files = (folder) =>
  readdirSync(new URL(folder, root))
    .filter((name) => name.endsWith('.md'))
    .sort()
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[.’/]/g, '')
    .replace(/\+/g, 'plus')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
const field = (body, name) => body.match(new RegExp('^\\*\\*' + name + '\\*\\* · (.+)$', 'm'))?.[1]
const external = (body) =>
  [...body.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g)].map(([, name, url]) => ({ name, url }))
const related = (body) => [...body.matchAll(/\[([A-Z]+-\d+) · /g)].map((m) => m[1].toLowerCase())

// Guide order is reading order. Only the data guide spans two chapters.
const chapters = [
  [
    'ui-design',
    'UI Design',
    'Build layouts, choose components, and give a product its visual identity.',
    ['ui-design'],
  ],
  [
    'ux-design',
    'User Experience',
    'Design clear interactions, accessible navigation, and helpful feedback.',
    ['ux-design'],
  ],
  [
    'frontend',
    'Frontend & Motion',
    'Turn designs into responsive pages with React, CSS, animation, and 3D.',
    ['frontend', 'motion-and-3d'],
  ],
  [
    'backend',
    'Backend & APIs',
    'Plan API contracts, handle requests, and control access to resources.',
    ['backend', 'identity'],
  ],
  [
    'databases',
    'Databases & Data',
    'Model records, write queries, and prepare data for analysis.',
    ['databases', 'data-and-ml'],
  ],
  [
    'ai',
    'AI & Data Science',
    'Connect models to your app, retrieve context, and evaluate results.',
    ['ai-features', 'data-and-ml'],
  ],
  [
    'tools',
    'Tools & Workflows',
    'Choose a stack, brief a coding assistant, and review changes as a team.',
    ['workflows', 'developer-tools'],
  ],
  [
    'deployment',
    'Testing & Release',
    'Test critical paths, package services, and ship changes safely.',
    ['testing', 'cloud-and-deployment'],
  ],
  [
    'production',
    'Production Rules',
    'Review performance, security, and reliability with ready-to-use prompts.',
    [],
  ],
]
const dataTopics = ['NumPy', 'pandas', 'Jupyter', 'Databricks', 'PySpark', 'Delta tables']

function guide(name) {
  const markdown = read('guides/' + name + '.md')
  const [intro, checks = ''] = markdown.split('## Before release')
  const items = []
  let group
  for (const block of intro.split(/(?=^#{2,3} )/m)) {
    if (block.startsWith('## ')) group = block.split('\n')[0].slice(3)
    if (!block.startsWith('### ')) continue
    const title = block.split('\n')[0].slice(4)
    const [, type, description] = block.match(/^\*\*(.+?)\*\* · (.+)$/m)
    items.push({
      id: slugify(title),
      title,
      type,
      description,
      group,
      ...(name.startsWith('lab-')
        ? {
            workshop: field(block, 'Workshop'),
            find: field(block, 'Find it'),
          }
        : {}),
      sourceSkill: field(block, 'Source skill')?.replaceAll('`', ''),
      explanation: field(block, 'How it works'),
      technical: field(block, 'Technical detail'),
      example: field(block, 'Example'),
      verify: field(block, 'Verify'),
      sources: external(block).filter(
        ({ url }) =>
          !name.startsWith('lab-') ||
          !url.startsWith('https://laabh-gupta.github.io/ai-assisted-development-handbook/'),
      ),
      related: related(checks),
      guide: name,
    })
  }
  return items
}

function rules() {
  let group
  const items = []
  for (const block of read('checklists/production-readiness.md').split(/(?=^#{2,3} )/m)) {
    if (block.startsWith('## ')) group = block.split('\n')[0].slice(3)
    if (!block.startsWith('### ')) continue
    const [, code, title] = block.match(/^### ([A-Z]+-\d+)\. (.+)/)
    const [, type, description] = block.match(/^\*\*(Check|Option)\*\* · (.+)$/m)
    items.push({
      id: code.toLowerCase(),
      code,
      title,
      group,
      type,
      description,
      why: field(block, 'Why it matters'),
      steps: [...block.matchAll(/^\d+\. (.+)$/gm)].map((m) => m[1]),
      example: field(block, 'Example'),
      verify: field(block, 'Verify'),
      prompt: field(block, 'Prompt'),
      expected: field(block, 'Expected result'),
      recovery: field(block, 'Recovery'),
      sources: external(block),
      recipe: block.match(/\.\.\/recipes\/([-\w]+)\.md/)?.[1],
      practice: [...(field(block, 'Related skills') || '').matchAll(/\[([^\]]+)\]\(/g)].map((m) =>
        slugify(m[1]),
      ),
      // Only unanchored guide links lead to whole chapters.
      guides: [...block.matchAll(/\.\.\/guides\/([-\w]+)\.md\)/g)].map((m) => m[1]),
    })
  }
  return items
}

function recipe(file) {
  const markdown = read('recipes/' + file)
  const [, title, description] = markdown.match(/^# (.+)\n\n\*\*(.+)\*\*/m)
  const body = markdown.split('**' + description + '**')[1].split('## Related checks')[0]
  return {
    id: file.replace('.md', ''),
    title,
    description,
    body: body.replace(/^> \*\*Prompt\*\* · .+$/m, '').trim(),
    prompt: markdown.match(/^> \*\*Prompt\*\* · (.+)$/m)?.[1],
    related: related(markdown),
  }
}

export function readBook() {
  const guides = Object.fromEntries(
    files('guides').map((f) => [f.slice(0, -3), guide(f.slice(0, -3))]),
  )
  const items = []
  const contents = chapters.map(([id, title, description, parts], i) => {
    const entries =
      id === 'production'
        ? rules()
        : [...parts, 'field-' + id].flatMap((name) =>
            guides[name].filter(
              (item) =>
                name !== 'data-and-ml' || dataTopics.includes(item.title) === (id === 'databases'),
            ),
          )
    entries.push(...(guides['lab-' + id] || []))
    const groups = []
    for (const entry of entries) {
      if (
        !entry.example ||
        !entry.verify ||
        !entry.group ||
        (!entry.code && (!entry.explanation || !entry.technical)) ||
        (entry.code && (!entry.why || !entry.prompt || entry.steps.length < 2))
      ) {
        throw Error('Incomplete handbook entry: ' + entry.title)
      }
      if (groups.at(-1)?.title !== entry.group) {
        let label = entry.group
        if (label === 'Analysis, vision and learning')
          label = id === 'databases' ? 'Data analysis' : 'Computer vision and learning'
        groups.push({ title: entry.group, label, ids: [] })
      }
      groups.at(-1).ids.push(entry.id)
      items.push({ ...entry, group: groups.at(-1).label, chapter: id })
    }
    return {
      id,
      title,
      description,
      number: String(i + 1).padStart(2, '0'),
      groups,
      ids: entries.map((entry) => entry.id),
      skillCount: entries.filter((entry) => !entry.code).length,
      ruleCount: entries.filter((entry) => entry.code).length,
    }
  })
  const byId = new Map(items.map((item) => [item.id, item]))
  if (byId.size !== items.length) throw Error('Duplicate page id')
  // A single Markdown link supplies the reader with both directions of travel.
  for (const rule of items.filter((item) => item.code)) {
    if (!rule.practice.length) throw Error('Missing related skill for ' + rule.code)
    for (const id of rule.practice) {
      const skill = byId.get(id)
      if (!skill || skill.code) throw Error('Unknown skill ' + id + ' in ' + rule.code)
      if (!skill.related.includes(rule.id)) skill.related.push(rule.id)
    }
  }
  if (items.filter((item) => !item.code).length !== Object.values(guides).flat().length)
    throw Error('Unassigned skill')
  const recipes = files('recipes').map(recipe)
  return { chapters: contents, items, recipes }
}
