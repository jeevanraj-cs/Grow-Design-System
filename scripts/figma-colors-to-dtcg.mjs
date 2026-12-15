// Converts the raw Figma export (tokens/figma-export/grow-colors.raw.json)
// into W3C DTCG token files, and prints a data-quality audit.
//
//   node scripts/figma-colors-to-dtcg.mjs
//
// Output:
//   tokens/primitives/color.json        shared primitives (neutral, semantic, supporting)
//   tokens/brand/<product>.json         one file per product (flowstax, finstax, ...)

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const raw = JSON.parse(readFileSync(join(root, 'tokens/figma-export/grow-colors.raw.json'), 'utf8'));

const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const PRIMITIVE_COLLECTIONS = ['neutral-colors', 'semantic-colors', 'supporting-colors'];
const BRAND_COLLECTIONS = Object.keys(raw).filter((k) => !k.startsWith('_') && !PRIMITIVE_COLLECTIONS.includes(k));

// Figma path -> clean token path. Drops redundant prefixes so code reads well:
//   neutrals/neutral-cool/500                 -> neutral/cool/500
//   neutrals-hover/neutral-cool-hover/500     -> neutral-hover/cool/500
//   semantics/red/500                         -> semantic/red/500
//   brand-colors/brand-primary/500            -> brand/primary/500
//   brand-colors-hover/brand-primary-hover/500-> brand-hover/primary/500
//   yellow/500 (supporting)                   -> supporting/yellow/500
function mapPath(collection, figmaPath) {
  const p = figmaPath.split('/');
  if (collection === 'supporting-colors') return ['supporting', ...p];
  if (p[0] === 'neutrals') return ['neutral', p[1].replace(/^neutral-/, ''), ...p.slice(2)];
  if (p[0] === 'neutrals-hover') return ['neutral-hover', p[1].replace(/^neutral-/, '').replace(/-hover$/, ''), ...p.slice(2)];
  if (p[0] === 'semantics') return ['semantic', ...p.slice(1)];
  if (p[0] === 'semantics-hover') return ['semantic-hover', ...p.slice(1)];
  if (p[0] === 'brand-colors') return ['brand', p[1].replace(/^brand-/, ''), ...p.slice(2)];
  if (p[0] === 'brand-colors-hover') return ['brand-hover', p[1].replace(/^brand-/, '').replace(/-hover$/, ''), ...p.slice(2)];
  return p;
}

function parseLine(line) {
  const [lhs, ...rest] = line.split('=');
  const rhs = rest.join('=');
  const [value, description] = rhs.split(' //');
  return { name: lhs, value: value.trim(), description: description?.trim() };
}

function setDeep(obj, path, leaf) {
  let o = obj;
  for (const k of path.slice(0, -1)) o = o[k] ??= {};
  o[path.at(-1)] = leaf;
}

// Sort shade keys numerically so files read 50..950 regardless of Figma order.
function sortTree(o) {
  if (o.$value !== undefined) return o;
  const keys = Object.keys(o);
  const allShades = keys.every((k) => SHADES.includes(k));
  keys.sort(allShades ? (a, b) => +a - +b : undefined);
  return Object.fromEntries(keys.map((k) => [k, sortTree(o[k])]));
}

function build(collections) {
  const tree = {};
  for (const c of collections) {
    for (const line of raw[c]) {
      const { name, value, description } = parseLine(line);
      const token = { $type: 'color', $value: value };
      if (description) token.$description = description;
      token.$extensions = { 'com.figma': { collection: c, variable: name } };
      setDeep(tree, mapPath(c, name), token);
    }
  }
  return { color: sortTree(tree) };
}

function write(rel, data) {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
  console.log('wrote', rel);
}

write('tokens/primitives/color.json', build(PRIMITIVE_COLLECTIONS));
for (const b of BRAND_COLLECTIONS) write(`tokens/brand/${b}.json`, build([b]));

// ---------------------------------------------------------------- audit
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const issues = [];
function walk(node, path) {
  const keys = Object.keys(node);
  if (keys.length && keys.every((k) => SHADES.includes(k))) {
    const missing = SHADES.filter((s) => !node[s]);
    if (missing.length) issues.push(`${path}: missing shades ${missing.join(', ')}`);
    const present = SHADES.filter((s) => node[s]);
    for (let i = 1; i < present.length; i++) {
      const a = node[present[i - 1]].$value, b = node[present[i]].$value;
      if (lum(b) >= lum(a)) issues.push(`${path}: ${present[i]} (${b}) is not darker than ${present[i - 1]} (${a})`);
    }
    return;
  }
  for (const k of keys) if (!k.startsWith('$') && typeof node[k] === 'object' && node[k].$value === undefined) walk(node[k], `${path}/${k}`);
}
walk(build(PRIMITIVE_COLLECTIONS).color, 'color');
for (const b of BRAND_COLLECTIONS) walk(build([b]).color, `${b}:color`);
console.log(`\naudit: ${issues.length} issue(s)`);
for (const i of issues) console.log('  - ' + i);
