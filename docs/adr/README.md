# Architecture decision records

Short records of decisions that shape the Grow Design System. Add a new numbered file when a decision is made or changed; never rewrite an accepted one — supersede it.

| # | Decision | Status |
|---|---|---|
| [0001](0001-figma-is-source-of-truth.md) | Figma variables are the source of truth; tokens are generated | Accepted |
| [0002](0002-own-color-system.md) | Grow's own colour system, no Tailwind palette | Accepted |
| [0003](0003-hover-half-step-rule.md) | Hover colours follow the IBM Carbon half-step rule | Accepted |
| [0004](0004-wcag-22-aa.md) | Accessibility target WCAG 2.2 AA, enforced in CI | Accepted |
| [0005](0005-headless-reka-ui.md) | Vue components use Reka UI (headless) + Grow styles | Accepted |
| [0006](0006-dependency-policy.md) | Pinned, wrapped third-party dependencies | Accepted |
| [0007](0007-runtime-theming.md) | Product × theme switched at runtime by attributes | Accepted |
| [0008](0008-tooling-defaults.md) | Vue 3 + Vite, pnpm, GitHub Packages, Flutter mobile + web | Accepted (defaults, revisit) |
| [0009](0009-token-build.md) | Dependency-free token build (CSS, JS/TS, JSON, Dart) | Accepted |
