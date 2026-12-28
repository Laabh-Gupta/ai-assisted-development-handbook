import test from 'node:test'
import assert from 'node:assert/strict'
import { posix } from 'node:path'
import { unzipSync, strFromU8 } from 'fflate'
import { exampleFiles, exampleZip } from '../scripts/preview-projects.mjs'
import { demos } from '../src/demos/catalog.js'
import { entryPoint } from '../src/demos/registry.js'
import { readBook } from '../scripts/handbook.mjs'

const pages = readBook().items.filter((item) => demos[item.id])
test('downloadable examples include their implementation, styles and local imports', () => {
  for (const item of pages) {
    const files = exampleFiles(item)
    const [moduleName, component] = entryPoint(item.id)
    const deps = JSON.parse(files['package.json']).dependencies
    assert.ok(
      files['src/demos/' + moduleName + '.jsx'].includes('export function ' + component + '('),
      item.id,
    )
    assert.ok(files['src/main.jsx'].includes('id="' + item.id + '"'), item.id)
    for (const [path, source] of Object.entries(files)) {
      if (!/\.(?:jsx?|css)$/.test(path)) continue
      for (const [, target] of source.matchAll(/(?:from\s+|import\s*)['"](\.[^'"]+)['"]/g)) {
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
  ]) {
    const item = pages.find((i) => i.id === id)
    const files = exampleFiles(item)
    const extracted = unzipSync(exampleZip(item))
    assert.equal(Object.keys(extracted).length, Object.keys(files).length)
    for (const [name, contents] of Object.entries(files))
      assert.equal(strFromU8(extracted[id + '/' + name]), contents, id + ' ' + name)
  }
})
