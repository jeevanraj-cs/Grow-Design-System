// Generates hover ramps from base ramps with the IBM Carbon half-step rule (ADR 0003)
// and writes them over the hand-picked Figma hover ramps.
//
//   node scripts/generate-hover.mjs
//
// Rule (Grow 50–950 scale):
//   shades 50–600  -> half a step DARKER  (mix with the next darker shade)
//   shades 700–950 -> half a step LIGHTER (mix with the next lighter shade)
// Mixing is done in OKLab (perceptual). The Figma value is kept in $extensions for comparison.
//
// Ramps:  color.neutral.{cool,grey,warm}   -> color.neutral-hover.*
//         color.semantic.{red,amber,green,blue} -> color.semantic-hover.*
//         color.supporting.*               -> color.supporting-hover.*   (new)
//         color.brand.{primary,secondary}  -> color.brand-hover.*        (per product file)

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mixOklab } from './lib/color.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const LAST_DARKER = 600;

export function hoverOf(ramp, shade) {
  const i = SHADES.indexOf(shade);
  const neighbour = +shade <= LAST_DARKER ? SHADES[i + 1] : SHADES[i - 1];
  return mixOklab(ramp[shade].$value, ramp[neighbour].$value, 0.5);
}

function generate(colorTree, base, hover, families) {
  const changes = [];
  colorTree[hover] ??= {};
  for (const fam of families ?? Object.keys(colorTree[base])) {
    const ramp = colorTree[base][fam];
    if (!ramp || !SHADES.every((s) => ramp[s])) continue;
    colorTree[hover][fam] ??= {};
    for (const s of SHADES) {
      const old = colorTree[hover][fam][s];
      const value = hoverOf(ramp, s);
      const figma = old?.$extensions?.['com.figma'];
      colorTree[hover][fam][s] = {
        $type: 'color',
        $value: value,
        $extensions: {
          'grow.generated': { rule: 'carbon-half-step', from: `${base}.${fam}.${s}` },
          ...(figma ? { 'com.figma': { ...figma, value: old.$value } } : {}),
        },
      };
      if (old && old.$value !== value) changes.push(`${hover}.${fam}.${s}: ${old.$value} -> ${value}`);
    }
  }
  return changes;
}

const primFile = join(root, 'tokens/primitives/color.json');
const prim = JSON.parse(readFileSync(primFile, 'utf8'));
let changes = [
  ...generate(prim.color, 'neutral', 'neutral-hover', ['cool', 'grey', 'warm']),
  ...generate(prim.color, 'semantic', 'semantic-hover'),
  ...generate(prim.color, 'supporting', 'supporting-hover'),
];
writeFileSync(primFile, JSON.stringify(prim, null, 2) + '\n');

for (const f of readdirSync(join(root, 'tokens/brand')).filter((f) => f.endsWith('.json'))) {
  const file = join(root, 'tokens/brand', f);
  const brand = JSON.parse(readFileSync(file, 'utf8'));
  changes = changes.concat(generate(brand.color, 'brand', 'brand-hover').map((c) => `${f.slice(0, -5)}: ${c}`));
  writeFileSync(file, JSON.stringify(brand, null, 2) + '\n');
}

console.log(`hover ramps generated; ${changes.length} value(s) differ from the Figma hover ramps`);
