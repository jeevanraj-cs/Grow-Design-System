part of '../../grow_ui.dart';

/// Size of a [GrowAvatar] (Figma xxs … 2xl = 16 … 64 px).
enum GrowAvatarSize {
  xxs(GrowAvatarTokens.sizeXxs, GrowAvatarTokens.roundedXxs),
  xs(GrowAvatarTokens.sizeXs, GrowAvatarTokens.roundedXs),
  sm(GrowAvatarTokens.sizeSm, GrowAvatarTokens.roundedSm),
  md(GrowAvatarTokens.sizeMd, GrowAvatarTokens.roundedMd),
  lg(GrowAvatarTokens.sizeLg, GrowAvatarTokens.roundedLg),
  xl(GrowAvatarTokens.sizeXl, GrowAvatarTokens.roundedXl),
  xxl(GrowAvatarTokens.size2xl, GrowAvatarTokens.rounded2xl);

  const GrowAvatarSize(this.circle, this.rounded);

  final GrowAvatarMetrics circle;
  final GrowAvatarMetrics rounded;
}

/// Shape of a [GrowAvatar].
enum GrowAvatarShape { circle, rounded }

/// Layout of a [GrowAvatarGroup] (Figma State Stacked / Spaced).
enum GrowAvatarGroupLayout { stacked, spaced }

/// Picture or initials. Spec: specs/avatar/spec.md. Same props as `GAvatar` (Vue).
/// Shows [initials] when there is no [image] or it fails to load.
class GrowAvatar extends StatelessWidget {
  const GrowAvatar({
    super.key,
    this.image,
    this.initials,
    this.semanticLabel,
    this.size,
    this.shape = GrowAvatarShape.circle,
  });

  final ImageProvider? image;
  final String? initials;

  /// Name of the person (Vue `alt`). Leave null when the name is next to the avatar.
  final String? semanticLabel;

  /// Defaults to the size of the enclosing [GrowAvatarGroup], else md.
  final GrowAvatarSize? size;
  final GrowAvatarShape shape;

  @override
  Widget build(BuildContext context) {
    final g = context.grow;
    final group = _GrowAvatarGroupScope.maybeOf(context);
    final s = size ?? group?.size ?? GrowAvatarSize.md;
    final dimension = s.circle.size!;
    final radius = shape == GrowAvatarShape.circle ? s.circle.radius! : s.rounded.radius!;
    final borderRadius = BorderRadius.circular(radius);
    final fallback = Center(
      child: Text(
        initials ?? '',
        maxLines: 1,
        style: TextStyle(
          color: g.brand.textBrandPrimary,
          fontSize: dimension * 0.4,
          fontWeight: FontWeight.w600,
          height: 1,
          fontFamily: g.config.fontFamilyPrimary,
        ),
      ),
    );

    Widget avatar = SizedBox(
      width: dimension,
      height: dimension,
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: g.brand.backgroundBrandSubtle,
          borderRadius: borderRadius,
          border: Border.all(color: g.theme.borderSubtle, width: GrowBorderWidth.s1),
        ),
        child: ClipRRect(
          borderRadius: borderRadius,
          child: image != null
              ? Image(
                  image: image!,
                  fit: BoxFit.cover,
                  excludeFromSemantics: true,
                  errorBuilder: (_, __, ___) => fallback,
                )
              : fallback,
        ),
      ),
    );

    if (group != null && group.layout == GrowAvatarGroupLayout.stacked) {
      // Ring in the page background so overlapping avatars stay distinct.
      avatar = Stack(
        clipBehavior: Clip.none,
        children: [
          Positioned(
            left: -GrowBorderWidth.s2,
            top: -GrowBorderWidth.s2,
            right: -GrowBorderWidth.s2,
            bottom: -GrowBorderWidth.s2,
            child: DecoratedBox(
              decoration: BoxDecoration(
                color: g.theme.background,
                borderRadius: BorderRadius.circular(radius + GrowBorderWidth.s2),
              ),
            ),
          ),
          avatar,
        ],
      );
    }

    return Semantics(
      image: image != null && semanticLabel != null,
      label: semanticLabel,
      child: ExcludeSemantics(excluding: semanticLabel != null, child: avatar),
    );
  }
}

class _GrowAvatarGroupScope extends InheritedWidget {
  const _GrowAvatarGroupScope({
    required this.size,
    required this.layout,
    required super.child,
  });

  final GrowAvatarSize size;
  final GrowAvatarGroupLayout layout;

  static _GrowAvatarGroupScope? maybeOf(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<_GrowAvatarGroupScope>();

  @override
  bool updateShouldNotify(_GrowAvatarGroupScope old) => size != old.size || layout != old.layout;
}

/// Several avatars in one row. Spec: specs/avatar/spec.md. Same props as `GAvatarGroup` (Vue).
/// With [max], only the first [max] are shown, followed by a `+N` avatar.
class GrowAvatarGroup extends StatelessWidget {
  const GrowAvatarGroup({
    super.key,
    required this.children,
    this.layout = GrowAvatarGroupLayout.stacked,
    this.size = GrowAvatarSize.md,
    this.max,
    this.ariaLabel,
  });

  final List<Widget> children;
  final GrowAvatarGroupLayout layout;
  final GrowAvatarSize size;
  final int? max;
  final String? ariaLabel;

  @override
  Widget build(BuildContext context) {
    final shown = (max != null && children.length > max!) ? children.take(max!).toList() : children;
    final rest = children.length - shown.length;
    final items = <Widget>[
      ...shown,
      if (rest > 0)
        GrowAvatar(initials: '+$rest', semanticLabel: '$rest more'),
    ];
    final dimension = size.circle.size!;

    final Widget row;
    if (layout == GrowAvatarGroupLayout.stacked) {
      final step = dimension + GrowAvatarTokens.groupStacked.overlap!;
      row = SizedBox(
        width: items.isEmpty ? 0 : step * (items.length - 1) + dimension,
        height: dimension,
        child: Stack(
          clipBehavior: Clip.none,
          children: [
            for (var i = 0; i < items.length; i++) Positioned(left: i * step, top: 0, child: items[i]),
          ],
        ),
      );
    } else {
      row = Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (var i = 0; i < items.length; i++) ...[
            if (i > 0) SizedBox(width: GrowAvatarTokens.groupSpaced.gap),
            items[i],
          ],
        ],
      );
    }

    return Semantics(
      container: true,
      label: ariaLabel,
      child: _GrowAvatarGroupScope(size: size, layout: layout, child: row),
    );
  }
}
