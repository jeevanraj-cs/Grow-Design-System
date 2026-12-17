// Validates every specs/<slug>/meta.json against specs/meta.schema.json. Exit 1 on any error.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { validate } from './lib/validate-schema.mjs'

const schema = JSON.parse(readFileSync('specs/meta.schema.json', 'utf8'))
let bad = 0
let count = 0
for (const d of readdirSync('specs', { withFileTypes: true })) {
  if (!d.isDirectory() || d.name.startsWith('_')) continue
  const f = `specs/${d.name}/meta.json`
  if (!existsSync(f)) { console.error(`${f}: missing`); bad++; continue }
  count++
  let meta
  try { meta = JSON.parse(readFileSync(f, 'utf8')) } catch (e) { console.error(`${f}: invalid JSON (${e.message})`); bad++; continue }
  const errs = validate(meta, schema)
  if (meta.slug !== d.name) errs.push(`$.slug: "${meta.slug}" must equal the folder name "${d.name}"`)
  if (!existsSync(`specs/${d.name}/spec.md`)) errs.push('spec.md is missing')
  for (const e of errs) console.error(`${f}: ${e}`)
  bad += errs.length
}
console.log(`${count} specs checked, ${bad} problem(s)`)
process.exit(bad ? 1 : 0)
