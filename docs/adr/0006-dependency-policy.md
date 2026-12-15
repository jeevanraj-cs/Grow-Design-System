# 0006 — Third-party dependency policy

- Status: Accepted · 2026-12-15

## Decision
1. **Wrap, never leak.** Grow components expose Grow props (`variant`, `intent`, `size`). Reka/Radix props, types and components are never re-exported. Apps never install or import them.
2. **Pin exact versions** (`save-exact=true`), like IBM Carbon pins downshift and flatpickr.
3. **Upgrade deliberately.** Renovate/Dependabot opens PRs; CI (unit, axe, keyboard, visual) must pass; release through Changesets.
   - Patch/minor: merge when green. Security fixes: release a Grow patch immediately.
   - Major: update our wrappers; the Grow API stays the same, so apps need no changes.
4. **Style only through our classes and documented `data-state` / `data-*` attributes**, never through a library's internal DOM structure.
5. **Exit plan:** dependencies must be MIT/Apache licensed so they can be forked or replaced component by component behind the same Grow API.
6. Review dependencies monthly.

## Consequences
- Library updates reach apps only when they bump `@grow/*`.
- A dependency's breaking change is a Grow-internal task, not an app migration.
