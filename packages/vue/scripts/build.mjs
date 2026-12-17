// Builds @grow/vue: Vite library (dist/index.js + types) and dist/style.css (= @grow/css).
import { execSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const css = join(root, '..', 'css', 'dist', 'grow-components.css')
if (!existsSync(css)) {
  console.error('Build @grow/css first: pnpm --filter @grow/css build')
  process.exit(1)
}
execSync('vite build', { cwd: root, stdio: 'inherit' })
mkdirSync(join(root, 'dist'), { recursive: true })
copyFileSync(css, join(root, 'dist', 'style.css'))
console.log('@grow/vue: dist/style.css copied from @grow/css')
