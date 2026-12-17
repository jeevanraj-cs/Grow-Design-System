part of '../../grow_ui.dart';

/// One section of a [GrowAccordion]. [value] identifies it; [icon], [avatar] and [badge] are optional
/// (Figma Display Icon / Show Avatar / Badge).
class GrowAccordionItem {
  const GrowAccordionItem({
    required this.value,
    required this.title,
    required this.content,
    this.icon,
    this.avatar,
    this.badge,
    this.enabled = true,
  });

  final String value;
  final String title;
  final Widget content;
  final Widget? icon;
  final Widget? avatar;
  final Widget? badge;
  final bool enabled;
}

/// Stack of sections that open and close. Spec: specs/accordion/spec.md. Same props as `GAccordion` (Vue).
/// Controlled: pass the open values and update them in [onChanged].
class GrowAccordion extends StatelessWidget {
  const GrowAccordion({
    super.key,
    required this.items,
    required this.openValues,
    required this.onChanged,
    this.multiple = false,
    this.collapsible = true,
  });

  final List<GrowAccordionItem> items;
  final Set<String> openValues;
  final ValueChanged<Set<String>> onChanged;
  final bool multiple;
  final bool collapsible;

  void _toggle(String value) {
    final isOpen = openValues.contains(value);
    if (multiple) {
      onChanged(isOpen ? ({...openValues}..remove(value)) : {...openValues, value});
    } else if (isOpen) {
      if (collapsible) onChanged(<String>{});
    } else {
      onChanged({value});
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (var i = 0; i < items.length; i++)
          _GrowAccordionRow(
            item: items[i],
            first: i == 0,
            last: i == items.length - 1,
            open: openValues.contains(items[i].value),
            onToggle: () => _toggle(items[i].value),
          ),
      ],
    );
  }
}

class _GrowAccordionRow extends StatefulWidget {
  const _GrowAccordionRow({required this.item, required this.first, required this.last, required this.open, required this.onToggle});

  final GrowAccordionItem item;
  final bool first;
  final bool last;
  final bool open;
  final VoidCallback onToggle;

  @override
  State<_GrowAccordionRow> createState() => _GrowAccordionRowState();
}

class _GrowAccordionRowState extends State<_GrowAccordionRow> {
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final m = GrowAccordionTokens.item;
    final it = widget.item;
    final r = Radius.circular(m.radius!);
    final fg = it.enabled ? t.textPrimary : t.textDisabled;
    final iconColor = it.enabled ? t.iconSecondary : t.iconDisabled;
    final side = BorderSide(color: t.borderSubtle, width: GrowBorderWidth.s1);

    Widget icon(Widget w) => SizedBox(width: m.iconSize, height: m.iconSize, child: IconTheme(data: IconThemeData(color: iconColor, size: m.iconSize), child: w));

    final header = FocusableActionDetector(
      enabled: it.enabled,
      mouseCursor: it.enabled ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
      onShowFocusHighlight: (v) => setState(() => _focused = v),
      actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onToggle())},
      shortcuts: const {
        SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(),
        SingleActivator(LogicalKeyboardKey.space): ActivateIntent(),
      },
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: it.enabled ? widget.onToggle : null,
        child: DecoratedBox(
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(GrowRadius.sm),
            border: _focused ? Border.all(color: t.focusBlue, width: GrowBorderWidth.s2) : null,
          ),
          child: Row(children: [
            if (it.icon != null) ...[icon(it.icon!), SizedBox(width: m.titleGap)],
            if (it.avatar != null) ...[it.avatar!, SizedBox(width: m.titleGap)],
            Expanded(child: Text(it.title, style: TextStyle(fontSize: GrowFontSize.s16, height: 1.25, fontWeight: GrowFontWeight.semibold, color: fg))),
            if (it.badge != null) ...[SizedBox(width: m.titleGap), it.badge!],
            SizedBox(width: m.titleGap),
            AnimatedRotation(
              turns: widget.open ? 0.5 : 0,
              duration: const Duration(milliseconds: 150),
              child: SizedBox(
                width: m.iconSize,
                height: m.iconSize,
                child: CustomPaint(painter: _ChevronPainter(iconColor)),
              ),
            ),
          ]),
        ),
      ),
    );

    return Semantics(
      container: true,
      expanded: widget.open,
      child: Container(
        padding: EdgeInsets.all(m.padding!),
        decoration: BoxDecoration(
          color: t.layer01,
          borderRadius: BorderRadius.vertical(top: widget.first ? r : Radius.zero, bottom: widget.last ? r : Radius.zero),
          border: Border(left: side, right: side, bottom: side, top: widget.first ? side : BorderSide.none),
        ),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, mainAxisSize: MainAxisSize.min, children: [
          Semantics(header: true, child: header),
          AnimatedSize(
            duration: const Duration(milliseconds: 150),
            alignment: Alignment.topCenter,
            child: widget.open
                ? Padding(
                    padding: EdgeInsets.only(top: m.gap!),
                    child: DefaultTextStyle(
                      style: TextStyle(fontSize: GrowFontSize.s14, height: 1.4, color: t.textSecondary, fontFamily: context.grow.config.fontFamilyPrimary),
                      child: it.content,
                    ),
                  )
                : const SizedBox(width: double.infinity),
          ),
        ]),
      ),
    );
  }
}

class _ChevronPainter extends CustomPainter {
  _ChevronPainter(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 24;
    final p = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2 * u
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    canvas.drawPath(
      Path()
        ..moveTo(6 * u, 9 * u)
        ..lineTo(12 * u, 15 * u)
        ..lineTo(18 * u, 9 * u),
      p,
    );
  }

  @override
  bool shouldRepaint(_ChevronPainter old) => old.color != color;
}
