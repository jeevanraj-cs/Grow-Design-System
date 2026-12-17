# Badge

- Figma: Grow - DS → page Badges → "Badge : Shape,Size,State" `3204:10115`
- Status: ready
- Behaviour from: scratch (`<span>`)

## Purpose
A small, non-interactive label for status or category ("Active", "Beta", "Overdue"). To show a number on top of another element use **Count Badge**.

## Anatomy
1. Container
2. Leading icon (optional, slot)
3. Label
4. Trailing icon (optional, slot)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `variant` | `solid` `toned` | `toned` | Not a Figma property: the colour tokens (`chip.solid`, `chip.toned`) define the two looks |
| `intent` | `brand` `neutral` `danger` `warning` `success` `info` | `brand` | |
| `size` | `s` `m` `l` `xl` | `m` | Figma `Size` S / M / L / XL |
| `shape` | `rectangle` `rounded` | `rectangle` | Figma `Shape` |

Slots: default (label), `icon-left`, `icon-right`. Flutter: `GrowBadge(label:, variant:, intent:, size: GrowBadgeSize.m, shape: GrowBadgeShape.rounded, iconLeft:, iconRight:)`.

Mapping notes:
- Figma `State` Default / Focused: focus is an interaction state, and a badge is not focusable, so it is not a prop.
- `Has Left/Right Icon` → slots.
- **Figma `Show Count` is not implemented:** it is unclear whether it embeds a count. Use **Count Badge** next to or inside the slot. Designers please confirm.

## States
None. Static element.

## Tokens
Layout from `tokens/component/badge.json` (`--g-badge-size-<s|m|l|xl>-{padding-y,padding-x,gap,radius,icon-size}`, `--g-badge-rounded-radius`). Border width `--g-border-width-1`.

| Variant | Background | Text | Border |
|---|---|---|---|
| solid | `chip-solid-bg-default` (non-brand: `chip-solid-<k>-bg-default`) | `text-on-color` | transparent |
| toned | `chip-toned-bg-default` (`chip-toned-<k>-bg-default`) | `text-brand-primary` (brand), `text-primary` | `chip-toned-[<k>-]border` |

`<k>`: `neutral`, `danger→error`, `warning→alert`, `success`, `info`. Hover and active chip tokens are unused (badge is static).

**Assumptions (Figma gives no text style; designers please confirm):** font size S 10, M 12, L 14, XL 16 (`--g-font-size-*`), weight medium, line-height 1 (same values the library preview already used).
Toned non-brand text is `text-primary`, not `text-error` etc., because `text-primary` passes AA on all toned chip backgrounds and `text-error`, `text-alert`, `text-success`, `text-info` do not (contrast report).

## Accessibility (WCAG 2.2 AA)
- A plain `<span>`; the text is read inline. Do not rely on colour alone: the label must say the status.
- Contrast pairs added: `text.primary` on `chip.toned.{error,alert,success,info}.bg-default` — all pass. Existing pairs for solid chips (`text.on-color`) **fail** for most intents (1.7–3.4:1; Figma colour values, fix list) and are not mine to fix; prefer toned until Figma is fixed.

## Do / Don't
- Do: keep labels to 1–2 words.
- Don't: use a badge as a button; use many colours on one screen.

## Examples
```vue
<GBadge intent="success">Active</GBadge>
<GBadge variant="solid" intent="danger" shape="rounded" size="l">Overdue</GBadge>
```
```dart
GrowBadge(label: 'Active', intent: GrowBadgeIntent.success);
```
