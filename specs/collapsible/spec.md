# Collapsible

- Figma: Grow - DS → page Collapsible → "Collapsible" `701:1177` (Open True / False; `Collapsible 01–05` = the item rows)
- Status: ready
- Behaviour from: Reka UI `CollapsibleRoot`, `CollapsibleTrigger`, `CollapsibleContent` (wrapped; Reka is never re-exported)

## Purpose
Hides secondary content behind a heading, for example "3 starred repositories" where the first is always visible. For a group of such sections use **Accordion**.

## Anatomy
1. Header: title (left), chevron toggle (right)
2. Preview content (always shown, optional)
3. Collapsible content (shown when open)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `v-model:open` | boolean | false | Flutter: `open` + `onChanged` |
| `title` | string | – | Figma `Title` |
| `disabled` | boolean | false | Flutter: `enabled` |

Slots: default (content when open), `preview`, `title`. Figma's `Collapsible 01…05` booleans are just the rows you put in the `preview` and default slots; no props. Flutter: `GrowCollapsible(title:, open:, onChanged:, preview:, child:)`.

## States
closed · open · toggle hover · focus-visible · disabled.

## Tokens
`--g-collapsible-base-{gap (8), trigger-padding-x (16), trigger-gap (16)}`. Toggle icon 16px (`--g-icon-size-16`).
**Assumptions (not in Figma):** the toggle is only the chevron (the title is not clickable); title 14px semibold; chevron inline SVG turning 180° in 150ms (off with reduced motion); items inside are yours to style (the library demo wraps them in surfaces).

## Accessibility (WCAG 2.2 AA)
Reka: the toggle is a `button` with `aria-expanded` and `aria-controls`; here its name is the title (`aria-labelledby`). Enter and Space toggle. Content is removed from the page when closed. Contrast: text on the page background (existing pairs); icon pairs `icon.secondary` / `icon.primary` exist.

## Examples
```vue
<GCollapsible v-model:open="open" title="3 starred repositories">
  <template #preview><div class="repo">grow/tokens</div></template>
  <div class="repo">grow/vue</div>
  <div class="repo">grow/flutter</div>
</GCollapsible>
```
```dart
GrowCollapsible(title: '3 starred', open: open, onChanged: (v) => setState(() => open = v), preview: Text('grow/tokens'), child: Text('grow/vue'));
```
