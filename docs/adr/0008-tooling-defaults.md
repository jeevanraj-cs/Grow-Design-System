# 0008 — Tooling defaults

- Status: Accepted as defaults · 2026-12-15 · revisit when the open questions are answered

| Area | Default | Revisit if |
|---|---|---|
| Vue | Vue 3 + Vite library build (works in Nuxt too) | Products need SSR-specific helpers |
| Monorepo | pnpm workspaces (Turborepo added when builds get slow) | — |
| Registry | GitHub Packages, scope `@grow` | The GitHub org name differs (scope must match it) |
| Flutter | One package `grow_ui`, targets mobile + web | Desktop is needed |
| Token build | ~~Style Dictionary v4~~ own script, see ADR 0009 | Many more output formats are needed |
| Docs | Storybook (Vue) · Widgetbook (Flutter) | — |
| Releases | Changesets, one version across JS packages | — |
| Tests | Vitest, Playwright, axe · flutter_test with golden files | — |
