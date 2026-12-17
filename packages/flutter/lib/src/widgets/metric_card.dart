part of '../../grow_ui.dart';

enum GrowMetricTrend { positive, negative }

/// One number with a title and an optional trend. Spec: specs/metric-card/spec.md.
/// Same props as `GMetricCard` (Vue). Figma Variation: pass [icon], [info] or [graph].
class GrowMetricCard extends StatelessWidget {
  const GrowMetricCard({
    super.key,
    required this.title,
    required this.value,
    this.trend,
    this.trendValue,
    this.trendFilled = true,
    this.trendIcon = true,
    this.trendLabel,
    this.icon,
    this.info,
    this.graph,
  });

  final String title;
  final String value;
  final GrowMetricTrend? trend;
  final String? trendValue;
  final bool trendFilled;
  final bool trendIcon;

  /// Screen-reader word before the value; default Increase / Decrease.
  final String? trendLabel;
  final Widget? icon;
  final Widget? info;
  final Widget? graph;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final b = GrowMetricCardTokens.base;
    final box = GrowMetricCardTokens.iconBox;
    final ind = GrowMetricCardTokens.indicator;
    final positive = trend == GrowMetricTrend.positive;

    Widget? indicator;
    if (trend != null && trendValue != null) {
      final fg = positive ? t.textSuccess : t.textError;
      indicator = Semantics(
        label: '${trendLabel ?? (positive ? 'Increase' : 'Decrease')} $trendValue',
        child: ExcludeSemantics(
          child: Container(
            padding: EdgeInsets.symmetric(horizontal: ind.paddingX!, vertical: ind.paddingY!),
            decoration: BoxDecoration(
              color: trendFilled ? (positive ? t.supportSuccessBackground : t.supportErrorBackground) : null,
              borderRadius: BorderRadius.circular(ind.radius!),
            ),
            child: Row(mainAxisSize: MainAxisSize.min, children: [
              if (trendIcon) ...[
                SizedBox(width: GrowIconSize.s12, height: GrowIconSize.s12, child: CustomPaint(painter: _TrendPainter(positive, fg))),
                SizedBox(width: ind.gap),
              ],
              Text(trendValue!, style: TextStyle(fontSize: GrowFontSize.s12, height: 1.25, fontWeight: GrowFontWeight.medium, color: fg)),
            ]),
          ),
        ),
      );
    }

    return Container(
      padding: EdgeInsets.all(b.padding!),
      decoration: BoxDecoration(
        color: t.layer01,
        borderRadius: BorderRadius.circular(b.radius!),
        border: Border.all(color: t.borderSubtle, width: b.borderWidth!),
      ),
      child: Row(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.center, children: [
        if (icon != null) ...[
          Container(
            padding: EdgeInsets.all(box.padding!),
            decoration: BoxDecoration(color: context.grow.brand.iconBrandPrimaryBg, borderRadius: BorderRadius.circular(box.radius!)),
            child: SizedBox(
              width: box.iconSize,
              height: box.iconSize,
              child: IconTheme(data: IconThemeData(color: context.grow.brand.iconBrandPrimary, size: box.iconSize), child: icon!),
            ),
          ),
          SizedBox(width: b.gap),
        ],
        Flexible(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
            Row(mainAxisSize: MainAxisSize.min, children: [
              Flexible(child: Text(title, style: TextStyle(fontSize: GrowFontSize.s12, height: 1.25, color: t.textSecondary))),
              if (info != null)
                Padding(
                  padding: const EdgeInsets.only(left: GrowGap.s1),
                  child: IconTheme(data: IconThemeData(color: t.iconInfo, size: GrowIconSize.s14), child: info!),
                ),
            ]),
            const SizedBox(height: GrowGap.s1),
            Wrap(crossAxisAlignment: WrapCrossAlignment.center, spacing: GrowGap.s2, runSpacing: GrowGap.s1, children: [
              Text(value,
                  style: TextStyle(
                      fontSize: GrowFontSize.s24,
                      height: 1.2,
                      fontWeight: GrowFontWeight.semibold,
                      color: t.textPrimary,
                      fontFeatures: const [FontFeature.tabularFigures()])),
              if (indicator != null) indicator,
            ]),
          ]),
        ),
        if (graph != null) ...[SizedBox(width: b.gap), graph!],
      ]),
    );
  }
}

class _TrendPainter extends CustomPainter {
  _TrendPainter(this.up, this.color);
  final bool up;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 12;
    final p = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5 * u
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    final path = Path();
    if (up) {
      path
        ..moveTo(3 * u, 8.5 * u)
        ..lineTo(8.5 * u, 3 * u)
        ..moveTo(4.5 * u, 3 * u)
        ..lineTo(8.5 * u, 3 * u)
        ..lineTo(8.5 * u, 7 * u);
    } else {
      path
        ..moveTo(3 * u, 3.5 * u)
        ..lineTo(8.5 * u, 9 * u)
        ..moveTo(4.5 * u, 9 * u)
        ..lineTo(8.5 * u, 9 * u)
        ..lineTo(8.5 * u, 5 * u);
    }
    canvas.drawPath(path, p);
  }

  @override
  bool shouldRepaint(_TrendPainter old) => old.up != up || old.color != color;
}
