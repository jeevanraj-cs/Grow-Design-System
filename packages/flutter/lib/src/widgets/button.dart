part of '../../grow_ui.dart';

/// Visual weight of a [GrowButton] (Figma `Style`).
enum GrowButtonVariant { solid, toned, outlined, ghost }

/// Colour meaning of a [GrowButton] (Figma `Type`).
enum GrowButtonIntent { brand, neutral, danger, warning, success, info }

/// Height of a [GrowButton] in logical px (Figma `Size`).
enum GrowButtonSize {
  s28(GrowButtonTokens.size28, GrowFontSize.s12),
  s32(GrowButtonTokens.size32, GrowFontSize.s14),
  s36(GrowButtonTokens.size36, GrowFontSize.s14),
  s40(GrowButtonTokens.size40, GrowFontSize.s14),
  s44(GrowButtonTokens.size44, GrowFontSize.s16),
  s48(GrowButtonTokens.size48, GrowFontSize.s16),
  s56(GrowButtonTokens.size56, GrowFontSize.s18),
  s64(GrowButtonTokens.size64, GrowFontSize.s20);

  const GrowButtonSize(this.metrics, this.fontSize);

  final GrowButtonMetrics metrics;
  final double fontSize;
}

/// Text button. Spec: specs/button/spec.md. Same props as `GButton` (Vue).
///
/// `onPressed: null` disables the button. `loading: true` keeps it focusable
/// but ignores presses.
class GrowButton extends StatefulWidget {
  const GrowButton({
    super.key,
    required this.label,
    required this.onPressed,
    this.variant = GrowButtonVariant.solid,
    this.intent = GrowButtonIntent.brand,
    this.size,
    this.loading = false,
    this.iconLeft,
    this.iconRight,
  })  : _iconOnly = false,
        _iconMetrics = null;

  /// Used by [GrowIconButton]: square, icon only; [label] is the accessible name.
  const GrowButton._icon({
    required String ariaLabel,
    required Widget icon,
    required this.onPressed,
    required this.variant,
    required this.intent,
    required GrowIconButtonMetrics metrics,
    required this.size,
    required this.loading,
  })  : label = ariaLabel,
        iconLeft = icon,
        iconRight = null,
        _iconOnly = true,
        _iconMetrics = metrics;

  final bool _iconOnly;
  final GrowIconButtonMetrics? _iconMetrics;
  final String label;
  final VoidCallback? onPressed;
  final GrowButtonVariant variant;
  final GrowButtonIntent intent;
  /// Defaults to the size of the enclosing [GrowButtonGroup], else 40.
  final GrowButtonSize? size;
  final bool loading;
  final Widget? iconLeft;
  final Widget? iconRight;

  bool get _enabled => onPressed != null;

  @override
  State<GrowButton> createState() => _GrowButtonState();
}

class _GrowButtonState extends State<GrowButton> with SingleTickerProviderStateMixin {
  bool _hovered = false;
  bool _pressed = false;
  bool _focusVisible = false;
  late final AnimationController _spin = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 800),
  );

  @override
  void initState() {
    super.initState();
    if (widget.loading) _spin.repeat();
  }

  @override
  void didUpdateWidget(GrowButton old) {
    super.didUpdateWidget(old);
    if (widget.loading && !_spin.isAnimating) {
      _spin.repeat();
    } else if (!widget.loading && _spin.isAnimating) {
      _spin.stop();
    }
  }

  @override
  void dispose() {
    _spin.dispose();
    super.dispose();
  }

  void _activate() {
    if (widget._enabled && !widget.loading) widget.onPressed!();
  }

  // Colours (spec "Tokens"). Brand uses the "primary" token names.
  ({Color bg, Color fg, Color border}) _colors(GrowThemeData g) {
    final t = g.theme;
    final b = g.brand;
    final brand = widget.intent == GrowButtonIntent.brand;
    final interactive = widget._enabled && !widget.loading;
    final state = !interactive ? 0 : (_pressed ? 2 : (_hovered ? 1 : 0)); // 0 default, 1 hover, 2 active
    Color pick(Color d, Color h, Color a) => state == 2 ? a : (state == 1 ? h : d);

    final Color solid = switch (widget.intent) {
      GrowButtonIntent.brand => pick(b.buttonSolidPrimaryDefault, b.buttonSolidPrimaryHover, b.buttonSolidPrimaryActive),
      GrowButtonIntent.neutral => pick(t.buttonSolidNeutralNeutralDefault, t.buttonSolidNeutralNeutralHover, t.buttonSolidNeutralNeutralActive),
      GrowButtonIntent.danger => pick(t.buttonSolidErrorDangerDefault, t.buttonSolidErrorDangerHover, t.buttonSolidErrorDangerActive),
      GrowButtonIntent.warning => pick(t.buttonSolidAlertAlertDefault, t.buttonSolidAlertAlertHover, t.buttonSolidAlertAlertActive),
      GrowButtonIntent.success => pick(t.buttonSolidSuccessSuccessDefault, t.buttonSolidSuccessSuccessHover, t.buttonSolidSuccessSuccessActive),
      GrowButtonIntent.info => pick(t.buttonSolidInfoInfoDefault, t.buttonSolidInfoInfoHover, t.buttonSolidInfoInfoActive),
    };
    final Color toned = switch (widget.intent) {
      GrowButtonIntent.brand => pick(b.buttonTonedPrimaryDefault, b.buttonTonedPrimaryHover, b.buttonTonedPrimaryActive),
      GrowButtonIntent.neutral => pick(t.buttonTonedNeutralNeutralDefault, t.buttonTonedNeutralNeutralHover, t.buttonTonedNeutralNeutralActive),
      GrowButtonIntent.danger => pick(t.buttonTonedErrorDangerDefault, t.buttonTonedErrorDangerHover, t.buttonTonedErrorDangerActive),
      GrowButtonIntent.warning => pick(t.buttonTonedAlertAlertDefault, t.buttonTonedAlertAlertHover, t.buttonTonedAlertAlertActive),
      GrowButtonIntent.success => pick(t.buttonTonedSuccessSuccessDefault, t.buttonTonedSuccessSuccessHover, t.buttonTonedSuccessSuccessActive),
      GrowButtonIntent.info => pick(t.buttonTonedInfoInfoDefault, t.buttonTonedInfoInfoHover, t.buttonTonedInfoInfoActive),
    };
    final Color layer = pick(t.layer01, t.layer01Hover, t.layer01Active);
    final Color text = brand ? b.textBrandPrimary : t.textPrimary;
    const clear = Color(0x00000000);

    if (!widget._enabled) {
      return switch (widget.variant) {
        GrowButtonVariant.solid => (
            bg: brand ? b.buttonSolidBrandDisabled : t.buttonNeutralDisabled,
            fg: t.textDisabled,
            border: clear
          ),
        GrowButtonVariant.toned => (bg: t.buttonNeutralDisabled, fg: t.textDisabled, border: clear),
        GrowButtonVariant.outlined => (bg: t.layer01, fg: t.textDisabled, border: t.borderSubtle),
        GrowButtonVariant.ghost => (bg: clear, fg: t.textDisabled, border: clear),
      };
    }
    return switch (widget.variant) {
      GrowButtonVariant.solid => (bg: solid, fg: t.textOnColor, border: clear),
      GrowButtonVariant.toned => (bg: toned, fg: text, border: clear),
      GrowButtonVariant.outlined => (bg: layer, fg: text, border: t.borderStrong),
      GrowButtonVariant.ghost => (bg: state == 0 ? clear : layer, fg: text, border: clear),
    };
  }

  @override
  Widget build(BuildContext context) {
    final g = context.grow;
    final group = _GrowButtonGroupScope.maybeOf(context);
    final size = widget.size ?? group?.size ?? GrowButtonSize.s40;
    final m = size.metrics;
    final im = widget._iconMetrics;
    final c = _colors(g);
    final iconSize = im?.iconSize ?? m.iconSize!;
    final radiusValue = im?.radius ?? m.radius!;
    final borderWidth = widget.variant == GrowButtonVariant.outlined
        ? GrowButtonTokens.outlined.borderWidth!
        : 0.0;
    final groupRadius = Radius.circular(GrowButtonGroupTokens.base.radius!);
    final radius = group == null
        ? BorderRadius.circular(radiusValue)
        : BorderRadius.horizontal(
            left: group.first ? groupRadius : Radius.zero,
            right: group.last ? groupRadius : Radius.zero,
          );

    Widget icon(Widget w) => SizedBox(
          width: iconSize,
          height: iconSize,
          child: IconTheme(data: IconThemeData(color: c.fg, size: iconSize), child: w),
        );

    final spinner = SizedBox(
      width: iconSize,
      height: iconSize,
      child: RotationTransition(
        turns: _spin,
        child: CustomPaint(painter: _SpinnerPainter(c.fg)),
      ),
    );

    final content = widget._iconOnly
        ? (widget.loading ? spinner : icon(widget.iconLeft!))
        : Row(
      mainAxisSize: MainAxisSize.min,
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        if (widget.loading) spinner,
        if (widget.loading) SizedBox(width: m.gap),
        if (widget.iconLeft != null && !widget.loading) icon(widget.iconLeft!),
        if (widget.iconLeft != null && !widget.loading) SizedBox(width: m.gap),
        Flexible(
          child: Text(
            widget.label,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              color: c.fg,
              fontSize: size.fontSize,
              fontWeight: FontWeight.w500,
              height: 1,
              fontFamily: g.config.fontFamilyPrimary,
            ),
          ),
        ),
        if (widget.iconRight != null) SizedBox(width: m.gap),
        if (widget.iconRight != null) icon(widget.iconRight!),
      ],
    );

    final body = DecoratedBox(
      decoration: BoxDecoration(
        color: c.bg,
        borderRadius: radius,
        border: borderWidth > 0
            ? Border(
                top: BorderSide(color: c.border, width: borderWidth),
                bottom: BorderSide(color: c.border, width: borderWidth),
                right: BorderSide(color: c.border, width: borderWidth),
                // Neighbours share one line inside a group.
                left: group != null && !group.first
                    ? BorderSide.none
                    : BorderSide(color: c.border, width: borderWidth),
              )
            : null,
      ),
      child: Container(
        width: im?.size,
        height: im?.size ?? m.height,
        padding: im != null
            ? EdgeInsets.all(im.padding!)
            : EdgeInsets.symmetric(horizontal: m.paddingX!, vertical: m.paddingY!),
        child: im != null ? Center(child: content) : Align(widthFactor: 1, child: content),
      ),
    );

    return Semantics(
      button: true,
      enabled: widget._enabled,
      label: widget.label,
      child: ExcludeSemantics(
        child: FocusableActionDetector(
          enabled: widget._enabled,
          mouseCursor: !widget._enabled
              ? SystemMouseCursors.forbidden
              : (widget.loading ? SystemMouseCursors.progress : SystemMouseCursors.click),
          onShowHoverHighlight: (v) => setState(() => _hovered = v),
          onShowFocusHighlight: (v) => setState(() => _focusVisible = v),
          shortcuts: const {
            SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(),
            SingleActivator(LogicalKeyboardKey.space): ActivateIntent(),
          },
          actions: {
            ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) {
              _activate();
              return null;
            }),
          },
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTapDown: (_) => setState(() => _pressed = true),
            onTapUp: (_) => setState(() => _pressed = false),
            onTapCancel: () => setState(() => _pressed = false),
            onTap: _activate,
            child: Stack(
              clipBehavior: Clip.none,
              children: [
                body,
                if (_focusVisible)
                  Positioned(
                    left: -4,
                    top: -4,
                    right: -4,
                    bottom: -4,
                    child: IgnorePointer(
                      child: DecoratedBox(
                        decoration: BoxDecoration(
                          borderRadius: radius == BorderRadius.zero
                              ? BorderRadius.zero
                              : BorderRadius.circular(radiusValue + 2),
                          border: Border.all(color: g.theme.focusBlue, width: GrowBorderWidth.s2),
                        ),
                      ),
                    ),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _SpinnerPainter extends CustomPainter {
  _SpinnerPainter(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final stroke = GrowBorderWidth.s2;
    final rect = Offset(stroke / 2, stroke / 2) & Size(size.width - stroke, size.height - stroke);
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = stroke
      ..strokeCap = StrokeCap.round;
    canvas.drawArc(rect, 0, math.pi * 1.5, false, paint);
  }

  @override
  bool shouldRepaint(_SpinnerPainter old) => old.color != color;
}

/// Square icon-only button. Spec: specs/icon-button/spec.md. Same props as
/// `GIconButton` (Vue). `ariaLabel` is the accessible name and is required.
class GrowIconButton extends StatelessWidget {
  const GrowIconButton({
    super.key,
    required this.ariaLabel,
    required this.icon,
    required this.onPressed,
    this.variant = GrowButtonVariant.solid,
    this.intent = GrowButtonIntent.brand,
    this.size,
    this.loading = false,
  });

  final String ariaLabel;
  final Widget icon;
  final VoidCallback? onPressed;
  final GrowButtonVariant variant;
  final GrowButtonIntent intent;
  final GrowButtonSize? size;
  final bool loading;

  static GrowIconButtonMetrics _metrics(GrowButtonSize s) => switch (s) {
        GrowButtonSize.s28 => GrowIconButtonTokens.size28,
        GrowButtonSize.s32 => GrowIconButtonTokens.size32,
        GrowButtonSize.s36 => GrowIconButtonTokens.size36,
        GrowButtonSize.s40 => GrowIconButtonTokens.size40,
        GrowButtonSize.s44 => GrowIconButtonTokens.size44,
        GrowButtonSize.s48 => GrowIconButtonTokens.size48,
        GrowButtonSize.s56 => GrowIconButtonTokens.size56,
        GrowButtonSize.s64 => GrowIconButtonTokens.size64,
      };

  @override
  Widget build(BuildContext context) {
    final s = size ?? _GrowButtonGroupScope.maybeOf(context)?.size ?? GrowButtonSize.s40;
    return GrowButton._icon(
      ariaLabel: ariaLabel,
      icon: icon,
      onPressed: onPressed,
      variant: variant,
      intent: intent,
      metrics: _metrics(s),
      size: s,
      loading: loading,
    );
  }
}

class _GrowButtonGroupScope extends InheritedWidget {
  const _GrowButtonGroupScope({
    required this.size,
    required this.first,
    required this.last,
    required super.child,
  });

  final GrowButtonSize size;
  final bool first;
  final bool last;

  static _GrowButtonGroupScope? maybeOf(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<_GrowButtonGroupScope>();

  @override
  bool updateShouldNotify(_GrowButtonGroupScope old) =>
      size != old.size || first != old.first || last != old.last;
}

/// Joined buttons. Spec: specs/button-group/spec.md. Same props as `GButtonGroup` (Vue).
/// [GrowButton] and [GrowIconButton] children take the group's [size] unless they set
/// their own; inner corners are square, outer corners use the group radius.
class GrowButtonGroup extends StatelessWidget {
  const GrowButtonGroup({
    super.key,
    required this.children,
    this.size = GrowButtonSize.s40,
    this.ariaLabel,
  });

  final List<Widget> children;
  final GrowButtonSize size;
  final String? ariaLabel;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      container: true,
      label: ariaLabel,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (var i = 0; i < children.length; i++)
            _GrowButtonGroupScope(
              size: size,
              first: i == 0,
              last: i == children.length - 1,
              child: children[i],
            ),
        ],
      ),
    );
  }
}
