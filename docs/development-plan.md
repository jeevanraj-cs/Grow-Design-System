# Grow Design System — development plan

Last updated: 2026-12-15 · Phases 0 and 1 done · Phase 2 core components 2.1–2.18 done · Phase 3: Tabs, Accordion, Collapsible, Dialog, Combobox, Calendar, Pagination, Stepper, OTP, File Upload, Snackbar, Inline Message, Breadcrumb done (Phase 3 complete), Phase 4: Table, Side Nav, Top Nav done (Phase 4 complete) · **next: Phase 5 (React, AI layer, Code Connect)**

This plan is written so that any developer or AI model (the default coding model is **Claude Sonnet 5.5, medium effort**) can continue the work **without guessing**. When this plan, `AGENTS.md` and the ADRs agree, follow them exactly. When something is not covered, **stop and ask the user** (see §12) instead of inventing.

---

## 0. How to work in this repo (read first, every session)

**Start of every session**
1. Read `AGENTS.md`, this file, and the **last 3 entries** of `docs/session-log.md`.
2. Run `git status` and `git log --oneline -5`. If there are uncommitted changes you did not make, ask the user before touching them.
3. Pick the **first unchecked task** in §9 (or the task the user names). Do one task per session unless the user asks for more.

**During the session**
- Work in the order the task's checklist gives. Do not skip the spec step (§6.1).
- Run the checks in §8 before saying a task is done.
- Never edit generated files (§3). If a generated value looks wrong, the fix is in Figma or in the generator script, not in the output.

**End of every session**
1. Append an entry to `docs/session-log.md` (format at the top of that file). This is required, even if the session only investigated something.
2. Tick the task in §9 (`- [x]`) and add the date.
3. If the change is visible to people who *use* Grow DS (new component, new token, changed prop, fix), add a line under **Unreleased** in `CHANGELOG.md`.
4. Commit only when the user asks. Branch first if on `main`: `git switch -c phase-2/<task-slug>`.

---

## 1. Product context

- Company: Grow / CodeStax. Products: **FlowStax, FinStax, LaunchPad, HelpStax** (token names: `flowstax`, `finstax`, `launch-pad`, `helpstax`).
- Users of this repo: product developers (Vue first, Flutter first, React later) and AI coding tools.
- Figma files:
  - **Grow - Colors** `Ac4uTR9mVTNJbGwlBL6qVe` — primitive and product palettes.
  - **Grow - DS** `vXvACXdIkny3pptMBxRP4D` — semantic tokens (Brand Tokens, Theme Tokens, Spacing, Typography) and all components.
- Repo: https://github.com/jeevanraj-cs/Grow-Design-System (remote `origin`, branch `main`).

## 2. Decisions (locked — do not reopen without the user)

| Topic | Decision | Record |
|---|---|---|
| Source of truth | Figma variables and components → generated JSON in `tokens/` | ADR 0001 |
| Colours | Grow's own system. **No Tailwind palette, no Tailwind dependency** in packages | ADR 0002 |
| Hover / active | IBM Carbon half-step rule, **generated**, never hand-picked | ADR 0003 |
| Accessibility | **WCAG 2.2 AA**: 4.5:1 text, 3:1 large text / UI / focus ring | ADR 0004 |
| Vue behaviour | **Reka UI** (headless) for interactive components; simple ones from scratch | ADR 0005 |
| Dependencies | Pinned exactly, wrapped, never re-exported | ADR 0006 |
| Theming | Runtime attributes `data-g-product` / `data-g-theme` (web), `GrowTheme` (Flutter) | ADR 0007 |
| Tooling | Vue 3 + Vite library, pnpm workspaces, GitHub Packages `@grow`, Flutter mobile + web, Storybook, Vitest, Playwright, Changesets | ADR 0008 |
| Token build | Own dependency-free script (`scripts/build-tokens.mjs`), not Style Dictionary | ADR 0009 |
| Component spacing | Padding, gap, radius, sizes come from Figma as **component tokens** | §4 |

**Open questions and the default to use until the user answers** (do not block on these):

| Question | Use this default |
|---|---|
| Nuxt / SSR? | Plain Vue 3 + Vite library. Avoid `window`/`document` at import time so it also works in Nuxt. |
| Tailwind for layout in apps? | Not our concern. Packages ship no utilities. |
| Icon set? | **Not decided.** Components take icons as **slots** (Vue) / `Widget` params (Flutter). Do not add an icon dependency. `@grow/icons` stays empty. |
| Registry | GitHub Packages, scope `@grow`. Do not publish without the user. |
| Flutter SDK | Dart `>=3.5.0`, Flutter `>=3.24.0` (already in `pubspec.yaml`). |
| Figma Enterprise API? | No. Export with the plugin in `tools/figma-token-export/`. |

## 3. Repository map

```
tokens/                     GENERATED (except contrast-pairs.json) — never edit
  primitives/ brand/ foundation/ semantic/brand/ semantic/theme/
  component/<slug>.json     component layout tokens (padding, gap, radius, sizes)
  figma-export/*.raw.json   raw Figma exports (input to the generators)
  contrast-pairs.json       HAND-WRITTEN list of colour pairs that must pass AA
scripts/                    generators and checks (Node, no dependencies)
  figma-colors-to-dtcg.mjs  figma-ds-to-dtcg.mjs  generate-hover.mjs
  component-map.mjs         which Figma layer feeds which component token (edit when adding tokens)
  figma-components-to-dtcg.mjs  build-tokens.mjs  check-contrast.mjs  serve.mjs
tools/figma-token-export/   Figma plugin: "variables" and "components" exports
packages/
  tokens/   @grow/tokens   dist/ GENERATED: css/grow.css, js/index.js(.d.ts), json/tokens.json
  css/      @grow/css      component CSS (Phase 2: create src/components/*.css)
  vue/      @grow/vue      Vue 3 components (Phase 2)
  icons/    @grow/icons    empty until the icon set is decided
  react/    @grow/react    Phase 5
  flutter/  grow_ui        lib/src/tokens/grow_tokens.g.dart GENERATED; lib/src/theme/grow_theme.dart hand-written
apps/
  library/                  component library (no build step) — `npm run preview`
  docs/                     Storybook (Phase 2)
specs/
  index.json, <slug>/figma.json   GENERATED from Figma
  <slug>/spec.md, meta.json       HAND-WRITTEN before code (template in specs/_template)
  meta.schema.json                JSON schema for meta.json
reports/                    GENERATED: contrast-report.md, component-spacing-audit.md
docs/                       this plan, ADRs, figma-fix-list.md, session-log.md
  guide/                    user-facing docs shown in the library: introduction, about, quickstart, rules, color, theming
CHANGELOG.md                user-facing changes (Keep a Changelog); LICENSE.md proprietary licence + third-party list
```

The library renders `docs/guide/*.md`, `CHANGELOG.md` and `LICENSE.md` directly (Markdown: headings, lists, tables, code blocks, links). Edit the Markdown, not `library.js`, to change those pages. When a dependency or font is added, add it to the table in `LICENSE.md`.

Generated files (never edit by hand): `tokens/**/*.json` except `contrast-pairs.json`, `packages/tokens/dist/**`, `packages/flutter/lib/src/tokens/**`, `specs/index.json`, `specs/*/figma.json`, `reports/**`.

## 4. Tokens — what exists and how to use them

Commands: `npm run tokens` = import → build → contrast check. `npm run preview` = build + library on http://localhost:4173.

| Layer | Example CSS | Example Flutter | Use for |
|---|---|---|---|
| Theme (per light/dark mode) | `var(--g-text-primary)`, `var(--g-layer-01-hover)` | `context.grow.theme.textPrimary` | neutral and status colours |
| Brand (per product) | `var(--g-background-brand-primary)` | `context.grow.brand.backgroundBrandPrimary` | brand colours, fonts |
| Foundation | `var(--g-padding-p-4)`, `var(--g-gap-2)`, `var(--g-radius-md)`, `var(--g-font-size-14)` | `GrowPadding.p4`, `GrowRadius.md` | anything not covered by a component token |
| **Component** | `var(--g-button-size-40-padding-x)` | `GrowButtonTokens.size40.paddingX` | the layout of that component — **always prefer these** |

Naming rules: a path's trailing `default` is dropped (`background.default` → `--g-background`); dots become dashes; Dart names are camelCase. The library lists every name per component with a copy button.

**Component tokens** come from Grow - DS (`scripts/component-map.mjs` says which layer feeds which token). Values that Figma has wrong are corrected in the token and listed in `reports/component-spacing-audit.md`. Use the token anyway; Figma will be fixed to match.

**Colour tokens for components** (theme tokens; names are the CSS names without `--g-`):

| Need | Token |
|---|---|
| Button solid, `intent=brand` | `button-solid-primary-{default,hover,active}`, text `text-on-color` |
| Button toned, `intent=brand` | `button-toned-primary-{default,hover,active}`, text `text-brand-primary` |
| Button solid/toned, other intents | `button-{solid,toned}-{error-danger,alert-alert,success-success,info-info,neutral-neutral}-{default,hover,active}`; solid text `text-on-color`, toned text `text-primary` |
| Button outlined | bg `layer-01` / `layer-01-hover` / `layer-01-active`, border `border-strong`, text `text-primary` (`text-brand-primary` for brand) |
| Button ghost | bg `transparent` / `layer-01-hover` / `layer-01-active`, text as outlined |
| Button disabled | bg `button-neutral-disabled` (solid brand: `button-solid-brand-disabled`), text `text-disabled` |
| Badge / chip | `chip-{solid,toned}[-{error,alert,success,info,neutral}]-bg-{default,hover,active}`, toned border `chip-toned-*-border` |
| Focus ring | `focus-blue` (2px, offset 2px) |
| Inputs | bg `field-01` / `field-01-hover`, border `border-strong`, focus `field-focused-blue`, error `field-error`, text `text-primary`, placeholder `text-placeholder`, label `text-label`, helper `text-helper` |
| Surfaces | `layer-01/02/03`, borders `border-subtle`, overlay `background-overlay` |
| Status | `support-{error,alert,success,info}` + `-background` / `-border`, text `text-{error,alert,success,info}`, icons `icon-{error,…}` |

Intent → token key: `brand→primary`, `danger→error-danger`, `warning→alert-alert`, `success→success-success`, `info→info-info`, `neutral→neutral-neutral`.

**Known token problems (Figma side, see `docs/figma-fix-list.md`) — do not work around them in tokens:**
- `npm run tokens:check` currently **exits 1** (104/172 pairs fail) because of Figma colour values. This is expected. Rule: **pairs you add must pass**; existing failures are tracked in the fix list.
- Brand tokens have no dark-mode values, so toned brand surfaces stay light in dark themes. Components still use the semantic tokens; the result will be fixed in Figma.

## 5. Component API rules (all platforms)

These rules turn the Figma properties in `specs/<slug>/figma.json` into the API. Apply them **mechanically**; record every decision in `spec.md`.

| Figma property | API | Example |
|---|---|---|
| `Size` (variant) | `size`, values as in Figma, lower-case | `size="40"`, `size="m"` |
| `Style` (variant) | `variant` (`style` is reserved in Vue/HTML) | `variant="toned"` |
| `Type` meaning colour/status | `intent` | `intent="danger"` |
| `Type` meaning something else (e.g. checkbox/radio/switch, Model) | a separate component, or a prop named after its meaning; decide in the spec and ask if unsure | — |
| `Shape` | `shape` | `shape="rounded"` |
| `State` / `Button State` values `default, hover, active, focus, pressed` | **not props** — interaction states (CSS pseudo-classes / Reka `data-state`) | — |
| State values `disabled`, `loading`, `selected`, `error`, `open` | boolean props `disabled`, `loading`, `selected`, `invalid`, `open` | `<GButton loading>` |
| `TEXT` property (label, title) | Vue: default slot or a named string prop when there are several; Flutter: `label` / `title` (`String`) | `<GButton>Save</GButton>` |
| `BOOLEAN` "Show X" / "Has X" | no prop — the slot/param being present shows the part | `#icon-left` present → icon shown |
| `INSTANCE_SWAP` icon | Vue slot `#icon`, `#icon-left`, `#icon-right`; Flutter `Widget? icon`, `iconLeft`, `iconRight` | |
| `SLOT` | Vue slot; Flutter `Widget child` / `List<Widget> children` | |

Value formatting: lower-case, spaces → `-` (`Fully Rounded` → `fully-rounded`). Numeric values stay strings in Vue (`size="40"`); Flutter enums prefix them: `GrowButtonSize.s40`; other values become camelCase enum members (`GrowButtonVariant.toned`).

Naming per platform:

| | Vue | Flutter | React (Phase 5) | CSS |
|---|---|---|---|---|
| Component | `GButton` (file `GButton.vue`) | `GrowButton` | `Button` | `.g-button` |
| Enum prop | `size="40"` | `size: GrowButtonSize.s40` (enum `GrowButtonSize`) | `size="40"` | `.g-button--size-40` |
| Variant | `variant="toned"` | `GrowButtonVariant.toned` | same as Vue | `.g-button--toned` |
| Intent | `intent="danger"` | `GrowButtonIntent.danger` | | `.g-button--danger` |
| Boolean | `disabled` | `onPressed: null` = disabled, plus `loading: true` | | `:disabled`, `[data-loading]` |
| Two-way value | `v-model` | `value` + `onChanged` | `value` + `onChange` | — |
| Events | `@click`, `@update:modelValue` | `onPressed`, `onChanged` | `onClick` | — |

The library's copy-code buttons already generate snippets with these rules (`apps/library/library.js`, `vueSnippet` / `flutterSnippet`). If you change a rule here, change it there in the same commit.

## 6. Component recipe (do these steps in order for every component)

### 6.1 Spec (no code before this is done)
1. `cp -r specs/_template/* specs/<slug>/` (keep the generated `figma.json`).
2. Fill `spec.md`: purpose, anatomy (Figma layer names), props table using §5, states, tokens table (layout from `tokens/component/<slug>.json`, colours from §4), accessibility, do/don't, examples.
3. Fill `meta.json` to match `specs/meta.schema.json`. `figma.node` = the main set id from `figma.json`.
4. Add new text/background or icon/background colour pairs to `tokens/contrast-pairs.json`; run `npm run tokens:check` and confirm **your** pairs pass (search the report for them).
5. Status `draft` → ask the user to review **only if** a mapping in §5 was ambiguous; otherwise set `ready`.

### 6.2 CSS — `packages/css/src/components/<slug>.css`
- BEM: block `.g-<slug>`, modifiers `.g-<slug>--<value>`, elements `.g-<slug>__<part>`.
- Only `var(--g-…)` values. Layout from component tokens, colours from §4. No hex, rgb, raw px (exceptions: `0`, `1px` hairlines only if no token, `100%`).
- States through `:hover`, `:active`, `:focus-visible`, `:disabled`, `[aria-…]`, `[data-state=…]`, never through Reka internals.
- Respect `prefers-reduced-motion`.

```css
/* Pattern — button */
.g-button { display: inline-flex; align-items: center; justify-content: center;
  gap: var(--g-button-size-40-gap); height: var(--g-button-size-40-height);
  padding-inline: var(--g-button-size-40-padding-x); border-radius: var(--g-button-size-40-radius);
  font-family: var(--g-font-family-primary); font-weight: var(--g-font-weight-medium);
  background: var(--_bg); color: var(--_fg); border: var(--g-button-outlined-border-width) solid var(--_bd, transparent); }
.g-button--size-28 { height: var(--g-button-size-28-height); padding-inline: var(--g-button-size-28-padding-x); /* … */ }
.g-button--solid.g-button--brand { --_bg: var(--g-button-solid-primary-default); --_fg: var(--g-text-on-color); }
.g-button--solid.g-button--brand:hover { --_bg: var(--g-button-solid-primary-hover); }
.g-button:focus-visible { outline: 2px solid var(--g-focus-blue); outline-offset: 2px; }
```

### 6.3 Vue — `packages/vue/src/components/<Name>/G<Name>.vue` + `index.ts`
- `<script setup lang="ts">`, props typed from `meta.json`, `withDefaults`.
- Simple components: native element (`<button>`, `<span>`). Interactive ones: wrap the Reka UI primitive named in the spec. **Never** export Reka components, props or types.
- Classes only from `@grow/css`. No `<style>` blocks with colour/size values.
- Export from `packages/vue/src/index.ts`.

### 6.4 Flutter — `packages/flutter/lib/src/widgets/<slug>.dart`
- `class GrowButton extends StatelessWidget/StatefulWidget`, enums `GrowButtonSize` etc. in the same file.
- Layout from `Grow<Name>Tokens.<group>` (generated), colours from `context.grow.theme` / `context.grow.brand`.
- Interaction with `FocusableActionDetector` / `WidgetStateProperty`; no Material widgets for visuals (Material `Icon` as a child is fine).
- Export from `packages/flutter/lib/grow_ui.dart`.

### 6.5 Docs and tests
- Storybook story `apps/docs/stories/<Name>.stories.ts`: every prop value, with product/theme toolbar.
- Vitest + Vue Test Utils: renders, props → classes, events, disabled, keyboard for interactive ones.
- axe check in Storybook test runner (0 violations).
- Flutter: widget test + golden for light-warm and dark-warm.
- Library: if the component has no live preview yet in `apps/library/library.js` (`demos`), add one and tag examples with `P(slug, props, text)` so copy-code works.

### 6.6 Definition of done (all must be true)
- [ ] spec.md + meta.json `ready`, props follow §5
- [ ] CSS uses only `var(--g-…)`; `grep -nE "#[0-9a-fA-F]{3,8}|rgb\(|[0-9]+px" packages/css/src/components/<slug>.css` returns nothing (except allowed `0`/`1px`/`2px` focus)
- [ ] Vue + Flutter implemented with the same props
- [ ] Story, unit tests, axe pass; Flutter test passes (or is marked "not run — Flutter not installed" in the session log)
- [ ] Your contrast pairs pass
- [ ] Session log entry written; task ticked in §9

## 7. Environment

| Tool | Status on the main dev machine (Windows) | Action |
|---|---|---|
| Node | v26 installed (needs ≥ 22.12) | — |
| pnpm | **not installed** | `corepack enable` then `corepack prepare pnpm@10.0.0 --activate` (or `npm i -g pnpm@10`). Ask the user before installing global tools. |
| Flutter / Dart | **not installed** | Ask the user to install Flutter ≥ 3.24, or rely on CI. Never claim Dart code compiles without running it. |
| git | repo with remote `origin` | Commit/push only when asked; branch first. |

Shells: PowerShell and Git Bash are both available. Use forward slashes in Node scripts.

## 8. Checks to run before saying "done"

```
npm run tokens            # import + build + contrast (contrast exits 1 today: known, see §4)
npm run tokens:build      # must succeed with no errors
pnpm -r build             # after Phase 2 setup
pnpm -r test              # after Phase 2 setup
npm run preview           # open http://localhost:4173 and look at the component page
```

## 9. Task list

Tick with `[x]` and a date. Do them in order unless the user says otherwise.

### Phase 0 — Foundations ✅ (2026-12-14/15)
- [x] Figma colour + DS analysis, IBM Carbon comparison, fix list
- [x] Repo scaffold, ADRs 0001–0008, AGENTS.md, Figma export plugin

### Phase 1 — Tokens ✅ (2026-12-15)
- [x] Figma → DTCG import, generated hover ramps, contrast check
- [x] Dependency-free build: CSS, JS/TS, JSON, Dart (ADR 0009); `GrowTheme` for Flutter
- [x] Component layout tokens from Grow - DS for 32 components + spacing audit
- [x] Component library (`apps/library`): foundations, live previews, tokens, Figma props, copy code (Vue / Flutter / HTML / tokens)
- [x] Guide: Introduction, About, Quickstart, Rules, Colour, Theme (with live theme matrix), Changelog, License (2026-12-15)

### Phase 2 — Setup (do before any component)
- [x] (2026-12-15) **2.1 Workspace.** Install pnpm (ask first). Root `package.json` keeps the npm scripts; add `"build": "pnpm -r build"`, `"test": "pnpm -r test"`. `pnpm install` works. `.npmrc` with `save-exact=true`.
- [x] (2026-12-15) **2.2 @grow/css build.** `packages/css/src/index.css` imports `components/*.css`; build = concatenate to `dist/grow-components.css` with a small Node script (no dependency). Add Stylelint with `color-no-hex` and a rule banning raw px in components.
- [x] (2026-12-15) **2.3 @grow/vue build.** Vite library mode, `vue` external, `vite-plugin-dts` for types, outputs `dist/index.js`, `dist/index.d.ts`, `dist/style.css` (= @grow/css). Vitest + @vue/test-utils + happy-dom. Pin all versions exactly. Add `reka-ui` (exact) only when the first interactive component starts.
- [x] (2026-12-15) **2.4 Storybook** in `apps/docs` for Vue 3 + Vite, toolbar for product and theme that sets `data-g-product` / `data-g-theme` on `<html>`, loads `grow.css` + `grow-components.css`, `@storybook/addon-a11y`.
- [x] (2026-12-15, tests not run — Flutter not installed) **2.5 Flutter setup.** `lib/src/widgets/`, `test/`, analysis options with `flutter_lints`; one smoke test that builds `GrowTheme`.
- [x] (2026-12-15, workflow not run — needs GitHub) **2.6 CI** `.github/workflows/ci.yml`: Node 22 (vitest 5 needs ≥22.12), pnpm, `npm run tokens:build`, `pnpm -r build`, `pnpm -r test`; contrast check as a separate job with `continue-on-error: true` until the Figma colour fixes land; Flutter job with `subosito/flutter-action` (`flutter test`).

### Phase 2 — Core components (one per session, in this order)
| # | Component | slug | Behaviour | Notes |
|---|---|---|---|---|
| - [x] 2.7 (2026-12-15, Flutter not run) | Button | `button` | scratch | sizes 28–64, intents, variants, loading |
| - [x] 2.8 (2026-12-15, Flutter not run) | Icon Button | `icon-button` | scratch | requires `aria-label` prop |
| - [x] 2.9 (2026-12-15, Flutter not run) | Button Group | `button-group` | scratch | |
| - [x] 2.10 (2026-12-15, Flutter not run) | Badge | `badge` | scratch | |
| - [x] 2.11 (2026-12-15, Flutter not run) | Count Badge | `count-badge` | scratch | |
| - [x] 2.12 (2026-12-15, Flutter not run) | Avatar (+ group) | `avatar` | scratch | `src` / initials fallback |
| - [x] 2.13 (2026-12-15, Flutter not run) | Separator | `separator` | scratch | |
| - [x] 2.14 (2026-12-15, Flutter not run) | Input / Textarea / Searchbar | `input`, `textarea`, `searchbar` | scratch | shared field CSS |
| - [x] 2.15 (2026-12-15, Flutter not run) | Checkbox, Radio, Switch | `checkbox`, `switch` | Reka `Checkbox`, `RadioGroup`, `Switch` | Figma has one set "Form Control - Items" |
| - [x] 2.16 (2026-12-15, Flutter not run) | Form Control (label row) | `form-control` | scratch | |
| - [x] 2.17 (2026-12-15, Flutter not run) | Tooltip | `tooltip` | Reka `Tooltip` | |
| - [x] 2.18 (2026-12-15, Flutter not run) | Card, Metric Card | `card`, `metric-card` | scratch | |

### Phase 3 — Interactive components
- [ ] ~~Tabs~~ **done 2026-12-15 (Flutter not run)** · ~~Accordion~~ **done 2026-12-15 (Flutter not run)** · ~~Collapsible~~ **done 2026-12-17 (Flutter not run)** · ~~Dialog~~ **done 2026-12-17 (Flutter not run)** · ~~Combobox~~ **done 2026-12-17 (Flutter not run)** · ~~Calendar~~ **done 2026-12-17 (Flutter not run; date field with pop-up not built)** (`Calendar`, `DatePicker`) · ~~Pagination~~ **done 2026-12-17 (Flutter not run; items-per-page select not built)** · ~~Stepper~~ **done 2026-12-17 (Flutter not run; horizontal only)** · ~~OTP~~ **done 2026-12-17 (Flutter not run)** · ~~File Upload~~ **done 2026-12-17 (Flutter not run; no picker or drop in Flutter)** · ~~Snackbar~~ **done 2026-12-17 (Flutter not run)** · ~~Inline Message~~ **done 2026-12-17 (Flutter not run)** · ~~Breadcrumb~~ **done 2026-12-17 (Flutter not run)**

### Phase 4 — Data and navigation
- [x] ~~Table~~ **done 2026-12-17 (Flutter not run; TanStack Table 9.3.1 pinned; core only)** · ~~Side Nav~~ **done 2026-12-17 (Flutter not run; three looks, collapse rail; no mobile drawer)** · ~~Top Nav~~ **done 2026-12-17 (Flutter not run; no notification panel)** — review the Figma components with the user first.

### Phase 5 — React + AI layer
Planned in detail in **`docs/phase-5.md`** (order: 5.0 prerequisites, 5.1 AI layer, 5.2 React in three waves, 5.3 Code Connect). Open questions there must be answered before the step that needs them.
- [ ] 5.0 ~~Run Flutter once (5.0.1)~~ **done 2026-12-17** · commit Phases 0–4 · ~~validate `meta.json` files against the schema~~ **done 2026-12-17 (`npm run specs:check`)**
- [x] 5.1 ~~`ai/components.json` + `ai/tokens.json` generated from `specs/*/meta.json`~~ **done 2026-12-17 (`npm run ai`, CI `ai:check`)**
- [ ] 5.2 `@grow/react` on Radix with the same API (waves W1, W2, W3) · parity script
- [ ] 5.3 Figma Code Connect

### Figma (designers — not code tasks; track only)
- [ ] Colour fixes in `docs/figma-fix-list.md` §A–B (unblocks the contrast check)
- [ ] Component spacing fixes §C (the audit in `reports/component-spacing-audit.md` reaches 0)

## 10. When Figma changes
1. Designer runs the plugin (`tools/figma-token-export`, commands **variables** and **components**) and saves the files into `tokens/figma-export/`.
2. `npm run tokens`. Read `reports/component-spacing-audit.md` and `reports/contrast-report.md` for new problems.
3. If a new component layer needs a token, add it in `scripts/component-map.mjs` (format documented at the top of the file) and re-run.
4. Commit the regenerated files together with the export.

## 11. Never do
- Edit generated files (§3) or invent token values.
- Use hex/rgb/Tailwind/primitive colours (`purple-500`) or raw px in components.
- Add hover colours by hand.
- Re-export or document Reka/Radix APIs; add an unpinned dependency.
- Make interaction states (hover, focus, pressed) into props.
- Add an icon library.
- Publish packages, push, or change GitHub settings without the user asking.
- Mark something done that was not run (say "not run" instead).

## 12. Stop and ask the user when
- A Figma property does not map cleanly with §5, or two Figma sets disagree.
- A component needs a colour that has no token in §4.
- A contrast pair you added fails.
- A task needs a new dependency not named in this plan.
- You would need to change a decision in §2 or an ADR.
- Tests fail and the fix is not obvious after one attempt.
