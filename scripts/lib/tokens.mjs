// Shared token loading / resolving used by the build and the contrast check.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export function loader(root) {
  const read = (rel) => JSON.parse(readFileSync(join(root, rel), 'utf8'));
  const list = (rel) => readdirSync(join(root, rel)).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort();
  return {
    read,
    products: list('tokens/semantic/brand'),
    themes: list('tokens/semantic/theme'),
    primitives: read('tokens/primitives/color.json'),
    palette: (p) => read(`tokens/brand/${p}.json`),
    brand: (p) => read(`tokens/semantic/brand/${p}.json`),
    theme: (t) => read(`tokens/semantic/theme/${t}.json`),
    foundation: (name) => read(`tokens/foundation/${name}.json`),
    components: list('tokens/component'),
    component: (name) => read(`tokens/component/${name}.json`),
  };
}

export function merge(a, b) {
  for (const [k, v] of Object.entries(b)) {
    if (v && typeof v === 'object' && v.$value === undefined && a[k] && typeof a[k] === 'object') merge(a[k], v);
    else a[k] = v;
  }
  return a;
}

export const get = (tree, path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), tree);

/** All leaf tokens of a tree as [path, token]. */
export function leaves(tree, prefix = []) {
  const out = [];
  for (const [k, v] of Object.entries(tree)) {
    if (k.startsWith('$')) continue;
    if (v && v.$value !== undefined) out.push([[...prefix, k].join('.'), v]);
    else if (v && typeof v === 'object') out.push(...leaves(v, [...prefix, k]));
  }
  return out;
}

const REF = /^\{(.+)\}$/;
export const refOf = (v) => (typeof v === 'string' && REF.test(v) ? v.match(REF)[1] : null);

/**
 * Resolve a token path to its final value. If `stopAt(path)` returns true for a path
 * met along the alias chain, returns { ref: path } instead (used to keep var() references).
 */
export function resolver(tree, stopAt = () => false) {
  return function resolve(path, seen = []) {
    if (seen.includes(path)) throw new Error('Reference cycle: ' + [...seen, path].join(' -> '));
    if (seen.length && stopAt(path)) return { ref: path };
    const t = get(tree, path);
    if (!t || t.$value === undefined) return undefined;
    const r = refOf(t.$value);
    return r ? resolve(r, [...seen, path]) : t.$value;
  };
}

export function fullTree(L, product, theme) {
  return merge(merge(merge(merge({}, L.primitives), L.palette(product)), L.brand(product)), L.theme(theme));
}
