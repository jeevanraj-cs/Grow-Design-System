# Inline Message

- Figma: Grow - DS → "Inline Validation Message" `1701:1123` (State success / error / info / warning × Size s / m / l; Title Message, Show Description)
- Status: ready
- Behaviour: built from scratch

## Purpose
Say something about a field or section right where it is: a validation result, a hint, a warning. It stays until the page changes. For messages that vanish, use Snackbar.

## Anatomy
1. Icon (in a fixed box)
2. Title and optional description

## Properties
See `meta.json`: `intent`, `size`, `title`, `description`, `role`; slots `icon`, default.

## States
None (static). The text colour and icon follow `intent`.

## Tokens
`--g-inline-message-size-{s,m,l}-{gap (8), icon-box (16 / 20 / 28), icon-size (14 / 16 / 20), text-gap (2)}`. Title `text.<intent>` medium weight, description `text.secondary`, icon `icon.<intent>`.
**Assumptions (not in Figma):** font sizes s 12, m 14, l 16 for the title and 12, 12, 14 for the description; the text is centred on the icon box for one line; medium weight title; role `alert` for errors and `status` for others.

## Accessibility (WCAG 2.2 AA)
- A message that appears after the user acts must be announced: it is a live region (`status`, or `alert` for errors). Render it into the page when it should be announced; a region that is already full on load is not read out.
- Never rely on colour: the icon shape and the text carry the meaning.
- Tie it to its field: give the message an `id` and set `aria-describedby` on the input (Form Control does this for its own error text).
- Contrast: uses existing text and icon pairs; none new.

## Examples
```vue
<GInlineMessage intent="error" title="Email is already used" description="Try signing in instead." />
```
```dart
GrowInlineMessage(intent: GrowInlineMessageIntent.error, title: 'Email is already used');
```
