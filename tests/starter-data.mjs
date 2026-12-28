import { readFileSync, readdirSync } from 'node:fs'
import { parseStarters } from '../src/prompts.js'

const base = new URL('../ReadMe%20stuff/starters/', import.meta.url)
const entries = readdirSync(base)
  .filter((file) => file.endsWith('.md') && file !== 'README.md')
  .map((file) => [file, readFileSync(new URL(file, base), 'utf8')])

export const starterDocuments = Object.fromEntries(entries)
export const starters = parseStarters(starterDocuments)
