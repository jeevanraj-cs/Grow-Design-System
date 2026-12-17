# Button

- Figma: Grow - DS → page Button → "Button Base — Updated" `4071:1229` (sizes) and "Button States — Updated" `4071:1358` (variants)
- Status: ready
- Behaviour from: scratch (native `<button>`)

## Purpose
Triggers an action (save, submit, delete). For an icon-only control use **Icon Button**; for related buttons side by side use **Button Group**. Do not use a button to navigate.

## Anatomy
1. Container
2. Leading icon (optional, slot)
3. Label
4. Trailing icon (optional, slot)
5. Spinner (while `loading`, replaces both icons)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `variant` | `solid` `toned` `outlined` `ghost` | `solid` | Figma `Style` |
| `intent` | `brand` `neutral` `danger` `warning` `success` `info` | `brand` | Figma `Type` (colour meaning) |
| `size` | `28` `32` `36` `40` `44` `48` `56` `64` | `40` | Figma `Size`, height in px |
| `disabled` | boolean | false | Figma `Button State=disabled` |
| `loading` | boolean | false | Figma `Button State=loading` |
| `type` | `button` `submit` `reset` | `button` | Native; not in Figma |

Slots: default (label), `icon-left`, `icon-right`. Event: `click`.
Flutter: `GrowButton(label:, onPressed:, variant:, intent:, size:, loading:, iconLeft:, iconRight:)`; `onPressed: null` = disabled.

Mapping notes:
- `Button State` default/hover/active/focus are interaction states, not props (plan §5).
- `has-icon-left/right` booleans are dropped: a slot being filled shows the icon.
- Figma slot `Button Group` belongs to the **Button Group** spec.

## States
default · hover · active · focus-visible · disabled · loading.
- Disabled: native `disabled`; not focusable.
- Loading: `aria-busy="true"`, `aria-disabled="true"`, stays focusable, click is ignored, keeps its colours, spinner replaces icons, label stays (width does not jump).

## Tokens
Layout from `tokens/component/button.json` per size (`--g-button-size-<n>-{height,padding-y,padding-x,gap,radius,icon-size}`, `--g-button-outlined-border-width`). Colours as in `meta.json`.

| Variant | Background (default / hover / active) | Text | Border |
|---|---|---|---|
| solid | `button-solid-<intent>-{default,hover,active}` | `text-on-color` | none |
| toned | `button-toned-<intent>-{default,hover,active}` | `text-brand-primary` (brand), `text-primary` | none |
| outlined | `layer-01`, `layer-01-hover`, `layer-01-active` | `text-brand-primary` (brand), `text-primary` | `border-strong` |
| ghost | transparent, `layer-01-hover`, `layer-01-active` | as outlined | none |

Intent → token key: `brand→primary`, `danger→error-danger`, `warning→alert-alert`, `success→success-success`, `info→info-info`, `neutral→neutral-neutral`.
Disabled: solid/toned `button-neutral-disabled` (solid brand: `button-solid-brand-disabled`); text `text-disabled`. Outlined keeps `layer-01` with `border-subtle`; ghost stays transparent.
Focus ring: 2px `focus-blue`, offset 2px.

**Assumptions (Figma gives no value; designers please confirm):**
- Font size per button size: 28→12, 32/36/40→14, 44/48→16, 56→18, 64→20 (`--g-font-size-*`), weight medium, line-height 1. Figma has no exported text styles (fix list: text styles).
- Outlined/ghost use the same colours for every intent (plan §4); only brand differs.
- Disabled outlined/ghost appearance (above) is not specified in the plan.

## Accessibility (WCAG 2.2 AA)
- Native `<button>`; keyboard Enter/Space; focus ring 3:1 (`focus.blue` is already in `contrast-pairs.json`).
- Accessible name from the label. Icon-only usage is **not** supported — use Icon Button.
- Contrast pairs added to `tokens/contrast-pairs.json`: `text.primary` on toned hover/active of all intents and on `layer.01-hover/active`; `text.brand-primary` on `button.toned.primary-active` and `layer.01-hover/active`. Existing pairs already cover solid and toned defaults.
- Result: 16 of the 19 new pairs pass. The 3 failures are `text.brand-primary` in **dark** modes (1.2–1.7:1), the known Figma issue "brand tokens have no dark-mode values" (fix list §brand on dark). Same cause as the existing `text.brand-primary` failures on surfaces.

## Do / Don't
- Do: one `solid brand` button per view for the main action; label starts with a verb.
- Do: use `loading` for async actions; do not remove the button.
- Don't: use colour alone to convey meaning; keep a label.
- Don't: change colours or spacing with custom CSS.

## Examples
```vue
<GButton>Save</GButton>
<GButton variant="outlined" intent="danger" size="36" :loading="saving">Delete</GButton>
<GButton variant="ghost"><template #icon-left><MyIcon /></template>Add</GButton>
```
```dart
GrowButton(label: 'Save', onPressed: save);
GrowButton(label: 'Delete', variant: GrowButtonVariant.outlined, intent: GrowButtonIntent.danger, size: GrowButtonSize.s36, loading: saving, onPressed: delete);
```
