# Grow DS for AI tools

Machine-readable description of the Grow Design System. **Generated: do not edit the JSON.** Run `npm run ai` after changing `specs/*/meta.json` or tokens.

| File | What it holds |
|---|---|
| `components.json` | Every component: names per platform (`GButton` / `GrowButton` / `Button`), description, when to use something else, props (type, values, default), slots, events, sub-components, tokens, accessibility, Figma node, spec path. |
| `tokens.json` | Semantic colour tokens and scale tokens as CSS variables (`--g-text-primary`). Component tokens are listed on each component. |

## How to use it
1. Find the component in `components.json` by `slug`, `title` or `names.<platform>`. Read `useInstead` before choosing.
2. Use only the listed `props`, `slots` and `events`. Same API on every platform.
3. Style only with `tokens.json` variables. Rules (also in `components.json` → `rules`):
   - semantic tokens only, never hex / rgb / primitive shades / raw px;
   - hover and active colours are generated;
   - never import Reka UI or Radix directly;
   - states are not props; `disabled`, `loading`, `invalid` are booleans; icons are slots.
4. Open `spec` (path in the entry) for the full behaviour and accessibility notes.

## Commands
```powershell
npm run specs:check   # validate every meta.json against specs/meta.schema.json
npm run ai            # validate, then rebuild ai/*.json
npm run ai:check      # fail if ai/*.json is out of date (used in CI)
```
