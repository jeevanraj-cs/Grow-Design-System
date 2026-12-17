# Session log

Every working session (human or AI) adds **one entry at the bottom** before it ends. Newest last. Keep entries short and factual; this log tells the next session where things stand.

```
## YYYY-MM-DD — <short title>
- Who / model: <name or model, e.g. Claude Sonnet 5.5 medium>
- Task: <plan task id, e.g. 2.7 Button> — <what the user asked>
- Done: <what changed, with paths>
- Decisions: <anything decided, and by whom; "none">
- Checks: <commands run and results; say "not run" when not run>
- Not done / next: <open items, blockers, questions for the user>
- Commit: <hash or "not committed">
```

---

## 2026-12-14 — Plan and Figma analysis
- Who / model: Jeevan + Claude Opus 5.5
- Task: Phase 0 — "create a design system package for Vue, Flutter and React; plan it"
- Done: Read Grow - Colors and Grow - DS through the Figma bridge. Listed Figma colour issues; compared with IBM Carbon; first draft of `docs/development-plan.md`.
- Decisions (user): hover follows the IBM Carbon half-step rule; WCAG 2.2 AA; Grow's own colour system, not Tailwind; Vue components wrap Reka UI.
- Checks: n/a
- Not done / next: Phase 0 scaffold.
- Commit: not committed

## 2026-12-15 — Phase 0 foundations
- Who / model: Jeevan + Claude Opus 5.5
- Task: Phase 0 — scaffold the repo
- Done: Repo structure, ADRs 0001–0008, `AGENTS.md`/`CLAUDE.md`, `docs/figma-fix-list.md`, Figma export plugin `tools/figma-token-export/`, package skeletons, `specs/_template`.
- Decisions (user): push to https://github.com/jeevanraj-cs/Grow-Design-System.
- Checks: n/a
- Not done / next: Phase 1.
- Commit: `26048f3` "Phase 0: foundations for the Grow Design System" (pushed to `main`)

## 2026-12-15 — Phase 1 tokens
- Who / model: Jeevan + Claude Opus 5.5
- Task: Phase 1 — tokens
- Done: Figma → DTCG import scripts, generated hover ramps (`scripts/generate-hover.mjs`, OKLab half-step), contrast check, own token build (ADR 0009) writing `packages/tokens/dist/{css,js,json}` and `packages/flutter/lib/src/tokens/grow_tokens.g.dart`, `GrowTheme` in `packages/flutter/lib/src/theme/grow_theme.dart`, token preview page.
- Decisions: own build script instead of Style Dictionary (ADR 0009).
- Checks: `npm run tokens:build` OK. `npm run tokens:check` 104/172 pairs fail — Figma colour values, tracked in the fix list. Dart not compiled (Flutter not installed).
- Not done / next: component spacing from Figma.
- Commit: not committed

## 2026-12-15 — Component spacing from Figma + library UI
- Who / model: Jeevan + Claude Opus 5.5
- Task: "spacing, padding from Figma for all components; give the library a proper UI"
- Done:
  - Exported the layout of all 25 component pages in Grow - DS → `tokens/figma-export/grow-ds-components.raw.json`; plugin gained a **components** command.
  - `scripts/component-map.mjs` (which layer feeds which token) + `scripts/figma-components-to-dtcg.mjs` → `tokens/component/*.json` (32 components, 437 tokens), `specs/<slug>/figma.json`, `specs/index.json`, `reports/component-spacing-audit.md` (153 rows).
  - Build emits component tokens: CSS `--g-<component>-<group>-<prop>`, `tokens.json.components`, Dart `Grow<Name>Tokens` / `Grow<Name>Metrics`.
  - Replaced the token preview with `apps/library/` (sidebar, foundations, page per component with live preview, anatomy, token table, Figma props, audit page). `npm run preview` serves it at http://localhost:4173.
  - Docs: AGENTS.md, READMEs, fix list §C.
- Decisions: off-scale / foreign / raw Figma values are corrected to the nearest scale token and reported, not copied.
- Checks: converter and build OK; all 39 library pages render without console errors; every `var(--g-…)` used resolves.
- Not done / next: Figma fixes (designers).
- Commit: not committed

## 2026-12-15 — Library header, copy code, plan for Sonnet
- Who / model: Jeevan + Claude Opus 5.5
- Task: "move product and theme to the header; copy code next to each component; make the plan clear for Sonnet 5.5 medium; keep a session log"
- Done:
  - `apps/library`: product/theme pickers moved into the top bar before the light/dark toggle. Every preview example has a copy button; a code panel under each preview shows **Vue / Flutter / HTML / Tokens** for the selected example with a Copy button. HTML is self-contained (needs only `grow.css`); Vue/Flutter use the API naming rules.
  - `docs/development-plan.md` rewritten as an executable plan: session routine, locked decisions with defaults for open questions, repo map, token usage and colour-token table, Figma → API naming rules (§5), component recipe and definition of done, environment, checks, ordered task list, never-do and stop-and-ask lists.
  - `docs/session-log.md` (this file); AGENTS.md now requires reading and updating it.
- Decisions: API naming — Figma `Style` → `variant`, colour `Type` → `intent`, states are not props, icons are slots / Widget params, Flutter numeric enums prefixed (`GrowButtonSize.s40`). Icon set still undecided → no icon dependency.
- Checks: library pages and copy output checked in the browser for all 32 components in all 4 languages, no errors. `npm run tokens` run earlier today (contrast exits 1, known).
- Not done / next: Phase 2.1 workspace setup (needs pnpm installed — ask the user). Open question to the user: which icon set.
- Commit: not committed

## 2026-12-15 — Guide pages: colour, theme, rules, quickstart, licence, changelog
- Who / model: Jeevan + Claude Opus 5.5
- Task: "define colour, theme, rules, quickstart, license, changelog, about Grow DS, introduction"
- Done:
  - `docs/guide/` introduction, about, quickstart, rules, color, theming (Markdown, one source for people and AI tools); `CHANGELOG.md` (Keep a Changelog, Unreleased + 0.0.0); `LICENSE.md` (proprietary, third-party table).
  - Library renders them: nav group **Getting started** (Overview, Introduction, About, Quickstart, Rules, Changelog, License), Foundations **Colour** (guide + swatches) and new **Theme** page (guide + all 9 themes and all 4 products side by side, each tile sets its own `data-g-*`). "On this page" list, copyable code blocks. Product fonts (Inter, Manrope, Bricolage Grotesque) now load so product switching shows the right font.
  - Fixed docs/library: the CSS import is `@grow/tokens/css` (package export), not `@grow/tokens/css/grow.css`.
  - Plan §0/§3/§9, AGENTS.md, README updated (changelog step at session end, guide location).
- Decisions: licence drafted as proprietary to CodeStax ("UNLICENSED" in package.json) — **user/legal to confirm entity and terms**.
- Checks: all 46 library routes render, no console errors, every `var(--g-…)` resolves (browser).
- Not done / next: Phase 2.1 (pnpm). Open: icon set; licence confirmation.
- Commit: not committed

## 2026-12-15 — 2.1 Workspace
- Who / model: Claude Sonnet 5.5
- Task: 2.1 Workspace — "continue development"
- Done: Installed pnpm 10.0.0 globally with `npm i -g` (Node 26 has no corepack). Added root `build` / `test` scripts (`pnpm -r …`). `pnpm install` OK, `pnpm-lock.yaml` created. `.npmrc` already had `save-exact=true`. Fixed the stale build message in `packages/tokens/package.json`.
- Decisions: none.
- Checks: `pnpm install` OK; `pnpm -r build` OK (stubs); `pnpm -r test` runs nothing yet (no test scripts).
- Not done / next: 2.2 @grow/css build + Stylelint. Open question: icon set.
- Commit: not committed

## 2026-12-15 — 2.2 @grow/css build
- Who / model: Claude Sonnet 5.5
- Task: 2.2 @grow/css build + Stylelint
- Done: `packages/css/scripts/build.mjs` (inlines `src/index.css` imports → `dist/grow-components.css` + `dist/components/*.css`; fails on un-imported files), empty `src/index.css`, `src/components/`, `stylelint.config.mjs` (no hex/rgb/named colours/raw px; 2px only in `outline*`), exports updated in `packages/css/package.json`, root `lint` script, README. stylelint 18.2.0 pinned exactly.
- Decisions: Stylelint core rules only (no `stylelint-config-standard`) to keep dependencies minimal.
- Checks: `pnpm build` and `pnpm lint` pass on the empty package; a throwaway bad file triggered every rule (hex, rgb, raw px, named colour, 2px outside outline) and `1px`, `0`, `var()` and 2px outline passed.
- Not done / next: 2.3 @grow/vue build.
- Commit: not committed

## 2026-12-15 — 2.3 @grow/vue build
- Who / model: Claude Sonnet 5.5
- Task: 2.3 @grow/vue build
- Done: `packages/vue`: Vite library mode (`vite.config.ts`, `vue` external, `vite-plugin-dts`), `tsconfig.json`, empty `src/index.ts`, `src/shims-vue.d.ts`, smoke test `src/build.test.ts`, `scripts/build.mjs` (vite build + copies @grow/css to `dist/style.css`, fails if css not built). Scripts `build`, `test`, `typecheck`. All devDependencies pinned exactly (vue 3.5.47, vite 8.4.3, plugin-vue 6.1.1, vite-plugin-dts 5.1.2, vitest 5.1.2, @vue/test-utils 2.6.0, happy-dom 21.0.4, typescript 5.9.3, vue-tsc 3.4.1). `reka-ui` not added (first interactive component).
- Decisions: TypeScript 5.9.3, not 7: vite-plugin-dts depends on volar, which needs `typescript<7`.
- Checks: `pnpm -r build`, `pnpm test` (1 passed), `pnpm typecheck`, `pnpm lint` all OK. dist has index.js, index.d.ts, style.css (empty until components exist).
- Not done / next: 2.4 Storybook.
- Commit: not committed

## 2026-12-15 — 2.4 Storybook
- Who / model: Claude Sonnet 5.5
- Task: 2.4 Storybook in apps/docs
- Done: `apps/docs` (`@grow/docs`, private): Storybook 11.0.5 + `@storybook/vue3-vite`, `addon-a11y`, `addon-docs`, all pinned exactly. `.storybook/main.ts`, `.storybook/preview.ts` (product + theme toolbar → `data-g-product` / `data-g-theme`, loads `grow.css` and `@grow/vue/style.css`, `a11y.test: 'error'`), placeholder story `stories/Foundations.stories.ts`, README. Added a `storybook` entry to `.claude/launch.json`.
- Decisions: none.
- Checks: `storybook build` OK. Dev server opened in the browser: toolbar shows Product and Theme, Accessibility tab present, setting `globals=product:finstax;theme:dark-cool` sets the attributes and the dark background resolves; no console errors. axe run per story and the test runner are not set up (belongs to 2.6 / first component).
- Not done / next: 2.5 Flutter setup (Flutter not installed — tests cannot run).
- Commit: not committed

## 2026-12-15 — 2.5 Flutter setup
- Who / model: Claude Sonnet 5.5
- Task: 2.5 Flutter setup
- Done: `packages/flutter/analysis_options.yaml` (flutter_lints, generated tokens excluded), `lib/src/widgets/README.md` (widgets are `part of` grow_ui.dart, as theme and tokens are), `test/grow_theme_test.dart` (GrowTheme gives product/mode/brightness; nested override).
- Decisions: widgets are `part` files of the `grow_ui` library, matching the existing structure, so the plan's "export from grow_ui.dart" means adding a `part` line.
- Checks: **not run** — Flutter/Dart not installed. The test and analyzer config are unverified; run `flutter pub get && flutter analyze && flutter test` in `packages/flutter` (CI will, task 2.6).
- Not done / next: 2.6 CI.
- Commit: not committed

## 2026-12-15 — 2.6 CI
- Who / model: Claude Sonnet 5.5
- Task: 2.6 CI
- Done: `.github/workflows/ci.yml` with three jobs: `build-test` (pnpm install --frozen-lockfile, tokens:build, lint, `pnpm -r build`, `pnpm -r test`), `contrast` (`continue-on-error`, uploads the report), `flutter` (analyze + test in `packages/flutter`). Root `engines.node` raised to `>=22.12`.
- Decisions: Node **22**, not 20 as the plan said — vitest 5.1.2 requires ≥22.12 (vite 8 needs ≥20.19). Tokens dist is gitignored, so CI runs `tokens:build` before the package builds.
- Checks: workflow **not run** (not pushed). YAML not validated by a runner. Steps mirror commands that pass locally, except Flutter (not installed).
- Not done / next: 2.7 Button (spec first). Phase 2 setup is complete. Storybook axe test runner and Playwright not in CI yet; add with the first component.
- Commit: not committed

## 2026-12-15 — 2.7 Button
- Who / model: Claude Sonnet 5.5
- Task: 2.7 Button
- Done: `specs/button/{spec.md,meta.json}` (ready); `packages/css/src/components/button.css` (+ import in `src/index.css`); Vue `packages/vue/src/components/Button/GButton.vue` + `index.ts` + 7 unit tests (removed the placeholder smoke test), exported from `src/index.ts`; Flutter `packages/flutter/lib/src/widgets/button.dart` (`GrowButton`, enums `GrowButtonVariant/Intent/Size`, added as `part` in `grow_ui.dart`; added `dart:math` and `services` imports) + `test/grow_button_test.dart`; Storybook `apps/docs/stories/Button.stories.ts` (placeholder Foundations story removed); 19 contrast pairs added to `tokens/contrast-pairs.json`; CHANGELOG. Library already had a Button demo.
- Decisions (flag to designers): font size per button size (28→12, 32–40→14, 44–48→16, 56→18, 64→20) and line-height 1 — Figma exports no text styles; outlined/ghost use the same colours for every intent (plan §4); disabled outlined/ghost look (`border-subtle`, transparent) is mine. Button API adds native `type` (not in Figma). Loading keeps normal colours and stays focusable (`aria-disabled`), not `disabled`.
- Checks: stylelint clean; no raw hex/px in button.css; every `var(--g-…)` used exists; `pnpm -r build` OK; vue tests 7/7, typecheck OK; Storybook checked in browser (variants × intents, sizes 40px/6px radius/14px font from tokens, disabled and loading states, no console errors). Contrast: 16 of 19 new pairs pass; 3 fail = `text.brand-primary` in dark modes (known Figma issue, brand tokens have no dark values) — same cause as existing failures. **Flutter not run** (not installed): widget and test unverified. axe run in Storybook test runner not set up yet.
- Not done / next: 2.8 Icon Button. Add Storybook test-runner axe + Playwright visual job (CI) — still open from 2.4/2.6.
- Commit: not committed

## 2026-12-15 — 2.8 Icon Button
- Who / model: Claude Sonnet 5.5
- Task: 2.8 Icon Button
- Done: `specs/icon-button/{spec.md,meta.json}`; `packages/css/src/components/icon-button.css` (only size, padding, radius, icon size; colours and states reuse `.g-button`, so the element has both classes); Vue `GIconButton` (+4 tests, exported); Flutter `GrowIconButton` (wraps `GrowButton._icon`, shares colour and interaction code) + `test/grow_icon_button_test.dart`; story `apps/docs/stories/IconButton.stories.ts`; CHANGELOG.
- Decisions: `ariaLabel` is a required prop on both platforms (kept the name used by the library demo). Figma defines only Size for the icon button, so variant and intent are taken from Button. No new contrast pairs (icon uses Button text colours on Button backgrounds).
- Checks: stylelint clean, `pnpm -r build` OK, vue tests 11/11, typecheck OK; Storybook in browser: all 8 sizes match `size` tokens (28…64 square, icon 16–28, radius 6). **Flutter not run** (not installed).
- Not done / next: 2.9 Button Group.
- Commit: not committed

## 2026-12-15 — 2.9 Button Group
- Who / model: Claude Sonnet 5.5
- Task: 2.9 Button Group
- Done: `specs/button-group/{spec.md,meta.json}`; `button-group.css` (square inner corners, outer corners = `--g-button-group-base-radius`, shared borders for outlined, background-colour divider for other variants); Vue `GButtonGroup` (`size`, `ariaLabel`; provides size via an internal injection key `components/Button/group.ts`, not exported) — `GButton` / `GIconButton` `size` is now optional and falls back to the group size, then 40; +4 tests; Flutter `GrowButtonGroup` (inherited scope gives children size and first/last position; `GrowButton.size` / `GrowIconButton.size` now nullable) + test; story; CHANGELOG.
- Decisions (flag to designers): Figma group radius is `radius.rounded` = 4px vs Button `radius.md` = 6px — used the Figma token as is; divider colour for non-outlined variants (not in Figma) = page background; no variant/intent/orientation props on the group (Figma has only Size + slot).
- Checks: stylelint clean, `pnpm -r build` OK, vue tests 15/15, typecheck OK; Storybook in browser: 3 buttons equal height, radii `4px 0 0 4px` / `0` / `0 4px 4px 0`, borders overlap (−1px), dividers visible on solid/toned. **Flutter not run** (not installed).
- Not done / next: 2.10 Badge.
- Commit: not committed

## 2026-12-15 — 2.10 Badge
- Who / model: Claude Sonnet 5.5
- Task: 2.10 Badge
- Done: `specs/badge/{spec.md,meta.json}`; `badge.css`; Vue `GBadge` (+3 tests, exported with types); Flutter `GrowBadge` (+ enums) and `test/grow_badge_test.dart`; story `Badge.stories.ts`; 4 contrast pairs (`text.primary` on `chip.toned.{error,alert,success,info}.bg-default`); CHANGELOG.
- Decisions (flag to designers): `variant` solid/toned is not a Figma property (taken from the chip token sets); Figma `Show Count` not implemented (unclear; Count Badge covers counts); `State=Focused` is not a prop (badge is not focusable); font sizes S10/M12/L14/XL16 as the library preview already used; toned non-brand text = `text-primary` because the `text-error/alert/success/info` pairs on toned chips fail AA while `text-primary` passes.
- Checks: stylelint clean, `pnpm -r build` OK, vue tests 18/18, typecheck OK; all new contrast pairs pass (107/195 failing = same known failures; solid chips with `text.on-color` fail on most intents — Figma colour values, existing pairs); Storybook in browser: size M toned brand = 4px 8px padding, 6px radius, 12px font, chip colours resolved. **Flutter not run** (not installed).
- Not done / next: 2.11 Count Badge.
- Commit: not committed

## 2026-12-15 — 2.11 Count Badge
- Who / model: Claude Sonnet 5.5
- Task: 2.11 Count Badge
- Done: `specs/count-badge/{spec.md,meta.json}`; `count-badge.css`; Vue `GCountBadge` (count in default slot, +3 tests, exported with types); Flutter `GrowCountBadge` (`count: String`) + test; story; CHANGELOG. No new contrast pairs (`text.on-color` on `background.brand-primary` already listed).
- Decisions (flag to designers): Figma has four sets (S/M/L/XL) with only `Shape` — mapped to `size` + `shape` (`standard` / `fully-rounded`, §5 value formatting); brand colour only (no intents in Figma); no height or text style in Figma → font S10/M12/L12/XL14 (as the library used), `line-height: 1.5`, `min-width: 1.5em`; fully-rounded uses foundation `radius.full` (no component token); off-scale padding-x (4.5, 5.5, 7px) used as exported (listed in the spacing audit). Not built: "99+" truncation, positioning.
- Checks: stylelint clean, `pnpm -r build` OK, vue tests 21/21, typecheck OK; Storybook in browser: padding-x 4.5/4/5.5/7px and radii (4/4/6/6px, 9999px fully rounded) match tokens, single digit is square (15–22px). **Flutter not run** (not installed).
- Not done / next: 2.12 Avatar (+ group).
- Commit: not committed

## 2026-12-15 — 2.12 Avatar (+ group)
- Who / model: Claude Sonnet 5.5
- Task: 2.12 Avatar (+ group)
- Done: `specs/avatar/{spec.md,meta.json}` (covers Avatar and Avatar Group); `avatar.css`; Vue `GAvatar` (`src`/`alt`/`size`/`shape`, slot = fallback, image error → fallback) and `GAvatarGroup` (`layout`, `size`, `max`, `ariaLabel`; render-function component, shares size with children by an internal injection key) + 8 tests; Flutter `GrowAvatar` and `GrowAvatarGroup` + test; story; CHANGELOG. No new contrast pairs (brand text on brand-subtle already listed).
- Decisions (flag to designers): Figma `Type` (Fallback / Image / Image Rounded) is split into `src` (content) and `shape`; group `State` Stacked/Spaced is a layout → prop `layout`; `Avatar 1–5` + `Show Overflow Value` → `max` + `+N` overflow avatar; initials size 40% of avatar, weight semibold, 1px subtle border, fallback colours as the library used; stacked overlap −8px is the same for every size (as exported), heavy on xxs.
- Checks: stylelint clean, `pnpm -r build` OK, vue tests 29/29, typecheck OK; Storybook in browser: sizes 16–64, circle radius 9999px, rounded radii 4/6/8/8/12/12/16px, stacked overlap −8px with a 2px page-colour ring, spaced gap 2px, `max=3` → 3 + `+2` with aria-label "2 more". **Flutter not run** (not installed).
- Not done / next: 2.13 Separator.
- Commit: not committed

## 2026-12-15 — 2.13 Separator
- Who / model: Claude Sonnet 5.5
- Task: 2.13 Separator
- Done: `specs/separator/{spec.md,meta.json}`; `separator.css`; Vue `GSeparator` (`orientation`, `strong`, `decorative`; +4 tests); Flutter `GrowSeparator` + test; story; CHANGELOG. No colour text pairs (no text).
- Decisions (flag to designers): Figma `Vert. / Horz.` has values True/False; followed the component map (`False` = vertical, the only one with a 24px length) — please rename to `Orientation`; Figma does not say whether the subtle or strong colour is used → default `separator-subtle`, `strong` prop for `separator-strong` (the library preview used strong); `decorative` is behaviour-only.
- Checks: stylelint clean, `pnpm -r build` OK, vue tests 33/33, typecheck OK; Storybook in browser: vertical 1×24px, subtle/strong colours resolve, decorative → `role="none"`. **Flutter not run** (not installed).
- Not done / next: 2.14 Input / Textarea / Searchbar (shared field CSS — larger task).
- Commit: not committed

## 2026-12-15 — 2.14 Input / Textarea / Searchbar
- Who / model: Claude Sonnet 5.5
- Task: 2.14 Input, Textarea, Searchbar (shared field CSS)
- Done: specs `input`, `textarea`, `searchbar` (spec.md + meta.json, ready); shared `packages/css/src/components/field.css` (`.g-field` box + states, `.g-field__control/icon/units`) plus `input.css`, `textarea.css`, `searchbar.css`; Vue `GInput` (icon-left / icon-right / units slots), `GTextarea`, `GSearchbar` (built-in inline-SVG search and clear icons, `utilities` slot, `clear` event) — `defineModel` v-model, native attributes go to the inner `<input>`, class/style to the wrapper; +10 tests; Flutter `GrowInput`, `GrowTextarea`, `GrowSearchbar` in `lib/src/widgets/field.dart` (shared `_GrowTextField` on `EditableText`, enum `GrowFieldSize`) + `test/grow_field_test.dart`; story `Fields.stories.ts`; 7 contrast pairs added (text.primary / placeholder on field.01-hover and field.error; border.strong, field.focused-blue, border.error, icon.primary, icon.secondary on field.01, field.01-hover, field.error); CHANGELOG.
- Decisions (flag to designers): label, mandatory / optional, info icon, helper text and char limit (Figma `Show Label` … `Char Limit`) are NOT in Input/Textarea — they go to Form Control (2.16); `Dropdown Text` → Combobox; Searchbar `Has Close` = clear button shown when there is text, `Has Utilities/Mic/Filter` = one `utilities` slot; search and clear glyphs are inline SVGs in the component because the icon set is undecided (no dependency), overridable by slots; font sizes 12/14/14/16 and icon sizes 16/16/20/20 (Input) assumed, not in Figma; Searchbar `gap` (24px) used as extra space before the utility group; fields keep the Figma `width` (max 100% of parent); focus = 2px `field-focused-blue` outline + border.
- Checks: stylelint clean, `pnpm -r build` OK, vue tests 43/43, typecheck OK. Storybook in browser: input M = 320×40, padding 8/14, radius 6, invalid → error bg/border + aria-invalid, disabled → disabled bg and `disabled`, units slot, focus → 2px blue outline + border, searchbar clear button appears with text and clears, icon 14px at M. **Contrast: some of my new pairs FAIL, all from known Figma colour values:** `text.placeholder` on field.01-hover (2.1), `border.strong` on field.01-hover (2.35) and field.error (2.19), `border.error` on field.error (2.96) — same root cause as the existing `border.strong` / `text.placeholder` failures (112/213 pairs failing now vs 107/191 before; 5 new failures). `field.focused-blue`, `icon.primary`, `icon.secondary`, `text.primary` pass. **Flutter not run** (not installed).
- Not done / next: 2.15 Checkbox, Radio, Switch (Reka UI — first dependency; `reka-ui` pinned exactly; ask before choosing the version).
- Commit: not committed

## 2026-12-15 — 2.15 Checkbox, Radio, Switch
- Who / model: Claude Sonnet 5.5
- Task: 2.15 Checkbox, Radio, Switch (Reka UI)
- Done: added `reka-ui` **2.12.0** (pinned exactly, `external` in the Vue build; peer `vue >=3.5.22`, so `@grow/vue` peer range raised to `^3.5.22`); specs `checkbox`, `radio`, `switch` (spec.md + meta.json; radio has no figma.json, the three share Figma set "Form Control - Items" `188:391`); shared `packages/css/src/components/checkbox.css` (checkbox, radio, switch, radio-group layout) styled from Reka `data-state` / `data-disabled` attributes; Vue `GCheckbox` (v-model `true | false | 'indeterminate'`), `GRadioGroup` + `GRadio` (group gives size by an internal injection key), `GSwitch`; 8 tests (51 total); Flutter `GrowCheckbox` (`bool?`, null = indeterminate), `GrowRadioGroup` + `GrowRadio`, `GrowSwitch` in `lib/src/widgets/selection.dart` + `test/grow_selection_test.dart`; story `Selection.stories.ts`; 2 contrast pairs added (`layer.01` on `background.brand-primary`, `layer.01` on `border.strong`; `icon.on-color` on `background.brand-primary` already existed).
- Decisions (flag to designers): Figma has one set for all three, so Type → three components; `State` Default / Hover / Focus are not props, `Active` = checked, `Intermediate` = indeterminate (checkbox only); no radio tokens in Figma → radio uses the checkbox sizes with `radius.full`, dot 40%; checked hover/pressed reuse the Button solid-brand hover/active tokens, disabled-checked uses `button-solid-brand-disabled`; `invalid` (error border) and radio `orientation` are not in Figma; check mark drawn at 70% of the box; switch thumb inset = (height − thumb) / 2; borders are 1.5px as exported (browsers draw 1px at 1× zoom; the border-width scale has no 1.5 — already in the fix list); label / description are Form Control (2.16).
- Checks: stylelint clean, `pnpm -r build` OK, vue tests 51/51, typecheck OK. Storybook in browser: checkbox 24 / 20 sizes, colours, 4px radius, indeterminate mark, 2px focus-blue ring (keyboard Tab); switch 40×24 / 32×20, thumb 20.5 / 15.36 and moves with equal insets, click toggles; radio group gap 12px, click selects and moves the dot, disabled item. **Contrast:** 114/216 pairs failing (was 112/213): 2 new failures, both known Figma colours: `layer.01` thumb on `background.brand-primary` in dark neutral brand (1.10) and on `border.strong` (2.41); unchecked box border `border.strong` on field.01 is also below 3:1 (already listed). `icon.on-color` on brand passes. **Flutter not run.**
- Not done / next: 2.16 Form Control (label row, mandatory / optional, info icon, char limit, helper text; wraps Input, Textarea, Checkbox, Radio, Switch). Storybook axe test-runner still not set up.
- Commit: not committed

## 2026-12-15 — 2.16 Form Control
- Who / model: Claude Sonnet 5.5
- Task: 2.16 Form Control
- Done: spec + meta `form-control` (Figma has two shapes: the field text parts inside the Input set, and "Form Control - Template" `188:262` = control + title + description → two components in one spec); `packages/css/src/components/form-control.css` (+ `.g-visually-hidden`); Vue `GFormControl` (label, size, mandatory, optional, helper, error, count/charLimit, slots label / info / helper) and `GFormItem`; internal injection `FormControl/context.ts` gives the field inside an `id`, `aria-describedby` and invalid state (`GInput`, `GTextarea`, `GSearchbar` changed to read it; own `id` / `invalid` still win); 9 tests (60 total); Flutter `GrowFormControl` + `GrowFormItem` (`lib/src/widgets/form_control.dart`) + test; story `FormControl.stories.ts`; CHANGELOG.
- Decisions (flag to designers): gaps and hint-icon size come from the input tokens (`label-gap`, `hint-gap`, `hint-icon-size`) and item gap from `form-control.base.gap`; font sizes (label 12/14/14/16 medium, hint 12/12/14/14), `*` spacing, counter format `n/limit` and the error icon glyph are my assumptions; info icon is a slot until the icon set and Tooltip (2.17) exist; counter is `aria-hidden` and does not block typing; `optional` is ignored when `mandatory`; `optionalText` and `mandatoryLabel` are props for translation; Flutter has no id system, so the field takes the same text in `semanticLabel`.
- Checks: stylelint clean, build OK, vue tests 60/60, typecheck OK. Browser: label `for` = input id, `aria-describedby` = hint id, error sets `aria-invalid` and the field error style, gaps 8 / 4px, error icon 14px at M, counter turns red over the limit, disabled label colour; item layout: gap 12px, clicking the title toggles the checkbox, disabled text colour. Contrast: no new pairs (114/216 failing, unchanged). **Flutter not run.**
- Not done / next: 2.17 Tooltip (Reka; then the info icon can use it).
- Commit: not committed

## 2026-12-15 — 2.17 Tooltip
- Who / model: Claude Sonnet 5.5
- Task: 2.17 Tooltip (Reka UI)
- Done: spec + meta `tooltip`; `packages/css/src/components/tooltip.css`; Vue `GTooltip` (props title, description, side, align, delay, disabled, `v-model:open`; slots default = trigger (`as-child`), content; wraps Reka `TooltipProvider/Root/Trigger/Portal/Content/Arrow`, each tooltip has its own provider); 4 tests (64 total); Flutter `GrowTooltip` (own `OverlayPortal` + `CompositedTransformFollower`, hover with delay, focus, Esc; no arrow) in `lib/src/widgets/tooltip.dart` + test (also added `dart:async show Timer` import); story `Tooltip.stories.ts` (all sides open, hover, info icon inside Form Control); contrast pair `layer.01` on `layer.selected-inverted` (passes); CHANGELOG.
- Decisions (flag to designers): **scope** — Figma's Buttons / Link / Show Close / Has Actions variants are not built: a tooltip must not hold interactive content, so they belong in a future Popover / Coachmark (Not now); **colour** — no "text on inverted" token, so text uses `layer.01` (always the opposite of `layer.selected-inverted`), please add `text.inverse`; `gap` (16), `actions-gap` (12) and `caret-offset` (16) tokens unused (arrow follows the trigger centre, so with `align` start / end it is not exactly 16px from the edge); title 14 medium / description 12; no shadow and `z-index: 1000` (no tokens); no arrow in Flutter; no shared skip-delay between tooltips.
- Checks: stylelint clean, build OK, vue tests 64/64, typecheck OK. Browser: all 8 side × align combos open with correct `data-side` / `data-align`, bg = layer.selected-inverted (rgb 28 25 23), white text, padding 12/16, radius 4, max-width 320, title 14px 500, arrow fill = bg, `role="tooltip"`; Tab focus opens it, Esc and blur close it, `aria-describedby` set; mouse hover opens it; the info icon in Form Control works; no console errors. Contrast: new pair passes (114/217 failing, no new failures). **Flutter not run.**
- Not done / next: 2.18 Card / Metric Card.
- Commit: not committed

## 2026-12-15 — 2.18 Card, Metric Card (end of Phase 2 core components)
- Who / model: Claude Sonnet 5.5
- Task: 2.18 Card, Metric Card
- Done: specs + metas `card`, `metric-card`; `card.css`, `metric-card.css` (+ reuse `.g-visually-hidden`); Vue `GCard` (variant info | callout, imagePosition, title, description, href, disabled; slots image, tags, default, actions, title, description; `<a>` when `href`) and `GMetricCard` (title, value, trend positive | negative, trendValue, trendFilled, trendIcon, trendLabel; slots icon, info, graph); 7 tests (71 total); Flutter `GrowCard` + `GrowMetricCard` (`lib/src/widgets/card.dart`, `metric_card.dart`) + test; story `Cards.stories.ts`; CHANGELOG. No new contrast pairs (existing `text.success` / `text.error` on `support.*-background` and text on `layer.01` cover it).
- Decisions (flag to designers): Figma `Card` has three sets (Info, Callout, Chip = the tags row) → one component with `variant`; `Banner Image`, `Chip`, `Buttons`, `Content` become slots, not booleans; **not built:** `Utility Bar`, `Status Indicator`, `Card - Indicators 1–3`, `Link Icon` (no layout or tokens in Figma; use the default slot — tell me if they should be props); Metric Card `Variation` Flat / Icon / Info / Graph = which slot is filled, not a prop; callout uses the info border width and border-subtle; image is 40% of a callout (stacks under 480px); text sizes (title 16 semibold, description 14, metric title 12, value 24 semibold, indicator 12 medium) and the arrow glyph are assumptions; no shadow; a link card must not contain other links or buttons; no chart component, so `graph` takes whatever you pass.
- Checks: stylelint clean, build OK, vue tests 71/71, typecheck OK. Browser: info card 300px, radius 8, padding 12/16, gap 8, tags gap 6, title 16, link card is an `<a>` with 2px focus ring, disabled card dimmed; callout: image right / left uses row-reverse / row, gap 20, image 40%; metric: padding 24, radius 12, gap 12, icon box 16 padding radius 8 icon 32, indicator 4/8 padding radius 4, success / error colours, hidden Increase / Decrease word, filled vs not; no console errors. Contrast 114/217 failing, unchanged. **Flutter not run.**
- Phase 2 status: all core components 2.1–2.18 done. Still open from Phase 2: Storybook test-runner (axe + Playwright visual), Flutter never executed, icon set undecided (inline SVGs used), Popover / Coachmark (Figma tooltip variants with buttons) not planned.
- Not done / next: Phase 3 (Tabs, Accordion, Collapsible, Dialog, Combobox, Calendar / Date Picker, Pagination, …).
- Commit: not committed

## 2026-12-15 — Phase 3: Tabs
- Who / model: Claude Sonnet 5.5
- Task: Phase 3, first item: Tabs (Reka)
- Done: spec + meta `tabs`; `packages/css/src/components/tabs.css`; Vue `GTabs` (v-model, variant filled | stroked, shape cornered | rounded, size), `GTabsList`, `GTab` (value, disabled; slots icon, badge), `GTabsPanel`; 4 tests (75 total); Flutter `GrowTabs` + `GrowTab` (own roving focus, arrows / Home / End) in `lib/src/widgets/tabs.dart` + test; story `Tabs.stories.ts`; 2 contrast rules added (text secondary / primary / brand-primary on layer.01 and layer.02; ui border.brand-solid on layer.01); CHANGELOG.
- Decisions (flag to designers): Figma Tab Molecule list styles Toned Rect / Toned Round / Filled Stroke → `variant` + `shape`; HasIcon / HasBadge → slots; compound components (like Reka) because panels need to sit next to the list; font 12 / 14 / 14 / 16 medium; selected filled tab = `layer-01` on a `layer-02` tray (the library demo's raw box-shadow left out: no shadow token); selected stroked = 2px `border-width-2` underline `border-brand-solid` + `text-brand-primary`, list has a 1px `border-subtle` line; automatic activation; no vertical orientation; the list scrolls sideways when too narrow; Flutter takes `panels` as a map.
- Checks: stylelint clean, build OK, vue tests 75/75, typecheck OK. Browser: all four filled sizes match tokens (tray padding 6, radius 8, tab radius 4, padding / icon sizes per size, gap 6); rounded = full radius on tray and tabs; stroked underline 2px brand, list line 1px, inactive underline transparent; real mouse click and ArrowRight change the tab and panel; focus ring 2px blue; disabled colour; no console errors. (Note: Reka selects on mousedown, so a scripted `.click()` does not select.) **Contrast: 115/218 failing (+1 new failure):** `text.brand-primary` and `border.brand-solid` are dark purple in the dark flowstax themes (≈1.0–1.4:1) — same Figma root cause as the other brand-on-dark failures; the selected stroked tab is therefore hard to see there. **Flutter not run.**
- Not done / next: Accordion (Reka), then Collapsible, Dialog, Combobox, Calendar / Date Picker, Pagination, Stepper, OTP, File Upload, Snackbar, Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-15 — Phase 3: Accordion
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Accordion (Reka)
- Done: spec + meta `accordion`; `packages/css/src/components/accordion.css`; Vue `GAccordion` (v-model string | string[], `multiple`, `collapsible`, `disabled`) + `GAccordionItem` (value, title, disabled; slots icon, avatar, badge, title, default); 6 tests (81 total); Flutter `GrowAccordion` + `GrowAccordionItem` (controlled: `openValues` + `onChanged(Set)`) in `lib/src/widgets/accordion.dart` + test; story `Accordion.stories.ts`; CHANGELOG. No new contrast pairs (text on layer.01 already covered).
- Decisions (flag to designers): Figma `State` body / head / tail = position in the stack → rounded top on the first item and bottom on the last (CSS), not a prop; `Is open` / `Is close` = v-model; `Display Icon`, `Show Avatar`, `Badge` → slots; title 16px semibold, content 14px secondary, chevron inline SVG rotating 180° in 150ms (off with reduced motion), no hover colour, whole header row is the button (all assumptions); Vue `disabled` on the root disables every item.
- Checks: stylelint clean, build OK, vue tests 81/81, typecheck OK. Browser: padding 16, radius 8 only on the outer corners, 1px shared borders, gap 8, title 16/600, chevron 24; clicking item 2 opens it and closes item 1 (single); ArrowDown moves focus with a 2px blue ring; multiple mode keeps two open; icon 24px, avatar and badge render; disabled item dimmed; no console errors. Contrast unchanged (115/218). **Flutter not run.**
- Not done / next: Collapsible (Reka), then Dialog, Combobox, Calendar / Date Picker, Pagination, Stepper, OTP, File Upload, Snackbar, Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: Collapsible
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Collapsible (Reka)
- Done: spec + meta `collapsible`; `packages/css/src/components/collapsible.css`; Vue `GCollapsible` (`v-model:open`, `title`, `disabled`; slots default, preview, title); 4 tests (85 total); Flutter `GrowCollapsible` (controlled: `open` + `onChanged`) in `lib/src/widgets/collapsible.dart` + test; story `Collapsible.stories.ts`; CHANGELOG. No new contrast pairs.
- Decisions (flag to designers): Figma `Collapsible 01–05` booleans = rows you put in the slots (no props); an always-visible `preview` slot added for the "first item always shown" pattern in the Figma / library demo; only the chevron toggles (title not clickable); title 14px semibold; chevron inline SVG 16px turns 180° in 150ms; the toggle is named by the title (`aria-labelledby`); items inside are not styled by the component.
- Checks: stylelint clean, build OK, vue tests 85/85, typecheck OK. Browser: root gap 8, header padding 0/16, title-to-toggle gap 16, item gaps 8, title 14/600, clicking the toggle opens (aria-expanded true, extra items appear, chevron 180°), disabled toggle marked, Tab focus ring 2px blue, no console errors. Contrast unchanged (115/218). **Flutter not run.**
- Not done / next: Dialog (Reka), then Combobox, Calendar / Date Picker, Pagination, Stepper, OTP, File Upload, Snackbar, Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: Dialog
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Dialog (Reka)
- Done: spec + meta `dialog` (Figma "Modal Component" `1168:5595`); `packages/css/src/components/dialog.css`; Vue `GDialog` (`v-model:open`, `title`, `description`, `showClose`, `closeLabel`; slots trigger, default, footer with `{ close }`) using the Icon Button for close; 4 tests (89 total); Flutter `GrowDialog` + `showGrowDialog()` in `lib/src/widgets/dialog.dart` + test; story `Dialog.stories.ts`; CHANGELOG. No new contrast pairs.
- Decisions (flag to designers): Figma has one frame only, so there are no variants or sizes; surface `layer-01`, title 18px semibold, dividers `border-subtle` (taken from the library demo); width is the Figma 674px but shrinks to the screen, body scrolls when tall; close is a ghost neutral 32px icon button with an inline SVG; 150ms fade, no shadow, z-index 1000/1001 (no token); no alert / confirm preset; footer slot gives `close()`.
- Checks: stylelint clean, build OK, vue tests 89/89, typecheck OK. Browser: width 674, radius 12, header 16/16/16/24, body 40/32, footer 16/24, gaps 32/32/12, overlay rgba(0,0,0,.5), title 18/600, role dialog with labelledby and describedby, close button named, focus moves into the dialog, Tab stays inside, Esc closes and focus returns to the trigger, page behind blocked and scroll-locked, tall content scrolls inside a 916px surface in a 948px window, no console errors. Reka sets no `aria-modal` (it hides the page behind instead). Contrast unchanged (115/218). **Flutter not run.**
- Not done / next: Combobox (Reka), then Calendar / Date Picker, Pagination, Stepper, OTP, File Upload, Snackbar, Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: Combobox
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Combobox (Reka)
- Done: spec + meta `combobox` (Figma "Combobox Template" `424:1964`, "Combobox Items" `424:1987`); `packages/css/src/components/combobox.css`; Vue `GCombobox` (v-model string | string[], `options`, `multiple`, `placeholder`, `size`, `invalid`, `disabled`, `v-model:open`, `emptyText`, `toggleLabel`; slots option-leading, option-trailing; reads Form Control context) + exported type `GComboboxOption`; 7 tests (96 total); Flutter `GrowCombobox` + `GrowComboboxOption` (controlled `values` + `onChanged(Set)`, built from `GrowInput` + an `OverlayPortal` list) in `lib/src/widgets/combobox.dart` + test; story `Combobox.stories.ts`; CHANGELOG; two contrast rules added to `tokens/contrast-pairs.json` (text.secondary / primary / brand-primary on layer.01-hover / -active / -selected; icon.brand-primary on layer.01-selected).
- Decisions (flag to designers): Figma shows only the panel, so the field is the existing Input box; Figma `Show Checkbox` = `multiple`; `Has Left Icon` / `Option Icon` / `Has Image` / `Has Badge` = the two slots; `Has Secondary Text` = `description`; item Type states are CSS states; NOT built: `Show Title`, `Has Search Bar`, item `State` Stroked / Plain, item type Error. Assumed: filter = label contains text; panel as wide as the field, 4px below, max 20rem, no shadow (no token), z-index 1000; selected single option has a brand tick; chips in the field when multiple.
- Checks: stylelint clean, build OK, vue tests 96/96, typecheck OK. Browser: input role combobox, label linked, panel width = field, padding 12, radius 8, 1px subtle border, items 12/16 padding, radius 4, 12px item gap, selected item layer-selected with brand text, disabled dimmed; chevron turns when open; typing "ar" leaves only Marketing, ArrowDown + Enter picks it and closes; multiple shows chips, 16px checkboxes, group headings (12px), trailing badge, stays open when picking. Contrast now 118/223 failing (3 new failures: brand-primary text on the hover / active / selected layers, same Figma dark brand colour as before). I removed `text.helper` from the new pairs and used `text.secondary` for option descriptions, because helper text already fails on those layers. **Flutter not run, and it has no arrow-key navigation yet** (in docs/pending.md).
- Not done / next: Calendar / Date Picker (Reka), then Pagination, Stepper, OTP, File Upload, Snackbar, Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: Calendar
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Calendar / Date Picker (Reka)
- Done: spec + meta `calendar` (Figma "Calendar" `1819:6058`, day cell "Date Picker" `1819:6028`); `packages/css/src/components/calendar.css`; Vue `GCalendar` (v-model `YYYY-MM-DD` or `{ start, end }`; `range`, `min`, `max`, `isDateDisabled`, `disabled`, `readonly`, `locale`, `weekStartsOn`, `label`, `showActions` + labels; slot presets; events apply, cancel) + exported types `GDateString`, `GDateRange`; 6 tests (102 total); Flutter `GrowCalendar` + `GrowDateRange` in `lib/src/widgets/calendar.dart` + test; story `Calendar.stories.ts`; CHANGELOG; contrast rule `text.on-color` on `background.brand-primary`.
- **New dependency:** `@internationalized/date` 3.12.4 (exact) in `packages/vue/package.json`, external in the vite build. Reka's Calendar only accepts its date objects and reka-ui already depends on it, so nothing new is downloaded; our API uses plain strings. The user confirmed keeping it.
- Decisions (flag to designers): Figma "Date Picker" is the day cell, not a date field, so only the calendar is built (field with pop-up needs Popover); `Date Range` = `range`; `With Presets` = `presets` slot; Apply / Cancel = `showActions`; surface `layer-01` + `border-subtle`; 6 fixed weeks; short weekday names; range between-days tinted `layer-01-selected`, ends solid brand; NOT built: Holiday, Show Event, Disabled Selection, two-month view (`calendar.range.gap` unused).
- Checks: stylelint clean, build OK, vue tests 102/102, typecheck OK. Browser: 320 wide, padding 20, gap 16, radius 6, days 40×40 radius 8, 6 rows, selected solid brand with white text, today outlined in brand, disabled dimmed, nav buttons 28px and named, accessible name "Calendar, December 2026"; real clicks 15 then 22 give start / end with rounded outer corners and tinted days between; presets and Apply / Cancel render. A happy-dom test cannot do the two-click range (Reka ignores the second synthetic click), so the unit test covers the first click and a full value, and the browser covers the rest. Contrast unchanged (118/223). **Flutter not run, no arrow-key navigation there.**
- Not done / next: Pagination (Reka), then Stepper, OTP, File Upload, Snackbar, Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: Pagination
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Pagination (Reka)
- Done: spec + meta `pagination` (Figma `1808:7816`); `packages/css/src/components/pagination.css`; Vue `GPagination` (`v-model:page`, `total`, `pageSize`, `variant` numbers | entry | load-more, `siblingCount`, `disabled`, `formatSummary`, `hideSummary`, label props; slot page-size; event loadMore) + exported type; 6 tests (108 total); Flutter `GrowPagination` + `GrowPaginationVariant` in `lib/src/widgets/pagination.dart` + test; story `Pagination.stories.ts`; CHANGELOG. No new contrast pairs (reuses Button and text pairs).
- Decisions (flag to designers): Figma `Variant` Page Numbers / Page Entry / Load More = `variant`; `Range Shown`, `Total Results`, `Current Page` are computed; first and last page always shown; arrows outlined neutral 32px, numbers ghost neutral, current toned brand; the page box is a small Input that commits on Enter or blur; load-more summary "Showing 10 of 240". NOT built: items-per-page select (needs Select; slot ready).
- Checks: stylelint clean, build OK, vue tests 108/108, typecheck OK. Browser: root is a `nav` named "pagination"; section padding 12/20, gaps 12 / 8 / 4, buttons 32px, current page toned brand, previous disabled on page 1; clicking page 6 gives `51–60 of 240` and numbers `1 … 5 6 7 … 24`; entry: typing 99 + Enter clamps to 24 and disables next; load more raises the count 10 → 20; no console errors. Contrast unchanged. **Flutter not run; its page box commits on blur only.**
- Not done / next: Stepper (Reka), then OTP, File Upload, Snackbar, Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: Stepper
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Stepper (Reka)
- Done: spec + meta `stepper` (Figma "Stepper-State" `954:97`, "Stepper-Text" `954:90`, "Initial Node" `1101:3453`); `packages/css/src/components/stepper.css`; Vue `GStepper` (v-model number, `shape`, `indicator`, `linear`) + `GStepperItem` (step, title, description, disabled; slots icon, title, description) + exported types; internal injection key `stepperKey` (not exported); 5 tests (113 total); Flutter `GrowStepper` + `GrowStep` + enums in `lib/src/widgets/stepper.dart` + test; story `Stepper.stories.ts`; CHANGELOG. No new contrast pairs.
- Decisions (flag to designers): `State` Completed / Active / Muted is derived from the current step; `Type` Circled / Squared = `shape`; `Model` Numbers / Icon / Blank = `indicator` number / icon / dot; `Initial Node` needs no special case. NOT built: FlowStax model, `Stepper-Text` Size sm / md / Hug and States 4–6, vertical layout. Assumed: whole step is the button; title 14 medium, description 12 secondary; connector 2px, brand after a completed step, min 40px; indicator aligned to the top of the text.
- Checks: stylelint clean, build OK, vue tests 113/113, typecheck OK. Browser: indicators 24px, radius 10 (circled) / 4 (squared), completed solid brand with a check, active brand outline, muted grey outline; connector lines align with the indicator centre and turn brand after completed steps; real click on the next step moves it on (earlier ones complete); Tab focus ring 2px blue; icon model shows the icon slot for non-completed steps; no console errors. I fixed two layout bugs found there (default heading margins pushing the title down; centre vs top alignment). A happy-dom click does not trigger Reka's step change, so no unit test for clicking. Contrast unchanged (118/223). **Flutter not run.**
- Not done / next: OTP (Reka PinInput), then File Upload, Snackbar, Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: OTP
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: OTP (Reka PinInput)
- Done: spec + meta `otp` (Figma "OTP Size" `3705:7929`); `packages/css/src/components/otp.css`; Vue `GOtp` (v-model string, `length`, `type` numeric | text, `mask`, `size`, `invalid`, `disabled`, `label`, `description`, `ariaLabel`, `cellLabel`; event complete; reads Form Control `invalid`); 4 tests (117 total); Flutter `GrowOtp` in `lib/src/widgets/otp.dart` (one hidden `EditableText` behind drawn boxes so paste, autofill and backspace work) + test; story `Otp.stories.ts`; CHANGELOG. No new contrast pairs (same as Input).
- Decisions (flag to designers): Figma has only the size frame, so: boxes are the Input box made square (width = Input height), default length 6 (the library demo shows 4), font 20px for l and xl, label 14 medium, description 12 secondary, 24px section gap between the label block and the boxes, no dash between groups.
- Checks: stylelint clean, build OK, vue tests 117/117, typecheck OK. Browser: l boxes 48×48, radius 8, gap 8, label-to-boxes gap 24, centred 20px text, typing "48a1" keeps "481" (letter ignored) and moves focus on, Backspace removes the last character, focused box has the blue 2px ring, `autocomplete="one-time-code"` and numeric inputmode, mask gives password inputs, invalid gets the error colours and `aria-invalid`, disabled is dimmed, no console errors. Contrast unchanged (118/223). **Flutter not run.**
- Not done / next: File Upload (scratch), then Snackbar, Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: File Upload
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: File Upload (scratch)
- Done: spec + meta `file-upload` (Figma "File upload / Prompt" `194:1757`, "Upload State" `194:1768`); `packages/css/src/components/file-upload.css`; Vue `GFileUpload` (files, accept, multiple, maxSize, disabled, title, description, removeLabel, formatSize; slot icon; events select, reject, remove) + helpers `matchesAccept`, `formatBytes`; types `GUploadFile`, `GFileRejection`, `GFileRejectReason`; 7 tests (124 total); Flutter `GrowFileUpload` + `GrowUploadFile` + `growFormatBytes` in `lib/src/widgets/file_upload.dart` + test; story `FileUpload.stories.ts`; CHANGELOG. New contrast pairs in `tokens/contrast-pairs.json`: icon.brand-primary on icon.brand-primary-bg, icon.error on layer.error-toned, text.primary / secondary on layer.01-hover and -selected.
- Decisions (flag to designers): zone is a label around a visually hidden file input (real focusable control). Figma `Rest` vs `Rest - Dotted`: only dashed built. Assumed: drag-over look (solid brand border, selected background), row border 1px subtle with 12px padding, error row red border and `text.error` message. The component only selects and checks files; the app uploads. Flutter: no picker or desktop drop (would need a package); `onBrowse` callback instead. Not built: progress / uploading state, previews.
- Checks: stylelint clean, build OK, vue tests 124/124, typecheck OK. Browser: zone 388 wide, dashed 1px, radius 6, padding 16, icon 40; rows 12 apart, list 24 below the zone; file icon box 32 / radius 24; error row red border, red message and icon box; disabled zone grey, not-allowed, input disabled; Tab focus ring 2px blue on the zone; no console errors. Real drag and file picking not tried in the browser (covered by unit tests). Contrast: 118/223 failing as before (new pairs not among the failures). **Flutter not run.**
- Not done / next: Snackbar (Reka Toast), then Inline Message, Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: Snackbar
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Snackbar (Reka Toast)
- Done: spec + meta `snackbar` (Figma `1099:1911`); `packages/css/src/components/snackbar.css`; Vue `GSnackbar` (v-model:open, intent, variant, title, description, duration, actionLabel, secondaryActionLabel, closable, closeLabel, politeness; slots icon, default; events action, secondaryAction) + `GSnackbarProvider` (position, duration, label); types exported; 5 tests (129 total); Flutter `GrowSnackbar` + `showGrowSnackbar()` in `lib/src/widgets/snackbar.dart` + test; story `Snackbar.stories.ts`; CHANGELOG. Contrast pairs added to `tokens/contrast-pairs.json`: text.primary / secondary and icon.* on support.*-background, text.on-color on chip.solid.*.
- Decisions (flag to designers): Figma `State` Alert = `intent` warning (as Badge); `Style` = `variant` toned / solid / loader / side-stroke / solid-icon. Actions are plain text buttons in the text colour (readable on every fill); 4px side-stroke bar; solid-icon circle 16px glyph + 4px padding; no shadow (no elevation token); 5s default; errors assertive; viewport 16px from the edge. Not built: queue limits, `toast()` helper, progress snackbar. Reka's viewport label is on `ToastViewport`, not the provider (provider passes it down). Duration 0 stops the loader animation.
- Checks: stylelint clean, build OK, vue tests 129/129, typecheck OK. Browser: all 20 intent × variant combinations render with the right fills, borders and icon colours; solid text white; side bar 4px; loader bar 6px and draining over 5s; region named "Notifications (F8)"; toast announced as an alert; Undo fires `action` and closes; auto-dismisses after 5s; no console errors. Contrast: 118/223 failing as before (solid warning, white on amber, is a known Figma failure). **Flutter not run.**
- Not done / next: Inline Message (scratch), then Breadcrumb.
- Commit: not committed

## 2026-12-17 — Phase 3: Inline Message
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Inline Message (scratch)
- Done: spec + meta `inline-message` (Figma "Inline Validation Message" `1701:1123`); `packages/css/src/components/inline-message.css`; Vue `GInlineMessage` (intent, size, title, description, role; slots icon, default) + types; 4 tests (133 total); Flutter `GrowInlineMessage` (reuses the snackbar glyph painter) + test; story `InlineMessage.stories.ts`; CHANGELOG. No new contrast pairs (existing text / icon pairs).
- Decisions (flag to designers): Figma `State` = `intent`. Assumed: font sizes s 12 / m 14 / l 16 (description 12 / 12 / 14), medium-weight title, text centred on the icon box, role alert for errors and status otherwise, no background or border.
- Checks: stylelint clean, build OK, vue tests 133/133, typecheck OK. Browser: icon boxes 16 / 20 / 28, icons 14 / 16 / 20, gap 8, colours follow intent (text and icon tokens), no console errors. Contrast 118/223 as before. **Flutter not run.**
- Not done / next: Breadcrumb (scratch), the last Phase 3 item.
- Commit: not committed

## 2026-12-17 — Phase 3: Breadcrumb (Phase 3 complete)
- Who / model: Claude Sonnet 5.5
- Task: Phase 3: Breadcrumb (scratch; menu on Reka DropdownMenu)
- Done: spec + meta `breadcrumb` (Figma "Breadcrumb Base" `668:3952`, "Options" `1550:20531`); `packages/css/src/components/breadcrumb.css`; Vue `GBreadcrumb` (items, maxItems, label, moreLabel; slot item) + type `GBreadcrumbItem`; 5 tests (138 total); Flutter `GrowBreadcrumb` + `GrowBreadcrumbItem` (onTap instead of href) + test; story `Breadcrumb.stories.ts`; CHANGELOG. New contrast pairs: link.secondary (+ hover) on surfaces, icon.secondary on layer.01-hover.
- Decisions (flag to designers): only size sm exists, so no size prop; chevron separator and 14px font assumed; folding keeps the first item and the last `maxItems - 2`; menu 1px subtle border, radius md. NOT built: Figma `Dropdown` type (sibling-page menu on an item). DropdownMenu is used without a new dependency (same Reka package).
- Checks: stylelint clean, build OK, vue tests 138/138, typecheck OK. Browser: nav named "Breadcrumb", current page medium weight with aria-current, ellipsis 24px, separator 16px, gap 8, menu lists the folded pages with 12/16 padding and radius 6, Esc closes and returns focus to the button, no console errors. Contrast: 118/223 failing as before; the new link.secondary pairs pass. **Flutter not run.**
- Not done / next: Phase 4 (Table with TanStack, Side Nav, Top Nav).
- Commit: not committed

## 2026-12-17 — Phase 4: Table
- Who / model: Claude Sonnet 5.5
- Task: Phase 4: Table (TanStack Table). The plan asked to review the Figma components first: asked the user scope, dependency and the meaning of row Type Actions. Answers: core table; add the dependency pinned; Actions = trailing actions cell.
- Done: `@tanstack/vue-table` 9.3.1 added exactly to `packages/vue` (dependency + vite external; it brought `@tanstack/table-core` 9.3.1); spec + meta `table` (Figma "Table Header" `876:2313`, "Table Items" `876:1447`); `packages/css/src/components/table.css`; Vue `GTable` (generic over the row; data, columns, rowId, selectable, v-model:selection (ids), v-model:sorting, stroked, clickable, label + label props; slots `cell-<key>`, `header-<key>`; event rowClick) using `useTable` with rowSortingFeature + rowSelectionFeature and controlled state; types `GTableColumn`, `GTableSort`; 5 tests (143 total); Flutter `GrowTable<T>` + `GrowTableColumn` + `GrowTableSort` (own sorting, no TanStack) + test; story `Table.stories.ts`; CHANGELOG. New contrast pairs: text.primary / secondary on layer.02 and layer.01-active; icon.primary / secondary on layer.02 and layer.01-selected.
- Decisions (flag to designers): see `docs/pending.md` Table follow-ups. TanStack v9 uses `tableFeatures` (we register sorting and selection only); sorting is one column at a time and cycles asc, desc, none; selection is by row id. Header background layer.02 and the sort glyphs are assumed. Not built: see scope in the spec. Note: layer.01-selected equals border.subtle in the light theme, so row lines disappear in selected rows.
- Checks: stylelint clean, build OK, vue tests 143/143, typecheck OK. Browser: sorting by Age reorders and sets aria-sort ascending, select-all selects every row and updates the v-model, header 12/16 padding on layer.02 with a 1px line, rows 60px with 12/16 padding and 1px lines, `stroked: false` removes lines, clickable rows take focus with a 2px ring, no console errors. Contrast 118/223 as before. **Flutter not run.**
- Not done / next: Side Nav, Top Nav (review Figma with the user first).
- Commit: not committed

## 2026-12-17 — Phase 4: Side Nav
- Who / model: Claude Sonnet 5.5
- Task: Phase 4: Side Nav. Plan said to review the Figma components with the user first: asked looks and scope. Answers: one `variant` prop for all three looks; core plus collapse (no mobile drawer).
- Done: spec + meta `side-nav` (Figma "Side Menu" `345:1953`, "Submenu" `144:377`, "Menu Heading" `1773:4568`, "Menu Separator" `144:545`, "Sidebar Icons" `1766:1616`); `packages/css/src/components/side-nav.css`; Vue `GSideNav` (variant, v-model:collapsed, collapsible, label, collapse / expand labels; slots default, header, footer), `GSideNavItem` (label, href, selected, disabled, tag, shortcut, v-model:open; slots icon, default = sub-items; Reka Collapsible + GTooltip when collapsed), `GSideNavSubItem`, `GSideNavHeading` (block), `GSideNavSeparator`; internal `sideNavKey` not exported; type `GSideNavVariant`; 7 tests (150 total); Flutter `GrowSideNav(entries: [...])` with `GrowSideNavItem`, `GrowSideNavSubItem`, `GrowSideNavHeading`, `GrowSideNavSeparator` + test; story `SideNav.stories.ts`; CHANGELOG. No new contrast pairs.
- Decisions (flag to designers): see `docs/pending.md` Side Nav follow-ups. Clicking an item with a sub-menu in the collapsed rail expands the sidebar and opens it. Fixed during the browser check: closed sub-menu left a stub line (padding and guide line) so closed content is `display: none`; nav is `flex: none` so it keeps 220px.
- Checks: stylelint clean, build OK, vue tests 150/150, typecheck OK. Browser: width 220 (60 collapsed), item padding 8, radius 8 (sharp: 0, 12/8 padding, 2px brand edge bar), selected tinted block with brand text, disabled item has no href and `aria-disabled`, sub-menu opens with aria-expanded, collapse hides labels and keeps each item's name, toggle renamed "Expand sidebar", no console errors. Contrast 118/223 as before. **Flutter not run.**
- Not done / next: Top Nav (review Figma with the user first), then Phase 5.
- Commit: not committed

## 2026-12-17 — Phase 4: Top Nav (Phase 4 complete)
- Who / model: Claude Sonnet 5.5
- Task: Phase 4: Top Nav. Reviewed the Figma components with the user first: asked structure, user options and bell. Answers: slots plus two parts; chevron + menu slot; bell is a button with a dot and no panel.
- Done: spec + meta `top-nav` (Figma `3391:27780`, "Notification" `950:7783`, "User Details" `950:51`); `packages/css/src/components/top-nav.css`; Vue `GTopNav` (slots start, search, default, actions), `GTopNavNotification` (active, label, activeLabel), `GTopNavUser` (name, detail, avatarSrc, initials, display; slot menu; Reka DropdownMenu), `GTopNavMenuItem` (label, href, disabled; event select); type `GTopNavUserDisplay`; 7 tests (157 total); Flutter `GrowTopNav`, `GrowTopNavNotification`, `GrowTopNavUser` (+ `GrowTopNavMenuItem`, reuses the breadcrumb menu row and side-nav chevron painter) + test; story `TopNav.stories.ts`; CHANGELOG. No new contrast pairs.
- Decisions (flag to designers): see `docs/pending.md` Top Nav follow-ups.
- Checks: stylelint clean, build OK, vue tests 157/157, typecheck OK. Browser: bar 80px with 12/32 padding and a 1px line, bell 48px (12 padding, 24 icon, radius 8) with a red dot when active and the name "Notifications, new", avatar 48px, user gap 12, menu opens right-aligned with the three items and aria-expanded, no console errors. Contrast 118/223 as before. **Flutter not run.**
- Not done / next: Phase 5 (React on Radix, AI layer `ai/components.json`, Figma Code Connect). Open items in `docs/pending.md`.
- Commit: not committed

## 2026-12-17 — Phase 5.0.3 + 5.1: spec check and AI layer
- Who / model: Claude Sonnet 5.5
- Task: validate every `meta.json`, then generate the AI manifest. Flutter is on hold (user decision): Vue is the reference.
- Done: `scripts/lib/validate-schema.mjs` (tiny schema checker, no dependency); `scripts/check-specs.mjs` (`npm run specs:check`: schema, slug = folder, spec.md exists); schema extended (prop `type` free-form string, names with spaces, `behaviour.notes`, `subcomponents`, `provider`); 4 metas fixed (breadcrumb, side-nav, table, top-nav: long `behaviour.source` text moved to `notes`); `scripts/build-ai-manifest.mjs` → `ai/components.json` (33 components) + `ai/tokens.json` (193 colour, 138 scale tokens, semantic only) with `--check` mode; `ai/README.md`; scripts `ai`, `ai:check`, `test:scripts`; CI runs `ai:check` and `test:scripts`; AGENTS.md updated; 5 node tests (`scripts/specs-and-ai.test.mjs`).
- Note: there are 33 specs, not 34 (the earlier count included `_template`); docs/phase-5.md corrected.
- Checks: specs:check 33/0 problems; node tests 5/5; ai:check exit 0. Vue and CSS untouched.
- Next: 5.0.2 commit Phases 0–4 (user's call), then 5.2 React (setup, parity script, waves). Open questions in `docs/phase-5.md` (Combobox/Calendar library, Figma plan, commit strategy).
- Commit: not committed

## 2026-12-17 — Phase 5.0.1: Flutter run for the first time
- Who / model: Claude Sonnet 5.5
- Task: user lifted the Flutter hold and approved installing Flutter. Cloned the stable SDK (shallow) to `D:\tools\flutter` (outside the repo; Flutter 3.50.3, Dart 3.14.3). Not on PATH permanently: use `D:\tools\flutter\bin`.
- First `flutter analyze`: 51 issues, 36 real errors. Fixed:
  - 30+ places read brand colours from `theme` instead of `brand` (`textBrandPrimary`, `backgroundBrandPrimary`, `borderBrandSolid`, `iconBrandPrimary(Bg)`, `buttonSolid*`): now `context.grow.brand.*` (selection helper takes a `GrowBrandColors`).
  - Table: select-all used a cascade inside a ternary (syntax error): now `selected.difference(allIds)`.
  - Pagination: `pages.gap` was nullable.
  - Inline Message: negative padding for the smallest size: clamped at 0.
  - Calendar: 7 days of 40px did not fit the 278px inner width (320 − padding − border); cells are now equal-width columns.
  - Tabs: tapping a tab did not focus it, so arrow keys did nothing after a click: tap now focuses the tab.
  - Side Nav: collapsed width forgot the 1px edge, so the icon shrank to 19px (same bug in CSS: fixed there too, collapsed width is now 61px with a 36px item); the width animation overflowed mid-way, so Flutter collapses instantly.
  - Tests: `SemanticsFlag` → `flagsCollection`, Tab traversal via `FocusScope.nextFocus`, Combobox duplicate text finder, Separator test layout; lint infos fixed with `dart fix`.
- Checks: `flutter analyze` no issues; `flutter test` 100/100; Vue tests 157/157; CSS build and lint clean. Generated token files untouched.
- Not done: visual check of Flutter (emulator or gallery app); earlier "Flutter not run" lines in this log and the plan are now outdated.
- Next: 5.0.2 commit (Flutter is no longer a CI risk), then 5.2 React.
- Commit: not committed

## 2026-12-17 — Flutter visual verification
- Who / model: Claude Sonnet 5.5
- Task: user asked to verify Flutter once installed (PR and React postponed). Flutter doctor: Chrome OK; Android SDK and Visual Studio not complete, so the check runs on Flutter web.
- Done: new `apps/flutter-gallery` (web only; depends on `packages/flutter` by path; one page with button, badge, avatar, cards, fields, selection controls, tabs, accordion, inline message, snackbar, stepper, pagination, breadcrumb, calendar, combobox, OTP, file upload, table, tooltip, separator, side nav, top nav; light/dark switch). Built with `flutter build web` and viewed in the browser pane.
- Found and fixed: **Button stretched to the full row width** inside a Wrap or any loose parent (`Container(alignment: center)` expands); now it hugs its content. Gallery bug fixed too (no Overlay: `WidgetsApp` needs `home:`, a `builder` that ignores `child` removes the Navigator).
- Looked right: all sections render, user menu opens under the button, side nav collapses to the rail, dark mode switches.
- Known, not Flutter bugs: brand text/icon colours are the same dark purple in dark themes (Figma values, already in `docs/figma-fix-list.md`), so "outlined brand" and "ghost brand" are hard to read in dark mode.
- Not checked: phone or emulator, keyboard focus rings by hand, tooltip hover, Snackbar overlay (`showGrowSnackbar`), Dialog.
- Checks: `flutter analyze` no issues; `flutter test` 100/100.
- Commit: not committed
