import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { previewProjects } from './scripts/preview-projects.mjs'
import { readBook } from './scripts/handbook.mjs'

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
const moduleId = 'virtual:handbook'
const content = {
  name: 'handbook-content',
  resolveId(id) {
    if (id === moduleId) return '\0' + id
  },
  load(id) {
    if (id === '\0' + moduleId) return 'export default ' + JSON.stringify(readBook())
  },
  generateBundle(_options, bundle) {
    const { items, chapters } = readBook()
    const entry = Object.values(bundle).find(
      (file) => file.type === 'chunk' && file.isEntry,
    )?.fileName
    if (!entry) throw Error('Release is missing an entry bundle')
    const rules = items.filter((item) => item.code).length
    this.emitFile({
      type: 'asset',
      fileName: 'version.json',
      source:
        JSON.stringify(
          { version, entry, skills: items.length - rules, rules, chapters: chapters.length },
          null,
          2,
        ) + '\n',
    })
    const fonts = [
      '@fontsource-variable/newsreader',
      '@fontsource-variable/dm-sans',
      '@fontsource/ibm-plex-mono',
    ]
    const notices = fonts.map(
      (pkg) => pkg + '\n\n' + readFileSync('node_modules/' + pkg + '/LICENSE', 'utf8'),
    )
    this.emitFile({ type: 'asset', fileName: 'font-licenses.txt', source: notices.join('\n\n') })
  },
  handleHotUpdate({ file, server }) {
    if (file.endsWith('.md') && file.replaceAll('\\', '/').includes('/ReadMe stuff/')) {
      const mod = server.moduleGraph.getModuleById('\0' + moduleId)
      if (mod) server.moduleGraph.invalidateModule(mod)
      server.ws.send({ type: 'full-reload' })
      return []
    }
  },
}

export default defineConfig({
  base: './',
  plugins: [react(), content, previewProjects],
  build: {
    assetsInlineLimit: 0,
    license: { fileName: 'third-party-notices.md' },
    rollupOptions: {
      output: {
        // Keep the reader, React and the book text independently cacheable between releases.
        manualChunks(id) {
          if (id === '\0' + moduleId) return 'handbook'
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
        },
      },
    },
  },
})
