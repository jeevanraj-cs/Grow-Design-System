# Metric Card

- Figma: Grow - DS → page Metric Card → "Metric Card" `942:380` (Variation Flat / Icon / Info / Graph) and "Indicator Type" `942:424` (Type +ve / −ve × HasFill × Icon)
- Status: ready
- Behaviour from: scratch

## Purpose
One key number with a title and an optional change indicator (revenue, users).

## Anatomy
1. Icon box (optional)
2. Title (+ info icon)
3. Value + trend indicator
4. Graph (optional)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `title` | string | required | |
| `value` | string \| number | required | format it before passing |
| `trend` | `positive` `negative` | – | shows the indicator when set with `trendValue` |
| `trendValue` | string | – | e.g. `8.2%` |
| `trendFilled` | boolean | true | Figma `HasFill` |
| `trendIcon` | boolean | true | Figma `Icon` |
| `trendLabel` | string | Increase / Decrease | screen-reader word; translate |

Figma `Variation` is not a prop: fill the slot `icon` (Icon), `info` (Info) or `graph` (Graph); none = Flat. Flutter: `GrowMetricCard(title:, value:, trend:, trendValue:, icon:, info:, graph:)`.

## Tokens
`--g-metric-card-base-{padding,gap,radius,border-width}`, `--g-metric-card-icon-box-{padding,radius,icon-size}`, `--g-metric-card-indicator-{padding-y,padding-x,gap,radius}`. Icon box: `icon-brand-primary` on `icon-brand-primary-bg`. Indicator: `text-success` on `support-success-background`, `text-error` on `support-error-background`.
**Assumptions (not in Figma):** title 12px secondary, value 24px semibold, indicator 12px medium; the arrow glyph is an inline SVG (icon set undecided); border `border-subtle`; the graph is supplied by you (no chart component).

## Accessibility
The arrow is decorative; a hidden word ("Increase" / "Decrease") precedes the value, so colour is not the only signal. Contrast: `text.success` on `support.success-background` is an existing pair (passes); the `text.error` pair is covered by the existing error pairs.

## Examples
```vue
<GMetricCard title="Active users" value="12,480" trend="positive" trend-value="8.2%">
  <template #icon><svg>…</svg></template>
</GMetricCard>
```
