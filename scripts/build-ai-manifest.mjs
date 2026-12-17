// Builds ai/components.json and ai/tokens.json from specs/*/meta.json and the token build.
// Never edit ai/*.json by hand. Run: npm run ai   (CI runs it and fails if the files change).
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'

const check = process.argv.includes('--check') // exit 1 if ai/ is out of date, write nothing

const read = (f) => JSON.parse(readFileSync(f, 'utf8'))
let stale = 0
const write = (f, v) => {
  const text = JSON.stringify(v, null, 2) + '\n'
  if (!check) return writeFileSync(f, text)
  if (!existsSync(f) || readFileSync(f, 'utf8') !== text) { console.error(`${f} is out of date. Run: npm run ai`); stale++ }
}

const components = []
for (const d of readdirSync('specs', { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('_')).sort((a, b) => a.name.localeCompare(b.name))) {
  const m = read(`specs/${d.name}/meta.json`)
  const names = { vue: m.platforms.vue, flutter: m.platforms.flutter, react: m.platforms.react }
  components.push({
    slug: m.slug,
    title: m.name,
    status: m.status,
    description: m.description,
    names,
    css: `.g-${m.slug}`,
    useInstead: m.useInstead ?? [],
    props: m.props,
    slots: m.slots ?? [],
    events: m.events ?? [],
    subcomponents: m.subcomponents ?? [],
    tokens: m.tokens,
    a11y: m.a11y,
    behaviour: m.behaviour,
    figma: m.figma ?? null,
    spec: `specs/${m.slug}/spec.md`,
  })
}

// Semantic tokens only: no component tokens, no primitive scales. Names are CSS variables.
const t = read('packages/tokens/dist/json/tokens.json')
const componentNames = new Set(components.map((c) => c.slug))
const semanticGroups = new Set(['text', 'icon', 'border', 'layer', 'background', 'support', 'link', 'field', 'focus', 'chip'])
const scaleGroups = new Set(['icon-size', 'border-width', 'radius', 'gap', 'padding', 'opacity', 'max-width', 'font'])
const tokens = { colour: {}, scale: {}, rule: 'Use var(--g-…) only. Never hex, rgb, raw px or primitive shades.' }
for (const [key, cssVar] of Object.entries(t.cssVariables).sort(([a], [b]) => a.localeCompare(b))) {
  const group = key.split('.')[0]
  if (componentNames.has(group)) continue
  if (semanticGroups.has(group)) (tokens.colour[group] ??= []).push(cssVar)
  else if (scaleGroups.has(group)) (tokens.scale[group] ??= []).push(cssVar)
}

const hard = [
  'Use semantic tokens only: var(--g-…). Never hex, rgb, Tailwind palette names or primitive shades.',
  'Never type a px value: use the component tokens (see each component `tokens`).',
  'Hover and active colours are generated; do not hand-pick them.',
  'New text/background or icon/background pairs go in tokens/contrast-pairs.json (WCAG 2.2 AA).',
  'Use the Grow component API only (variant, intent, size …). Never import or re-export Reka UI / Radix.',
  'States (hover, active, focus) are not props. disabled, loading and invalid are boolean props. Icons are slots.',
]

if (!check) mkdirSync('ai', { recursive: true })
write('ai/components.json', { generatedBy: 'scripts/build-ai-manifest.mjs', source: 'specs/*/meta.json', count: components.length, rules: hard, components })
write('ai/tokens.json', { generatedBy: 'scripts/build-ai-manifest.mjs', source: 'packages/tokens/dist/json/tokens.json', defaults: t.defaults, ...tokens })
if (check) process.exit(stale ? 1 : 0)
console.log(`ai/: ${components.length} components, ${Object.values(tokens.colour).flat().length} colour tokens, ${Object.values(tokens.scale).flat().length} scale tokens`)
