# Pending items

Open items that are not tasks in the plan (§9). Update this file when one is done. Last updated 2026-12-15 (end of Phase 2 core components).

## Phase 2 — open
- [ ] **Run the Flutter code.** Every Flutter widget and test (tasks 2.1–2.18) is written but has never been executed: Flutter is not installed here. Install Flutter, or run the `flutter` job in `.github/workflows/ci.yml`, then fix what `flutter analyze` and `flutter test` report. The CI YAML has not been validated or run on GitHub either.
- [ ] **Storybook accessibility and visual tests.** Set up the Storybook test-runner with axe (accessibility) and a Playwright visual job in CI. Today only unit tests, lint and manual browser checks exist.
- [ ] **Choose the icon set.** No icon library yet; components use small inline SVGs (Searchbar search and clear, Checkbox marks, Form Control error icon, Metric Card arrow). Decide the set, then replace them or keep them as the slot defaults. Needs a user decision (new dependency).
- [ ] **Popover / Coachmark component.** Figma's Tooltip variants with Buttons, Link, Show Close and Has Actions were not built (a tooltip must not hold interactive content). Plan a Popover component for them. Not planned yet.
- [ ] **Combobox follow-ups.** (a) Flutter `GrowCombobox` has no arrow-key / Enter navigation of the list yet (Vue has it from Reka). (b) Figma `Show Title`, `Has Search Bar`, item `State` Stroked / Plain and item type Error were not built; ask design what they mean. (c) The Figma file shows only the panel; the input as trigger is my assumption.
- [ ] **Calendar follow-ups.** (a) Date field with a pop-up calendar (needs Popover). (b) Figma day types Holiday, Show Event, Disabled Selection and a two-month range view were not built; ask design. (c) Flutter `GrowCalendar` has no arrow-key navigation and English names by default. (d) Dependency `@internationalized/date` 3.12.4 was added to `@grow/vue` (already required by Reka); confirmed by the user on 2026-12-17 (keep it); record an ADR if wanted.
- [ ] **Pagination follow-ups.** (a) Items-per-page select (Figma `Items Per Page`) needs a Select component; the `page-size` slot is ready for it. (b) Flutter page box commits on blur only, not Enter (GrowInput has no submit callback).
- [x] ~~Flutter never run~~ **Done 2026-12-17:** Flutter 3.50.3 installed (`D:\tools\flutter`, add `D:\tools\flutter\bin` to PATH); `flutter analyze` clean, `flutter test` 100/100, visual check in Chrome through `apps/flutter-gallery` (light and dark). Earlier "Flutter not run" notes in the plan are outdated. Still open for Flutter: a check on a phone or emulator (Android toolchain and Visual Studio are not set up), hover/focus states by hand, and Side Nav collapse has no animation. Gallery shows no icons in Side Nav, so the collapsed rail is empty there.
- [ ] **Top Nav follow-ups.** Not built: notification panel, mobile layout (collapse to a menu button), sticky behaviour. Assumed (ask design): bar on layer.01 with a bottom line, dot colour support.error, bell icon, menu look. Flutter: no keyboard arrow navigation in the user menu.
- [ ] **Side Nav follow-ups.** Not built: mobile drawer, resizable width, remembered collapsed state, Figma template versions v1-v3 (page layout). Assumed (ask design): sharp edge bar, tree look (no block, guide line), tag as brand Badge, shortcut as plain text, collapsed behaviour of sub-menus (click expands the sidebar). Flutter: no keyboard arrow navigation between items.
- [ ] **Table follow-ups.** Core only. Not built (ask design first): paging inside the table, column resize / pin / reorder, filtering, grouping, virtual scroll, sticky header, expandable rows, loading and empty states. Header colour (layer.02), sort icons and 60px min row height are assumed. Selected rows use layer.01-selected, which equals border.subtle, so lines vanish inside selected rows (Figma token value). Server-side sorting needs a prop to turn off client sorting.
- [ ] **Breadcrumb follow-ups.** Not built: Figma `Dropdown` type (item with a chevron that opens a menu of sibling pages). Separator (chevron) and 14px font are assumed. Ask design.
- [ ] **Inline Message follow-ups.** Font sizes per size (s 12 / m 14 / l 16) and medium-weight title are assumed; confirm with design. Not built: links or actions inside the message beyond the default slot.
- [ ] **Snackbar follow-ups.** Not built: stacking limits / queue, an imperative `toast()` helper in Vue, uploading / progress snackbar. Ask design: action button look (built as plain text buttons), 4px side-stroke width, whether a shadow is wanted (no elevation token).
- [ ] **File Upload follow-ups.** Flutter has no file picker or desktop drop (needs a package; decide which). Not built: upload progress / uploading state, image preview, plain (non-dotted) Rest look. Ask design which Rest look is default.
- [ ] **Stepper follow-ups.** Not built: Figma `Model` FlowStax, `Stepper-Text` `Size` sm / md / Hug and States 4–6, vertical layout. Ask design what they mean.

## Design questions for the designers
- [ ] Card: `Utility Bar`, `Status Indicator`, `Card - Indicators 1–3`, `Link Icon` are not built (no layout or tokens in Figma). Props, or the default slot?
- [ ] Searchbar: what is the 24px `gap` token meant to space? (Used as extra space before the utility buttons.)
- [ ] Add a `text.inverse` token (text on `layer.selected-inverted`); Tooltip uses `layer.01` for now.
- [ ] Add tokens for shadow and z-index (Tooltip uses `z-index: 1000` and no shadow).
- [ ] Confirm the font and icon sizes the components assume (Input, Form Control, Card, Metric Card, Tooltip). They are listed in each `specs/<slug>/spec.md` under "Assumptions".

## Figma fixes (tracked in `docs/figma-fix-list.md`)
- [ ] Colour fixes §A–B. The contrast check still fails (118 of 223 pairs; brand-primary text and icons on the hover, active and selected layers fail in dark themes): pale `border.strong`, `text.placeholder`, and the switch thumb on the off track.
- [ ] The border-width scale has no 1.5px, but Checkbox and Switch use 1.5px.
- [ ] Component spacing fixes §C (`reports/component-spacing-audit.md` should reach 0).

## Housekeeping
- [ ] Nothing from Phase 2 is committed yet (branch `phase-1/tokens-and-library`). Commit when ready.
