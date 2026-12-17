# OTP

- Figma: Grow - DS → page OTP → "OTP Size" `3705:7929` (Size S / M / L / XL, Title Label, Description)
- Status: ready
- Behaviour from: Reka UI `PinInput*` (wrapped; Reka is never re-exported)

## Purpose
Enter a short verification code. One box per character; typing, pasting and phone autofill all work.

## Anatomy
1. Label and description (optional)
2. Row of `length` boxes (each is the Input box, square)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| v-model | string | `''` | the code so far |
| `length` | number | 6 | the library demo shows 4: set what you need |
| `type` | `numeric` `text` | `numeric` | |
| `mask` | boolean | false | |
| `size` | `s` `m` `l` `xl` | `l` | Figma `Size` |
| `invalid`, `disabled` | boolean | false | |
| `label`, `description` | string | – | Figma `Title Label`, `Description` |
| `ariaLabel`, `cellLabel` | string, function | English | translate |

Event `complete` (value). Inside a Form Control the field takes its `invalid` state.

## States
empty · filled · focus (the active box has the blue focus border) · invalid · disabled.

## Tokens
`--g-otp-base-{gap (8), section-gap (24)}`. Each box is `.g-field` with the Input height and radius for its size; width = height (square). Font 14px (s, m), 20px (l, xl). Same colours as Input.
**Assumptions (not in Figma):** default length 6; boxes are square; label 14px medium and description 12px secondary; the 24px section gap is between the label block and the boxes; no separator or dash between groups of boxes.

## Accessibility (WCAG 2.2 AA)
- The row is a `group` named by the label (or `ariaLabel`) and described by the description. Each box is named "Character n of N".
- The boxes carry `autocomplete="one-time-code"` so phones can fill it from SMS.
- Reka: Backspace goes back, arrows move, paste spreads over the boxes. A hidden input holds the whole value for forms.
- Contrast: same pairs as Input; none new.
- Flutter: built as one hidden text field behind drawn boxes (so paste and autofill work); a screen reader sees one text field, not N boxes.

## Examples
```vue
<GOtp v-model="code" :length="4" label="Verification code" description="We sent it by SMS" @complete="verify" />
```
```dart
GrowOtp(value: code, length: 4, onChanged: (v) => setState(() => code = v), onComplete: verify);
```
