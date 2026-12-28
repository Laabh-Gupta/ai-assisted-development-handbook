import { defineConfig } from '@playwright/test'
import { existsSync } from 'node:fs'

const baseURL = 'http://127.0.0.1:4196/ai-assisted-development-handbook/'
const localChrome =
  process.platform === 'win32' &&
  existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe')
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  timeout: 45000,
  workers: 2,
  use: {
    baseURL,
    viewport: { width: 1366, height: 900 },
    channel: process.env.BROWSER_CHANNEL || (localChrome ? 'chrome' : undefined),
  },
  webServer: {
    command:
      'npm run preview -- --host 127.0.0.1 --port 4196 --strictPort --base=/ai-assisted-development-handbook/',
    url: baseURL,
    timeout: 30000,
    reuseExistingServer: false,
  },
})
