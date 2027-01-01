import test from 'node:test'
import assert from 'node:assert/strict'
import { parseAst } from 'vite'
import { readFileSync } from 'node:fs'
import { starters } from './starter-data.mjs'
import { buildPrompt, ruleExample } from '../src/prompts.js'
import { posix } from 'node:path'
import { unzipSync, strFromU8 } from 'fflate'
import { exampleFiles, exampleZip } from '../scripts/preview-projects.mjs'
import { demos } from '../src/demos/catalog.js'
import { entryPoint } from '../src/demos/registry.js'
import { readBook } from '../scripts/handbook.mjs'

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
// A lesson can display example import lines inside strings. Validate actual
// module references, including re-exports and dynamic imports, instead.
const sources = new Map()
function dependencies(path, source) {
  if (sources.has(source)) return sources.get(source)
  const paths = []
  if (path.endsWith('.css')) {
    for (const [, url] of source.matchAll(/@import\s+(?:url\()?['"]([^'"]+)['"]/g)) paths.push(url)
  } else {
    const visit = (node) => {
      if (!node || typeof node !== 'object') return
      if (
        [
          'ImportDeclaration',
          'ImportExpression',
          'ExportNamedDeclaration',
          'ExportAllDeclaration',
        ].includes(node.type) &&
        typeof node.source?.value === 'string'
      )
        paths.push(node.source.value)
      for (const value of Object.values(node)) visit(value)
    }
    visit(parseAst(source, { jsx: true }))
  }
  sources.set(source, paths)
  return paths
}

test('dependency checks distinguish teaching strings from actual module imports', () => {
  assert.deepEqual(
    dependencies(
      'demo.jsx',
      `import './a.css'
    const text = "import editor from './editor.js'"
    export {view} from './b.jsx'
    const open = () => import('./c.js')`,
    ),
    ['./a.css', './b.jsx', './c.js'],
  )
})

const pages = readBook().items.filter((item) => demos[item.id])
test('downloadable examples include their implementation, styles and local imports', () => {
  for (const item of pages) {
    const files = exampleFiles(item)
    const [moduleName, component] = entryPoint(item.id)
    const manifest = JSON.parse(files['package.json'])
    assert.equal(manifest.version, version, item.id)
    const deps = manifest.dependencies
    assert.ok(
      files['src/demos/' + moduleName + '.jsx'].includes('export function ' + component + '('),
      item.id,
    )
    assert.ok(files['src/main.jsx'].includes('id="' + item.id + '"'), item.id)
    for (const [path, source] of Object.entries(files)) {
      if (!/\.(?:jsx?|css)$/.test(path)) continue
      for (const target of dependencies(path, source)) {
        if (!target.startsWith('.')) continue
        const name = posix.join(posix.dirname(path), target)
        assert.ok(
          [name, name + '.js', name + '.jsx'].some((file) => Object.hasOwn(files, file)),
          item.id + ' missing ' + name,
        )
      }
    }
    for (const name of ['react', 'react-dom', 'lucide-react']) assert.ok(deps[name])
    assert.ok(!Object.keys(files).some((name) => name.includes('..') || name.includes('.env')))
  }
})

test('every rule download carries the examples and full brief from the reader', () => {
  for (const item of pages.filter((page) => page.code)) {
    const files = exampleFiles(item),
      starter = starters.get(item.id)
    assert.equal(files['EXAMPLE-PROMPT.md'], ruleExample(item, starter) + '\n', item.id)
    assert.equal(files['IMPLEMENTATION.md'], buildPrompt(item, starter) + '\n', item.id)
    assert.ok(files['README.md'].includes('(IMPLEMENTATION.md)'), item.id)
  }
})

test('both component and simulation archives extract with a single clean project root', () => {
  for (const id of [
    'progress-ring',
    'ai-input',
    'vite',
    'html',
    'display-modes',
    'fastapi',
    'perf-01',
    'streaming-ai',
    'data-01',
    'loading-a-feature-only-when-opened',
    'encoding-time-on-a-circle',
  ]) {
    const item = pages.find((i) => i.id === id)
    const files = exampleFiles(item)
    const extracted = unzipSync(exampleZip(item))
    assert.equal(Object.keys(extracted).length, Object.keys(files).length)
    for (const [name, contents] of Object.entries(files))
      assert.equal(strFromU8(extracted[id + '/' + name]), contents, id + ' ' + name)
  }
})
