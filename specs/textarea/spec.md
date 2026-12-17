# Textarea

- Figma: Grow - DS → page Input → "Paragraph Size" `3677:6727` (Size S / M / L / XL)
- Status: ready
- Behaviour from: scratch (native `<textarea>`)
- Shares `field.css` with **Input** and **Searchbar**; same colours, states and accessibility rules as Input (`specs/input/spec.md`).

## Purpose
Multi-line text (comments, descriptions). For one line use **Input**.

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `size` | `s` `m` `l` `xl` | `m` | Figma `Size` |
| `invalid` `disabled` `readonly` | boolean | false | as Input |
| v-model | string | `''` | Flutter: `controller` / `onChanged` |

Native attributes (`rows`, `placeholder`, `maxlength`, …) go to the `<textarea>`. No slots. Flutter: `GrowTextarea(placeholder:, size:, invalid:, enabled:, readOnly:, controller:, onChanged:)`.

Label, helper text and character limit (Figma `Show Label`, `Char Limit`, …) belong to **Form Control**.

## States
As Input. The user can resize vertically (`resize: vertical`).

## Tokens
`--g-textarea-size-<n>-{min-height,padding-y,padding-x,radius}`; width and min-width come from `--g-input-size-<n>-{width,min-width}` (same Figma frame size). Colours as Input.
**Assumption:** font size as Input (12 / 14 / 14 / 16).

## Accessibility
Same as Input: label required, `aria-invalid` when invalid. Contrast pairs are the Input pairs (same field backgrounds).

## Examples
```vue
<GTextarea v-model="notes" rows="4" aria-label="Notes" />
```
```dart
GrowTextarea(controller: notes, placeholder: 'Notes');
```
