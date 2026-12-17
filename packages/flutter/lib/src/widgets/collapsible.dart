part of '../../grow_ui.dart';

/// A title with a toggle that shows or hides a block of content. Spec: specs/collapsible/spec.md.
/// Same props as `GCollapsible` (Vue). Controlled: pass [open] and update it in [onChanged].
/// [preview] is always visible, [child] only while open.
class GrowCollapsible extends StatefulWidget {
  const GrowCollapsible({
    super.key,
    required this.title,
    required this.open,
    required this.onChanged,
    required this.child,
    this.preview,
    this.enabled = true,
  });

  final String title;
  final bool open;
  final ValueChanged<bool> onChanged;
  final Widget child;
  final Widget? preview;
  final bool enabled;

  @override
  State<GrowCollapsible> createState() => _GrowCollapsibleState();
}

class _GrowCollapsibleState extends State<GrowCollapsible> {
  bool _hovered = false;
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final m = GrowCollapsibleTokens.base;
    final color = !widget.enabled ? t.iconDisabled : _hovered ? t.iconPrimary : t.iconSecondary;
    const size = GrowIconSize.s16;

    final toggle = FocusableActionDetector(
      enabled: widget.enabled,
      mouseCursor: widget.enabled ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
      onShowHoverHighlight: (v) => setState(() => _hovered = v),
      onShowFocusHighlight: (v) => setState(() => _focused = v),
      actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onChanged(!widget.open))},
      shortcuts: const {
        SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(),
        SingleActivator(LogicalKeyboardKey.space): ActivateIntent(),
      },
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: widget.enabled ? () => widget.onChanged(!widget.open) : null,
        child: DecoratedBox(
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(GrowRadius.sm),
            border: _focused ? Border.all(color: t.focusBlue, width: GrowBorderWidth.s2) : null,
          ),
          child: AnimatedRotation(
            turns: widget.open ? 0.5 : 0,
            duration: const Duration(milliseconds: 150),
            child: SizedBox(width: size, height: size, child: CustomPaint(painter: _CollapsibleChevronPainter(color))),
          ),
        ),
      ),
    );

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      mainAxisSize: MainAxisSize.min,
      children: [
        Padding(
          padding: EdgeInsets.symmetric(horizontal: m.triggerPaddingX!),
          child: Row(children: [
            Expanded(
              child: Semantics(
                header: true,
                child: Text(widget.title, style: TextStyle(fontSize: GrowFontSize.s14, height: 1.25, fontWeight: GrowFontWeight.semibold, color: t.textPrimary)),
              ),
            ),
            SizedBox(width: m.triggerGap),
            Semantics(button: true, expanded: widget.open, enabled: widget.enabled, label: widget.title, child: toggle),
          ]),
        ),
        if (widget.preview != null) ...[SizedBox(height: m.gap), widget.preview!],
        AnimatedSize(
          duration: const Duration(milliseconds: 150),
          alignment: Alignment.topCenter,
          child: widget.open ? Padding(padding: EdgeInsets.only(top: m.gap!), child: widget.child) : const SizedBox(width: double.infinity),
        ),
      ],
    );
  }
}

class _CollapsibleChevronPainter extends CustomPainter {
  _CollapsibleChevronPainter(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    final p = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5 * u
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    canvas.drawPath(
      Path()
        ..moveTo(4 * u, 6 * u)
        ..lineTo(8 * u, 10 * u)
        ..lineTo(12 * u, 6 * u),
      p,
    );
  }

  @override
  bool shouldRepaint(_CollapsibleChevronPainter old) => old.color != color;
}
