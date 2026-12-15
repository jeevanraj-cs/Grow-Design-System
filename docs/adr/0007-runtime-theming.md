# 0007 — Product × theme switched at runtime

- Status: Accepted · 2026-12-15

## Context
Brand Tokens have 4 product modes; Theme Tokens have 9 theme modes. Any product can run in any theme (36 combinations).

## Decision
- **Web:** `<html data-g-product="flowstax" data-g-theme="light-warm">`. The CSS build emits one block per product and one per theme; switching is an attribute change, and any subtree can override (e.g. a dark sidebar).
- **Flutter:** `GrowTheme(product: …, mode: …)` (an `InheritedWidget`, nestable); widgets read `context.grow.brand` / `context.grow.theme`. JS apps call `applyTheme({ product, theme })` from `@grow/tokens`.
- Brand colours that must change in dark mode are resolved through Theme Tokens aliases to "on-dark" Brand Tokens (see fix list), so no product × theme blocks are hand-written.

## Consequences
- One package build serves every product.
- Contrast is checked for all 36 combinations.
