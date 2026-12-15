# @grow/tokens

Platform outputs of the Grow tokens. **Generated — do not edit.** Source: `/tokens` (DTCG JSON from Figma).

Outputs (`npm run tokens:build`, ADR 0009):

| Output | Path | Use |
|---|---|---|
| CSS variables | `@grow/tokens/css` | `--g-text-primary`, product/theme blocks via `data-g-product` / `data-g-theme` |
| JS / TypeScript | `@grow/tokens` | `vars.text.primary` → `"var(--g-text-primary)"`, `applyTheme({ product, theme })`, `products`, `themes`, `features` |
| JSON | `@grow/tokens/json` | tooling, docs, AI manifest |
| Dart | `packages/flutter/lib/src/tokens/grow_tokens.g.dart` | `GrowBrandColors`, `GrowThemeColors`, `GrowPadding`, `GrowGap`, `GrowRadius` … |

Only **semantic** tokens are exported. Primitives stay internal (ADR 0002).

## Component layout tokens

Padding, gap, radius, sizes and border widths of every component, generated from Grow - DS.
They reference the foundation scale, so a change in Figma moves every component that uses that step.

```css
.g-button[data-size="40"] {
  height: var(--g-button-size-40-height);
  padding-inline: var(--g-button-size-40-padding-x);
  gap: var(--g-button-size-40-gap);
  border-radius: var(--g-button-size-40-radius);
}
```

```dart
final m = GrowButtonTokens.size40; // GrowButtonMetrics
SizedBox(height: m.height, child: Padding(padding: EdgeInsets.symmetric(horizontal: m.paddingX!)));
```

Every name is listed per component in the library (`npm run preview`).
