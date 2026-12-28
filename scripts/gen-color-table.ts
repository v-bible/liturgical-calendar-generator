import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import process from 'node:process'
import { generateColorTable } from '../src/lib/gen-color-table'

const [from = '2026', to = '2030', out = 'output/liturgical-colors.json']
  = process.argv.slice(2)

const table = await generateColorTable(Number(from), Number(to))

await mkdir(dirname(out), { recursive: true })
await writeFile(out, `${JSON.stringify(table)}\n`)
