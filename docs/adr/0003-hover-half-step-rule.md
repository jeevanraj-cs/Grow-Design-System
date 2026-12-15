# 0003 — Hover colours follow the IBM Carbon half-step rule

- Status: Accepted · 2026-12-15

## Context
The hand-made `*-hover` ramps in Grow - Colors contain out-of-order and near-duplicate values (see fix list).

## Decision
- Hover = a half step between the base shade and its neighbour. Light shades (≤ 500) move half a step **darker**; dark shades (≥ 600) move half a step **lighter**.
- Active/pressed = two full steps; selected = one full step.
- Hover values are **generated** by the token pipeline (Phase 1), not picked by hand. The Figma `*-hover` collections are kept only until the generator replaces them.

## Consequences
- Every new colour gets correct hover states automatically.
- Generated hover colours go through the contrast check like any other token.
