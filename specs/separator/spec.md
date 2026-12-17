# Separator

- Figma: Grow - DS → page Separator → "Separator" `668:4219` (variants by `Vert. / Horz.`)
- Status: ready
- Behaviour from: scratch (`<div role="separator">`)

## Purpose
Divides groups of content, menu items or toolbar actions. For empty space use spacing tokens.

## Anatomy
A single line.

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `orientation` | `horizontal` `vertical` | `horizontal` | Figma `Vert. / Horz.` is a boolean-like variant with values `True` / `False`. The component map treats `False` as vertical (the 24px length exists only there); I follow that. Designers please rename to `Orientation` |
| `strong` | boolean | false | Not a Figma property: both `separator.subtle` and `separator.strong` exist as colours, Figma does not say which one the component uses. Default subtle |
| `decorative` | boolean | false | Behaviour only |

## States
None.

## Tokens
| Part | Property | Token |
|---|---|---|
| Line | thickness | `--g-border-width-1` |
| Line, vertical | height | `--g-separator-vertical-length` (24px) / `GrowSeparatorTokens.vertical.length` |
| Line, horizontal | width | 100% of the container |
| Line | colour | `--g-separator-subtle` (default), `--g-separator-strong` (`strong`) |

Figma only fixes the vertical length. In a flex row the vertical separator keeps 24px; to match a taller row, wrap it or override the length through the container.

## Accessibility (WCAG 2.2 AA)
- `role="separator"`, `aria-orientation="vertical"` only when vertical. With `decorative`, `role="none"` and no ARIA.
- No text, so no text contrast pair. Meaningful dividers should not rely on the line alone (WCAG 1.4.11 asks 3:1 for parts needed to understand content); use `strong` or `decorative` accordingly.

## Do / Don't
- Do: use `decorative` when headings or spacing already separate the content.
- Don't: stack several separators or use one to create space.

## Examples
```vue
<GSeparator />
<GSeparator orientation="vertical" strong decorative />
```
```dart
const GrowSeparator();
const GrowSeparator(orientation: GrowSeparatorOrientation.vertical, strong: true);
```
