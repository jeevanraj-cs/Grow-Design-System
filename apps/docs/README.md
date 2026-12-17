# Grow docs (Storybook)

Storybook 11 for `@grow/vue` (Vue 3 + Vite).

- `pnpm --filter @grow/docs dev` — http://localhost:6006. `pnpm --filter @grow/docs build` — static build in `storybook-static/`.
- Toolbar **Product** and **Theme** set `data-g-product` / `data-g-theme` on `<html>` (ADR 0007). `preview.ts` loads `@grow/tokens/css` and `@grow/vue/style.css`.
- `@storybook/addon-a11y` runs axe on every story with `a11y.test: 'error'`.
- Stories: `stories/<Name>.stories.ts`, every prop value of a component. Example: `Button.stories.ts`.
- Needs `npm run tokens:build` first (tokens dist) and a built `@grow/vue`; `pnpm -r build` orders this.
- Phase 2 still to add: Playwright visual tests per product × theme and the Storybook test runner for axe in CI (task 2.6).
