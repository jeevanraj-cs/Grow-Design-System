# Grow Design System — instructions for AI agents and developers

This repo builds the Grow Design System: tokens, styles and components for **Vue** (primary), **Flutter** (primary) and **React** (later). Read `docs/development-plan.md` and `docs/adr/` before changing structure.

## Hard rules
1. **Never edit generated files:** `tokens/**/*.json` (except `tokens/contrast-pairs.json`), `packages/tokens/dist`, `packages/flutter/lib/src/tokens`. Values come from Figma (ADR 0001). Run `npm run tokens` after a new Figma export.
2. **Semantic tokens only in components.** Use `var(--g-…)` / `tokens.*` / `context.grow.*`. Never hex, rgb, Tailwind palette names, or primitive shades like `purple-500` (ADR 0002).
3. **Hover/active colours are generated** with the half-step rule (ADR 0003). Do not add hand-picked hover values.
4. **WCAG 2.2 AA:** new text/background or icon/background combinations must be added to `tokens/contrast-pairs.json`; `npm run tokens:check` must pass (ADR 0004).
5. **Vue interactive components wrap Reka UI**; never re-export Reka props, types or components (ADR 0005, 0006). Dependencies are pinned exactly.
6. **Spec first:** a component starts as `specs/<slug>/spec.md` + `meta.json` (copy `specs/_template`). Prop names and values equal the Figma component properties.
7. Same component API on every platform: `GButton` (Vue), `GrowButton` (Flutter), `Button` (React) take the same props.

## Layout
- `tokens/` — DTCG token JSON (generated) and `contrast-pairs.json`
- `scripts/` — Figma import, contrast check (Node, no dependencies)
- `tools/figma-token-export/` — Figma plugin that exports variables
- `packages/{tokens,css,icons,vue,react,flutter}` — published packages
- `apps/` — Storybook docs, Flutter gallery
- `specs/` — component specs
- `docs/` — plan, ADRs, Figma fix list

## Commands
- `npm run tokens:import` — convert Figma exports to DTCG
- `npm run tokens:check` — WCAG 2.2 AA contrast check (writes `reports/contrast-report.md`)
- `npm run tokens` — both
