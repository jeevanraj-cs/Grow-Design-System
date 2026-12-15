// Turns Figma component layout (padding, gap, radius, sizes) into DTCG component tokens.
//
//   in:  tokens/figma-export/grow-ds-components.raw.json   (Figma plugin, "Export component layout")
//        scripts/component-map.mjs                          (which layer/field becomes which token)
//   out: tokens/component/<component>.json                  (generated, do not edit)
//        specs/<component>/figma.json                       (generated: Figma properties + tokens)
//        reports/component-spacing-audit.md                 (values that are raw or bound wrongly)
//
// Values bound to Grow variables become references ({padding.p-2-5}). Raw values and values bound
// to the wrong or a foreign variable are matched by pixel value to the right foundation scale and
// listed in the audit, so Figma can be fixed (docs/figma-fix-list.md).
//
//   node scripts/figma-components-to-dtcg.mjs

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import MAP, { FOREIGN_VARIABLES } from './component-map.mjs';
import { leaves } from './lib/tokens.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => JSON.parse(readFileSync(join(root, rel), 'utf8'));
const write = (rel, text) => {
  mkdirSync(dirname(join(root, rel)), { recursive: true });
  writeFileSync(join(root, rel), text);
};

const raw = read('tokens/figma-export/grow-ds-components.raw.json');
const spacing = read('tokens/foundation/spacing.json');
const typography = read('tokens/foundation/typography.json');

// ------------------------------------------------------------ foundation scales
const foundation = new Map([...leaves(spacing), ...leaves(typography)].map(([p, t]) => [p, t]));
const px = (t) => (t && typeof t.$value === 'object' ? t.$value.value : t?.$value);
const SCALE = {
  padding: 'padding.',
  gap: 'gap.',
  radius: 'radius.',
  'icon-size': 'icon-size.',
  'border-width': 'border-width.',
};
const byValue = {};
for (const [fam, prefix] of Object.entries(SCALE)) {
  byValue[fam] = new Map();
  for (const [p, t] of foundation) if (p.startsWith(prefix) && !byValue[fam].has(px(t))) byValue[fam].set(px(t), p);
}
// gap.px (1) is not a spacing step; keep 0-5 etc.
function familyOf(token) {
  if (/(^|-)radius(-|$)/.test(token)) return 'radius';
  if (/border-width/.test(token)) return 'border-width';
  if (/icon-size$/.test(token)) return 'icon-size';
  if (/^padding|-padding|padding-/.test(token)) return 'padding';
  if (/(^|-)gap$/.test(token)) return 'gap';
  return null; // plain dimension (height, width, size, ...)
}

/** Parse a Figma variable name into { family, path } of our foundation, or null if foreign. */
function grow(name) {
  let m;
  if ((m = name.match(/^padding\/p-(.+)$/))) return { family: 'padding', path: 'padding.p-' + m[1].replace(/,\s*/g, '-'), odd: /,\s/.test(m[1]) };
  if ((m = name.match(/^gap\/gap-(.+)$/))) return { family: 'gap', path: 'gap.' + m[1].replace(/,\s*/g, '-') };
  if ((m = name.match(/^border-radius\/rounded(?:-(.+))?$/))) return { family: 'radius', path: 'radius.' + (m[1] ?? 'rounded') };
  if ((m = name.match(/^icon-size\/(\d+)px$/))) return { family: 'icon-size', path: 'icon-size.' + m[1] };
  if ((m = name.match(/^max-width\/max-w-(.+)$/))) return { family: 'max-width', path: 'max-width.' + m[1] };
  if ((m = name.match(/^font-size\/(\d+)$/))) return { family: 'font-size', path: 'font.size.' + m[1] };
  return null;
}

// ------------------------------------------------------------ raw lookups
const sets = raw.pages.flatMap((p) => p.sets.map((s) => ({ ...s, page: p.page })));
function findSet(ref) {
  const hit = sets.filter((s) => s.id === ref || s.set === ref);
  if (hit.length === 0) throw new Error(`Figma set not found: ${ref}`);
  if (hit.length > 1 && !hit.every((s) => s.id === hit[0].id)) throw new Error(`Figma set name "${ref}" is not unique (${hit.map((s) => s.id).join(', ')}); use the id`);
  return hit[0];
}
const parseVariant = (name) => Object.fromEntries(name.split(', ').map((kv) => kv.split('=')).filter((x) => x.length === 2));
function findLayout(set, where = {}) {
  const ok = (name) => {
    const v = parseVariant(name);
    return Object.entries(where).every(([k, val]) => v[k] === val);
  };
  const layout = set.layouts.find((l) => l.ex.some(ok));
  if (!layout) throw new Error(`No variant ${JSON.stringify(where)} in "${set.set}" (examples: ${set.layouts.map((l) => l.ex[0]).join(' | ')})`);
  return { layout, variant: layout.ex.find(ok) };
}
function parseNodes(text) {
  return text.split('\n').map((line) => {
    const i = line.indexOf(' {');
    const path = line.slice(0, i);
    let rest = line.slice(i + 1).replace(/ x\d+$/, '');
    return { path, props: JSON.parse(rest) };
  });
}
function findNode(nodes, spec) {
  const [path, nth = '1'] = spec.split('#');
  const hit = nodes.filter((n) => n.path === path);
  if (!hit[+nth - 1]) throw new Error(`Layer "${spec}" not found (have: ${[...new Set(nodes.map((n) => n.path))].join(' | ')})`);
  return hit[+nth - 1];
}
const FIELD = { pt: 'paddingTop', pr: 'paddingRight', pb: 'paddingBottom', pl: 'paddingLeft', gap: 'itemSpacing', r: 'cornerRadius', sw: 'strokeWeight', h: 'height', w: 'width', minW: 'minWidth' };
function readField(node, field) {
  const corner = field.match(/^r(\d)$/);
  let v = node.props[corner ? 'r' : field];
  if (v === undefined) return undefined;
  if (typeof v === 'string' && /,(?![^{]*\})/.test(v)) {
    const parts = v.split(/,(?![^{]*\})/);
    v = parts[corner ? +corner[1] : 0];
    if (/^-?[\d.]+$/.test(v)) v = +v;
  }
  return v;
}

// ------------------------------------------------------------ resolve one value
const issues = [];
function resolve(rawValue, token, where) {
  const family = familyOf(token);
  const issue = (kind, msg) => issues.push({ ...where, token, kind, figma: String(rawValue), msg });
  let value; // px number
  let bound = null;
  if (typeof rawValue === 'string' && rawValue.startsWith('{')) {
    const name = rawValue.slice(1, -1);
    bound = grow(name);
    if (bound) {
      const t = foundation.get(bound.path);
      if (!t) {
        issue('unknown-variable', `Bound to ${name}, which is not in the Grow foundation export.`);
        return null;
      }
      value = px(t);
      if (bound.odd) issue('variable-name', `Variable name "${name}" has a space; rename to ${name.replace(/,\s+/, ',')}.`);
      if (family && bound.family === family) return { $value: `{${bound.path}}`, px: value, figma: name };
      if (family) issue('wrong-collection', `${token} is bound to ${name} (${bound.family}); bind a ${family} variable.`);
    } else if (name in FOREIGN_VARIABLES) {
      value = FOREIGN_VARIABLES[name];
      issue('foreign-variable', `Bound to "${name}" from another library (${value}px); bind a Grow ${family ?? 'size'} variable.`);
    } else {
      issue('unknown-variable', `Bound to unknown variable "${name}".`);
      return null;
    }
  } else {
    value = +rawValue;
  }
  if (!family) {
    // plain dimension: sizes and widths stay px; values that only came from a variable keep the trace
    return { $value: { value: value, unit: 'px' }, px: value, figma: bound ? rawValue.slice(1, -1) : value };
  }
  let v = value;
  if (family === 'radius' && v >= 999) v = 9999;
  const path = byValue[family].get(v);
  if (!bound && typeof rawValue === 'number') {
    issue(path ? 'unbound' : 'off-scale', path ? `Raw ${rawValue}px; bind {${path}}.` : `Raw ${rawValue}px is not on the ${family} scale.`);
  }
  if (path) return { $value: `{${path}}`, px: v, figma: typeof rawValue === 'number' ? rawValue : rawValue.slice(1, -1) };
  if (bound || typeof rawValue !== 'number') issue('off-scale', `${value}px is not on the ${family} scale.`);
  return { $value: { value: value, unit: 'px' }, px: value, figma: String(rawValue) };
}

// ------------------------------------------------------------ build
const expand = (g) =>
  g.each
    ? g.each.values.map((v) => ({ ...g, key: g.each.key.replace('{v}', v.toLowerCase()), where: { ...(g.where ?? {}), [g.each.prop]: v }, variantValue: v }))
    : [{ ...g, key: g.key ?? 'base' }];

rmSync(join(root, 'tokens/component'), { recursive: true, force: true });
const summary = [];
const index = [];
for (const c of MAP) {
  const out = {};
  const figmaSets = new Map();
  for (const g of c.groups.flatMap(expand)) {
    const set = findSet(g.set);
    figmaSets.set(set.id, set);
    const { layout, variant } = findLayout(set, g.where);
    const nodes = parseNodes(layout.nodes);
    const grp = (out[g.key] = {});
    for (const [token, spec] of Object.entries(g.tokens)) {
      const where = { component: c.component, group: g.key, set: set.set, variant };
      let r;
      if (spec.variant) r = { $value: { value: Number(g.variantValue), unit: 'px' }, px: Number(g.variantValue), figma: `${g.each.prop}=${g.variantValue}` };
      else if ('px' in spec) {
        r = { $value: { value: spec.px, unit: 'px' }, px: spec.px, figma: 'none' };
        issues.push({ ...where, token, kind: 'missing', figma: '-', msg: 'No Figma layer; value set in component-map.mjs.' });
      } else {
        const [layer, field] = spec;
        const node = findNode(nodes, layer);
        const v = readField(node, field);
        if (v === undefined) throw new Error(`${c.component}.${g.key}.${token}: field ${field} missing on "${layer}" in ${set.set} / ${variant}`);
        r = resolve(v, token, { ...where, layer: layer || '(variant)', field });
        if (!r) continue;
        r.layer = layer || '(variant)';
        r.field = FIELD[field.replace(/^r\d$/, 'r')] + (/^r\d$/.test(field) ? `[${field[1]}]` : '');
      }
      grp[token] = {
        $type: 'dimension',
        $value: r.$value,
        $extensions: { 'grow.figma': { set: set.set, node: set.id, variant, layer: r.layer, field: r.field, figma: r.figma } },
      };
    }
  }
  const doc = {
    [c.component]: {
      $description: `${c.title}${c.description ? ' — ' + c.description : ''} GENERATED from Figma Grow - DS page "${c.page}" by scripts/figma-components-to-dtcg.mjs. Do not edit.`,
      ...out,
    },
  };
  write(`tokens/component/${c.component}.json`, JSON.stringify(doc, null, 2) + '\n');
  write(
    `specs/${c.component}/figma.json`,
    JSON.stringify(
      {
        generated: 'scripts/figma-components-to-dtcg.mjs — do not edit; write spec.md and meta.json by hand',
        component: c.component,
        title: c.title,
        figma: { file: 'vXvACXdIkny3pptMBxRP4D', page: c.page },
        sets: [...figmaSets.values()].map((s) => ({ name: s.set, node: s.id, variants: s.variants, properties: s.props })),
        tokens: Object.fromEntries(Object.entries(out).map(([g, t]) => [g, Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v.$value]))])),
      },
      null,
      2,
    ) + '\n',
  );
  summary.push([c.component, Object.keys(out).length, Object.values(out).reduce((n, g) => n + Object.keys(g).length, 0)]);
  index.push({ component: c.component, title: c.title, page: c.page, description: c.description ?? '', sets: [...figmaSets.values()].map((s) => ({ name: s.set, node: s.id, variants: s.variants, properties: s.props })) });
}
write(
  'specs/index.json',
  JSON.stringify({ generated: 'scripts/figma-components-to-dtcg.mjs', figmaFile: 'vXvACXdIkny3pptMBxRP4D', components: index.map((c) => ({ ...c, audit: issues.filter((i) => i.component === c.component) })) }, null, 1) + '\n',
);

// ------------------------------------------------------------ audit
const KIND = {
  'off-scale': 'Value not on a Grow scale',
  'foreign-variable': 'Bound to a variable from another library',
  'wrong-collection': 'Bound to a variable of the wrong collection',
  unbound: 'Raw value, matching token exists',
  'variable-name': 'Variable name typo',
  'unknown-variable': 'Unknown variable',
  missing: 'No Figma layer',
};
let md = `# Component spacing audit\n\nGenerated by \`scripts/figma-components-to-dtcg.mjs\` from Grow - DS. Each row is a layout value that the\ncomponent tokens had to correct. The token build uses the **Token** column; fix Figma so the Figma column matches.\n\n`;
const counts = Object.fromEntries(Object.keys(KIND).map((k) => [k, issues.filter((i) => i.kind === k).length]));
md += `| Kind | Count |\n|---|---|\n${Object.entries(KIND).filter(([k]) => counts[k]).map(([k, t]) => `| ${t} | ${counts[k]} |`).join('\n')}\n\n`;
for (const [k, title] of Object.entries(KIND)) {
  const rows = issues.filter((i) => i.kind === k);
  if (!rows.length) continue;
  md += `## ${title}\n\n| Component | Token | Figma set / variant | Layer · field | Figma | Note |\n|---|---|---|---|---|---|\n`;
  md += rows.map((i) => `| ${i.component} | \`${i.group}.${i.token}\` | ${i.set} / ${i.variant} | ${i.layer ?? ''} · ${i.field ?? ''} | \`${i.figma}\` | ${i.msg} |`).join('\n') + '\n\n';
}
write('reports/component-spacing-audit.md', md);

for (const [c, g, t] of summary) console.log(`${c.padEnd(16)} ${String(g).padStart(2)} groups ${String(t).padStart(3)} tokens`);
console.log(`\n${summary.length} components, ${summary.reduce((n, s) => n + s[2], 0)} tokens; ${issues.length} audit rows -> reports/component-spacing-audit.md`);
console.log(Object.entries(counts).filter(([, n]) => n).map(([k, n]) => `  ${k}: ${n}`).join('\n'));
