// Builds dist/grow-components.css (all components) and dist/components/<name>.css.
// Reads src/index.css, inlines each `@import './components/<name>.css';`. No dependencies.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');

const imports = [...readFileSync(join(src, 'index.css'), 'utf8').matchAll(/^@import\s+['"]\.\/components\/([\w-]+)\.css['"];?\s*$/gm)].map((m) => m[1]);
const files = readdirSync(join(src, 'components')).filter((f) => f.endsWith('.css')).map((f) => f.slice(0, -4));

const missing = files.filter((f) => !imports.includes(f));
const unknown = imports.filter((f) => !files.includes(f));
if (missing.length || unknown.length) {
  if (missing.length) console.error(`Not imported in src/index.css: ${missing.join(', ')}`);
  if (unknown.length) console.error(`Imported but file missing: ${unknown.join(', ')}`);
  process.exit(1);
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, 'components'), { recursive: true });
const parts = imports.map((name) => {
  const css = readFileSync(join(src, 'components', `${name}.css`), 'utf8').trim();
  writeFileSync(join(dist, 'components', `${name}.css`), css + '\n');
  return `/* ${name} */\n${css}`;
});
writeFileSync(join(dist, 'grow-components.css'), parts.join('\n\n') + (parts.length ? '\n' : ''));
console.log(`@grow/css: ${imports.length} component(s) -> dist/grow-components.css`);
