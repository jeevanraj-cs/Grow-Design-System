# Card

- Figma: Grow - DS → page Card → "Info Card" `1156:9086` (State Default / Hover / Focus / Disabled), "Callout Card" `1841:13462` (Type Image Left / Right × State), "Chip" `1842:18645` (the tags row)
- Status: ready
- Behaviour from: scratch

## Purpose
Groups related content about one thing. **Info** card: optional banner on top, tags, title, text, extra content, buttons. **Callout** card: text and a call to action with an image beside it.

## Anatomy
1. Image (optional)
2. Tags row (optional)
3. Title (`h3`) and description
4. Extra content (default slot)
5. Actions (optional)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `variant` | `info` `callout` | `info` | two Figma sets |
| `imagePosition` | `left` `right` | `right` | callout only |
| `title`, `description` | string | – | Figma `Title Text`, `Description` |
| `href` | string | – | whole card is an `<a>`. Flutter: `onTap` |
| `disabled` | boolean | false | |

Slots: `image`, `tags`, default, `actions`, `title`, `description`. Flutter: `GrowCard(variant:, imagePosition:, title:, description:, image:, tags:, child:, actions:, onTap:, enabled:)`.

Figma mapping: `Banner Image`, `Chip`, `Buttons`, `Content` (SLOT) → slots shown when you fill them (no boolean props). **Not built:** `Utility Bar`, `Status Indicator`, `Card - Indicators 1–3`, `Link Icon` — put them in the default slot; they have no tokens or layout of their own in Figma. Say if you want them as props.

## States
default · hover (link only: border `border-strong`) · focus-visible (2px `focus-blue`) · disabled (not a link, `border-disabled`, dimmed text).

## Tokens
Info: `--g-card-info-{radius,border-width,padding-y,padding-x,gap}`. Callout: `--g-card-callout-{radius,padding-y,padding-x,gap,content-gap}`. Tags: `--g-card-tags-gap`. Surface `layer-01`, border `border-subtle`.
**Assumptions (not in Figma):** callout uses the info border width; image takes 40% of a callout (stacks on screens ≤480px); title 16px semibold, description 14px secondary; Flutter image fixed by the image widget you pass; no shadow.

## Accessibility (WCAG 2.2 AA)
Title is an `h3` (change the level in your page if needed by using the `title` slot). A link card has one link for the whole card, so do not put another link or button inside it; use a plain card with `actions` instead. Contrast: existing text pairs on `layer.01`; disabled text is exempt.

## Examples
```vue
<GCard title="Pricing" description="Plans for every team" href="/pricing">
  <template #image><img src="…" alt="" /></template>
  <template #tags><GBadge>New</GBadge></template>
</GCard>
<GCard variant="callout" title="Get started" description="Set up in minutes">
  <template #actions><GButton>Start</GButton></template>
</GCard>
```
