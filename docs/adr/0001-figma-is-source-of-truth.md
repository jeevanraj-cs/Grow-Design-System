# 0001 — Figma variables are the source of truth

- Status: Accepted · 2026-12-15

## Context
Colours live in **Grow - Colors** (primitives) and **Grow - DS** (brand, theme, spacing, typography). Developers on Vue, Flutter and React must get the same values, and AI tools must be able to read them.

## Decision
- Figma variables are the only place token values are edited.
- An export (Figma plugin `tools/figma-token-export`) writes raw snapshots to `tokens/figma-export/`.
- `npm run tokens:import` converts them to W3C DTCG JSON under `tokens/`. Those files are generated: never edit by hand.
- Platform outputs (CSS, TS, Dart) are generated from the DTCG files in Phase 1.

## Consequences
- Every value change is a reviewable PR with a diff.
- Designers must fix problems in Figma (see `docs/figma-fix-list.md`), not developers in code.
