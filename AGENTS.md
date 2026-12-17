# Grow Design System — instructions for AI agents and developers

This repo builds the Grow Design System: tokens, styles and components for **Vue** (primary), **Flutter** (primary) and **React** (later).

## Every session
1. **Start:** read this file, `docs/development-plan.md` (the step-by-step plan, task list and API rules) and the last 3 entries of `docs/session-log.md`. Run `git status`.
2. **Work:** do the next unchecked task in the plan (§9) or the one the user names, following the component recipe (plan §6). If something is not covered by the plan, stop and ask the user (plan §12).
3. **End:** append an entry to `docs/session-log.md`, tick the task in the plan, and add user-visible changes to `CHANGELOG.md` → Unreleased. Commit only when the user asks.

## Hard rules
1. **Never edit generated files:** `tokens/**/*.json` (except `tokens/contrast-pairs.json`), `packages/tokens/dist`, `packages/flutter/lib/src/tokens`. Values come from Figma (ADR 0001). Run `npm run tokens` after a new Figma export.
2. **Semantic tokens only in components.** Use `var(--g-…)` / `tokens.*` / `context.grow.*`. Never hex, rgb, Tailwind palette names, or primitive shades like `purple-500` (ADR 0002).
3. **Hover/active colours are generated** with the half-step rule (ADR 0003). Do not add hand-picked hover values.
4. **WCAG 2.2 AA:** new text/background or icon/background combinations must be added to `tokens/contrast-pairs.json` and **your new pairs** must pass `npm run tokens:check` (ADR 0004). The check exits 1 today because of known Figma colour values (fix list); that is not yours to fix in tokens.
5. **Vue interactive components wrap Reka UI**; never re-export Reka props, types or components (ADR 0005, 0006). Dependencies are pinned exactly.
6. **Spec first:** a component starts as `specs/<slug>/spec.md` + `meta.json` (copy `specs/_template`). Props come from the Figma properties in `specs/<slug>/figma.json` using the naming rules in plan §5 (`Style`→`variant`, colour `Type`→`intent`, states are not props, icons are slots).
7. Same component API on every platform: `GButton` (Vue), `GrowButton` (Flutter), `Button` (React) take the same props.

## Layout
- `tokens/` — DTCG token JSON (generated) and `contrast-pairs.json`
- `scripts/` — Figma import, contrast check (Node, no dependencies)
- `tools/figma-token-export/` — Figma plugin that exports variables and component layout
- `packages/{tokens,css,icons,vue,react,flutter}` — published packages
- `apps/` — Storybook docs, Flutter gallery (`apps/flutter-gallery`, run with `flutter run -d chrome` or `flutter build web`)
- `specs/` — component specs
- `apps/library/` — component library (`npm run preview`)
- `ai/` — generated machine-readable component and token manifest
- `docs/` — plan, ADRs, Figma fix list, session log; `docs/guide/` user docs (rules, quickstart, colour, theming) shown in the library
- `CHANGELOG.md`, `LICENSE.md` — user-facing changes (add to *Unreleased*), proprietary licence

## Commands
- `npm run tokens:import` — convert Figma exports to DTCG and generate hover ramps
- `npm run tokens:build` — CSS, JS/TS, JSON and Dart outputs (ADR 0009)
- `npm run tokens:check` — WCAG 2.2 AA contrast check (writes `reports/contrast-report.md`)
- `npm run tokens` — all three
- `npm run ai` — validate `specs/*/meta.json` and rebuild `ai/components.json` + `ai/tokens.json` (generated, never edit; `ai/README.md` explains them for AI tools)
- `npm run preview` — component library on http://localhost:4173 (foundations, every component with live preview, tokens, Figma props, spacing audit; product × theme switcher)

## Token names in code
- CSS: `var(--g-text-primary)`, `var(--g-layer-01-hover)`; `background.default` is `--g-background`.
- JS: `import { vars, applyTheme } from '@grow/tokens'`.
- Flutter: `context.grow.theme.textPrimary`, `context.grow.brand.textBrandPrimary`, `GrowPadding.p4`.

## Component spacing comes from Figma
Padding, gap, radius, size and border width of every component are generated from Grow - DS into `tokens/component/<component>.json` (`npm run tokens:import`). Never type a px value in a component; use its component token:
- CSS: `padding: var(--g-button-size-40-padding-y) var(--g-button-size-40-padding-x); border-radius: var(--g-button-size-40-radius);`
- Flutter: `GrowButtonTokens.size40.paddingX`
- Figma properties, variant names and node ids per component: `specs/<component>/figma.json`, index in `specs/index.json`.
- Values Figma had wrong are corrected in the tokens and listed in `reports/component-spacing-audit.md`. If a value looks wrong, fix Figma and re-export; do not edit the JSON.
