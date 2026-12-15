# Rules

These rules apply to every product screen built with Grow DS, by people and by AI tools. Reviews check them.

## Colour

1. **Use semantic tokens only** — `var(--g-text-primary)`, `context.grow.theme.layer01`.
2. **Never** use hex, rgb, hsl, Tailwind colour classes (`bg-purple-500`) or palette shades (`purple-500`) in product code.
3. Pick tokens by **role**, not by look: text on a surface is `text-*`, surfaces are `layer-*` / `background-*`, borders are `border-*`, icons are `icon-*`, statuses are `support-*`.
4. Brand colour comes from **brand tokens** (`*-brand-*`), so the same screen works in every product.
5. **Do not create hover or pressed colours.** Use the generated `-hover` / `-active` tokens.

## Spacing and size

6. Use the component's own tokens for its layout (`--g-button-size-40-padding-x`). For page layout use the scale: `--g-padding-p-*` inside a box, `--g-gap-*` between items.
7. **No raw px** for spacing, radius, font size or icon size.
8. Radius: controls `radius-md`, cards and panels `radius-lg` / `radius-xl`, pills `radius-full`.

## Typography

9. Use `--g-font-family-primary` for UI text (it changes per product) and `--g-font-family-mono` for code and numbers in tables.
10. Use the font-size and weight tokens; do not set line-height or letter-spacing by hand on components.

## Components

11. **Use a Grow component when one exists.** Do not rebuild buttons, inputs, dialogs or menus.
12. Use the props exactly as documented. Interaction states (hover, focus, pressed) are never props.
13. Do not override component styles with `!important` or deep selectors. If you need a new variant, ask the design system team.
14. Icons go into the component's icon slot (`#icon-left` in Vue, `iconLeft:` in Flutter).

## Accessibility (WCAG 2.2 AA)

15. Text contrast **4.5:1** (large text 3:1); icons, borders of inputs and focus rings **3:1**.
16. Every interactive element is reachable and usable with the keyboard, in a logical order, with a visible focus ring (`--g-focus-blue`).
17. Every control has an accessible name: a visible label, or `aria-label` for icon-only buttons.
18. Do not use colour alone to show meaning — add an icon or text to errors and statuses.
19. Click and touch targets at least **24 × 24 px** (WCAG 2.5.8); prefer 40 px on touch screens.
20. Respect `prefers-reduced-motion`.

## Theming

21. Set the product and theme once at the app root (`data-g-product`, `data-g-theme` or `GrowTheme`).
22. Never check the theme in code to pick a colour (`isDark ? '#fff' : '#000'`). Tokens already change with the theme.
23. A part of the page may use another theme by setting `data-g-theme` on its container (e.g. a dark sidebar).

## Changing the system

24. Tokens and component layout are generated from Figma. To change a value, change Figma and re-export; never edit `tokens/**/*.json` or `dist/`.
25. New components start with a spec (`specs/<component>/spec.md`) and follow `docs/development-plan.md`.
26. Third-party libraries are added by the design system team only, pinned to an exact version and wrapped.

## Quick check before you merge

- [ ] No hex / rgb / px values in my styles
- [ ] Only Grow components and tokens used
- [ ] Works in a light and a dark theme, and in another product
- [ ] Keyboard only: I can reach and use everything, focus is visible
- [ ] Icon-only buttons have `aria-label`
