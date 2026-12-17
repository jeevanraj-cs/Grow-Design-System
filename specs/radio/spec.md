# Radio

- Figma: "Form Control - Items" `188:391`, Type=Radio (shared set with Checkbox and Switch; no `figma.json` of its own — see `specs/checkbox/figma.json`)
- Status: ready
- Behaviour from: Reka UI `RadioGroupRoot`, `RadioGroupItem`, `RadioGroupIndicator`

## Purpose
Choose exactly one option from a short list. For several choices use **Checkbox**; for long lists use **Combobox**.

## Anatomy
Group (`role="radiogroup"`) → options. Each option: circle + dot. Labels come from Form Control.

## Properties
`GRadioGroup`: `v-model` (string), `size` (`20` `24`, default `24`, given to its radios), `disabled`, `required`, `name`, `orientation` (`vertical` default, `horizontal`).
`GRadio`: `value` (required), `size` (inherits the group), `disabled`, `invalid`.
Flutter: `GrowRadioGroup(value:, onChanged:, children: [GrowRadio(value: 'a')])`.

`orientation` and the group spacing (`gap.3`, the Form Control item gap) are **not in Figma** (assumption).

## Tokens
Circle: `--g-checkbox-size-<n>-{size,border-width}` (Figma has no radio tokens; same sizes as the checkbox), `radius.full`; dot 40% of the circle; colours as Checkbox (checked: `background-brand-primary`, dot `icon-on-color`).

## Accessibility
Reka provides the radiogroup role and roving focus: Arrow keys move and select, Tab enters and leaves the group. Give the group an accessible name (`aria-label` / `aria-labelledby`). Contrast: same pairs and the same known `border-strong` failure as Checkbox.

## Examples
```vue
<GRadioGroup v-model="plan" aria-label="Plan">
  <GRadio value="free" aria-label="Free" />
  <GRadio value="pro" aria-label="Pro" />
</GRadioGroup>
```
