# Combobox

- Figma: Grow - DS → page Combobox → "Combobox Template" `424:1964` (panel) and "Combobox Items" `424:1987` (item states)
- Status: ready
- Behaviour from: Reka UI `Combobox*` (wrapped; Reka is never re-exported)

## Purpose
Choose one or more values from a list that is too long to scan, by typing to filter. Same input box as **Input**.

## Anatomy
1. Field: (chips when multiple) · text input · chevron button
2. Panel under the field: optional group headings · options · empty message
3. Option: checkbox (multiple) · leading icon / image · label + description · trailing badge · tick (single, selected)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| v-model | string \| string[] | – | array when `multiple` |
| `options` | `{ value, label, description?, disabled?, group? }[]` | required | |
| `multiple` | boolean | false | Figma `Show Checkbox` |
| `placeholder` | string | – | |
| `size` | `s` `m` `l` `xl` | `m` | as Input |
| `invalid` | boolean | false | also from Form Control |
| `disabled` | boolean | false | |
| `v-model:open` | boolean | false | |
| `emptyText`, `toggleLabel` | string | `No results`, `Show options` | translate |

Slots `option-leading`, `option-trailing` (scope `{ option }`). Figma `Has Left Icon`, `Option Icon`, `Has Image`, `Has Badge`, `Has Secondary Text` are therefore the two slots and `description`; no props. Figma item `Type` Active / Hover / Pressed / Selected / Disabled are states; `State` Stroked / Plain = not built (see below). Flutter: `GrowCombobox(options:, values:, onChanged:)`.

## States
Field: as Input (hover, focus, invalid, disabled). Option: default · hover / keyboard highlight · pressed · selected · disabled. Panel opens on click, typing or the chevron; Esc or choosing (single) closes it.

## Tokens
`--g-combobox-panel-{padding (12), gap (12), radius (8), border-width (1)}`, `--g-combobox-item-{padding-y (12), padding-x (16), gap (12), radius (4)}`. Item colours reuse the Side Nav / library demo: `layer-01-hover`, `-active`, `-selected`.
**Assumptions (not in Figma):** the input is the field (Figma shows only the panel); filtering is "label contains the text", case-insensitive; the panel is as wide as the field, opens 4px below, max 20rem tall, scrolls; no shadow (the library demo had one, no token); `z-index` 1000 (no token); selected single option shows a brand tick; multiple shows chips in the field and a 16px checkbox per option; description 12px secondary; empty / group text uses `text-helper`.
**Not built:** Figma `Show Title` and `Has Search Bar` (a title and a search field inside the panel; the field itself already filters), the "Stroked / Plain" item style and the Error item type (no meaning found). Ask design.

## Accessibility (WCAG 2.2 AA)
- Reka: `role="combobox"` input with `aria-expanded`, `aria-controls`; `listbox` / `option`; arrow keys move the highlight, Enter picks, Esc closes.
- The chevron is a separate button named by `toggleLabel` (taken out of the tab order by Reka).
- Always label the field (Form Control or `aria-label`).
- Contrast: new pairs added for text and icon on `layer.01-hover / -active / -selected`; these fail in dark themes because of Figma's brand colours (same cause as other brand-on-dark failures).
- Flutter: arrow-key navigation is not done yet (pending).

## Examples
```vue
<GFormControl label="Team">
  <GCombobox v-model="team" :options="[{ value: 'design', label: 'Design' }, { value: 'eng', label: 'Engineering' }]" placeholder="Pick a team" />
</GFormControl>
```
```dart
GrowCombobox(options: options, values: {team}, onChanged: (v) => setState(() => team = v.first));
```
