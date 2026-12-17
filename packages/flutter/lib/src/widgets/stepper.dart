part of '../../grow_ui.dart';

enum GrowStepperShape { circled, squared }

enum GrowStepperIndicator { number, icon, dot }

/// One step of a [GrowStepper]. Same fields as `GStepperItem` (Vue).
@immutable
class GrowStep {
  const GrowStep({required this.title, this.description, this.icon, this.enabled = true});
  final String title;
  final String? description;

  /// Shown in the indicator when the stepper uses [GrowStepperIndicator.icon] and the step is not completed.
  final Widget? icon;
  final bool enabled;
}

/// Progress through numbered steps. Spec: specs/stepper/spec.md. Same props as `GStepper` (Vue).
/// Controlled: [current] is 1-based; update it in [onChanged]. Steps before it are completed.
/// With [linear] a step after the next one cannot be chosen.
class GrowStepper extends StatelessWidget {
  const GrowStepper({
    super.key,
    required this.steps,
    required this.current,
    this.onChanged,
    this.shape = GrowStepperShape.circled,
    this.indicator = GrowStepperIndicator.number,
    this.linear = true,
  });

  final List<GrowStep> steps;
  final int current;
  final ValueChanged<int>? onChanged;
  final GrowStepperShape shape;
  final GrowStepperIndicator indicator;
  final bool linear;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final ind = GrowStepperTokens.indicator;
    final step = GrowStepperTokens.step;
    final label = GrowStepperTokens.label;
    final radius = shape == GrowStepperShape.squared ? GrowStepperTokens.indicatorSquared.radius! : ind.radius!;
    final font = context.grow.config.fontFamilyPrimary;

    Widget item(int i) {
      final n = i + 1;
      final s = steps[i];
      final completed = n < current;
      final active = n == current;
      final reachable = s.enabled && onChanged != null && (!linear || n <= current + 1);
      final bg = completed ? context.grow.brand.backgroundBrandPrimary : null;
      final border = completed ? context.grow.brand.backgroundBrandPrimary : active ? context.grow.brand.borderBrandSolid : t.borderStrong;
      final fg = completed ? t.textOnColor : active ? context.grow.brand.textBrandPrimary : t.textSecondary;

      Widget glyph;
      if (completed) {
        glyph = CustomPaint(size: const Size.square(GrowIconSize.s16), painter: _StepperCheck(fg));
      } else if (indicator == GrowStepperIndicator.icon && s.icon != null) {
        glyph = IconTheme(data: IconThemeData(color: fg, size: GrowIconSize.s16), child: s.icon!);
      } else if (indicator == GrowStepperIndicator.dot) {
        glyph = Container(width: GrowGap.s2, height: GrowGap.s2, decoration: BoxDecoration(color: fg, shape: BoxShape.circle));
      } else {
        glyph = Text('$n', style: TextStyle(fontSize: GrowFontSize.s12, fontWeight: GrowFontWeight.medium, height: 1, color: fg, fontFamily: font, decoration: TextDecoration.none));
      }

      final text = Padding(
        padding: EdgeInsets.symmetric(horizontal: label.paddingX!),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
          Text(s.title, style: TextStyle(fontSize: GrowFontSize.s14, fontWeight: GrowFontWeight.medium, height: 1.25, color: !s.enabled ? t.textDisabled : (completed || active) ? t.textPrimary : t.textSecondary, fontFamily: font, decoration: TextDecoration.none)),
          if (s.description != null) Text(s.description!, style: TextStyle(fontSize: GrowFontSize.s12, height: 1.25, color: !s.enabled ? t.textDisabled : t.textSecondary, fontFamily: font, decoration: TextDecoration.none)),
        ]),
      );

      return _StepperTrigger(
        enabled: reachable,
        onTap: () => onChanged!(n),
        label: '${s.title}${s.description == null ? '' : ', ${s.description}'}',
        current: active,
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: step.paddingX!),
          child: Row(mainAxisSize: MainAxisSize.min, children: [
            Container(
              width: ind.size,
              height: ind.size,
              alignment: Alignment.center,
              decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(radius), border: Border.all(color: border, width: GrowBorderWidth.s2)),
              child: glyph,
            ),
            SizedBox(width: step.gap),
            text,
          ]),
        ),
      );
    }

    final children = <Widget>[];
    for (var i = 0; i < steps.length; i++) {
      children.add(item(i));
      if (i < steps.length - 1) {
        children.add(Expanded(
          child: Container(
            constraints: const BoxConstraints(minWidth: GrowGap.s10),
            margin: EdgeInsets.symmetric(horizontal: step.paddingX!),
            height: GrowBorderWidth.s2,
            color: i + 1 < current ? context.grow.brand.borderBrandSolid : t.borderSubtle,
          ),
        ));
      }
    }
    return Row(crossAxisAlignment: CrossAxisAlignment.center, children: children);
  }
}

class _StepperTrigger extends StatefulWidget {
  const _StepperTrigger({required this.child, required this.onTap, required this.enabled, required this.label, required this.current});
  final Widget child;
  final VoidCallback onTap;
  final bool enabled;
  final String label;
  final bool current;

  @override
  State<_StepperTrigger> createState() => _StepperTriggerState();
}

class _StepperTriggerState extends State<_StepperTrigger> {
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    return Semantics(
      button: true,
      enabled: widget.enabled,
      selected: widget.current,
      label: widget.label,
      excludeSemantics: true,
      onTap: widget.enabled ? widget.onTap : null,
      child: FocusableActionDetector(
        enabled: widget.enabled,
        mouseCursor: widget.enabled ? SystemMouseCursors.click : SystemMouseCursors.basic,
        onShowFocusHighlight: (v) => setState(() => _focused = v),
        actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onTap())},
        shortcuts: const {
          SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(),
          SingleActivator(LogicalKeyboardKey.space): ActivateIntent(),
        },
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: widget.enabled ? widget.onTap : null,
          child: DecoratedBox(
            position: DecorationPosition.foreground,
            decoration: BoxDecoration(border: _focused ? Border.all(color: t.focusBlue, width: GrowBorderWidth.s2) : null, borderRadius: BorderRadius.circular(GrowRadius.sm)),
            child: widget.child,
          ),
        ),
      ),
    );
  }
}

class _StepperCheck extends CustomPainter {
  _StepperCheck(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    canvas.drawPath(
      Path()
        ..moveTo(3.5 * u, 8.5 * u)
        ..lineTo(6.5 * u, 11.5 * u)
        ..lineTo(12.5 * u, 4.5 * u),
      Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.75 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round,
    );
  }

  @override
  bool shouldRepaint(_StepperCheck old) => old.color != color;
}
