# @grow/tokens

Platform outputs of the Grow tokens. **Generated — do not edit.** Source: `/tokens` (DTCG JSON from Figma).

Planned outputs (Phase 1):

| Output | Path | Use |
|---|---|---|
| CSS variables | `@grow/tokens/css` | `--g-text-primary`, product/theme blocks via `data-g-product` / `data-g-theme` |
| TypeScript | `@grow/tokens` | `tokens.text.primary` (names and CSS var references) |
| JSON | `@grow/tokens/json` | tooling, docs, AI manifest |
| Dart | copied into `packages/flutter/lib/src/tokens/` | `GrowColors`, `GrowSpacing` |

Only **semantic** tokens are exported. Primitives stay internal (ADR 0002).
