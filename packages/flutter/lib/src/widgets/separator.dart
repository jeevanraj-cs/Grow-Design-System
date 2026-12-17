part of '../../grow_ui.dart';

/// Direction of a [GrowSeparator].
enum GrowSeparatorOrientation { horizontal, vertical }

/// A thin dividing line. Spec: specs/separator/spec.md. Same props as `GSeparator` (Vue).
///
/// Horizontal fills the available width; vertical is
/// [GrowSeparatorTokens.vertical] long.
class GrowSeparator extends StatelessWidget {
  const GrowSeparator({
    super.key,
    this.orientation = GrowSeparatorOrientation.horizontal,
    this.strong = false,
    this.decorative = false,
  });

  final GrowSeparatorOrientation orientation;
  final bool strong;

  /// Hide from assistive technology.
  final bool decorative;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final color = strong ? t.separatorStrong : t.separatorSubtle;
    final vertical = orientation == GrowSeparatorOrientation.vertical;
    final line = SizedBox(
      width: vertical ? GrowBorderWidth.s1 : null,
      height: vertical ? GrowSeparatorTokens.vertical.length : GrowBorderWidth.s1,
      child: ColoredBox(color: color),
    );
    return decorative ? ExcludeSemantics(child: line) : Semantics(container: true, child: line);
  }
}
