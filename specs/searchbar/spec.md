# Searchbar

- Figma: Grow - DS → page Input → "Searchbar Size" `3698:38669` (Size S / M / L / XL)
- Status: ready
- Behaviour from: scratch (`<input type="search">` in a `role="search"` wrapper)
- Shares `field.css` with **Input** and **Textarea**.

## Purpose
Search a page or list. Has a search icon, a clear button when there is text, and a slot for extra utilities (voice, filter).

## Anatomy
1. Field container
2. Search icon (built in, replaceable)
3. Text / placeholder
4. Utilities: clear button + `utilities` slot

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `size` | `s` `m` `l` `xl` | `m` | Figma `Size` |
| `disabled` | boolean | false | |
| `clearLabel` | string | `Clear search` | Accessible name of the clear button |
| v-model | string | `''` | Flutter: `controller` / `onChanged` |

Slots: `icon-left`, `clear-icon`, `utilities`. Event: `clear`. Native attributes go to the `<input>`. Flutter: `GrowSearchbar(placeholder:, size:, enabled:, controller:, onChanged:, onClear:, iconLeft:, utilities:)`.

Figma mapping: `Has Close` → the clear button (shown automatically when there is text; no prop); `Has Utilities` / `Has Mic` / `Has Filter` → one `utilities` slot, you add the buttons you need. There is no `invalid` state.
**Icons:** the icon set is undecided, so the search and clear glyphs are small inline SVGs in the component (no dependency); override with the slots.

## States
default · hover · focus-within · disabled. Clear button: hidden when empty or disabled.

## Tokens
`--g-searchbar-size-<n>-{padding-y,padding-x,radius,gap,icon-gap,icon-size}`; width and min-width from `--g-input-size-<n>-*`. No height token: the height is padding + the text line. Colours as Input.
**Assumptions:** font size 12 / 14 / 14 / 16; `icon-gap` (8px) separates icon, text and utility buttons; Figma's `gap` (24px) is the extra space before the utility group (`gap - icon-gap` added as margin). Designers please confirm what `gap` is meant to space.

## Accessibility
- `role="search"` landmark; give the input an `aria-label` ("Search").
- The clear button is a real `<button>` with an accessible name and a 2px `focus-blue` ring.
- Contrast: Input pairs; no new pairs (same known Figma failures for placeholder and border).

## Examples
```vue
<GSearchbar v-model="q" placeholder="Search" aria-label="Search" @clear="reload" />
```
```dart
GrowSearchbar(controller: q, placeholder: 'Search', onClear: reload);
```
