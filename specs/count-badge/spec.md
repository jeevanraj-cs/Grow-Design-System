# Count Badge

- Figma: Grow - DS → page Count Badge → four sets "Count Badge / S | M | L | XL" (`4150:2261`, `4150:2340`, `4150:2419`, `4150:2529`), each with `Shape`
- Status: ready
- Behaviour from: scratch (`<span>`)

## Purpose
Shows a number (unread messages, items in a list). For a text status use **Badge**.

## Anatomy
1. Container
2. Count (text)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `size` | `s` `m` `l` `xl` | `m` | One Figma set per size (no `Size` variant property) |
| `shape` | `standard` `fully-rounded` | `standard` | Figma `Shape` "Standard" / "Fully Rounded" |

Slot: default = the count (Figma `Count` TEXT). Flutter: `GrowCountBadge(count: '12', size:, shape:)`.
Extra HTML attributes (e.g. `aria-label`) pass through to the root element in Vue.

Not in Figma, so not built: colour intents (brand only), "99+" truncation, positioning over another element (the parent positions it).

## States
None. Static.

## Tokens
| Part | Property | Token |
|---|---|---|
| Container | padding-inline | `--g-count-badge-size-<s\|m\|l\|xl>-padding-x` / `GrowCountBadgeTokens.sizeM.paddingX` |
| Container | radius (standard) | `--g-count-badge-size-<n>-radius` |
| Container | radius (fully-rounded) | `--g-radius-full` |
| Container | background | `--g-background-brand-primary` |
| Count | colour | `--g-text-on-color` |

Padding-x values 4.5, 5.5 and 7 are off-scale in Figma (listed in the spacing audit); they are used as exported.

**Assumptions (Figma has no height or text style; designers please confirm):** font size S 10, M 12, L 12, XL 14 (as the library preview used), weight medium, tabular numerals. Height comes from `line-height: 1.5`; `min-width: 1.5em` keeps a single digit round when `fully-rounded`.

## Accessibility (WCAG 2.2 AA)
- A bare number is ambiguous to screen readers. Put the meaning in the surrounding label, or pass `aria-label="12 unread"` (Vue) / wrap in `Semantics` (Flutter).
- Contrast: `text.on-color` on `background.brand-primary` is already in `contrast-pairs.json` (passes today except for known brand-colour issues in the fix list); no new pairs.

## Do / Don't
- Do: keep to 1–3 characters.
- Don't: use for text labels or add colours.

## Examples
```vue
<GCountBadge>12</GCountBadge>
<GCountBadge size="l" shape="fully-rounded" aria-label="3 unread">3</GCountBadge>
```
```dart
GrowCountBadge(count: '12');
GrowCountBadge(count: '3', size: GrowCountBadgeSize.l, shape: GrowCountBadgeShape.fullyRounded);
```
