part of '../../grow_ui.dart';

enum GrowSideNavVariant { curve, sharp, tree }

/// Something in the list of a [GrowSideNav].
sealed class GrowSideNavEntry {
  const GrowSideNavEntry();
}

class GrowSideNavHeading extends GrowSideNavEntry {
  const GrowSideNavHeading(this.label, {this.block = false});
  final String label;
  final bool block;
}

class GrowSideNavSeparator extends GrowSideNavEntry {
  const GrowSideNavSeparator();
}

class GrowSideNavSubItem {
  const GrowSideNavSubItem({required this.label, this.onTap, this.selected = false, this.enabled = true});
  final String label;
  final VoidCallback? onTap;
  final bool selected;
  final bool enabled;
}

/// A link, or (with [children]) a group that opens a sub-menu.
class GrowSideNavItem extends GrowSideNavEntry {
  const GrowSideNavItem({required this.label, this.icon, this.onTap, this.selected = false, this.enabled = true, this.tag, this.shortcut, this.children = const [], this.initiallyOpen = false});
  final String label;
  final Widget? icon;
  final VoidCallback? onTap;
  final bool selected;
  final bool enabled;
  final String? tag;
  final String? shortcut;
  final List<GrowSideNavSubItem> children;
  final bool initiallyOpen;
}

/// Side navigation. Spec: specs/side-nav/spec.md. Same props as `GSideNav` (Vue), with the items given as a list.
/// Controlled collapse: pass [collapsed] and update it in [onCollapsedChanged].
class GrowSideNav extends StatefulWidget {
  const GrowSideNav({
    super.key,
    required this.entries,
    this.variant = GrowSideNavVariant.curve,
    this.collapsed = false,
    this.onCollapsedChanged,
    this.header,
    this.semanticLabel = 'Main',
    this.collapseLabel = 'Collapse sidebar',
    this.expandLabel = 'Expand sidebar',
  });

  final List<GrowSideNavEntry> entries;
  final GrowSideNavVariant variant;
  final bool collapsed;

  /// Shows the collapse button when set.
  final ValueChanged<bool>? onCollapsedChanged;
  final Widget? header;
  final String semanticLabel;
  final String collapseLabel;
  final String expandLabel;

  @override
  State<GrowSideNav> createState() => _GrowSideNavState();
}

class _GrowSideNavState extends State<GrowSideNav> {
  final Map<int, bool> _open = {};

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final base = GrowSideNavTokens.base;
    final item = GrowSideNavTokens.item;
    final sharp = GrowSideNavTokens.itemSharp;
    final sub = GrowSideNavTokens.subitem;
    final head = GrowSideNavTokens.heading;
    final sep = GrowSideNavTokens.separator;
    final tog = GrowSideNavTokens.toggle;
    final font = context.grow.config.fontFamilyPrimary;
    final collapsed = widget.collapsed;
    final style = TextStyle(fontSize: GrowFontSize.s14, fontFamily: font, decoration: TextDecoration.none, height: 1.4);
    final railWidth = item.iconSize! + 2 * item.padding! + 2 * base.paddingX! + GrowBorderWidth.s1;
    final radius = switch (widget.variant) { GrowSideNavVariant.sharp => 0.0, _ => item.radius! };
    final pad = widget.variant == GrowSideNavVariant.sharp ? EdgeInsets.symmetric(horizontal: sharp.paddingX!, vertical: sharp.paddingY!) : EdgeInsets.all(item.padding!);

    Widget glyph(Widget? icon, Color color, double size) => SizedBox(width: size, height: size, child: icon == null ? null : IconTheme(data: IconThemeData(color: color, size: size), child: icon));

    Widget rowFor(GrowSideNavItem it, int index) {
      final hasSub = it.children.isNotEmpty;
      final open = _open[index] ?? it.initiallyOpen;
      final selected = it.selected && (!hasSub || !open);
      final fg = !it.enabled ? t.textDisabled : selected ? context.grow.brand.textBrandPrimary : t.textSecondary;
      final ic = !it.enabled ? t.iconDisabled : selected ? context.grow.brand.iconBrandPrimary : t.iconSecondary;
      final label = Text(it.label, maxLines: 1, overflow: TextOverflow.ellipsis, style: style.copyWith(color: fg, fontWeight: selected ? GrowFontWeight.medium : GrowFontWeight.normal));
      final inner = Row(children: [
        if (it.icon != null) ...[glyph(it.icon, ic, item.iconSize!), if (!collapsed) SizedBox(width: item.gap)],
        if (!collapsed) ...[
          Expanded(child: label),
          if (it.tag != null) ...[SizedBox(width: item.gap), GrowBadge(label: it.tag!, size: GrowBadgeSize.s)],
          if (it.shortcut != null) ...[SizedBox(width: item.gap), Text(it.shortcut!, style: style.copyWith(fontSize: GrowFontSize.s12, color: t.textSecondary))],
          if (hasSub) ...[SizedBox(width: item.gap), AnimatedRotation(turns: open ? 0.5 : 0, duration: const Duration(milliseconds: 160), child: SizedBox(width: sub.iconSize, height: sub.iconSize, child: CustomPaint(painter: _SideNavChevron(t.iconSecondary))))],
        ],
      ]);
      void tap() {
        if (!it.enabled) return;
        if (hasSub) {
          if (collapsed) {
            widget.onCollapsedChanged?.call(false);
            setState(() => _open[index] = true);
          } else {
            setState(() => _open[index] = !open);
          }
        }
        it.onTap?.call();
      }

      Widget button = _SideNavButton(
        enabled: it.enabled,
        selected: selected,
        radius: radius,
        padding: pad,
        onTap: tap,
        semanticLabel: it.label,
        expanded: hasSub ? open : null,
        tree: widget.variant == GrowSideNavVariant.tree,
        edgeBar: widget.variant == GrowSideNavVariant.sharp && selected ? context.grow.brand.borderBrandSolid : null,
        hover: t.layer01Hover,
        active: t.layer01Active,
        selectedColor: t.layer01Selected,
        focus: t.focusBlue,
        child: inner,
      );
      if (collapsed) button = GrowTooltip(title: it.label, side: GrowTooltipSide.right, child: button);
      final children = <Widget>[button];
      if (hasSub && open && !collapsed) {
        final guide = widget.variant == GrowSideNavVariant.tree;
        children.add(Padding(
          padding: EdgeInsets.only(top: base.groupGap!, left: guide ? item.padding! + item.iconSize! / 2 : 0),
          child: Container(
            padding: EdgeInsets.only(left: guide ? item.gap! : 0),
            decoration: guide ? BoxDecoration(border: Border(left: BorderSide(color: t.borderSubtle, width: GrowBorderWidth.s1))) : null,
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              for (final s in it.children) ...[
                _SideNavButton(
                  enabled: s.enabled,
                  selected: s.selected && widget.variant != GrowSideNavVariant.tree,
                  radius: widget.variant == GrowSideNavVariant.sharp ? 0 : sub.radius!,
                  padding: EdgeInsets.symmetric(horizontal: sub.paddingX!, vertical: sub.paddingY!),
                  onTap: s.onTap,
                  semanticLabel: s.label,
                  selectedFlag: s.selected,
                  hover: t.layer01Hover,
                  active: t.layer01Active,
                  selectedColor: t.layer01Selected,
                  focus: t.focusBlue,
                  child: Text(s.label, style: style.copyWith(color: !s.enabled ? t.textDisabled : s.selected ? context.grow.brand.textBrandPrimary : t.textSecondary, fontWeight: s.selected ? GrowFontWeight.medium : GrowFontWeight.normal)),
                ),
                SizedBox(height: base.groupGap),
              ],
            ]),
          ),
        ));
      }
      return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: children);
    }

    final list = <Widget>[];
    for (var i = 0; i < widget.entries.length; i++) {
      final e = widget.entries[i];
      switch (e) {
        case GrowSideNavHeading():
          if (!collapsed) {
            list.add(Container(
              padding: EdgeInsets.symmetric(vertical: head.paddingY!, horizontal: item.padding!),
              decoration: e.block ? BoxDecoration(color: t.layer02, borderRadius: BorderRadius.circular(sub.radius!)) : null,
              child: Text(e.label, style: style.copyWith(fontSize: GrowFontSize.s12, fontWeight: GrowFontWeight.medium, color: t.textSecondary)),
            ));
          }
        case GrowSideNavSeparator():
          list.add(Padding(padding: EdgeInsets.symmetric(vertical: sep.paddingY!), child: Container(height: GrowBorderWidth.s1, color: t.borderSubtle)));
        case GrowSideNavItem():
          list.add(rowFor(e, i));
      }
      list.add(SizedBox(height: base.groupGap));
    }

    Widget? toggle;
    if (widget.onCollapsedChanged != null) {
      toggle = GestureDetector(
        onTap: () => widget.onCollapsedChanged!(!collapsed),
        behavior: HitTestBehavior.opaque,
        child: Semantics(
          button: true,
          label: collapsed ? widget.expandLabel : widget.collapseLabel,
          excludeSemantics: true,
          onTap: () => widget.onCollapsedChanged!(!collapsed),
          child: Padding(padding: EdgeInsets.all(tog.padding!), child: SizedBox(width: tog.iconSize, height: tog.iconSize, child: CustomPaint(painter: _SideNavToggleGlyph(t.iconSecondary, collapsed)))),
        ),
      );
    }

    return Semantics(
      container: true,
      explicitChildNodes: true,
      label: widget.semanticLabel,
      child: Container(
        width: collapsed ? railWidth : base.width,
        padding: EdgeInsets.symmetric(horizontal: base.paddingX!, vertical: base.paddingY!),
        decoration: BoxDecoration(color: t.layer01, border: Border(right: BorderSide(color: t.borderSubtle, width: GrowBorderWidth.s1))),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          if (widget.header != null) ...[widget.header!, SizedBox(height: base.groupGap)],
          Expanded(child: SingleChildScrollView(child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: list))),
          if (toggle != null) Align(alignment: collapsed ? Alignment.center : Alignment.centerLeft, child: toggle),
        ]),
      ),
    );
  }
}

class _SideNavButton extends StatefulWidget {
  const _SideNavButton({required this.child, required this.enabled, required this.selected, required this.radius, required this.padding, required this.onTap, required this.semanticLabel, required this.hover, required this.active, required this.selectedColor, required this.focus, this.expanded, this.tree = false, this.edgeBar, this.selectedFlag});
  final Widget child;
  final bool enabled, selected, tree;
  final double radius;
  final EdgeInsets padding;
  final VoidCallback? onTap;
  final String semanticLabel;
  final bool? expanded;
  final bool? selectedFlag;
  final Color? edgeBar;
  final Color hover, active, selectedColor, focus;

  @override
  State<_SideNavButton> createState() => _SideNavButtonState();
}

class _SideNavButtonState extends State<_SideNavButton> {
  bool _hovered = false, _pressed = false, _focused = false;

  @override
  Widget build(BuildContext context) {
    final on = widget.enabled;
    Color? bg;
    if (widget.selected && !widget.tree) bg = widget.selectedColor;
    if (_hovered && on && !widget.tree) bg = widget.hover;
    if (_pressed && on) bg = widget.active;
    return FocusableActionDetector(
      enabled: on,
      mouseCursor: on ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
      onShowHoverHighlight: (v) => setState(() => _hovered = v),
      onShowFocusHighlight: (v) => setState(() => _focused = v),
      actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onTap?.call())},
      shortcuts: const {SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(), SingleActivator(LogicalKeyboardKey.space): ActivateIntent()},
      child: GestureDetector(
        onTap: on ? widget.onTap : null,
        onTapDown: (_) => setState(() => _pressed = true),
        onTapUp: (_) => setState(() => _pressed = false),
        onTapCancel: () => setState(() => _pressed = false),
        behavior: HitTestBehavior.opaque,
        child: Semantics(
          button: widget.onTap != null || widget.expanded != null,
          link: widget.expanded == null && widget.selectedFlag == null && widget.onTap != null,
          enabled: on,
          selected: widget.selectedFlag ?? widget.selected,
          expanded: widget.expanded,
          label: widget.semanticLabel,
          excludeSemantics: true,
          onTap: on ? widget.onTap : null,
          child: Container(
            padding: widget.padding,
            decoration: BoxDecoration(
              color: bg,
              borderRadius: BorderRadius.circular(widget.radius),
              border: _focused ? Border.all(color: widget.focus, width: GrowBorderWidth.s2) : null,
              boxShadow: widget.edgeBar == null ? null : [BoxShadow(color: widget.edgeBar!, offset: const Offset(-GrowBorderWidth.s2, 0))],
            ),
            child: widget.child,
          ),
        ),
      ),
    );
  }
}

class _SideNavChevron extends CustomPainter {
  _SideNavChevron(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.5 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round;
    canvas.drawPath(Path()..moveTo(4 * u, 6 * u)..lineTo(8 * u, 10 * u)..lineTo(12 * u, 6 * u), p);
  }

  @override
  bool shouldRepaint(_SideNavChevron old) => old.color != color;
}

class _SideNavToggleGlyph extends CustomPainter {
  _SideNavToggleGlyph(this.color, this.collapsed);
  final Color color;
  final bool collapsed;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 20;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.5 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round;
    canvas.drawRRect(RRect.fromRectAndRadius(Rect.fromLTWH(3 * u, 4 * u, 14 * u, 12 * u), Radius.circular(2 * u)), p);
    canvas.drawLine(Offset(8 * u, 4 * u), Offset(8 * u, 16 * u), p);
    final path = collapsed
        ? (Path()..moveTo(11.5 * u, 8.5 * u)..lineTo(13 * u, 10 * u)..lineTo(11.5 * u, 11.5 * u))
        : (Path()..moveTo(13 * u, 8.5 * u)..lineTo(11.5 * u, 10 * u)..lineTo(13 * u, 11.5 * u));
    canvas.drawPath(path, p);
  }

  @override
  bool shouldRepaint(_SideNavToggleGlyph old) => old.color != color || old.collapsed != collapsed;
}
