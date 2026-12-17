# Changelog

All notable changes to Grow DS are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/). All JavaScript packages share one version; `grow_ui` (Flutter) is released in step.

How to add an entry: put it under **Unreleased** in the right group (Added, Changed, Deprecated, Removed, Fixed, Security). Write what changed for the people who *use* Grow DS, not how it was built. At release, Unreleased becomes the new version with its date.

## [Unreleased]

### Added
- **Flutter gallery** (`apps/flutter-gallery`): one page showing the Flutter widgets in light and dark, runs in Chrome.
- **Flutter checked for the first time:** all Flutter widgets now pass `flutter analyze` (no issues) and `flutter test` (100 tests).
- **AI layer:** `ai/components.json` and `ai/tokens.json` generated from the component specs and tokens (`npm run ai`), with `ai/README.md`; `npm run specs:check` validates every `meta.json` (schema extended for free-form prop types, spaces in names, `behaviour.notes`, `subcomponents`).
- **Top Nav** (`GTopNav`, `GTopNavNotification`, `GTopNavUser`, `GTopNavMenuItem` Vue; `GrowTopNav`, `GrowTopNavNotification`, `GrowTopNavUser` Flutter): top bar with start, search and actions areas, a notification bell with a dot, and a user block (avatar and name, name only, avatar only) with an optional menu (Reka DropdownMenu).
- **Side Nav** (`GSideNav`, `GSideNavItem`, `GSideNavSubItem`, `GSideNavHeading`, `GSideNavSeparator` Vue; `GrowSideNav` Flutter): curve, sharp and tree looks, headings, separators, tag, shortcut, selected and disabled items, sub-menus (Reka Collapsible), and a collapse button that shrinks it to an icon-only rail with tooltips.
- **Table** (`GTable` Vue on TanStack Table 9.3.1, new pinned dependency `@tanstack/vue-table`; `GrowTable` Flutter): sortable columns (ascending, descending, none), row selection with select-all, stroked rows, clickable rows, `cell-<key>` slots for badges and an actions cell. Core only: paging stays with Pagination.
- **Breadcrumb** (`GBreadcrumb` Vue; `GrowBreadcrumb` Flutter): trail of links with the current page last, long trails fold into a "..." menu (Reka DropdownMenu), disabled items, `item` slot for router links.
- **Inline Message** (`GInlineMessage` Vue; `GrowInlineMessage` Flutter): coloured icon, title and description next to a field or section, info / success / warning / error, three sizes, announced to screen readers (`alert` for errors).
- **Snackbar** (`GSnackbar` + `GSnackbarProvider` Vue on Reka UI Toast; `GrowSnackbar` + `showGrowSnackbar()` Flutter): info / success / warning / error, five looks (toned, solid, loader, side stroke, solid icon), title, description, two actions, close, auto-dismiss that pauses on hover and focus, four screen positions.
- **File Upload** (`GFileUpload` Vue, built from scratch; `GrowFileUpload` Flutter): dashed dropzone with click, keyboard and drag-and-drop, `accept` / `multiple` / `maxSize` checks with `select` and `reject` events, file list with size, error message and a remove button.
- **OTP** (`GOtp` Vue on Reka UI `PinInput`; `GrowOtp` Flutter): one box per character, typing, backspace, paste and SMS autofill, numeric or text, mask, four sizes, label and description, invalid and disabled, `complete` event.
- **Stepper** (`GStepper` + `GStepperItem` Vue on Reka UI; `GrowStepper` + `GrowStep` Flutter): numbered progress with completed, active and muted steps, circled or squared indicators, number / icon / dot models, title and description, linear mode.
- **Pagination** (`GPagination` Vue on Reka UI; `GrowPagination` Flutter): page numbers with gaps, page-entry box and load-more variants, summary text (`41–50 of 240`), named arrows, translatable labels, `page-size` slot.
- **Calendar** (`GCalendar` Vue on Reka UI; `GrowCalendar` Flutter): month grid for one day or a range, `YYYY-MM-DD` values (Flutter `DateTime`), min / max / disabled days, presets slot, optional Apply and Cancel buttons, translatable labels. New pinned dependency `@internationalized/date` 3.12.4 in `@grow/vue` (already used by Reka UI).
- **Combobox** (`GCombobox` Vue on Reka UI; `GrowCombobox` Flutter): text field that filters a list of options, single or multiple (chips and checkboxes), option description, groups, leading and trailing slots, empty message, invalid and disabled. Flutter has no arrow-key navigation yet.
- **Dialog** (`GDialog` Vue on Reka UI; `GrowDialog` + `showGrowDialog()` Flutter): modal with title, optional description, body, footer buttons, close button, overlay, focus trap, Esc to close, scrolling body on small screens.
- **Collapsible** (`GCollapsible` Vue on Reka UI; `GrowCollapsible` Flutter): a title with a chevron toggle that shows or hides content, an always-visible `preview` slot, disabled state.
- **Accordion** (`GAccordion` + `GAccordionItem` Vue on Reka UI; `GrowAccordion` + `GrowAccordionItem` Flutter): one open at a time or several, optional leading icon, avatar and badge, disabled items, keyboard navigation between headers.
- **Tabs** (`GTabs`, `GTabsList`, `GTab`, `GTabsPanel` Vue on Reka UI; `GrowTabs` + `GrowTab` Flutter): filled or stroked style, cornered or rounded shape, sizes s / m / l / xl, optional icon and badge per tab, disabled tabs, arrow-key navigation.
- **Card** and **Metric Card** (`GCard`, `GMetricCard` Vue; `GrowCard`, `GrowMetricCard` Flutter). Card: `info` and `callout` variants, image / tags / actions slots, becomes a link with `href`, disabled state. Metric Card: title, value, positive or negative trend indicator, and icon / info / graph slots.
- **Tooltip** (`GTooltip` Vue on Reka UI; `GrowTooltip` Flutter): title and description on hover or keyboard focus, `side` top / bottom / left / right, `align` center / start / end, delay, closes with Esc. Text only: Figma's tooltip variants with buttons, link and close need a separate Popover component. Works as the info icon of a Form Control.
- **Form Control** (`GFormControl` + `GFormItem` Vue; `GrowFormControl` + `GrowFormItem` Flutter): label with mandatory `*` or `(Optional)`, info icon slot, helper or error text, character counter. In Vue the label, `aria-describedby` and `aria-invalid` are wired to the Input, Textarea or Searchbar inside automatically. `GFormItem` puts a title and description beside a Checkbox, Radio or Switch.
- **Checkbox**, **Radio** and **Switch** (`GCheckbox`, `GRadioGroup` + `GRadio`, `GSwitch` Vue; `GrowCheckbox`, `GrowRadioGroup` + `GrowRadio`, `GrowSwitch` Flutter): sizes 20 / 24, checked, indeterminate (checkbox), disabled and invalid states, keyboard support. The Vue versions are built on Reka UI (`reka-ui` 2.12.0 is now a dependency of `@grow/vue`). Labels come with Form Control (next).
- **Input**, **Textarea** and **Searchbar** (`GInput`, `GTextarea`, `GSearchbar` Vue; `GrowInput`, `GrowTextarea`, `GrowSearchbar` Flutter): sizes s / m / l / xl, invalid, disabled and read-only states, icon and units slots, `v-model`. Searchbar has a built-in search icon and clear button. Label and helper text come with Form Control (next).
- **Separator** (`GSeparator` Vue, `GrowSeparator` Flutter): horizontal or vertical line, subtle or strong, optional `decorative`.
- **Avatar** and **Avatar Group** (`GAvatar`, `GAvatarGroup` Vue; `GrowAvatar`, `GrowAvatarGroup` Flutter): picture or initials, sizes xxs–2xl, circle or rounded; groups are stacked or spaced, with `max` and a `+N` overflow avatar.
- **Count Badge** (`GCountBadge` Vue, `GrowCountBadge` Flutter): brand-coloured number pill, sizes s / m / l / xl, shapes standard / fully-rounded.
- **Badge** (`GBadge` Vue, `GrowBadge` Flutter): static label, variants solid / toned, six intents, sizes s / m / l / xl, shapes rectangle / rounded, icon slots.
- **Button Group** (`GButtonGroup` Vue, `GrowButtonGroup` Flutter): joins Button and Icon Button children; one shared `size`, square inner corners. Buttons and Icon Buttons now default to the size of their group.
- **Icon Button** (`GIconButton` Vue, `GrowIconButton` Flutter): square icon-only button, same variants, intents and states as Button, sizes 28–64. `ariaLabel` is required.
- **Button** (`GButton` Vue, `GrowButton` Flutter): variants solid / toned / outlined / ghost, intents brand / neutral / danger / warning / success / info, sizes 28–64, `disabled` and `loading`, icon slots. CSS classes `.g-button*` in `@grow/css`.
- Storybook (`apps/docs`) with product and theme toolbar and accessibility checks; CI workflow.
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
