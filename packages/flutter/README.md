# grow_ui (Flutter)

Grow Design System for Flutter. Targets mobile and web (ADR 0008).

```dart
GrowTheme(
  product: GrowProduct.flowstax,
  mode: GrowThemeMode.lightWarm,
  child: MyApp(),
);

final g = context.grow;
Container(
  color: g.theme.layer01,                       // theme colours
  padding: const EdgeInsets.all(GrowPadding.p4), // foundation
  child: Text('Hi', style: TextStyle(color: g.brand.textBrandPrimary, fontSize: GrowFontSize.s14)),
);
```

- `lib/src/tokens/grow_tokens.g.dart` is **generated** by `npm run tokens:build` — do not edit.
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
