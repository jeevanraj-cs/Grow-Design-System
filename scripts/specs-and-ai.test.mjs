import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { validate } from './lib/validate-schema.mjs'

const schema = JSON.parse(readFileSync('specs/meta.schema.json', 'utf8'))
const good = JSON.parse(readFileSync('specs/button/meta.json', 'utf8'))

test('a real meta passes the schema', () => assert.deepEqual(validate(good, schema), []))

test('missing required field and bad enum are reported', () => {
  const bad = { ...good, status: 'nope' }
  delete bad.a11y
  const errs = validate(bad, schema)
  assert.ok(errs.some((e) => e.includes('missing "a11y"')))
  assert.ok(errs.some((e) => e.includes('"nope" is not one of')))
})

test('wrong type inside an array item is reported with its path', () => {
  const bad = { ...good, props: [{ name: 'x', type: 5 }] }
  assert.ok(validate(bad, schema).some((e) => e.startsWith('$.props[0].type')))
})

test('ai/ is up to date with specs/ and tokens', () => {
  const r = spawnSync(process.execPath, ['scripts/build-ai-manifest.mjs', '--check'], { encoding: 'utf8' })
  assert.equal(r.status, 0, r.stderr)
})

test('every component in the manifest has a name for each platform it lists and no hex colours in tokens', () => {
  const m = JSON.parse(readFileSync('ai/components.json', 'utf8'))
  assert.ok(m.components.length >= 30)
  for (const c of m.components) assert.ok(c.names.vue && c.names.react, `${c.slug} needs vue and react names`)
  assert.ok(!/#[0-9a-f]{6}/i.test(readFileSync('ai/tokens.json', 'utf8')))
})
