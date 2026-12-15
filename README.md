# Grow Design System

Tokens, styles and components for Grow products (FlowStax, FinStax, HelpStax, LaunchPad) on **Vue**, **Flutter** and **React**.

| Where | What |
|---|---|
| [docs/development-plan.md](docs/development-plan.md) | Architecture and phases |
| [docs/adr/](docs/adr/) | Decisions |
| [docs/figma-fix-list.md](docs/figma-fix-list.md) | Fixes needed in Figma before tokens are final |
| [AGENTS.md](AGENTS.md) | Rules for developers and AI agents |
| [specs/](specs/) | Component specs |

## Status
**Phase 1 — Tokens.** Figma import, generated hover ramps, CSS / JS / Dart outputs, runtime product × theme switching and the contrast check work. Component packages are still skeletons. Component layout (padding, gap, radius, sizes) for 32 components is generated from Figma too. Run `npm run preview` to open the component library. Start with the guide in `docs/guide/` (introduction, quickstart, rules); see `CHANGELOG.md` and `LICENSE.md`.

## Updating tokens from Figma
1. In Figma, open **Grow - Colors**, run *Plugins → Development → Grow Token Export*, download `grow-colors.raw.json`.
2. Same in **Grow - DS** → `grow-ds.raw.json`.
3. Put both files in `tokens/figma-export/`.
4. Run `npm run tokens` and review the diff and `reports/contrast-report.md`.
5. Run `npm run preview` to check the result in every product × theme.

## Requirements
- Node ≥ 20
- pnpm (`npm install -g pnpm`) — needed from Phase 1
- Flutter SDK ≥ 3.24 — needed from Phase 1 for `packages/flutter`
