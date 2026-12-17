part of '../../grow_ui.dart';

enum GrowTooltipSide { top, bottom, left, right }

enum GrowTooltipAlign { center, start, end }

/// Short text shown on hover or keyboard focus. Spec: specs/tooltip/spec.md.
/// Same props as `GTooltip` (Vue). Needs an `Overlay` above it (any `WidgetsApp` has one).
/// Not interactive: no buttons, links or close (Figma "Buttons / Link / Show Close" are for a future Popover).
class GrowTooltip extends StatefulWidget {
  const GrowTooltip({
    super.key,
    required this.child,
    this.title,
    this.description,
    this.side = GrowTooltipSide.top,
    this.align = GrowTooltipAlign.center,
    this.delay = const Duration(milliseconds: 300),
    this.enabled = true,
  });

  final Widget child;
  final String? title;
  final String? description;
  final GrowTooltipSide side;
  final GrowTooltipAlign align;
  final Duration delay;
  final bool enabled;

  @override
  State<GrowTooltip> createState() => _GrowTooltipState();
}

class _GrowTooltipState extends State<GrowTooltip> {
  final _portal = OverlayPortalController();
  final _link = LayerLink();
  Timer? _timer;
  bool _hovered = false;
  bool _focused = false;

  void _update() {
    _timer?.cancel();
    final want = widget.enabled && (_hovered || _focused);
    if (!want) {
      _hide();
    } else if (_portal.isShowing) {
      return;
    } else {
      _timer = Timer(_focused ? Duration.zero : widget.delay, () {
        if (mounted && widget.enabled && (_hovered || _focused)) _portal.show();
      });
    }
  }

  void _hide() {
    if (_portal.isShowing) _portal.hide();
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  (Alignment target, Alignment follower, Offset offset) get _anchors {
    const gap = 8.0;
    final a = widget.align;
    switch (widget.side) {
      case GrowTooltipSide.top:
        return (
          a == GrowTooltipAlign.start ? Alignment.topLeft : a == GrowTooltipAlign.end ? Alignment.topRight : Alignment.topCenter,
          a == GrowTooltipAlign.start ? Alignment.bottomLeft : a == GrowTooltipAlign.end ? Alignment.bottomRight : Alignment.bottomCenter,
          const Offset(0, -gap),
        );
      case GrowTooltipSide.bottom:
        return (
          a == GrowTooltipAlign.start ? Alignment.bottomLeft : a == GrowTooltipAlign.end ? Alignment.bottomRight : Alignment.bottomCenter,
          a == GrowTooltipAlign.start ? Alignment.topLeft : a == GrowTooltipAlign.end ? Alignment.topRight : Alignment.topCenter,
          const Offset(0, gap),
        );
      case GrowTooltipSide.left:
        return (
          a == GrowTooltipAlign.start ? Alignment.topLeft : a == GrowTooltipAlign.end ? Alignment.bottomLeft : Alignment.centerLeft,
          a == GrowTooltipAlign.start ? Alignment.topRight : a == GrowTooltipAlign.end ? Alignment.bottomRight : Alignment.centerRight,
          const Offset(-gap, 0),
        );
      case GrowTooltipSide.right:
        return (
          a == GrowTooltipAlign.start ? Alignment.topRight : a == GrowTooltipAlign.end ? Alignment.bottomRight : Alignment.centerRight,
          a == GrowTooltipAlign.start ? Alignment.topLeft : a == GrowTooltipAlign.end ? Alignment.bottomLeft : Alignment.centerLeft,
          const Offset(gap, 0),
        );
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final m = GrowTooltipTokens.base;
    final (target, follower, offset) = _anchors;
    final label = [widget.title, widget.description].whereType<String>().join('. ');

    return CompositedTransformTarget(
      link: _link,
      child: OverlayPortal(
        controller: _portal,
        overlayChildBuilder: (_) => Align(
          alignment: Alignment.topLeft,
          child: CompositedTransformFollower(
            link: _link,
            showWhenUnlinked: false,
            targetAnchor: target,
            followerAnchor: follower,
            offset: offset,
            child: ExcludeSemantics(
              child: IgnorePointer(
                child: ConstrainedBox(
                  constraints: BoxConstraints(maxWidth: m.maxWidth!),
                  child: DecoratedBox(
                    decoration: BoxDecoration(color: t.layerSelectedInverted, borderRadius: BorderRadius.circular(m.radius!)),
                    child: Padding(
                      padding: EdgeInsets.symmetric(horizontal: m.paddingX!, vertical: m.paddingY!),
                      child: DefaultTextStyle(
                        style: TextStyle(color: t.layer01, fontSize: GrowFontSize.s12, height: 1.25, fontFamily: context.grow.config.fontFamilyPrimary),
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            if (widget.title != null)
                              Text(widget.title!, style: const TextStyle(fontSize: GrowFontSize.s14, fontWeight: GrowFontWeight.medium)),
                            if (widget.title != null && widget.description != null) const SizedBox(height: GrowGap.s1),
                            if (widget.description != null) Text(widget.description!),
                          ],
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        child: Semantics(
          tooltip: label.isEmpty ? null : label,
          child: Focus(
            canRequestFocus: false,
            skipTraversal: true,
            onFocusChange: (f) {
              _focused = f;
              _update();
            },
            onKeyEvent: (_, e) {
              if (e is KeyDownEvent && e.logicalKey == LogicalKeyboardKey.escape && _portal.isShowing) {
                _hide();
                return KeyEventResult.handled;
              }
              return KeyEventResult.ignored;
            },
            child: MouseRegion(
              onEnter: (_) {
                _hovered = true;
                _update();
              },
              onExit: (_) {
                _hovered = false;
                _update();
              },
              child: widget.child,
            ),
          ),
        ),
      ),
    );
  }
}
