# Accordion

- Figma: Grow - DS → page Accordion → "Accordion Item" `110:501` (State body / head / tail = the item's place in the stack)
- Status: ready
- Behaviour from: Reka UI `Accordion*` (wrapped; Reka is never re-exported)

## Purpose
Lets people scan a list of headings and open only the ones they need (FAQs, settings groups). For a single section use **Collapsible**.

## Anatomy
1. Header: leading icon / avatar (optional), title, badge (optional), chevron
2. Content (opens below the header)

## Components
`GAccordion` (root) → `GAccordionItem` × n. Flutter: `GrowAccordion(items: [GrowAccordionItem(...)], openValues:, onChanged:)`.

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| v-model | string \| string[] | – | open value(s) |
| `multiple` | boolean | false | several open |
| `collapsible` | boolean | true | single mode only |
| `disabled` | boolean | false | whole accordion |
| item `value` | string | required | |
| item `title` | string | – | |
| item `disabled` | boolean | false | |

Item slots: default (content), `icon`, `avatar`, `badge`, `title`. Figma `Is open` / `Is close` are the open state (v-model), not props. Figma `State` body / head / tail is the item's position: the first item has rounded top corners, the last rounded bottom corners (CSS `:first-child` / `:last-child`), no prop.

## States
closed · open · hover (none) · focus-visible · disabled.

## Tokens
`--g-accordion-item-{padding,radius,gap,title-gap,icon-size}` (16, 8, 8, 8, 24). Surface `layer-01`, border `border-subtle` (1px, shared between neighbours).
**Assumptions (not in Figma):** title 16px semibold, content 14px `text-secondary`; the chevron is an inline SVG (icon set undecided) that turns 180°; open / close animation 150ms (off with reduced motion); the item has no hover colour; the whole header row is the button.

## Accessibility (WCAG 2.2 AA)
- Reka: heading (`h3`) with a button, `aria-expanded`, `aria-controls`, content `role="region"` labelled by the button; Up / Down / Home / End move between headers.
- Do not put interactive controls inside the header except the badge (decorative). Put them in the content.
- Contrast: text on `layer.01` uses existing pairs; no new pairs.

## Examples
```vue
<GAccordion v-model="open">
  <GAccordionItem value="a" title="What is Grow?">The design system for every CodeStax product.</GAccordionItem>
  <GAccordionItem value="b" title="Which platforms?">Vue, Flutter, React later.</GAccordionItem>
</GAccordion>
```
```dart
GrowAccordion(items: items, openValues: open, onChanged: (v) => setState(() => open = v));
```
