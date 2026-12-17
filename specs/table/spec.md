# Table

- Figma: Grow - DS → page Table → "Table Header" `876:2313` (Has Sorting, Checkbox, Leading Icon, Column Title, Type Title / Blank) and "Table Items" `876:1447` (Type List Item / Actions, State Default / Hover / Pressed / Focused / Selected, Stroked)
- Status: ready
- Behaviour: headless logic from TanStack Table (`@tanstack/vue-table` 9.3.1, pinned) behind our own API; TanStack is never exposed

## Purpose
Show many records in rows and columns so people can scan, compare, sort and select.

## Scope (agreed)
Core only: header, rows, sorting, row selection, states, stroked rows, actions cell.
**Not built:** paging (use Pagination next to the table and give the table the current page's rows), column resize / reorder / pinning, grouping, filtering, virtual scroll, sticky header, expandable rows, loading and empty states (none in Figma). Ask design before adding.

## Anatomy
1. Header row: optional select-all checkbox, column titles with optional sort button
2. Body rows: optional checkbox, cells (any content), optional actions cell

## Properties
See `meta.json`. Map from Figma: header `Has Sorting` = `sortable` on the column; `Checkbox` = `selectable`; `Type Blank` = `hideHeader`; `Leading Icon` = the `header-<key>` slot; row `Stroked` = `stroked`; row `Type Actions` = a `cell-actions` slot (right-aligned `align: 'end'` column); `State` is not a prop.
Sorting: click cycles ascending → descending → none, one column at a time, done on the loaded rows. For server sorting, keep your own data order and ignore `sorting` for ordering. Selection is by row id; selected ids that leave `data` stay in `selection` until you remove them.

## States
Row: default · hover · pressed (clickable) · focus-visible (clickable) · selected. Header sort button: rest · hover · focus-visible · active (ascending / descending).

## Tokens
Layout in `meta.json`. Header `layer.02`, `text.secondary` medium weight; rows `layer.01`; hover `layer.01-hover`; selected `layer.01-selected`; pressed `layer.01-active`; lines `border.subtle` 1px.
**Assumptions (not in Figma):** header background `layer.02`; font 14px; sort icon is a two-arrow glyph (none), up (ascending) and down (descending) chevrons; select column is a 24px control; row min height 60px (Figma row height) and cells vertically centred; the table scrolls sideways inside its wrapper when too narrow; Flutter columns share the width by `flex`.

## Accessibility (WCAG 2.2 AA)
- Real `<table>`: header cells `scope="col"`; sortable headers hold a button and carry `aria-sort` (`none` / `ascending` / `descending`).
- Select-all and row checkboxes are named (`selectAllLabel`, `selectRowLabel`); select-all shows the mixed state when some rows are selected. Selected rows have `aria-selected`.
- A table needs a name: set `label`.
- Clickable rows are focusable with a visible ring; Enter and Space activate. Put controls inside rows only when they are not also the row action (clicks on the checkbox do not trigger `rowClick`).
- Colour is not the only sign of selection: the checkbox shows it too.

## Examples
```vue
<GTable v-model:selection="picked" v-model:sorting="sort" :data="people" row-id="id" selectable label="People"
  :columns="[{ key: 'name', header: 'Name', sortable: true }, { key: 'age', header: 'Age', sortable: true, align: 'end' }, { key: 'actions', header: 'Actions', hideHeader: true, align: 'end' }]">
  <template #cell-actions="{ row }"><GIconButton variant="ghost" intent="neutral" size="32" ariaLabel="Edit" /></template>
</GTable>
```
```dart
GrowTable<Person>(rows: people, rowId: (p) => p.id, selectable: true, selected: picked, onSelectionChanged: (s) => setState(() => picked = s),
  sort: sort, onSortChanged: (s) => setState(() => sort = s),
  columns: [GrowTableColumn(key: 'name', header: 'Name', sortValue: (p) => p.name, cell: (_, p) => Text(p.name))]);
```
