// Grow Token Export — Figma plugin (read-only).
// Exports local variables in the raw formats read by scripts/figma-*-to-dtcg.mjs:
//   - in "Grow - Colors": grow-colors.raw.json
//   - in "Grow - DS":     grow-ds.raw.json   (detected by the "Theme Tokens" collection)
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

// ---------------------------------------------------------------- run
(async function run() {
  figma.showUI(__html__, { width: 520, height: 420 });
  try {
    const collections = await figma.variables.getLocalVariableCollectionsAsync();
    const isDs = collections.some(function (c) { return c.name === 'Theme Tokens'; });
    const result = isDs ? await exportDs(collections) : await exportColors(collections);
    const count = collections.reduce(function (n, c) { return n + c.variableIds.length; }, 0);
    figma.ui.postMessage({ type: 'result', fileName: result.fileName, json: JSON.stringify(result.data, null, 1), count: count });
  } catch (e) {
    figma.ui.postMessage({ type: 'error', message: String(e && e.message ? e.message : e) });
  }
})();

figma.ui.onmessage = function (msg) {
  if (msg && msg.type === 'close') figma.closePlugin();
};
