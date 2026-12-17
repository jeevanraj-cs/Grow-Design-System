# Checkbox

- Figma: Grow - DS → page Form Control → "Form Control - Items" `188:391` (Type Checkbox / Radio / Switch × Size 24 / 20 × State). **Radio** has its own spec (`specs/radio`) and **Switch** too (`specs/switch`); the three share `checkbox.css`.
- Status: ready
- Behaviour from: Reka UI `CheckboxRoot` + `CheckboxIndicator` (wrapped; Reka is never re-exported)

## Purpose
Select one or more options, or one yes/no choice that is submitted later. For an immediate setting use **Switch**; for exactly one of several options use **Radio**.

## Anatomy
1. Box (button with `role="checkbox"`)
2. Mark: check or dash (indeterminate), inline SVG

The label, description and layout around the box come from **Form Control** (task 2.16); this component is the box only. Give it an accessible name with `aria-label` or a `<label for>` / the Form Control.

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `size` | `20` `24` | `24` | Figma `Size` |
| v-model | `true` `false` `'indeterminate'` | `false` | Figma `State` Active (checked) / Intermediate. Flutter: `value` (`bool?`, `null` = indeterminate) + `onChanged` |
| `disabled` | boolean | false | Figma `State=Disabled` |
| `invalid` | boolean | false | not in Figma; error border |
| `required`, `name`, `value` | | | form support (Reka) |

Figma `State` Default / Focus are interaction states, not props.

## States
unchecked · checked · indeterminate · hover · pressed · focus-visible · disabled · invalid.

## Tokens
Layout: `--g-checkbox-size-<20|24>-{size,radius,border-width}` (border 1.5px as exported; the border-width scale has no 1.5, listed in the fix list). Colours: see `meta.json` (unchecked `field-01` + `border-strong`; checked `background-brand-primary` with `icon-on-color`; hover and pressed reuse the solid-brand button colours so they follow the half-step rule; disabled `field-disabled`/`border-disabled`, checked disabled `button-solid-brand-disabled`).

**Assumptions (not in Figma):** the mark is drawn at 70% of the box; hover/pressed colours of the checked box are the Button solid brand hover/active tokens; invalid uses `border-error`.

## Accessibility (WCAG 2.2 AA)
- Native semantics via Reka: `role="checkbox"`, `aria-checked` (`mixed` when indeterminate), keyboard Space.
- Focus ring: 2px `focus-blue`, offset 2px.
- Pairs added to `contrast-pairs.json`: `icon.on-color` on `background.brand-primary` (passes), `layer.01` on `background.brand-primary` and on `border.strong` (switch thumb, shared). Known Figma failures: `border.strong` on field backgrounds is ≈2.3:1 (needs 3:1), so an **unchecked** box border is below AA until Figma's `border-strong` is darkened (fix list).

## Do / Don't
- Do: always give a visible label (Form Control).
- Don't: use for mutually exclusive options; don't use indeterminate unless a group is partly selected.

## Examples
```vue
<GCheckbox v-model="accepted" aria-label="Accept terms" />
<GCheckbox v-model="state" size="20" />   <!-- state: true | false | 'indeterminate' -->
```
```dart
GrowCheckbox(value: accepted, onChanged: (v) => setState(() => accepted = v), semanticLabel: 'Accept terms');
```
