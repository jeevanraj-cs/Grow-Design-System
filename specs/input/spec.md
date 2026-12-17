# Input

- Figma: Grow - DS → page Input → "Free Text Size" `3677:6724` (variants by Size S / M / L / XL)
- Status: ready
- Behaviour from: scratch (native `<input>`)
- Shares `field.css` (`.g-field`) with **Textarea** and **Searchbar**.

## Purpose
Single-line text entry (name, email, number). Use **Textarea** for several lines, **Searchbar** for search, **Form Control** for the label, helper text and character counter around it.

## Anatomy
1. Field container (border, background)
2. Leading icon (optional, slot)
3. Text / placeholder
4. Units (optional, slot)
5. Trailing icon (optional, slot)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `size` | `s` `m` `l` `xl` | `m` | Figma `Size` |
| `invalid` | boolean | false | error state |
| `disabled` | boolean | false | |
| `readonly` | boolean | false | |
| v-model | string \| number | `''` | Flutter: `controller` or `value` + `onChanged` |

Native attributes (`placeholder`, `name`, `id`, `type`, `autocomplete`, `aria-*`) go to the `<input>`; `class` and `style` go to the wrapper. Slots: `icon-left`, `icon-right`, `units`. Flutter: `GrowInput(placeholder:, iconLeft:, iconRight:, units:, size:, invalid:, enabled:, readOnly:, controller:, onChanged:)`.

Not in this component (moved to **Form Control**, task 2.16): Figma `Show Label`, `Show Mandatory`, `Show (Optional)`, `Show Info Icon`, `Char Limit`, `Show Char Limit`, and the helper text under the field. Figma `Dropdown Text` belongs to **Combobox**.

## States
default · hover · focus-within · invalid · disabled · readonly. Hover and focus are interaction states, not props.

## Tokens
Layout from `tokens/component/input.json`: `--g-input-size-<s|m|l|xl>-{height,width,min-width,padding-y,padding-x,radius,border-width}`. Colours: see `meta.json` (background `field-01`, hover `field-01-hover`, border `border-strong`, focus `field-focused-blue`, error `field-error` + `border-error`, disabled `field-disabled` + `border-disabled` + `text-disabled`, text `text-primary`, placeholder `text-placeholder`, icon `icon-secondary`, units `text-helper`). Focus: 2px outline in `field-focused-blue` plus the border colour.

**Assumptions (Figma gives no text or icon size for the field; designers please confirm):** font size S 12, M 14, L 14, XL 16; field icon 16px (S, M) / 20px (L, XL) from `--g-icon-size-*`; gap between parts `--g-gap-2`; the field keeps the Figma `width` (280–400px, max 100% of the parent).

## Accessibility (WCAG 2.2 AA)
- A visible label (or `aria-label`) is **required**; use Form Control for the label.
- Error: `aria-invalid="true"`; tell the user what is wrong in text next to the field (not colour alone).
- Pairs added to `contrast-pairs.json`: `text.primary` on `field.01-hover` / `field.error` (pass); `text.placeholder` on `field.01-hover`; UI `border.strong`, `border.error`, `field.focused-blue`, `icon.primary`, `icon.secondary` on `field.01`, `field.01-hover`, `field.error`.
- **Known Figma failures:** `text.placeholder` (≈2.1–2.4:1) and `border.strong` / `border.error` (≈2.2–3.0:1) do not reach AA on field backgrounds; same root cause as the existing `border.strong` and `text.placeholder` entries in the fix list. `field.focused-blue`, `icon.*` pass.

## Do / Don't
- Do: use `type` for the right keyboard (`email`, `tel`, `number`).
- Don't: use placeholder as the label.

## Examples
```vue
<GInput v-model="name" placeholder="Full name" aria-label="Full name" />
<GInput v-model="weight" size="l" invalid><template #units>kg</template></GInput>
```
```dart
GrowInput(controller: name, placeholder: 'Full name');
```
