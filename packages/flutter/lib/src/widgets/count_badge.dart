part of '../../grow_ui.dart';

/// Size of a [GrowCountBadge] (Figma sets Count Badge / S, M, L, XL).
enum GrowCountBadgeSize {
  s(GrowCountBadgeTokens.sizeS, GrowFontSize.s10),
  m(GrowCountBadgeTokens.sizeM, GrowFontSize.s12),
  l(GrowCountBadgeTokens.sizeL, GrowFontSize.s12),
  xl(GrowCountBadgeTokens.sizeXl, GrowFontSize.s14);

  const GrowCountBadgeSize(this.metrics, this.fontSize);

  final GrowCountBadgeMetrics metrics;
  final double fontSize;
}

/// Shape of a [GrowCountBadge] (Figma "Standard" / "Fully Rounded").
enum GrowCountBadgeShape { standard, fullyRounded }

/// Small brand-coloured number pill. Spec: specs/count-badge/spec.md.
/// Same props as `GCountBadge` (Vue). Wrap in [Semantics] to give the number a meaning.
class GrowCountBadge extends StatelessWidget {
  const GrowCountBadge({
    super.key,
    required this.count,
    this.size = GrowCountBadgeSize.m,
    this.shape = GrowCountBadgeShape.standard,
  });

  final String count;
  final GrowCountBadgeSize size;
  final GrowCountBadgeShape shape;

  @override
  Widget build(BuildContext context) {
    final g = context.grow;
    final m = size.metrics;
    final fontSize = size.fontSize;
    final lineHeight = fontSize * 1.5; // spec: line-height 1.5, min-width 1.5em
    final radius = shape == GrowCountBadgeShape.fullyRounded ? GrowRadius.full : m.radius!;

    return DecoratedBox(
      decoration: BoxDecoration(
        color: g.brand.backgroundBrandPrimary,
        borderRadius: BorderRadius.circular(radius),
      ),
      child: ConstrainedBox(
        constraints: BoxConstraints(minWidth: lineHeight),
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: m.paddingX!),
          child: Text(
            count,
            textAlign: TextAlign.center,
            maxLines: 1,
            style: TextStyle(
              color: g.theme.textOnColor,
              fontSize: fontSize,
              fontWeight: FontWeight.w500,
              height: 1.5,
              fontFamily: g.config.fontFamilyPrimary,
              fontFeatures: const [FontFeature.tabularFigures()],
            ),
          ),
        ),
      ),
    );
  }
}
