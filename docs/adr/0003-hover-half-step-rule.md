# 0003 — Hover colours follow the IBM Carbon half-step rule

- Status: Accepted · 2026-12-15 · implemented in `scripts/generate-hover.mjs`

## Context
The hand-made `*-hover` ramps in Grow - Colors contain out-of-order and near-duplicate values (see fix list).

## Decision
- Hover = a half step between the base shade and its neighbour, mixed in OKLab (perceptual).
- Mapping Carbon's 10–100 scale (≤ 60 darker, ≥ 70 lighter) onto Grow's 50–950 scale:
  - shades **50–600** move half a step **darker** (mix with the next darker shade);
  - shades **700–950** move half a step **lighter** (mix with the next lighter shade).
- Active/pressed = two full steps; selected = one full step (applied in Theme Tokens).
- `npm run tokens:import` regenerates every hover ramp (neutral, semantic, supporting, brand) after reading Figma. The Figma value is kept in `$extensions['com.figma'].value` for comparison. The Figma `*-hover` collections can be deleted once designers adopt the generated values.

## Consequences
- Every new colour gets correct hover states automatically.
- 129 of the hand-picked Figma hover values changed. Generated hover colours go through the contrast check like any other token.
