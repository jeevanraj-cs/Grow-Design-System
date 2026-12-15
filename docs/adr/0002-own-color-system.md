# 0002 — Grow's own colour system

- Status: Accepted · 2026-12-15

## Decision
- Grow uses its own palette and tokens. Packages have **no dependency on Tailwind** and do not expose the Tailwind palette.
- Apps consume **semantic tokens only** (`--g-text-primary`, `--g-layer-01`, `--g-button-solid-primary-default`). Primitives (`purple-500`) are internal to the token build.
- An optional Tailwind preset may be offered later for apps that use Tailwind for layout; it would replace Tailwind's colours with Grow semantic tokens.

## Consequences
- Products cannot drift by hard-coding palette shades; lint rules enforce it.
- Changing a brand or theme is a token change, never a code change.
