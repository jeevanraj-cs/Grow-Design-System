import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue(), dts({ tsconfigPath: './tsconfig.json', include: ['src'], exclude: ['src/**/*.test.ts'] })],
  build: {
    lib: { entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)), formats: ['es'], fileName: () => 'index.js' },
    rollupOptions: { external: ['vue', 'reka-ui', '@internationalized/date', '@tanstack/vue-table'] },
  },
  test: { environment: 'happy-dom', include: ['src/**/*.test.ts'] },
})
