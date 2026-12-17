part of '../../grow_ui.dart';

/// Box size of [GrowCheckbox], [GrowRadio] and [GrowSwitch] (Figma Size 20 / 24).
enum GrowControlSize {
  s20(GrowCheckboxTokens.size20, GrowSwitchTokens.size20),
  s24(GrowCheckboxTokens.size24, GrowSwitchTokens.size24);

  const GrowControlSize(this.box, this.toggle);
  final GrowCheckboxMetrics box;
  final GrowSwitchMetrics toggle;
}

/// Shared interaction wrapper: hover / pressed / focus-visible, keyboard activation, semantics.
class _GrowToggleTarget extends StatefulWidget {
  const _GrowToggleTarget({
    required this.enabled,
    required this.onActivate,
    required this.builder,
    required this.semantics,
    this.radius = 0,
  });

  final bool enabled;
  final VoidCallback onActivate;
  final Widget Function(BuildContext, bool hovered, bool pressed) builder;
  final Semantics Function(Widget child) semantics;
  final double radius;

  @override
  State<_GrowToggleTarget> createState() => _GrowToggleTargetState();
}

class _GrowToggleTargetState extends State<_GrowToggleTarget> {
  bool _hovered = false;
  bool _pressed = false;
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final e = widget.enabled;
    Widget body = widget.builder(context, _hovered && e, _pressed && e);
    if (_focused) {
      body = DecoratedBox(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(widget.radius),
          border: Border.all(color: t.focusBlue, width: GrowBorderWidth.s2),
        ),
        child: Padding(padding: const EdgeInsets.all(2), child: body),
      );
    } else {
      body = Padding(padding: const EdgeInsets.all(GrowBorderWidth.s2 + 2), child: body);
    }
    return widget.semantics(
      FocusableActionDetector(
        enabled: e,
        mouseCursor: e ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
        onShowHoverHighlight: (v) => setState(() => _hovered = v),
        onShowFocusHighlight: (v) => setState(() => _focused = v),
        actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onActivate())},
        shortcuts: const {
          SingleActivator(LogicalKeyboardKey.space): ActivateIntent(),
        },
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTapDown: e ? (_) => setState(() => _pressed = true) : null,
          onTapCancel: e ? () => setState(() => _pressed = false) : null,
          onTapUp: e ? (_) => setState(() => _pressed = false) : null,
          onTap: e ? widget.onActivate : null,
          child: body,
        ),
      ),
    );
  }
}

({Color bg, Color bd, Color fg}) _selectionColors(
  GrowThemeColors t,
  GrowBrandColors b, {
  required bool on,
  required bool enabled,
  required bool hovered,
  required bool pressed,
  required bool invalid,
}) {
  if (!enabled) {
    return on
        ? (bg: b.buttonSolidBrandDisabled, bd: b.buttonSolidBrandDisabled, fg: t.iconOnColorDisabled)
        : (bg: t.fieldDisabled, bd: t.borderDisabled, fg: t.iconOnColorDisabled);
  }
  if (on) {
    final c = pressed ? b.buttonSolidPrimaryActive : hovered ? b.buttonSolidPrimaryHover : b.backgroundBrandPrimary;
    return (bg: c, bd: c, fg: t.iconOnColor);
  }
  return (bg: hovered ? t.field01Hover : t.field01, bd: invalid ? t.borderError : t.borderStrong, fg: t.iconOnColor);
}

/// Checkbox. `value`: true, false, or null for indeterminate. Spec: specs/checkbox/spec.md.
/// Same props as `GCheckbox` (Vue); the label comes from Form Control.
class GrowCheckbox extends StatelessWidget {
  const GrowCheckbox({
    super.key,
    required this.value,
    required this.onChanged,
    this.size = GrowControlSize.s24,
    this.enabled = true,
    this.invalid = false,
    this.semanticLabel,
  });

  final bool? value;
  final ValueChanged<bool?>? onChanged;
  final GrowControlSize size;
  final bool enabled;
  final bool invalid;
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final m = size.box;
    final on = value != false;
    final active = enabled && onChanged != null;
    return _GrowToggleTarget(
      enabled: active,
      radius: m.radius!,
      onActivate: () => onChanged!(value == true ? false : true),
      semantics: (child) => Semantics(
        checked: value == true,
        mixed: value == null,
        enabled: active,
        label: semanticLabel,
        child: child,
      ),
      builder: (_, hovered, pressed) {
        final c = _selectionColors(t, context.grow.brand, on: on, enabled: active, hovered: hovered, pressed: pressed, invalid: invalid);
        return Container(
          width: m.size,
          height: m.size,
          decoration: BoxDecoration(
            color: c.bg,
            borderRadius: BorderRadius.circular(m.radius!),
            border: Border.all(color: c.bd, width: m.borderWidth!),
          ),
          child: value == false
              ? null
              : CustomPaint(painter: _MarkPainter(indeterminate: value == null, color: c.fg)),
        );
      },
    );
  }
}

class _MarkPainter extends CustomPainter {
  _MarkPainter({required this.indeterminate, required this.color});
  final bool indeterminate;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16; // drawn on a 16 x 16 grid, like the Vue SVG
    final p = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2 * u
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    final path = Path();
    if (indeterminate) {
      path
        ..moveTo(3.5 * u, 8 * u)
        ..lineTo(12.5 * u, 8 * u);
    } else {
      path
        ..moveTo(3.5 * u, 8.5 * u)
        ..lineTo(6.5 * u, 11.5 * u)
        ..lineTo(12.5 * u, 4.5 * u);
    }
    canvas.drawPath(path, p);
  }

  @override
  bool shouldRepaint(_MarkPainter old) => old.indeterminate != indeterminate || old.color != color;
}

class _GrowRadioScope extends InheritedWidget {
  const _GrowRadioScope({
    required this.value,
    required this.onChanged,
    required this.size,
    required this.enabled,
    required super.child,
  });

  final String? value;
  final ValueChanged<String>? onChanged;
  final GrowControlSize size;
  final bool enabled;

  static _GrowRadioScope? maybeOf(BuildContext c) => c.dependOnInheritedWidgetOfExactType<_GrowRadioScope>();

  @override
  bool updateShouldNotify(_GrowRadioScope old) =>
      value != old.value || size != old.size || enabled != old.enabled || onChanged != old.onChanged;
}

/// Holds [GrowRadio]s: one value is selected. Spec: specs/radio/spec.md.
class GrowRadioGroup extends StatelessWidget {
  const GrowRadioGroup({
    super.key,
    required this.value,
    required this.onChanged,
    required this.children,
    this.size = GrowControlSize.s24,
    this.enabled = true,
    this.horizontal = false,
    this.semanticLabel,
  });

  final String? value;
  final ValueChanged<String>? onChanged;
  final List<Widget> children;
  final GrowControlSize size;
  final bool enabled;
  final bool horizontal;
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    const gap = GrowGap.s3;
    return _GrowRadioScope(
      value: value,
      onChanged: onChanged,
      size: size,
      enabled: enabled,
      child: Semantics(
        container: true,
        label: semanticLabel,
        child: Flex(
          direction: horizontal ? Axis.horizontal : Axis.vertical,
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            for (var i = 0; i < children.length; i++) ...[
              if (i > 0) SizedBox(width: horizontal ? gap : 0, height: horizontal ? 0 : gap),
              children[i],
            ],
          ],
        ),
      ),
    );
  }
}

/// One option of a [GrowRadioGroup].
class GrowRadio extends StatelessWidget {
  const GrowRadio({super.key, required this.value, this.size, this.enabled = true, this.invalid = false, this.semanticLabel});

  final String value;
  final GrowControlSize? size;
  final bool enabled;
  final bool invalid;
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final scope = _GrowRadioScope.maybeOf(context);
    assert(scope != null, 'GrowRadio must be inside a GrowRadioGroup');
    final t = context.grow.theme;
    final s = size ?? scope?.size ?? GrowControlSize.s24;
    final m = s.box;
    final selected = scope?.value == value;
    final active = enabled && (scope?.enabled ?? true) && scope?.onChanged != null;
    return _GrowToggleTarget(
      enabled: active,
      radius: m.size! / 2,
      onActivate: () => scope!.onChanged!(value),
      semantics: (child) => Semantics(
        inMutuallyExclusiveGroup: true,
        checked: selected,
        enabled: active,
        label: semanticLabel,
        child: child,
      ),
      builder: (_, hovered, pressed) {
        final c = _selectionColors(t, context.grow.brand, on: selected, enabled: active, hovered: hovered, pressed: pressed, invalid: invalid);
        return Container(
          width: m.size,
          height: m.size,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: c.bg,
            shape: BoxShape.circle,
            border: Border.all(color: c.bd, width: m.borderWidth!),
          ),
          child: selected
              ? Container(width: m.size! * 0.4, height: m.size! * 0.4, decoration: BoxDecoration(color: c.fg, shape: BoxShape.circle))
              : null,
        );
      },
    );
  }
}

/// Switch for an immediate on / off setting. Spec: specs/switch/spec.md. Same props as `GSwitch` (Vue).
class GrowSwitch extends StatelessWidget {
  const GrowSwitch({
    super.key,
    required this.value,
    required this.onChanged,
    this.size = GrowControlSize.s24,
    this.enabled = true,
    this.semanticLabel,
  });

  final bool value;
  final ValueChanged<bool>? onChanged;
  final GrowControlSize size;
  final bool enabled;
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final b = context.grow.brand;
    final m = size.toggle;
    final active = enabled && onChanged != null;
    return _GrowToggleTarget(
      enabled: active,
      radius: m.height! / 2,
      onActivate: () => onChanged!(!value),
      semantics: (child) => Semantics(toggled: value, enabled: active, label: semanticLabel, child: child),
      builder: (_, hovered, pressed) {
        final Color track;
        if (!active) {
          track = value ? b.buttonSolidBrandDisabled : t.borderDisabled;
        } else if (value) {
          track = pressed ? b.buttonSolidPrimaryActive : hovered ? b.buttonSolidPrimaryHover : b.backgroundBrandPrimary;
        } else {
          track = t.borderStrong;
        }
        final inset = (m.height! - m.thumbSize!) / 2;
        return Container(
          width: m.width,
          height: m.height,
          decoration: BoxDecoration(color: track, borderRadius: BorderRadius.circular(m.height! / 2)),
          child: AnimatedAlign(
            duration: const Duration(milliseconds: 120),
            alignment: value ? Alignment.centerRight : Alignment.centerLeft,
            child: Padding(
              padding: EdgeInsets.all(inset),
              child: Container(
                width: m.thumbSize,
                height: m.thumbSize,
                decoration: BoxDecoration(color: t.layer01, shape: BoxShape.circle),
              ),
            ),
          ),
        );
      },
    );
  }
}
