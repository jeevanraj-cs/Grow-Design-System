part of '../../grow_ui.dart';

/// One step of the trail. `onTap` replaces the web `href`: navigate in your own router.
@immutable
class GrowBreadcrumbItem {
  const GrowBreadcrumbItem({required this.label, this.onTap, this.enabled = true});
  final String label;
  final VoidCallback? onTap;
  final bool enabled;
}

/// Path to the current page. Spec: specs/breadcrumb/spec.md. Same props as `GBreadcrumb` (Vue).
/// The last item is the current page. Long trails keep the first and the last items and fold the rest into a "..." menu.
class GrowBreadcrumb extends StatefulWidget {
  const GrowBreadcrumb({super.key, required this.items, this.maxItems = 4, this.semanticLabel = 'Breadcrumb', this.moreLabel = 'Show hidden pages'});

  final List<GrowBreadcrumbItem> items;
  final int maxItems;
  final String semanticLabel;
  final String moreLabel;

  @override
  State<GrowBreadcrumb> createState() => _GrowBreadcrumbState();
}

class _GrowBreadcrumbState extends State<GrowBreadcrumb> {
  final _portal = OverlayPortalController();
  final _link = LayerLink();

  void _toggle() => _portal.isShowing ? _portal.hide() : _portal.show();

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final base = GrowBreadcrumbTokens.base;
    final item = GrowBreadcrumbTokens.item;
    final ell = GrowBreadcrumbTokens.ellipsis;
    final menu = GrowBreadcrumbTokens.menuItem;
    final font = context.grow.config.fontFamilyPrimary;
    final style = TextStyle(fontSize: GrowFontSize.s14, fontFamily: font, decoration: TextDecoration.none, height: 1.4);

    final all = widget.items;
    final last = all.length - 1;
    final keep = math.max(widget.maxItems, 3);
    final fold = all.length > keep;
    final tail = keep - 2;
    final hidden = fold ? all.sublist(1, all.length - tail) : const <GrowBreadcrumbItem>[];

    Widget crumb(int i) {
      final it = all[i];
      if (i == last) {
        return Semantics(label: it.label, value: 'current page', excludeSemantics: true, child: Text(it.label, style: style.copyWith(color: t.textPrimary, fontWeight: GrowFontWeight.medium)));
      }
      return _BreadcrumbLink(label: it.label, onTap: it.enabled ? it.onTap : null, style: style, color: t.linkSecondary, hover: t.linkSecondaryHover, disabled: t.linkDisabled, focus: t.focusBlue);
    }

    final sep = SizedBox(width: item.iconSize, height: item.iconSize, child: CustomPaint(painter: _BreadcrumbChevron(t.iconSecondary)));

    final ellipsis = TapRegion(
      groupId: this,
      child: CompositedTransformTarget(
        link: _link,
        child: OverlayPortal(
          controller: _portal,
          overlayChildBuilder: (_) => TapRegion(
            groupId: this,
            onTapOutside: (_) => _portal.hide(),
            child: Align(
              alignment: Alignment.topLeft,
              child: CompositedTransformFollower(
                link: _link,
                showWhenUnlinked: false,
                targetAnchor: Alignment.bottomLeft,
                followerAnchor: Alignment.topLeft,
                offset: const Offset(0, GrowGap.s1),
                child: Container(
                  constraints: const BoxConstraints(minWidth: GrowIconSize.s64),
                  padding: const EdgeInsets.symmetric(vertical: GrowGap.s1),
                  decoration: BoxDecoration(color: t.layer01, border: Border.all(color: t.borderSubtle, width: GrowBorderWidth.s1), borderRadius: BorderRadius.circular(GrowRadius.md)),
                  child: IntrinsicWidth(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, mainAxisSize: MainAxisSize.min, children: [
                      for (final h in hidden)
                        _BreadcrumbMenuItem(
                          label: h.label,
                          style: style,
                          padding: EdgeInsets.symmetric(horizontal: menu.paddingX!, vertical: menu.paddingY!),
                          color: h.enabled ? t.textPrimary : t.textDisabled,
                          hover: t.layer01Hover,
                          onTap: h.enabled ? () { _portal.hide(); h.onTap?.call(); } : null,
                        ),
                    ]),
                  ),
                ),
              ),
            ),
          ),
          child: GestureDetector(
            onTap: _toggle,
            behavior: HitTestBehavior.opaque,
            child: Semantics(
              button: true,
              label: widget.moreLabel,
              excludeSemantics: true,
              onTap: _toggle,
              child: Padding(
                padding: EdgeInsets.all(ell.padding!),
                child: SizedBox(width: ell.iconSize, height: ell.iconSize, child: CustomPaint(painter: _BreadcrumbDots(t.iconSecondary))),
              ),
            ),
          ),
        ),
      ),
    );

    final parts = <Widget>[];
    void add(Widget w) {
      if (parts.isNotEmpty) parts.add(sep);
      parts.add(w);
    }

    if (!fold) {
      for (var i = 0; i < all.length; i++) {
        add(crumb(i));
      }
    } else {
      add(crumb(0));
      add(ellipsis);
      for (var i = all.length - tail; i < all.length; i++) {
        add(crumb(i));
      }
    }

    return Semantics(
      container: true,
      explicitChildNodes: true,
      label: widget.semanticLabel,
      child: Wrap(crossAxisAlignment: WrapCrossAlignment.center, spacing: base.gap!, runSpacing: base.gap!, children: parts),
    );
  }
}

class _BreadcrumbLink extends StatefulWidget {
  const _BreadcrumbLink({required this.label, required this.onTap, required this.style, required this.color, required this.hover, required this.disabled, required this.focus});
  final String label;
  final VoidCallback? onTap;
  final TextStyle style;
  final Color color, hover, disabled, focus;

  @override
  State<_BreadcrumbLink> createState() => _BreadcrumbLinkState();
}

class _BreadcrumbLinkState extends State<_BreadcrumbLink> {
  bool _hovered = false, _focused = false;

  @override
  Widget build(BuildContext context) {
    final on = widget.onTap != null;
    return FocusableActionDetector(
      enabled: on,
      mouseCursor: on ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
      onShowHoverHighlight: (v) => setState(() => _hovered = v),
      onShowFocusHighlight: (v) => setState(() => _focused = v),
      actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onTap?.call())},
      shortcuts: const {SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(), SingleActivator(LogicalKeyboardKey.space): ActivateIntent()},
      child: GestureDetector(
        onTap: widget.onTap,
        behavior: HitTestBehavior.opaque,
        child: Semantics(
          link: true,
          enabled: on,
          label: widget.label,
          excludeSemantics: true,
          onTap: widget.onTap,
          child: DecoratedBox(
            decoration: BoxDecoration(border: _focused ? Border.all(color: widget.focus, width: GrowBorderWidth.s2) : null, borderRadius: BorderRadius.circular(GrowRadius.sm)),
            child: Text(widget.label, style: widget.style.copyWith(color: !on ? widget.disabled : _hovered ? widget.hover : widget.color, decoration: on && _hovered ? TextDecoration.underline : TextDecoration.none)),
          ),
        ),
      ),
    );
  }
}

class _BreadcrumbMenuItem extends StatefulWidget {
  const _BreadcrumbMenuItem({required this.label, required this.style, required this.padding, required this.color, required this.hover, required this.onTap});
  final String label;
  final TextStyle style;
  final EdgeInsets padding;
  final Color color, hover;
  final VoidCallback? onTap;

  @override
  State<_BreadcrumbMenuItem> createState() => _BreadcrumbMenuItemState();
}

class _BreadcrumbMenuItemState extends State<_BreadcrumbMenuItem> {
  bool _hovered = false;

  @override
  Widget build(BuildContext context) => MouseRegion(
        cursor: widget.onTap != null ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
        onEnter: (_) => setState(() => _hovered = widget.onTap != null),
        onExit: (_) => setState(() => _hovered = false),
        child: GestureDetector(
          onTap: widget.onTap,
          behavior: HitTestBehavior.opaque,
          child: Semantics(
            button: true,
            enabled: widget.onTap != null,
            label: widget.label,
            excludeSemantics: true,
            onTap: widget.onTap,
            child: Container(color: _hovered ? widget.hover : null, padding: widget.padding, child: Text(widget.label, style: widget.style.copyWith(color: widget.color))),
          ),
        ),
      );
}

class _BreadcrumbChevron extends CustomPainter {
  _BreadcrumbChevron(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.5 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round;
    canvas.drawPath(Path()..moveTo(6 * u, 3.5 * u)..lineTo(10.5 * u, 8 * u)..lineTo(6 * u, 12.5 * u), p);
  }

  @override
  bool shouldRepaint(_BreadcrumbChevron old) => old.color != color;
}

class _BreadcrumbDots extends CustomPainter {
  _BreadcrumbDots(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    final p = Paint()..color = color;
    for (final x in [3.0, 8.0, 13.0]) {
      canvas.drawCircle(Offset(x * u, 8 * u), 1.3 * u, p);
    }
  }

  @override
  bool shouldRepaint(_BreadcrumbDots old) => old.color != color;
}
