# Icon Button

- Figma: Grow - DS → page Button → "Icon Button Base — Updated" `4073:1304`
- Status: ready
- Behaviour from: scratch (native `<button>`)

## Purpose
A square button with only an icon (close, add, more). Use **Button** when a text label fits. Because there is no text, an accessible name is **required**.

## Anatomy
1. Container (square)
2. Icon (slot)
3. Spinner (while `loading`, replaces the icon)

## Properties
Same as Button except: no label, no icon slots, one default slot for the icon, and `ariaLabel` is required.

| Prop | Values | Default | Notes |
|---|---|---|---|
| `ariaLabel` | string | — (required) | Vue `ariaLabel`, Flutter `ariaLabel`; rendered as `aria-label` / semantics label |
| `variant` | `solid` `toned` `outlined` `ghost` | `solid` | as Button |
| `intent` | `brand` `neutral` `danger` `warning` `success` `info` | `brand` | as Button |
| `size` | `28` `32` `36` `40` `44` `48` `56` `64` | `40` | width = height |
| `disabled` | boolean | false | |
| `loading` | boolean | false | |
| `type` | `button` `submit` `reset` | `button` | native |

Figma only defines **Size** for the icon button base; the colour variants are taken from Button (`Style`, `Type`). Flutter: `GrowIconButton(icon:, ariaLabel:, onPressed:, …)`; `onPressed: null` = disabled.

## States
As Button: default · hover · active · focus-visible · disabled · loading.

## Tokens
Layout from `tokens/component/icon-button.json`: `--g-icon-button-size-<n>-{size,padding,radius,icon-size}`; Flutter `GrowIconButtonTokens.size40.size`. Colours: identical to Button (spec table). Focus ring 2px `focus-blue`.
CSS: the element carries `g-button` (colours, states, spinner) plus `g-icon-button g-icon-button--size-<n>` (size). Do not use `g-icon-button` alone.

## Accessibility (WCAG 2.2 AA)
- Native `<button>` with required `aria-label`; icon is `aria-hidden`.
- Colours and contrast pairs are the Button pairs (the icon is drawn in the Button text colour); no new pairs. Icons need 3:1, text pairs already require 4.5:1.
- Minimum target size: sizes 28 and 32 are below the 44px recommendation; WCAG 2.2 AA (2.5.8) needs 24px, so all sizes pass. Prefer ≥ 36 on touch.

## Do / Don't
- Do: describe the action in `ariaLabel` ("Close", not "X").
- Don't: use for actions that need explaining; use Button with a label.

## Examples
```vue
<GIconButton aria-label="Close" variant="ghost" intent="neutral"><CloseIcon /></GIconButton>
```
```dart
GrowIconButton(ariaLabel: 'Close', icon: Icon(Icons.close), variant: GrowButtonVariant.ghost, onPressed: close);
```
