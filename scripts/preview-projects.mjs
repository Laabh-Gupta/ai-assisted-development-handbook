import { workshopFiles, skillDocument, ruleFiles } from './workshops.mjs'
import { exercises } from '../src/demos/exercises/index.js'
import { readFileSync } from 'node:fs'
import { zipSync, strToU8 } from 'fflate'
import { entryPoint } from '../src/demos/registry.js'
import { demos, simulations } from '../src/demos/catalog.js'
import { collections } from '../src/demos/cases/index.js'
import { flows } from '../src/flows.js'
import { readBook } from './handbook.mjs'

const read = (path) =>
  readFileSync(new URL('../' + path, import.meta.url), 'utf8').replace(/\r/g, '')
const json = (value) => JSON.stringify(value, null, 2) + '\n'
const handbook = JSON.parse(read('package.json'))
const projectURL = 'https://github.com/Laabh-Gupta/ai-assisted-development-handbook'
const items = readBook().items.filter((item) => Object.hasOwn(demos, item.id))

// Package only handbook source and declared dependencies. No workspace traversal,
// environment variables, reader input, third-party bundles or user configuration.
export function exampleFiles(item) {
  const { id, chapter, title } = item
  if (!Object.hasOwn(demos, id) || !/^[a-z0-9-]+$/.test(id)) throw Error('Unknown example')
  const [file, component, props] = entryPoint(id)
  const names = [
    'LICENSE',
    'LICENSES/MIT.txt',
    'LICENSES/CC-BY-4.0.txt',
    'src/styles/base.css',
    'src/demos/lab.css',
    'src/demos/Controls.jsx',
    'src/demos/' + file + '.jsx',
  ]
  const files = {}
  if (['Visuals', 'Design', 'Experience', 'Mesh', 'Frontend', 'Motion'].includes(file))
    names.push('src/demos/showcase.css')
  if (['Frontend', 'Motion'].includes(file)) names.push('src/ChapterArt.jsx')
  if (file === 'Workshop') {
    names.push(
      'src/demos/workshops/variation.js',
      'src/demos/workshops/Exhibit.jsx',
      'src/demos/workshops/scene.css',
      'src/demos/workshops/workshop.css',
    )
    Object.assign(files, workshopFiles(item))
  } else if (item.code) Object.assign(files, ruleFiles(item))
  if (file === 'Studio') names.push('src/demos/studio.css')
  if (file === 'Engineering') names.push('src/demos/logic.js')
  if (file === 'Compare') names.push('src/demos/compare.css')
  if (file === 'Practice') {
    names.push('src/demos/practice.css', 'src/demos/figures/figures.css')
    const groups = {
      'ui-design': ['Design'],
      'ux-design': ['Interaction'],
      frontend: ['Applications', 'Measures'],
    }[chapter] || ['Measures']
    for (const file of groups) names.push('src/demos/figures/' + file + '.jsx')
    files['src/demos/figures/index.js'] =
      groups.map((group) => 'import ' + group + " from './" + group + "'").join('\n') +
      '\nexport const figures = {' +
      groups.map((group) => '...' + group).join(', ') +
      '}\n'

    // Include only the selected lesson and its original, pure teaching function.
    const { run, ...lesson } = exercises[id]
    files['src/demos/exercises/index.js'] =
      'export const exercises = { ' +
      JSON.stringify(id) +
      ': { ...' +
      json(lesson) +
      ', run: ' +
      run.toString() +
      ' } }\n'
  }
  if (file === 'CaseStudy') {
    const collection = Object.keys(collections).find((name) => Object.hasOwn(collections[name], id))
    if (!collection) throw Error('Missing exercise for ' + id)
    names.push(
      'src/demos/case.css',
      'src/demos/cases/caseKit.js',
      'src/demos/cases/' + collection + '.js',
    )
    files['src/flows.js'] = 'export const flows = ' + json({ [id]: flows[id] })
    files['src/demos/cases/index.js'] =
      'export { ' + collection + " as cases } from './" + collection + ".js'\n"
  }
  for (const name of names) files[name] = read(name)
  files['package.json'] = json({
    name: 'handbook-' + id,
    version: handbook.version,
    private: true,
    type: 'module',
    engines: handbook.engines,
    scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
    dependencies: Object.fromEntries(
      [
        'react',
        'react-dom',
        'lucide-react',
        '@fontsource-variable/dm-sans',
        '@fontsource-variable/newsreader',
        '@fontsource/ibm-plex-mono',
      ].map((pkg) => [pkg, handbook.dependencies[pkg]]),
    ),
    devDependencies: {
      vite: handbook.devDependencies.vite,
      '@vitejs/plugin-react': handbook.devDependencies['@vitejs/plugin-react'],
    },
  })
  files['index.html'] = `<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title.replaceAll('&', '&amp;').replaceAll('<', '&lt;')} · Handbook example</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./src/main.jsx"></script>
  </body>
</html>
`
  files['vite.config.js'] = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({ base: './', plugins: [react()] })
`
  files['src/main.jsx'] = `import { createRoot } from 'react-dom/client'
import './styles/base.css'
import { ${component} } from './demos/${file}'
import './demos/lab.css'
${names.includes('src/demos/showcase.css') ? "import './demos/showcase.css'\n" : ''}import './app.css'

function App() {
  return (
    <main className="preview-device" data-ink="${chapter}">
      <div className="lab" data-example="${id}">
        <${component} id="${id}"${Object.keys(props || {})
          .map((prop) => ' ' + prop)
          .join('')} />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
`
  files['src/app.css'] = `.preview-device {
  display: flex;
  flex-direction: column;
  container: screen / inline-size;
  min-width: 0;
  min-height: 100dvh;
}
`
  files['README.md'] = `# ${title}

${item.description}

${demos[id]}

${simulations.has(id) ? 'This browser exercise illustrates the idea using sample data. It does not run the external service or install it.' : 'This is the original interactive example from the handbook.'}

## Run locally

Use a Node.js version that satisfies \`${handbook.engines.node}\`. Extract the archive and open this folder in a terminal.

\`\`\`sh
npm install
npm run dev
\`\`\`

Open the local address printed by Vite. For a production build, run \`npm run build\`.

## Where to edit

- Start in [src/main.jsx](src/main.jsx). The active component is \`${component}\` in [${file}.jsx](src/demos/${file}.jsx). ${file === 'Workshop' ? 'The interactive logic is in [example.jsx](src/demos/workshops/example.jsx).' : 'Related examples share this file.'}
${item.workshop ? '- Read the optional [SKILL.md](SKILL.md) before using it with an agent.\n' : ''}${item.code ? '- Copy the [short implementation prompt](EXAMPLE-PROMPT.md) or use the [complete prompt with commands, code, verification and recovery](IMPLEMENTATION.md).\n' : ''}- Set \`data-theme\` in [index.html](index.html) to \`light\`, \`paper\` or \`dark\`.
- [lab.css](src/demos/lab.css) sets the shared styles. Framework-specific starter code and integration steps appear in the [full lesson](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/${item.code ? 'rule' : 'skill'}/${id}).

${item.sourceSkill ? '## Source skill\n\n[' + item.sourceSkill + '](' + item.sources[0].url + ') · [' + item.sources[1].name + '](' + item.sources[1].url + '). The local exercise is a teaching model and contains no upstream agent code.\n\n' : item.id === 'image-comparison-slider' ? '## Inspiration\n\n[Le Thanh’s Image Comparison Slider on 21st.dev](' + item.sources[0].url + '). The artwork and component in this example were created for the handbook.\n\n' : ''}## Credits

By [Laabh Gupta](https://laabh-portfolio.netlify.app/) and contributors to [The AI-Assisted Development Handbook](${projectURL}). The included code uses MIT and the original text and illustrations use CC BY 4.0. See [LICENSE](LICENSE). Dependencies retain their own licences.
`
  return files
}

export function exampleZip(item) {
  const files = exampleFiles(item)
  const archive = Object.fromEntries(
    Object.entries(files).map(([path, text]) => [item.id + '/' + path, strToU8(text)]),
  )
  return zipSync(archive, { level: 5, mtime: new Date(2026, 0, 1) })
}

export const previewProjects = {
  name: 'handbook-example-projects',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = req.url.split('?')[0]
      const skill = path.match(/^\/skills\/([a-z0-9-]+)\/SKILL\.md$/)?.[1]
      if (skill) {
        const lesson = items.find((i) => i.id === skill && i.workshop)
        if (!lesson) return next()
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
        res.setHeader('Content-Disposition', 'attachment; filename="SKILL.md"')
        return res.end(skillDocument(lesson))
      }
      const id = path.match(/^\/examples\/([a-z0-9-]+)\.zip$/)?.[1]
      const item = id && items.find((item) => item.id === id)
      if (!item) return next()
      res.setHeader('Content-Type', 'application/zip')
      res.setHeader('Content-Disposition', 'attachment; filename="' + item.id + '.zip"')
      res.end(exampleZip(item))
    })
  },
  generateBundle() {
    for (const item of items) {
      if (item.workshop)
        this.emitFile({
          type: 'asset',
          fileName: 'skills/' + item.id + '/SKILL.md',
          source: skillDocument(item),
        })
      this.emitFile({
        type: 'asset',
        fileName: 'examples/' + item.id + '.zip',
        source: exampleZip(item),
      })
    }
  },
}
