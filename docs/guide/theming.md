# Theme

A screen's look comes from two independent choices: the **product** (brand colours and font) and the **theme** (light or dark, and the neutral family). Any product works in any theme: 4 products × 9 themes = 36 combinations, with no rebuild.

## Products

`flowstax` (default) · `finstax` · `launch-pad` · `helpstax` — they change brand colours (`*-brand-*` tokens) and `--g-font-family-primary`.

## Themes

| Theme | Mode | Neutral family | Page / layers |
|---|---|---|---|
| `light-warm` (default) | light | warm | tinted page, white layers |
| `light-warm-w` | light | warm | white page, tinted layers |
| `light-cool` | light | cool | tinted page, white layers |
| `light-cool-w` | light | cool | white page, tinted layers |
| `light-neutral` | light | grey | tinted page, white layers |
| `light-neutral-w` | light | grey | white page, tinted layers |
| `dark-warm` | dark | warm | |
| `dark-cool` | dark | cool | |
| `dark-neutral` | dark | grey | |

Use the `-w` themes when the page itself should be white (forms, documents); use the others for dashboards where white cards sit on a tinted page.

## Web

Set both attributes once, on `<html>`:

```html
<html data-g-product="finstax" data-g-theme="dark-cool">
```

Or from JavaScript:

```ts
import { applyTheme, products, themes } from '@grow/tokens'

applyTheme({ product: 'helpstax', theme: 'light-neutral' })
```

Any element can switch a **part** of the page — for example a dark sidebar in a light app:

```html
<aside data-g-theme="dark-warm"> … </aside>
```

Follow the user's system setting:

```ts
const dark = matchMedia('(prefers-color-scheme: dark)')
const sync = () => applyTheme({ theme: dark.matches ? 'dark-warm' : 'light-warm' })
dark.addEventListener('change', sync)
sync()
```

## Flutter

```dart
GrowTheme(
  product: GrowProduct.finstax,
  mode: GrowThemeMode.darkCool,
  child: MyApp(),
);

final g = context.grow;
g.theme.layer01;            // theme colours
g.brand.backgroundBrandPrimary; // product colours
```

`GrowTheme` can be nested to theme part of the tree.

## Product feature flags

Each product also exports feature flags from Figma (e.g. `has-notification`, `has-user-details`), used by navigation components: `import { features } from '@grow/tokens'`.

## Rules

- Never pick a colour based on the theme in code — tokens already change.
- Test every screen in one light and one dark theme, and in a second product.

## Preview

All themes for the selected product, side by side. Each tile sets `data-g-theme` on its own container.
