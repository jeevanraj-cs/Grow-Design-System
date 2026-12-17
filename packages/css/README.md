# @grow/css

Component styles shared by `@grow/vue` and `@grow/react` (like IBM's `@carbon/styles`).

Rules:
- BEM classes with the `g-` prefix: `.g-button`, `.g-button--solid`, `.g-button--size-36`, `.g-button__icon`.
- Values come **only** from `var(--g-*)` tokens. No hex, rgb, or raw px for colour, spacing, radius or type (Stylelint enforces it).
- States are styled through native pseudo-classes (`:hover`, `:focus-visible`, `:disabled`) and documented `data-state` attributes from Reka UI, never through a library's internal DOM.
- One file per component in `src/components/<name>.css`.

Build and lint:
- `pnpm --filter @grow/css build` — inlines the `@import`s of `src/index.css` into `dist/grow-components.css` and writes `dist/components/<name>.css`. Fails if a file in `src/components/` is not imported.
- `pnpm --filter @grow/css lint` — Stylelint: no hex, rgb/hsl, named colours or raw px (allowed: `0`, `1px`, `100%`, `2px` in `outline*`).
- Adding a component: create `src/components/<name>.css` and add `@import './components/<name>.css';` to `src/index.css`.
