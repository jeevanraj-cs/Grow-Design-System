part of '../../grow_ui.dart';

/// Resolved Grow tokens for one product × theme mode (ADR 0007).
@immutable
class GrowThemeData {
  const GrowThemeData({required this.product, required this.mode});

  final GrowProduct product;
  final GrowThemeMode mode;

  /// Brand colours of [product] (`--g-*` brand tokens on the web).
  GrowBrandColors get brand => product.colors;

  /// Theme colours of [mode] (`--g-*` theme tokens on the web).
  GrowThemeColors get theme => mode.colors;

  /// Fonts and feature flags of [product].
  GrowBrandConfig get config => GrowBrandConfig.of(product);

  Brightness get brightness => mode.isDark ? Brightness.dark : Brightness.light;

  GrowThemeData copyWith({GrowProduct? product, GrowThemeMode? mode}) =>
      GrowThemeData(product: product ?? this.product, mode: mode ?? this.mode);

  @override
  bool operator ==(Object other) =>
      other is GrowThemeData && other.product == product && other.mode == mode;

  @override
  int get hashCode => Object.hash(product, mode);
}

/// Provides Grow tokens to the widget tree. Nest it to override a subtree
/// (e.g. a dark sidebar), like `data-g-theme` on a web element.
class GrowTheme extends InheritedWidget {
  GrowTheme({
    super.key,
    GrowProduct product = GrowProduct.flowstax,
    GrowThemeMode mode = GrowThemeMode.lightWarm,
    required super.child,
  }) : data = GrowThemeData(product: product, mode: mode);

  const GrowTheme.data({super.key, required this.data, required super.child});

  final GrowThemeData data;

  static GrowThemeData of(BuildContext context) {
    final theme = context.dependOnInheritedWidgetOfExactType<GrowTheme>();
    assert(theme != null, 'No GrowTheme found above this widget. Wrap your app in GrowTheme.');
    return theme!.data;
  }

  static GrowThemeData? maybeOf(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<GrowTheme>()?.data;

  @override
  bool updateShouldNotify(GrowTheme oldWidget) => data != oldWidget.data;
}

extension GrowContext on BuildContext {
  /// Shortcut for [GrowTheme.of]: `context.grow.theme.textPrimary`.
  GrowThemeData get grow => GrowTheme.of(this);
}
