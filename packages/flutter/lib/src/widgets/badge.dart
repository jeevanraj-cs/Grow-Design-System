part of '../../grow_ui.dart';

/// Visual weight of a [GrowBadge].
enum GrowBadgeVariant { solid, toned }

/// Colour meaning of a [GrowBadge].
enum GrowBadgeIntent { brand, neutral, danger, warning, success, info }

/// Size of a [GrowBadge] (Figma S / M / L / XL).
enum GrowBadgeSize {
  s(GrowBadgeTokens.sizeS, GrowFontSize.s10),
  m(GrowBadgeTokens.sizeM, GrowFontSize.s12),
  l(GrowBadgeTokens.sizeL, GrowFontSize.s14),
  xl(GrowBadgeTokens.sizeXl, GrowFontSize.s16);

  const GrowBadgeSize(this.metrics, this.fontSize);

  final GrowBadgeMetrics metrics;
  final double fontSize;
}

/// Shape of a [GrowBadge].
enum GrowBadgeShape { rectangle, rounded }

/// Small static label. Spec: specs/badge/spec.md. Same props as `GBadge` (Vue).
class GrowBadge extends StatelessWidget {
  const GrowBadge({
    super.key,
    required this.label,
    this.variant = GrowBadgeVariant.toned,
    this.intent = GrowBadgeIntent.brand,
    this.size = GrowBadgeSize.m,
    this.shape = GrowBadgeShape.rectangle,
    this.iconLeft,
    this.iconRight,
  });

  final String label;
  final GrowBadgeVariant variant;
  final GrowBadgeIntent intent;
  final GrowBadgeSize size;
  final GrowBadgeShape shape;
  final Widget? iconLeft;
  final Widget? iconRight;

  @override
  Widget build(BuildContext context) {
    final g = context.grow;
    final t = g.theme;
    final b = g.brand;
    final m = size.metrics;

    final (Color bg, Color border) = switch ((variant, intent)) {
      (GrowBadgeVariant.solid, GrowBadgeIntent.brand) => (b.chipSolidBgDefault, const Color(0x00000000)),
      (GrowBadgeVariant.solid, GrowBadgeIntent.neutral) => (t.chipSolidNeutralBgDefault, const Color(0x00000000)),
      (GrowBadgeVariant.solid, GrowBadgeIntent.danger) => (t.chipSolidErrorBgDefault, const Color(0x00000000)),
      (GrowBadgeVariant.solid, GrowBadgeIntent.warning) => (t.chipSolidAlertBgDefault, const Color(0x00000000)),
      (GrowBadgeVariant.solid, GrowBadgeIntent.success) => (t.chipSolidSuccessBgDefault, const Color(0x00000000)),
      (GrowBadgeVariant.solid, GrowBadgeIntent.info) => (t.chipSolidInfoBgDefault, const Color(0x00000000)),
      (GrowBadgeVariant.toned, GrowBadgeIntent.brand) => (b.chipTonedBgDefault, b.chipTonedBorder),
      (GrowBadgeVariant.toned, GrowBadgeIntent.neutral) => (t.chipTonedNeutralBgDefault, t.chipTonedNeutralBorder),
      (GrowBadgeVariant.toned, GrowBadgeIntent.danger) => (t.chipTonedErrorBgDefault, t.chipTonedErrorBorder),
      (GrowBadgeVariant.toned, GrowBadgeIntent.warning) => (t.chipTonedAlertBgDefault, t.chipTonedAlertBorder),
      (GrowBadgeVariant.toned, GrowBadgeIntent.success) => (t.chipTonedSuccessBgDefault, t.chipTonedSuccessBorder),
      (GrowBadgeVariant.toned, GrowBadgeIntent.info) => (t.chipTonedInfoBgDefault, t.chipTonedInfoBorder),
    };
    final fg = variant == GrowBadgeVariant.solid
        ? t.textOnColor
        : (intent == GrowBadgeIntent.brand ? b.textBrandPrimary : t.textPrimary);
    final radius = shape == GrowBadgeShape.rounded
        ? GrowBadgeTokens.rounded.radius!
        : m.radius!;

    Widget icon(Widget w) => SizedBox(
          width: m.iconSize,
          height: m.iconSize,
          child: IconTheme(data: IconThemeData(color: fg, size: m.iconSize), child: w),
        );

    return DecoratedBox(
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(radius),
        border: Border.all(color: border, width: GrowBorderWidth.s1),
      ),
      child: Padding(
        padding: EdgeInsets.symmetric(horizontal: m.paddingX!, vertical: m.paddingY!),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (iconLeft != null) icon(iconLeft!),
            if (iconLeft != null) SizedBox(width: m.gap),
            Flexible(
              child: Text(
                label,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  color: fg,
                  fontSize: size.fontSize,
                  fontWeight: FontWeight.w500,
                  height: 1,
                  fontFamily: g.config.fontFamilyPrimary,
                ),
              ),
            ),
            if (iconRight != null) SizedBox(width: m.gap),
            if (iconRight != null) icon(iconRight!),
          ],
        ),
      ),
    );
  }
}
