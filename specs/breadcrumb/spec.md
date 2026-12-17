# Breadcrumb

- Figma: Grow - DS → page Breadcrumb → "Breadcrumb Base" `668:3952` (Type Default / Active-Hover / Dropdown / Ellipsis - Dropdown / Ellipsis - Default, Size sm), "Breadcrumb Options" `1550:20531` (Default / Hover / Disabled)
- Status: ready
- Behaviour: built from scratch; the hidden-pages menu wraps Reka UI `DropdownMenu*` (never re-exported)

## Purpose
Show where the page sits in the site and let people jump back up.

## Anatomy
1. Ordered list of items separated by a chevron
2. Earlier items: links. Last item: the current page (not a link)
3. Optional "..." button that opens a menu of the folded items

## Properties
See `meta.json`: `items`, `maxItems`, `label`, `moreLabel`; slot `item`.
Folding: with more than `maxItems` items (minimum 3), the first item is kept, the middle folds into "...", and the last `maxItems - 2` items are kept.

## States
Link: rest · hover (underline, `link.secondary-hover`) · focus-visible · disabled. Current: medium weight, `text.primary`. Ellipsis: rest · hover / open. Menu item: rest · highlighted · disabled (Figma Options Default / Hover / Disabled).

## Tokens
See `meta.json`. Only Figma size `sm` exists, so there is no `size` prop. Font 14px.
**Assumptions (not in Figma):** the separator is a chevron; font 14px, current page medium weight; the menu opens under the "..." with a 4px offset, 1px `border-subtle` border and `radius.md`.
**Not built:** the Figma `Dropdown` type (an item with a chevron that opens a menu of sibling pages) and `Ellipsis - Dropdown` as a separate look: only the "..." menu of folded items. Ask design if sibling menus are wanted.

## Accessibility (WCAG 2.2 AA)
- `<nav aria-label="Breadcrumb">` with an `<ol>`; the current page carries `aria-current="page"` and is plain text.
- Separators are decorative (`aria-hidden`).
- The "..." button is named (`moreLabel`); the menu is keyboard operable (Reka).
- Links need 4.5:1 text contrast and the focus ring needs 3:1: pairs added.

## Examples
```vue
<GBreadcrumb :items="[{ label: 'Home', href: '/' }, { label: 'Billing', href: '/billing' }, { label: 'Invoices' }]" />
```
```dart
GrowBreadcrumb(items: [GrowBreadcrumbItem(label: 'Home', onTap: goHome), GrowBreadcrumbItem(label: 'Invoices')]);
```
