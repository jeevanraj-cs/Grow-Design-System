# Switch

- Figma: "Form Control - Items" `188:391`, Type=Switch (sizes 20 / 24)
- Status: ready
- Behaviour from: Reka UI `SwitchRoot` + `SwitchThumb`

## Purpose
Turns a setting on or off with immediate effect (notifications, dark mode). For choices submitted with a form use **Checkbox**.

## Anatomy
1. Track (`role="switch"`)
2. Thumb

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `size` | `20` `24` | `24` | Figma `Size` |
| v-model | boolean | false | Figma `State=Active`. Flutter: `value` + `onChanged` |
| `disabled` | boolean | false | |
| `required`, `name` | | | form support |

Label and description come from Form Control (2.16); give the switch `aria-label` meanwhile.

## States
off · on · hover · pressed · focus-visible · disabled. (Figma `Intermediate` does not apply to a switch.)

## Tokens
`--g-switch-size-<20|24>-{width,height,thumb-size}` (thumb 15.36 / 20.51px as exported). Track off `border-strong`, on `background-brand-primary` (hover/pressed: Button solid brand tokens), thumb `layer-01`, disabled `border-disabled` (on: `button-solid-brand-disabled`). The thumb's inset is `(height − thumb) / 2`; it moves by `width − height`.

## Accessibility (WCAG 2.2 AA)
`role="switch"`, `aria-checked`, Space toggles. Focus ring 2px `focus-blue`. Contrast: thumb `layer.01` on `background.brand-primary` is fine in light themes, fails in dark brand themes; on the off track (`border.strong`) it is ≈2.4:1 — Figma colour, fix list.

## Examples
```vue
<GSwitch v-model="dark" aria-label="Dark mode" />
```
```dart
GrowSwitch(value: dark, onChanged: (v) => setState(() => dark = v), semanticLabel: 'Dark mode');
```
