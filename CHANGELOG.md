# Changelog

All notable changes to Grow DS are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/). All JavaScript packages share one version; `grow_ui` (Flutter) is released in step.

How to add an entry: put it under **Unreleased** in the right group (Added, Changed, Deprecated, Removed, Fixed, Security). Write what changed for the people who *use* Grow DS, not how it was built. At release, Unreleased becomes the new version with its date.

## [Unreleased]

### Added
- Library: **Getting started** pages (Introduction, About Grow DS, Quickstart, Rules, Changelog, License) and a **Theme** page with all themes side by side. Guide text lives in `docs/guide/` so developers and AI tools read the same rules.
- Library: copy-ready code for every example — Vue, Flutter, HTML and tokens.
- Library: product and theme pickers in the header; light/dark toggle.
- **Component layout tokens** for 32 components (437 tokens): padding, gap, radius, height, icon size and border width from Figma Grow - DS, e.g. `--g-button-size-40-padding-x`, `GrowButtonTokens.size40.paddingX`.
- `reports/component-spacing-audit.md`: Figma layout values that are not bound to Grow variables (corrected in the tokens).
- Figma plugin command **components**, which exports component layout.
- Component library (`npm run preview`), replacing the token preview page.
- `@grow/tokens`: CSS variables, JS/TS (`vars`, `applyTheme`, `products`, `themes`, `features`), JSON; Dart tokens and `GrowTheme` in `grow_ui`.
- Runtime theming: 4 products × 9 themes via `data-g-product` / `data-g-theme`.
- Generated hover, active and selected colours (IBM Carbon half-step rule).
- WCAG 2.2 AA contrast check for all 36 product × theme combinations.

### Known issues
- 104 of 172 required colour pairs fail AA because of Figma colour values; see `docs/figma-fix-list.md`.
- Brand tokens have no dark-mode values yet, so toned brand surfaces stay light in dark themes.
- `@grow/vue` and `grow_ui` widgets are not built yet (Phase 2).

## [0.0.0] — 2026-12-15

### Added
- Repository structure, architecture decisions (ADR 0001–0008), `AGENTS.md`, Figma fix list, Figma token export plugin, package skeletons and spec template.

[Unreleased]: https://github.com/jeevanraj-cs/Grow-Design-System/compare/26048f3...HEAD
[0.0.0]: https://github.com/jeevanraj-cs/Grow-Design-System/commit/26048f3
