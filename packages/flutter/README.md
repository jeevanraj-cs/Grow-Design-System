# grow_ui (Flutter)

Grow Design System for Flutter. Targets mobile and web (ADR 0008).

```dart
GrowTheme(
  product: GrowProduct.flowstax,
  theme: GrowThemeMode.lightWarm,
  child: MyApp(),
);

final colors = context.grow.colors;   // colors.textPrimary, colors.layer01 ...
```

- Tokens in `lib/src/tokens/` are **generated** from `/tokens` — do not edit.
- Widgets are Grow's own (no Material look), built on `FocusableActionDetector`, `OverlayPortal`, `RawAutocomplete`, `TableView` (ADR 0005).
- Widget props match `specs/<component>/meta.json` and the Vue API.
- Use from an app (until a private pub server exists):

```yaml
dependencies:
  grow_ui:
    git:
      url: <grow repo url>
      path: packages/flutter
```
