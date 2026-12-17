# Pagination

- Figma: Grow - DS → page Pagination → "Pagination" `1808:7816` (Variant Page Numbers / Page Entry / Load More)
- Status: ready (items-per-page select not built)
- Behaviour from: Reka UI `Pagination*` (wrapped; Reka is never re-exported)

## Purpose
Moves through a long list in pages and tells people where they are ("41–50 of 240").

## Anatomy
1. Summary text (left)
2. Items-per-page control (optional slot)
3. Controls (right): previous · numbers with gaps, or a page box "Page [ 3 ] of 24" · next. Load More has one button instead.

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `v-model:page` | number | 1 | 1-based |
| `total` | number | required | items, not pages |
| `pageSize` | number | 10 | |
| `variant` | `numbers` `entry` `load-more` | `numbers` | |
| `siblingCount` | number | 1 | |
| `disabled` | boolean | false | |
| `formatSummary`, `hideSummary` | function, boolean | – | |
| label props | string | English | translate |

Slot `page-size`. Event `loadMore`. Figma `Range Shown`, `Total Results`, `Current Page` are computed from `page`, `pageSize` and `total`.

## States
Number: default · hover · pressed · focus-visible · current (toned brand) · disabled. Arrows disabled at the first and last page.

## Tokens
`--g-pagination-section-{padding-y (12), padding-x (20), gap (12)}`, `--g-pagination-pages-{gap (8), number-gap (4)}`. Buttons reuse Button (32px): arrows outlined neutral, numbers ghost neutral, current toned brand. `pagination.select.*` is for the items-per-page select and is unused until a Select exists.
**Assumptions (not in Figma):** the first and last page always show; load-more summary reads "Showing 10 of 240" and the button is outlined neutral 36px; the page box is a small Input (64px wide) that commits on Enter or blur and clamps to 1…last; arrow icons are inline SVG.
**Not built:** the items-per-page select (needs Select).

## Accessibility (WCAG 2.2 AA)
- Reka: each page is a button, the current one has `aria-current="page"`; arrows are named by `prevLabel` / `nextLabel`; number buttons are named "Page 3" (`pageLabel`).
- The summary is a polite live region.
- Reka renders the root as `<nav aria-label="pagination">`. Use a more specific name if a page has several (pass `aria-label`).
- Contrast: reuses Button and text pairs; no new pairs.
- Flutter: the page box commits on blur only (no Enter yet).

## Examples
```vue
<GPagination v-model:page="page" :total="240" :page-size="10" />
<GPagination v-model:page="page" :total="240" variant="load-more" @load-more="fetchMore" />
```
```dart
GrowPagination(total: 240, page: page, onPageChanged: (p) => setState(() => page = p));
```
