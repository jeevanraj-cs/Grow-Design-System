# Button Group

- Figma: Grow - DS → page Button Group → "Button Group" `4055:4271` (variants by Size, one slot)
- Status: ready
- Behaviour from: scratch

## Purpose
Presents 2–5 closely related actions as one joined control (text alignment, day / week / month). It is layout only: each child keeps its own variant, intent and click handling. For switching content panels use **Tabs**.

## Anatomy
1. Group container (`role="group"`)
2. Buttons (slot): `GButton` and `GIconButton`

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `size` | `28` … `64` | `40` | Children use it unless they set `size` |
| `ariaLabel` | string | — | Names the group for screen readers |

- Figma `Button Group Slot` → default slot (Flutter `children`).
- Figma has no variant, intent or orientation props for the group; set them on the children. Horizontal only.

## States
No state of its own. Hover / focus raise the child above its neighbours (`z-index`) so the focus ring is not clipped.

## Tokens
| Part | Property | Token |
|---|---|---|
| Group | outer corner radius (first child start, last child end) | `--g-button-group-base-radius` / `GrowButtonGroupTokens.base.radius` |
| Inner corners | none (square) | — |
| Outlined children | shared border: next child overlaps by one border | `--g-button-outlined-border-width` |
| Other variants | 1px divider between children | `--g-background` |

**Assumptions / Figma issues**
- The Figma group radius is `radius.rounded` = 4px, while a standalone Button is `radius.md` = 6px, so a button's outer corners get slightly less rounded inside a group. Taken from Figma as is; designers please confirm.
- Divider colour for solid / toned / ghost is not in Figma; the page background is used so adjacent same-colour buttons stay distinguishable.

## Accessibility (WCAG 2.2 AA)
- `role="group"` + `aria-label` when the group has a purpose; each child is an independent button, Tab goes through all.
- If the buttons act as a toggle set (selected state), that is a different pattern (not in this component).
- No new contrast pairs.

## Do / Don't
- Do: keep one size, equal weight; short labels.
- Don't: mix many intents; nest groups; put more than 5 buttons.

## Examples
```vue
<GButtonGroup size="36" aria-label="Range">
  <GButton variant="outlined" intent="neutral">Day</GButton>
  <GButton variant="outlined" intent="neutral">Week</GButton>
  <GButton variant="outlined" intent="neutral">Month</GButton>
</GButtonGroup>
```
```dart
GrowButtonGroup(size: GrowButtonSize.s36, ariaLabel: 'Range', children: [
  GrowButton(label: 'Day', variant: GrowButtonVariant.outlined, intent: GrowButtonIntent.neutral, onPressed: day),
  GrowButton(label: 'Week', variant: GrowButtonVariant.outlined, intent: GrowButtonIntent.neutral, onPressed: week),
]);
```
