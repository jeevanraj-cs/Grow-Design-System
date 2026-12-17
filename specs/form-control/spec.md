# Form Control

- Figma: Grow - DS → page Form Control → "Form Control - Template" `188:262` (item layout) and the label / hint parts of the Input set `3677:6724` (`Show Label`, `Show Mandatory`, `Show (Optional)`, `Show Info Icon`, `Show Char Limit`, `Char Limit`)
- Status: ready
- Behaviour from: scratch

## Purpose
Gives a field its text: a label, a required / optional marker, an optional info icon, helper or error text and a character counter. A second layout puts a title and description next to a checkbox, radio or switch.

## Two parts
| Part | Wraps | Vue | Flutter |
|---|---|---|---|
| Field layout | Input, Textarea, Searchbar | `GFormControl` | `GrowFormControl` |
| Item layout (Figma Template: `Left Icon`/`Right Icon` = the control, `Title`, `Description`) | Checkbox, Radio, Switch | `GFormItem` | `GrowFormItem` |

## Anatomy (field layout)
1. Label row: label, `*` or `(Optional)`, info icon
2. Field (slot)
3. Hint row: helper or error text (error has an icon) · counter `12/100` on the right

## Properties — `GFormControl`
| Prop | Values | Default | Notes |
|---|---|---|---|
| `label` | string | – | Figma `Show Label` |
| `size` | `s` `m` `l` `xl` | `m` | match the field; sets gaps and icon size |
| `mandatory` | boolean | false | `*` in the error colour + hidden word "required" |
| `optional` | boolean | false | "(Optional)"; ignored when `mandatory` |
| `helper` | string | – | |
| `error` | string | – | replaces `helper`; fields inside become invalid |
| `count`, `charLimit` | number | – | counter shows when `charLimit` is set; red when over |
| `optionalText`, `mandatoryLabel` | string | English | translate |

Slots: default (the field), `label`, `info`, `helper`. Flutter: `GrowFormControl(label:, child:, size:, mandatory:, optional:, info:, helper:, error:, count:, charLimit:)`.
`GFormItem`: props `title`, `description`, `disabled`; default slot = the control; slots `title`, `description`. Flutter: `GrowFormItem(control:, title:, description:, onTap:, enabled:)`.

## Behaviour
- **Vue wiring:** `GFormControl` gives a unique `id` to the field inside (unless the field already has one), links the label with `for`, adds `aria-describedby` for the hint and sets `aria-invalid` when `error` is set. Nothing to pass by hand.
- **Flutter:** no id system; pass the same text to the field's `semanticLabel`. The error text is a live region.
- Counter does not stop typing; use `maxlength` on the field if you want a hard limit. It is hidden from screen readers (the field announces nothing extra).
- `GFormItem` is a `<label>`, so clicking the title or description toggles the control. Give the control no own label.

## Tokens
Gaps and icon size: `--g-input-size-<s|m|l|xl>-{label-gap (8), hint-gap (4), hint-icon-size (12/14/16/20)}`; item gap `--g-form-control-base-gap` (12). Colours in `meta.json`.
**Assumptions (not in Figma):** label 12 / 14 / 14 / 16 px medium weight; hint and counter 12 / 12 / 14 / 14 px; `*` gap 4px; item title and description 14px (title medium); error icon is a small inline circle-exclamation SVG; info icon is a slot because the icon set and Tooltip (2.17) are not decided; counter format `n/limit`.

## Accessibility (WCAG 2.2 AA)
- A visible label is the accessible name; the marker `*` is `aria-hidden` and a hidden word replaces it.
- Errors are text with an icon, not colour alone.
- Contrast: `text.label`, `text.helper`, `text.error` are already in `contrast-pairs.json`; no new pairs. Known Figma failures for these colours stay in the fix list.

## Examples
```vue
<GFormControl label="Email" mandatory helper="We never share it" :error="err">
  <GInput v-model="email" type="email" />
</GFormControl>

<GFormItem title="Notifications" description="Email me weekly">
  <GSwitch v-model="on" />
</GFormItem>
```
```dart
GrowFormControl(label: 'Email', mandatory: true, helper: 'We never share it', child: GrowInput(semanticLabel: 'Email'));
```
