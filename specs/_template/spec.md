# <Component name>

> Copy this folder to `specs/<component-name>/` (kebab-case). Write the spec **before** code. Every platform implements from it.

- Figma: <link to the component set in Grow - DS>
- Status: draft | in review | ready | implemented (Vue / Flutter / React)
- Behaviour from: scratch | Reka UI `<Primitive>` | TanStack Table

## Purpose
One or two sentences: what it is for, and when **not** to use it (name the alternative component).

## Anatomy
Numbered parts, matching Figma layer names:
1. Container
2. Label
3. Leading icon (optional)

## Properties
Derived from `figma.json` with the naming rules in `docs/development-plan.md` §5 (Style → `variant`, colour Type → `intent`, states are not props, icons are slots). Mirrored in `meta.json`. Note every non-obvious mapping below the table.

| Prop | Values | Default | Notes |
|---|---|---|---|
| `variant` | | | |
| `size` | | | |

## States
default · hover · active · focus-visible · disabled · (loading / selected / invalid if relevant)
Hover and active are interaction states, never props (ADR 0003 for colours).

## Tokens
Every colour, spacing, radius and type value used, per part and state. No raw values.

| Part / state | Property | Token |
|---|---|---|
| Container / default | background | `button.solid.primary-default` |

## Accessibility (WCAG 2.2 AA)
- Role / element:
- Keyboard:
- Focus: visible ring `focus.*`, 3:1 against its background
- Screen reader: accessible name, announced state
- Contrast pairs added to `tokens/contrast-pairs.json`:

## Do / Don't
- Do:
- Don't:

## Examples
Short Vue and Flutter snippets of the common cases.
