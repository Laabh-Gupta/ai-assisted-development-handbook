import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readBook } from './scripts/handbook.mjs'

const moduleId = 'virtual:handbook'
const content = {
  name: 'handbook-content',
  resolveId(id) {
    if (id === moduleId) return '\0' + id
  },
  load(id) {
    if (id === '\0' + moduleId) return 'export default ' + JSON.stringify(readBook())
  },
  generateBundle() {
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
  plugins: [react(), content],
  build: { assetsInlineLimit: 0, license: { fileName: 'third-party-notices.md' } },
})
