// Converts the raw Grow DS export (tokens/figma-export/grow-ds.raw.json)
// into W3C DTCG token files that reference the color primitives, and prints an audit.
//
//   node scripts/figma-ds-to-dtcg.mjs
//
// Output:
//   tokens/foundation/{typography,spacing}.json     single-mode scales
//   tokens/semantic/brand/<product>.json            Brand Tokens, one file per product mode
//   tokens/semantic/theme/<mode>.json               Theme Tokens, one file per theme mode

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const raw = JSON.parse(readFileSync(join(root, 'tokens/figma-export/grow-ds.raw.json'), 'utf8'));
const desc = raw._descriptions;

// ------------------------------------------------------------ naming
// Figma "text/text-primary" -> ["text","primary"]; "background/background" -> ["background","default"]
// Repeated group prefixes are dropped; Figma's decimal commas become dashes ("gap-1,5" -> "1-5").
function tokenPath(figmaName) {
  const parts = figmaName.split('/');
  const group = parts[0];
  return parts.map((seg, i) => {
    let s = seg.replace(/,\s*/g, '-');
    if (i > 0) {
      if (s === group) return 'default';
      for (const p of [group + '-', group.replace(/s$/, '') + '-', 'rounded-', 'opacity-', 'max-w-', 'font-']) {
        if (s.startsWith(p) && s.length > p.length) { s = s.slice(p.length); break; }
      }
      if (group === 'icon-size') s = s.replace(/px$/, '');
    }
    return s;
  });
}

// Compact alias (see _aliasKey) -> DTCG reference into tokens/primitives/color.json, tokens/brand/*.json
function aliasRef(a) {
  let m;
  if ((m = a.match(/^n\.(\w+)\.(\d+)$/))) return `{color.neutral.${m[1]}.${m[2]}}`;
  if ((m = a.match(/^nh\.(\w+)\.(\d+)$/))) return `{color.neutral-hover.${m[1]}.${m[2]}}`;
  if (a === 'white' || a === 'black') return `{color.neutral.pure.${a}}`;
  if (a === 'overlay') return '{color.neutral.overlay.black-50}';
  if ((m = a.match(/^s\.(\w+)\.(\d+)$/))) return `{color.semantic.${m[1]}.${m[2]}}`;
  if ((m = a.match(/^sh\.(\w+)\.(\d+)$/))) return `{color.semantic-hover.${m[1]}.${m[2]}}`;
  if ((m = a.match(/^x\.(\w+)\.(\d+)$/))) return `{color.supporting.${m[1]}.${m[2]}}`;
  if ((m = a.match(/^b\.(\w+)\.(\d+)$/))) return `{color.brand.${m[1]}.${m[2]}}`;
  if ((m = a.match(/^bh\.(\w+)\.(\d+)$/))) return `{color.brand-hover.${m[1]}.${m[2]}}`;
  if ((m = a.match(/^t\.(.+)$/))) return `{${tokenPath(m[1]).join('.')}}`;
  if ((m = a.match(/^bt\.(.+)$/))) return `{${tokenPath(m[1]).join('.')}}`; // Theme -> Brand Tokens alias (brand-on-dark)
  throw new Error('Unknown alias ' + a);
}

const TYPE = { C: 'color', F: 'number', S: 'string', B: 'boolean' };

function parseRows(collection) {
  const { modes, rows } = raw[collection];
  return rows.map((r) => {
    const [name, t, v] = r.split('|');
    const vals = v.split(';');
    const perMode = Object.fromEntries(modes.map((m, i) => [m, vals.length === 1 ? vals[0] : vals[i]]));
    return { name, type: TYPE[t], perMode };
  });
}

function toValue(v) {
  const m = v.match(/^\{(.+)\}$/);
  if (m) return aliasRef(m[1]);
  return v;
}

function setDeep(obj, path, leaf, where) {
  let o = obj;
  for (const k of path.slice(0, -1)) {
    o[k] ??= {};
    if (o[k].$value !== undefined) throw new Error(`Path clash at ${where}: ${path.join('.')}`);
    o = o[k];
  }
  if (o[path.at(-1)] !== undefined) throw new Error(`Duplicate token ${path.join('.')} (${where})`);
  o[path.at(-1)] = leaf;
}

function write(rel, data) {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
  console.log('wrote', rel);
}

// ------------------------------------------------------------ foundations
const PX = (n) => ({ $type: 'dimension', $value: { value: +n, unit: 'px' } });
function foundation(collection, mapRow) {
  const out = {};
  for (const r of parseRows(collection)) {
    const v = r.perMode['Mode 1'];
    const [path, token] = mapRow(r.name, v, r.type);
    if (!path) continue;
    token.$extensions = { 'com.figma': { collection, variable: r.name } };
    setDeep(out, path, token, collection);
  }
  return out;
}

// Figma collection is misspelled "Typograhy" today; accept the corrected name too.
const TYPOGRAPHY = raw.Typography ? 'Typography' : 'Typograhy';
write('tokens/foundation/typography.json', foundation(TYPOGRAPHY, (name, v) => {
  const p = tokenPath(name);
  if (p[0] === 'font-size') return [['font', 'size', p[1]], PX(v)];
  if (p[0] === 'font-weight') return [['font', 'weight', p[1]], { $type: 'fontWeight', $value: +v }];
  // font-style/* holds 0, 120%, 140%... — looks like line-height, kept as-is until clarified (see audit).
  if (p[0] === 'font-style') return [['font', 'style-unclear', p[1]], { $type: 'string', $value: v }];
  return [null];
}));

write('tokens/foundation/spacing.json', foundation('Spacing', (name, v) => {
  const p = tokenPath(name);
  const map = { 'icon-size': 'icon-size', border: 'border-width', 'border-radius': 'radius', gap: 'gap', padding: 'padding', 'max-width': 'max-width' };
  if (p[0] === 'opacity') return [['opacity', p[1]], { $type: 'number', $value: +v / 100 }];
  if (map[p[0]]) return [[map[p[0]], p[1]], PX(v)];
  return [null];
}));

// ------------------------------------------------------------ semantic (multi-mode)
function semantic(collection, dir) {
  const { modes } = raw[collection];
  const rows = parseRows(collection);
  for (const mode of modes) {
    const out = {};
    for (const r of rows) {
      let path = tokenPath(r.name);
      if (path[0] === 'fonts') path = ['font', 'family', path[1].replace(/-font$/, '')];
      if (/^Has[A-Z]/.test(r.name)) path = ['feature', r.name.replace(/^Has/, 'has-').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()];
      const token = { $type: r.type === 'string' && path[0] === 'font' ? 'fontFamily' : r.type, $value: toValue(r.perMode[mode]) };
      if (r.type === 'boolean') token.$value = token.$value === 'true';
      const d = desc[`${collection}:${r.name}`];
      if (d) token.$description = d;
      token.$extensions = { 'com.figma': { collection, variable: r.name, mode } };
      setDeep(out, path, token, `${collection}/${mode}`);
    }
    write(`tokens/${dir}/${mode}.json`, out);
  }
}
semantic('Brand Tokens', 'semantic/brand');
semantic('Theme Tokens', 'semantic/theme');

// ------------------------------------------------------------ audit
const issues = [];
const primitives = JSON.parse(readFileSync(join(root, 'tokens/primitives/color.json'), 'utf8'));
const brandFiles = raw['Brand Tokens'].modes.map((m) => [m, join(root, `tokens/brand/${m}.json`)]);
const get = (obj, ref) => ref.split('.').reduce((o, k) => (o ? o[k] : undefined), obj);

// 1. every reference must resolve to a primitive (brand refs checked against every product file)
for (const [coll] of [['Brand Tokens'], ['Theme Tokens']]) {
  for (const r of parseRows(coll)) for (const [mode, v] of Object.entries(r.perMode)) {
    const m = v.match(/^\{(.+)\}$/);
    if (!m || m[1].startsWith('t.') || m[1].startsWith('bt.')) continue;
    const ref = aliasRef(m[1]).slice(1, -1);
    if (ref.startsWith('color.brand')) {
      const file = brandFiles.find(([b]) => b === mode)?.[1];
      if (!file || !existsSync(file) || !get(JSON.parse(readFileSync(file, 'utf8')), ref)) issues.push(`unresolved: ${coll} ${r.name} [${mode}] -> ${ref}`);
    } else if (!get(primitives, ref)) issues.push(`unresolved: ${coll} ${r.name} [${mode}] -> ${ref}`);
  }
}

// 2. theme modes should only use their own neutral family
const family = { 'light-warm': 'warm', 'light-warm-w': 'warm', 'light-neutral': 'grey', 'light-neutral-w': 'grey', 'light-cool': 'cool', 'light-cool-w': 'cool', 'dark-cool': 'cool', 'dark-neutral': 'grey', 'dark-warm': 'warm' };
for (const r of parseRows('Theme Tokens')) for (const [mode, v] of Object.entries(r.perMode)) {
  const m = v.match(/^\{nh?\.(\w+)\./);
  if (m && m[1] !== family[mode]) issues.push(`wrong neutral family: Theme ${r.name} [${mode}] uses ${m[1]} (expected ${family[mode]})`);
}

// 3. mixing base and hover ramps inside one dark mode column where siblings use the base ramp
for (const r of parseRows('Theme Tokens')) {
  const dark = ['dark-cool', 'dark-neutral', 'dark-warm'].map((m) => r.perMode[m]);
  const kinds = new Set(dark.map((v) => (v.startsWith('{nh.') ? 'hover' : v.startsWith('{n.') ? 'base' : 'other')));
  if (kinds.has('hover') && kinds.has('base')) issues.push(`inconsistent ramp: Theme ${r.name} dark modes mix base and hover neutrals (${dark.join(', ')})`);
}

// 4. transparent placeholders in Brand Tokens
for (const r of parseRows('Brand Tokens')) {
  const empty = Object.entries(r.perMode).filter(([, v]) => v === '#ffffff00').map(([m]) => m);
  if (empty.length) issues.push(`placeholder (transparent) value: Brand ${r.name} in ${empty.join(', ')}`);
}

console.log(`\naudit: ${issues.length} issue(s)`);
for (const i of issues) console.log('  - ' + i);
