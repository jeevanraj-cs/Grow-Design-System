// Grow Token Export — Figma plugin (read-only).
// Exports local variables in the raw formats read by scripts/figma-*-to-dtcg.mjs:
//   - in "Grow - Colors": grow-colors.raw.json
//   - in "Grow - DS":     grow-ds.raw.json   (detected by the "Theme Tokens" collection)
//   - "Export component layout" in "Grow - DS": grow-ds-components.raw.json
//     (padding, gap, radius, sizes and bound variables of every component variant,
//      read by scripts/figma-components-to-dtcg.mjs)
// It never modifies the file.

const PRODUCTS = ['flowstax', 'finstax', 'helpstax', 'launch-pad'];
const DS_SKIP = ['Dataset'];

function hex2(x) { return Math.round(x * 255).toString(16).padStart(2, '0'); }
function colorHex(c) { return '#' + hex2(c.r) + hex2(c.g) + hex2(c.b) + (c.a !== undefined && c.a < 1 ? hex2(c.a) : ''); }
function isColor(v) { return v && typeof v === 'object' && 'r' in v; }
function isAlias(v) { return v && typeof v === 'object' && v.type === 'VARIABLE_ALIAS'; }
function today() { return new Date().toISOString().slice(0, 10); }

const collectionNames = {};
async function collectionName(id) {
  if (!(id in collectionNames)) {
    const c = await figma.variables.getVariableCollectionByIdAsync(id);
    collectionNames[id] = c ? c.name : '?';
  }
  return collectionNames[id];
}

// ---------------------------------------------------------------- Grow - Colors
async function exportColors(collections) {
  const out = { _source: `Figma file '${figma.root.name}', local variables, exported ${today()} by Grow Token Export. Do not edit by hand: re-export from Figma.` };
  for (const c of collections) {
    if (!c.variableIds.length) continue;
    const mode = c.modes[0].modeId;
    const lines = [];
    for (const id of c.variableIds) {
      const v = await figma.variables.getVariableByIdAsync(id);
      let val = v.valuesByMode[mode];
      if (isAlias(val)) {
        const t = await figma.variables.getVariableByIdAsync(val.id);
        val = '{' + (t ? (await collectionName(t.variableCollectionId)) + '/' + t.name : '?') + '}';
      } else if (isColor(val)) val = colorHex(val);
      lines.push(v.name + '=' + val + (v.resolvedType !== 'COLOR' ? ' [' + v.resolvedType + ']' : '') + (v.description ? ' //' + v.description.replace(/\n/g, ' ') : ''));
    }
    out[c.name] = lines;
  }
  return { fileName: 'grow-colors.raw.json', data: out };
}

// ---------------------------------------------------------------- Grow - DS
function encodeAlias(coll, name) {
  let m;
  if (coll === 'neutral-colors') {
    if ((m = name.match(/^neutrals\/neutral-(\w+)\/(\d+)$/))) return 'n.' + m[1] + '.' + m[2];
    if ((m = name.match(/^neutrals-hover\/neutral-(\w+)-hover\/(\d+)$/))) return 'nh.' + m[1] + '.' + m[2];
    if ((m = name.match(/^neutrals\/pure\/(\w+)$/))) return m[1];
    if (name === 'neutrals/overlay/black-50') return 'overlay';
  }
  if (coll === 'semantic-colors') {
    if ((m = name.match(/^semantics\/(\w+)\/(\d+)$/))) return 's.' + m[1] + '.' + m[2];
    if ((m = name.match(/^semantics-hover\/(\w+)\/(\d+)$/))) return 'sh.' + m[1] + '.' + m[2];
  }
  if (coll === 'supporting-colors') return 'x.' + name.replace('/', '.');
  if (PRODUCTS.indexOf(coll) >= 0 || coll === 'brand' || coll === 'brand-colors') {
    if ((m = name.match(/^brand-colors\/brand-(\w+)\/(\d+)$/))) return 'b.' + m[1] + '.' + m[2];
    if ((m = name.match(/^brand-colors-hover\/brand-(\w+)-hover\/(\d+)$/))) return 'bh.' + m[1] + '.' + m[2];
  }
  if (coll === 'Theme Tokens') return 't.' + name;
  if (coll === 'Brand Tokens') return 'bt.' + name;
  throw new Error('Unknown alias target: ' + coll + ' / ' + name + ' — update encodeAlias() and scripts/figma-ds-to-dtcg.mjs');
}

async function exportDs(collections) {
  const out = {
    _source: `Figma file '${figma.root.name}', local variables, exported ${today()} by Grow Token Export. Do not edit by hand: re-export from Figma. Skipped collections: ${DS_SKIP.join(', ')}.`,
    _aliasKey: {
      'n.<family>.<shade>': 'Grow Colors / neutral-colors / neutrals/neutral-<family>/<shade>',
      'nh.<family>.<shade>': 'Grow Colors / neutral-colors / neutrals-hover/neutral-<family>-hover/<shade>',
      'white|black': 'Grow Colors / neutral-colors / neutrals/pure/<name>',
      overlay: 'Grow Colors / neutral-colors / neutrals/overlay/black-50',
      's.<color>.<shade>': 'Grow Colors / semantic-colors / semantics/<color>/<shade>',
      'sh.<color>.<shade>': 'Grow Colors / semantic-colors / semantics-hover/<color>/<shade>',
      'x.<color>.<shade>': 'Grow Colors / supporting-colors / <color>/<shade>',
      'b.<role>.<shade>': 'Grow Colors / <product> / brand-colors/brand-<role>/<shade>',
      'bh.<role>.<shade>': 'Grow Colors / <product> / brand-colors-hover/brand-<role>-hover/<shade>',
      't.<name>': 'Grow DS / Theme Tokens / <name>',
      'bt.<name>': 'Grow DS / Brand Tokens / <name>'
    },
    _rowFormat: "name|type(C=color,F=float,S=string,B=boolean)|value, or one value per mode joined by ';'",
    _descriptions: {}
  };
  for (const c of collections) {
    if (!c.variableIds.length || DS_SKIP.indexOf(c.name) >= 0) continue;
    const rows = [];
    for (const id of c.variableIds) {
      const v = await figma.variables.getVariableByIdAsync(id);
      const vals = [];
      for (const m of c.modes) {
        const val = v.valuesByMode[m.modeId];
        if (isAlias(val)) {
          const t = await figma.variables.getVariableByIdAsync(val.id);
          vals.push('{' + encodeAlias(await collectionName(t.variableCollectionId), t.name) + '}');
        } else if (isColor(val)) vals.push(colorHex(val));
        else vals.push(String(val));
      }
      const same = vals.every(function (x) { return x === vals[0]; });
      rows.push(v.name + '|' + v.resolvedType[0] + '|' + (same ? vals[0] : vals.join(';')));
      if (v.description) out._descriptions[c.name + ':' + v.name] = v.description.replace(/\n/g, ' ');
    }
    out[c.name] = { modes: c.modes.map(function (m) { return m.name; }), rows: rows };
  }
  return { fileName: 'grow-ds.raw.json', data: out };
}

// ---------------------------------------------------------------- component layout (Grow - DS)
// Same format as tokens/figma-export/grow-ds-components.raw.json: per page, per component set,
// variants grouped by identical layout; one line per layer: "path {json}".
const FIELDS = { pt: 'paddingTop', pr: 'paddingRight', pb: 'paddingBottom', pl: 'paddingLeft', gap: 'itemSpacing', cgap: 'counterAxisSpacing',
  rtl: 'topLeftRadius', rtr: 'topRightRadius', rbl: 'bottomLeftRadius', rbr: 'bottomRightRadius', sw: 'strokeWeight', minW: 'minWidth', minH: 'minHeight', h: 'height', w: 'width' };
const varNames = {};
async function fieldValue(n, k) {
  const f = FIELDS[k];
  const b = n.boundVariables && n.boundVariables[f];
  if (b && b.id) {
    if (!(b.id in varNames)) { const v = await figma.variables.getVariableByIdAsync(b.id); varNames[b.id] = v ? v.name : '?'; }
    return '{' + varNames[b.id] + '}';
  }
  const v = n[f];
  if (v == null || typeof v === 'symbol') return undefined;
  return Math.round(v * 100) / 100;
}
async function layoutOf(n) {
  const o = {};
  const auto = n.layoutMode && n.layoutMode !== 'NONE';
  if (auto) {
    o.L = n.layoutMode[0];
    for (const k of ['pt', 'pr', 'pb', 'pl', 'gap']) { const v = await fieldValue(n, k); if (v !== 0 && v !== undefined) o[k] = v; }
    if (n.layoutWrap === 'WRAP') { const v = await fieldValue(n, 'cgap'); if (v) o.cgap = v; }
    o.sz = (n.primaryAxisSizingMode === 'AUTO' ? 'hug' : 'fix') + '/' + (n.counterAxisSizingMode === 'AUTO' ? 'hug' : 'fix');
  }
  if ('topLeftRadius' in n) {
    const r = [await fieldValue(n, 'rtl'), await fieldValue(n, 'rtr'), await fieldValue(n, 'rbr'), await fieldValue(n, 'rbl')];
    if (r.some(function (x) { return x; })) o.r = r.every(function (x) { return x === r[0]; }) ? r[0] : r.join(',');
  }
  if ('strokes' in n && n.strokes.length) o.sw = await fieldValue(n, 'sw');
  if (n.layoutSizingVertical === 'FIXED' || !auto) o.h = await fieldValue(n, 'h');
  if (n.layoutSizingHorizontal === 'FIXED' || !auto) o.w = await fieldValue(n, 'w');
  if (n.minWidth) o.minW = await fieldValue(n, 'minW');
  if (n.minHeight) o.minH = await fieldValue(n, 'minH');
  return o;
}
async function walk(n, path, depth, out) {
  const take = n.type === 'INSTANCE' || n.type === 'COMPONENT' || (n.layoutMode && n.layoutMode !== 'NONE') || ('topLeftRadius' in n && n.topLeftRadius > 0);
  if (take && n.visible !== false) {
    const s = await layoutOf(n);
    if (n.type === 'INSTANCE') {
      const mc = await n.getMainComponentAsync();
      s.inst = mc ? (mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent.name : mc.name) : '?';
    }
    out.push(path.replace(/Frame \d+/g, 'Frame') + ' ' + JSON.stringify(s));
  }
  if (n.type === 'INSTANCE' || depth >= 4 || !('children' in n)) return;
  for (const c of n.children) if (c.type !== 'TEXT' && c.visible !== false) await walk(c, path + '>' + c.name, depth + 1, out);
}
function dedupe(lines) {
  const m = new Map();
  for (const x of lines) m.set(x, (m.get(x) || 0) + 1);
  return Array.from(m).map(function (e) { return e[1] > 1 ? e[0] + ' x' + e[1] : e[0]; });
}
async function exportComponents() {
  // component pages sit between "UI Components" and the next "---" divider
  const pages = [];
  let inside = false;
  for (const p of figma.root.children) {
    if (/UI Components/.test(p.name)) { inside = true; continue; }
    if (inside && /^-+$/.test(p.name.trim())) break;
    if (inside) pages.push(p);
  }
  const out = { source: `Grow - DS (${figma.fileKey || 'vXvACXdIkny3pptMBxRP4D'}), exported ${today()} by Grow Token Export. Do not edit.`, pages: [] };
  for (const page of pages) {
    await page.loadAsync();
    figma.ui.postMessage({ type: 'progress', message: 'Reading ' + page.name.trim() + '…' });
    const sets = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })
      .filter(function (n) { return n.type === 'COMPONENT_SET' || n.parent.type !== 'COMPONENT_SET'; });
    const res = [];
    for (const s of sets) {
      const variants = s.type === 'COMPONENT_SET' ? s.children.filter(function (c) { return c.type === 'COMPONENT'; }) : [s];
      const groups = {};
      for (const v of variants) {
        const lines = [];
        await walk(v, '', 0, lines);
        const key = dedupe(lines).join('\n');
        (groups[key] = groups[key] || []).push(v.name);
      }
      const props = {};
      if (s.type === 'COMPONENT_SET') for (const [k, d] of Object.entries(s.componentPropertyDefinitions)) props[k.replace(/#.*/, '')] = d.type === 'VARIANT' ? d.variantOptions : d.type;
      // all variant names are kept (the MCP export kept two examples per layout)
      res.push({ set: s.name, id: s.id, variants: variants.length, props: props,
        layouts: Object.entries(groups).map(function (e) { return { n: e[1].length, ex: e[1], nodes: e[0] }; }) });
    }
    out.pages.push({ page: page.name.replace(/[↪⚠️()]/g, '').trim(), sets: res });
  }
  return { fileName: 'grow-ds-components.raw.json', data: out };
}

// ---------------------------------------------------------------- run
(async function run() {
  figma.showUI(__html__, { width: 520, height: 420 });
  try {
    const collections = await figma.variables.getLocalVariableCollectionsAsync();
    const isDs = collections.some(function (c) { return c.name === 'Theme Tokens'; });
    if (figma.command === 'components') {
      if (!isDs) throw new Error('Run "Export component layout" in the Grow - DS file.');
      const result = await exportComponents();
      const count = result.data.pages.reduce(function (n, p) { return n + p.sets.length; }, 0);
      figma.ui.postMessage({ type: 'result', fileName: result.fileName, json: JSON.stringify(result.data, null, 1), count: count, what: 'component sets' });
      return;
    }
    const result = isDs ? await exportDs(collections) : await exportColors(collections);
    const count = collections.reduce(function (n, c) { return n + c.variableIds.length; }, 0);
    figma.ui.postMessage({ type: 'result', fileName: result.fileName, json: JSON.stringify(result.data, null, 1), count: count, what: 'variables' });
  } catch (e) {
    figma.ui.postMessage({ type: 'error', message: String(e && e.message ? e.message : e) });
  }
})();

figma.ui.onmessage = function (msg) {
  if (msg && msg.type === 'close') figma.closePlugin();
};
