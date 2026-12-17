part of '../../grow_ui.dart';

enum GrowTopNavUserDisplay { avatarName, name, avatar }

class GrowTopNavMenuItem {
  const GrowTopNavMenuItem({required this.label, this.onTap, this.enabled = true});
  final String label;
  final VoidCallback? onTap;
  final bool enabled;
}

/// Top bar. Spec: specs/top-nav/spec.md. Same areas as `GTopNav` (Vue): [start], [search], [actions].
class GrowTopNav extends StatelessWidget {
  const GrowTopNav({super.key, this.start, this.search, this.actions = const []});

  final Widget? start;

  /// Usually a `GrowSearchbar`; limited to the Figma search width.
  final Widget? search;

  /// Right side, usually a `GrowTopNavNotification` and a `GrowTopNavUser`.
  final List<Widget> actions;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final b = GrowTopNavTokens.base;
    return Container(
      constraints: BoxConstraints(minHeight: b.height!),
      padding: EdgeInsets.symmetric(horizontal: b.paddingX!, vertical: b.paddingY!),
      decoration: BoxDecoration(color: t.layer01, border: Border(bottom: BorderSide(color: t.borderSubtle, width: GrowBorderWidth.s1))),
      child: Row(children: [
        if (start != null) ...[start!, SizedBox(width: b.gap)],
        if (search != null) Flexible(child: ConstrainedBox(constraints: BoxConstraints(maxWidth: b.searchWidth!), child: search)),
        const Spacer(),
        for (var i = 0; i < actions.length; i++) ...[if (i > 0) SizedBox(width: b.itemsGap), actions[i]],
      ]),
    );
  }
}

/// Bell button. `active` shows a dot.
class GrowTopNavNotification extends StatefulWidget {
  const GrowTopNavNotification({super.key, this.active = false, this.onPressed, this.label = 'Notifications', this.activeLabel = 'Notifications, new', this.icon});
  final bool active;
  final VoidCallback? onPressed;
  final String label;
  final String activeLabel;
  final Widget? icon;

  @override
  State<GrowTopNavNotification> createState() => _GrowTopNavNotificationState();
}

class _GrowTopNavNotificationState extends State<GrowTopNavNotification> {
  bool _hovered = false, _focused = false, _pressed = false;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final n = GrowTopNavTokens.notification;
    final size = n.iconSize!;
    return FocusableActionDetector(
      mouseCursor: SystemMouseCursors.click,
      onShowHoverHighlight: (v) => setState(() => _hovered = v),
      onShowFocusHighlight: (v) => setState(() => _focused = v),
      actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onPressed?.call())},
      shortcuts: const {SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(), SingleActivator(LogicalKeyboardKey.space): ActivateIntent()},
      child: GestureDetector(
        onTap: widget.onPressed,
        onTapDown: (_) => setState(() => _pressed = true),
        onTapUp: (_) => setState(() => _pressed = false),
        onTapCancel: () => setState(() => _pressed = false),
        behavior: HitTestBehavior.opaque,
        child: Semantics(
          button: true,
          label: widget.active ? widget.activeLabel : widget.label,
          excludeSemantics: true,
          onTap: widget.onPressed,
          child: Container(
            padding: EdgeInsets.all(n.padding!),
            decoration: BoxDecoration(
              color: _pressed ? t.layer01Active : _hovered ? t.layer01Hover : null,
              borderRadius: BorderRadius.circular(n.radius!),
              border: _focused ? Border.all(color: t.focusBlue, width: GrowBorderWidth.s2) : null,
            ),
            child: Stack(clipBehavior: Clip.none, children: [
              SizedBox(width: size, height: size, child: widget.icon != null ? IconTheme(data: IconThemeData(color: t.iconSecondary, size: size), child: widget.icon!) : CustomPaint(painter: _TopNavBell(t.iconSecondary))),
              if (widget.active)
                Positioned(
                  top: 0,
                  right: 0,
                  child: Container(width: GrowGap.s2, height: GrowGap.s2, decoration: BoxDecoration(color: t.supportError, shape: BoxShape.circle, border: Border.all(color: t.layer01, width: GrowBorderWidth.s2))),
                ),
            ]),
          ),
        ),
      ),
    );
  }
}

/// Avatar and / or name; with [menuItems] it shows a chevron and opens a menu.
class GrowTopNavUser extends StatefulWidget {
  const GrowTopNavUser({super.key, required this.name, this.detail, this.avatar, this.display = GrowTopNavUserDisplay.avatarName, this.menuItems = const []});
  final String name;
  final String? detail;

  /// A `GrowAvatar`. Built at the Figma size (lg) by you.
  final Widget? avatar;
  final GrowTopNavUserDisplay display;
  final List<GrowTopNavMenuItem> menuItems;

  @override
  State<GrowTopNavUser> createState() => _GrowTopNavUserState();
}

class _GrowTopNavUserState extends State<GrowTopNavUser> {
  final _portal = OverlayPortalController();
  final _link = LayerLink();

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final u = GrowTopNavTokens.user;
    final font = context.grow.config.fontFamilyPrimary;
    final style = TextStyle(fontSize: GrowFontSize.s14, fontFamily: font, decoration: TextDecoration.none, color: t.textPrimary, height: 1.4);
    final hasMenu = widget.menuItems.isNotEmpty;
    final showName = widget.display != GrowTopNavUserDisplay.avatar;
    final showAvatar = widget.display != GrowTopNavUserDisplay.name && widget.avatar != null;

    final content = ConstrainedBox(
      constraints: BoxConstraints(minHeight: u.height!),
      child: Row(mainAxisSize: MainAxisSize.min, children: [
        if (showAvatar) widget.avatar!,
        if (showAvatar && showName) SizedBox(width: u.gap),
        if (showName)
          Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
            Text(widget.name, style: style.copyWith(fontWeight: GrowFontWeight.medium)),
            if (widget.detail != null) Text(widget.detail!, style: style.copyWith(fontSize: GrowFontSize.s12, color: t.textSecondary)),
          ]),
        if (hasMenu) ...[SizedBox(width: u.gap), SizedBox(width: GrowIconSize.s16, height: GrowIconSize.s16, child: CustomPaint(painter: _SideNavChevron(t.iconSecondary)))],
      ]),
    );
    if (!hasMenu) {
      return Semantics(label: widget.display == GrowTopNavUserDisplay.avatar ? widget.name : null, container: true, child: content);
    }
    return TapRegion(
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
                targetAnchor: Alignment.bottomRight,
                followerAnchor: Alignment.topRight,
                offset: const Offset(0, GrowGap.s2),
                child: Container(
                  constraints: const BoxConstraints(minWidth: GrowIconSize.s64),
                  padding: const EdgeInsets.symmetric(vertical: GrowGap.s1),
                  decoration: BoxDecoration(color: t.layer01, border: Border.all(color: t.borderSubtle, width: GrowBorderWidth.s1), borderRadius: BorderRadius.circular(GrowRadius.md)),
                  child: IntrinsicWidth(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, mainAxisSize: MainAxisSize.min, children: [
                      for (final m in widget.menuItems)
                        _BreadcrumbMenuItem(
                          label: m.label,
                          style: style,
                          padding: const EdgeInsets.symmetric(horizontal: GrowPadding.p4, vertical: GrowPadding.p3),
                          color: m.enabled ? t.textPrimary : t.textDisabled,
                          hover: t.layer01Hover,
                          onTap: m.enabled ? () { _portal.hide(); m.onTap?.call(); } : null,
                        ),
                    ]),
                  ),
                ),
              ),
            ),
          ),
          child: GestureDetector(
            onTap: () => _portal.isShowing ? _portal.hide() : _portal.show(),
            behavior: HitTestBehavior.opaque,
            child: Semantics(button: true, label: widget.name, excludeSemantics: true, onTap: () => _portal.isShowing ? _portal.hide() : _portal.show(), child: content),
          ),
        ),
      ),
    );
  }
}

class _TopNavBell extends CustomPainter {
  _TopNavBell(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 24;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.6 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round;
    final body = Path()
      ..moveTo(6 * u, 9 * u)
      ..arcToPoint(Offset(18 * u, 9 * u), radius: Radius.circular(6 * u))
      ..cubicTo(18 * u, 14 * u, 20 * u, 15.5 * u, 20 * u, 15.5 * u)
      ..lineTo(4 * u, 15.5 * u)
      ..cubicTo(4 * u, 15.5 * u, 6 * u, 14 * u, 6 * u, 9 * u);
    canvas.drawPath(body, p);
    canvas.drawPath(Path()..moveTo(10 * u, 19 * u)..arcToPoint(Offset(14 * u, 19 * u), radius: Radius.circular(2 * u), clockwise: false), p);
  }

  @override
  bool shouldRepaint(_TopNavBell old) => old.color != color;
}
