# 0009 — Token build without Style Dictionary (for now)

- Status: Accepted · 2026-12-15 · supersedes the "Style Dictionary v4" line of ADR 0008

## Context
ADR 0008 planned Style Dictionary v4. Our needs are narrow: 4 products × 9 themes, aliases from theme tokens to brand tokens, CSS + JS + JSON + Dart. pnpm is not installed yet and the scripts are dependency-free.

## Decision
- `scripts/build-tokens.mjs` (Node, no dependencies) builds every platform output from `tokens/`:

| Output | Path |
|---|---|
| CSS variables | `packages/tokens/dist/css/grow.css` |
| JS + TypeScript types | `packages/tokens/dist/js/index.js`, `index.d.ts` |
| Resolved JSON | `packages/tokens/dist/json/tokens.json` |
| Dart | `packages/flutter/lib/src/tokens/grow_tokens.g.dart` |

- **CSS:** foundation tokens on `:root`; one block per product `[data-g-product]` and per theme `[data-g-theme]`. Defaults use `:where(:root)` (zero specificity) so attributes always win. Theme tokens that alias brand tokens stay `var(--g-…)` references, so any product works in any theme.
- **Names:** `--g-` + token path joined with `-`; a trailing `default` segment is dropped (`background.default` → `--g-background`). Dart uses camelCase (`layer01Hover`).
- **Only semantic tokens** are emitted. Primitives stay internal (ADR 0002).
- The build fails if products or themes define different token sets, a reference does not resolve, or two Dart names clash.
- `packages/tokens/dist` is built in CI and not committed. The Dart file **is** committed, because Flutter apps use the package from git.

## Consequences
- Switch to Style Dictionary if we need many more formats (iOS, Android XML, SCSS maps). The DTCG input stays the same.
