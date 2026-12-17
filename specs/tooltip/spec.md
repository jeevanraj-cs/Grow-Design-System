# Tooltip

- Figma: Grow - DS → page Tooltip → "Tooltip" `1543:16260` (Position Top / Bottom / Right / Left × Alignment Center / Start / End, plus Buttons, Link, Show Close, Has Actions)
- Status: ready
- Behaviour from: Reka UI `Tooltip*` (wrapped; Reka is never re-exported)

## Purpose
A short hint for an icon button or truncated text. It shows on hover and keyboard focus and never contains actions.

## Scope decision (flag)
Figma's Tooltip also has **Buttons, Link, Show Close, Has Actions** (an onboarding-style card). A tooltip must not hold interactive content (WCAG 1.4.13, and `role="tooltip"`), so this component only builds **title + description**. The interactive variants should become a **Popover / Coachmark** component. *Not now.*

## Anatomy
1. Bubble (title, description)
2. Arrow pointing at the trigger

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `title` | string | – | Figma `Content Title` |
| `description` | string | – | Figma `Content Desc` |
| `side` | `top` `bottom` `left` `right` | `top` | Figma `Position` |
| `align` | `center` `start` `end` | `center` | Figma `Alignment` |
| `delay` | ms | 300 | Flutter: `Duration` |
| `disabled` | boolean | false | Flutter: `enabled` |
| `v-model:open` | boolean | – | Vue only, optional |

Default slot = the trigger (one element, `as-child`: it keeps its own tag and gets the aria attributes). Slot `content` replaces title and description. Flutter: `GrowTooltip(child:, title:, description:, side:, align:, delay:)`.

## States
closed · open. Collision handling moves it to the other side near the screen edge (Reka). It stays inside the viewport with 8px padding.

## Tokens
`--g-tooltip-base-{padding-y,padding-x,radius,max-width}`. Colours: background `layer-selected-inverted`, text `layer-01` (there is no "text on inverted" token; `layer-01` is the page surface and always the opposite of `layer-selected-inverted`; designers please add `text.inverse`). Gap between bubble and trigger 8px, arrow 12×6.

**Assumptions (not in Figma):** title 14px medium, description 12px; `gap` (16) and `actions-gap` (12) are unused (they belong to the Popover variants); `caret-offset` (16) is not used: the arrow follows the trigger centre, so for `align="start|end"` it is not exactly 16px from the edge; no shadow (no shadow token); `z-index: 1000` (no z-index token); Flutter has no arrow yet; each `GTooltip` carries its own provider, so there is no shared "skip delay" between neighbours.

## Accessibility (WCAG 2.2 AA)
- Opens on focus as well as hover; closes with Esc; stays open while the pointer is over the bubble (WCAG 1.4.13 hoverable).
- The trigger is described by the tooltip (`aria-describedby`); the trigger must have its own accessible name (an icon button needs `aria-label`). The tooltip is extra information, never the only label.
- Contrast: `layer.01` on `layer.selected-inverted` added to `contrast-pairs.json`; passes.

## Examples
```vue
<GTooltip title="Copy link" side="bottom">
  <button type="button" aria-label="Copy link">…</button>
</GTooltip>
```
```dart
GrowTooltip(title: 'Copy link', side: GrowTooltipSide.bottom, child: GrowIconButton(...));
```
