# Colour

Grow has its own colour system, defined in Figma and generated into code. It has **three layers**. Product code only uses the last two.

| Layer | Where it lives | Example | Used in code? |
|---|---|---|---|
| **Primitives** | Figma *Grow - Colors* | `neutral/warm/900`, `semantic/red/600`, `supporting/teal/500` | No — internal |
| **Brand tokens** (one set per product) | Figma *Grow - DS · Brand Tokens* | `background.brand-primary`, `text.brand-primary` | Yes |
| **Theme tokens** (one set per theme) | Figma *Grow - DS · Theme Tokens* | `text.primary`, `layer.01`, `border.subtle`, `support.error` | Yes |

## Primitive palettes

- **Neutral** — `warm`, `cool`, `grey`, plus `pure` (white/black) and `overlay`. Each theme is built on one neutral family.
- **Semantic** — `red` (error), `amber` (alert), `green` (success), `blue` (info).
- **Supporting** — cyan, emerald, fuchsia, indigo, lime, orange, pink, purple, rose, sky, teal, violet, yellow: for charts, tags and illustrations.
- **Brand** — one palette per product (`brand-primary`, `brand-secondary`, `brand-accent`, shades 50–950).

## Token groups

| Group | Use for | Examples |
|---|---|---|
| `background` | the page and brand areas | `--g-background`, `--g-background-brand-primary`, `--g-background-overlay` |
| `layer` | surfaces placed on the page: cards, panels, rows | `--g-layer-01`, `--g-layer-02`, `--g-layer-01-hover`, `--g-layer-01-selected` |
| `text` | all text | `--g-text-primary`, `--g-text-secondary`, `--g-text-on-color`, `--g-text-error` |
| `icon` | icons, and tinted icon backgrounds (`-bg`) | `--g-icon-primary`, `--g-icon-brand-primary-bg` |
| `border` | outlines and dividers | `--g-border-subtle`, `--g-border-strong`, `--g-border-error` |
| `field` | input backgrounds and focus | `--g-field-01`, `--g-field-focused-blue` |
| `link` | links | `--g-link-primary`, `--g-link-visited` |
| `support` | status colours and their tints | `--g-support-error`, `--g-support-success-background` |
| `button`, `chip` | component colours by style and intent | `--g-button-solid-primary-default` |
| `focus` | focus rings | `--g-focus-blue` |

## Layers

Surfaces stack like sheets of paper, as in IBM Carbon: the page is `background`, a card on it is `layer-01`, something inside the card is `layer-02`, and so on. Each layer has `-hover`, `-active` and `-selected` states.

## Hover and pressed colours

Hover colours are **generated, never picked by hand** (ADR 0003):

- Hover = half a step on the shade scale, mixed in OKLab. Shades 50–600 get darker, 700–950 get lighter.
- Active / pressed = two full steps. Selected = one full step.

Use the `-hover`, `-active` and `-selected` tokens; never write your own.

## Contrast

Every text/background and icon/background pair in `tokens/contrast-pairs.json` is checked in all 36 product × theme combinations against **WCAG 2.2 AA** (4.5:1 text, 3:1 UI). The latest result is in `reports/contrast-report.md`; known failures come from Figma values and are tracked in `docs/figma-fix-list.md`.

## All colours

The swatches below show the live values for the product and theme selected in the header. Click a swatch to copy its CSS variable.
