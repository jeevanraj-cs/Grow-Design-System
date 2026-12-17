part of '../../grow_ui.dart';

enum GrowSnackbarIntent { info, success, warning, error }

enum GrowSnackbarVariant { toned, solid, loader, sideStroke, solidIcon }

/// One notification. Spec: specs/snackbar/spec.md. Same props as `GSnackbar` (Vue).
/// Use [showGrowSnackbar] to put it on screen for a while; use the widget directly to place it yourself.
class GrowSnackbar extends StatelessWidget {
  const GrowSnackbar({
    super.key,
    this.intent = GrowSnackbarIntent.info,
    this.variant = GrowSnackbarVariant.toned,
    this.title,
    this.description,
    this.actionLabel,
    this.onAction,
    this.secondaryActionLabel,
    this.onSecondaryAction,
    this.onClose,
    this.closeLabel = 'Close',
    this.icon,
    this.duration,
  });

  final GrowSnackbarIntent intent;
  final GrowSnackbarVariant variant;
  final String? title;
  final String? description;
  final String? actionLabel;
  final VoidCallback? onAction;
  final String? secondaryActionLabel;
  final VoidCallback? onSecondaryAction;

  /// Shows the close button when set.
  final VoidCallback? onClose;
  final String closeLabel;
  final Widget? icon;

  /// Only used by the `loader` variant: how long the bar takes to empty.
  final Duration? duration;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final b = GrowSnackbarTokens.base;
    final font = context.grow.config.fontFamilyPrimary;
    final solid = variant == GrowSnackbarVariant.solid;

    final (Color toneBg, Color toneBorder, Color accent, Color iconColor, Color solidBg) = switch (intent) {
      GrowSnackbarIntent.error => (t.supportErrorBackground, t.supportErrorBorder, t.supportError, t.iconError, t.chipSolidErrorBgDefault),
      GrowSnackbarIntent.warning => (t.supportAlertBackground, t.supportAlertBorder, t.supportAlert, t.iconAlert, t.chipSolidAlertBgDefault),
      GrowSnackbarIntent.success => (t.supportSuccessBackground, t.supportSuccessBorder, t.supportSuccess, t.iconSuccess, t.chipSolidSuccessBgDefault),
      GrowSnackbarIntent.info => (t.supportInfoBackground, t.supportInfoBorder, t.supportInfo, t.iconInfo, t.chipSolidInfoBgDefault),
    };
    final bg = solid ? solidBg : toneBg;
    final fg = solid ? t.textOnColor : t.textPrimary;
    final fg2 = solid ? t.textOnColor : t.textSecondary;
    final glyphColor = solid ? t.iconOnColor : iconColor;
    final side = variant == GrowSnackbarVariant.sideStroke;
    final radius = BorderRadius.circular(b.radius!);
    final shapeRadius = side
        ? BorderRadius.horizontal(left: Radius.circular(GrowSnackbarTokens.sideStroke.radiusStart!), right: Radius.circular(b.radius!))
        : radius;
    final style = TextStyle(fontSize: GrowFontSize.s14, color: fg, fontFamily: font, decoration: TextDecoration.none, height: 1.4);

    Widget glyph = SizedBox(
      width: b.closeIconSize,
      height: b.closeIconSize,
      child: icon != null
          ? IconTheme(data: IconThemeData(color: glyphColor, size: b.closeIconSize), child: icon!)
          : CustomPaint(painter: _SnackbarGlyph(glyphColor, intent)),
    );
    if (variant == GrowSnackbarVariant.solidIcon) {
      glyph = Container(
        padding: const EdgeInsets.all(GrowGap.s1),
        decoration: BoxDecoration(color: accent, shape: BoxShape.circle),
        child: SizedBox(width: GrowIconSize.s16, height: GrowIconSize.s16, child: CustomPaint(painter: _SnackbarGlyph(t.iconOnColor, intent))),
      );
    }

    Widget action(String label, VoidCallback? cb, {required bool primary}) => GestureDetector(
          onTap: cb,
          behavior: HitTestBehavior.opaque,
          child: Semantics(
            button: true,
            label: label,
            excludeSemantics: true,
            onTap: cb,
            child: Text(label, style: style.copyWith(fontWeight: primary ? GrowFontWeight.semibold : GrowFontWeight.normal, decoration: primary ? TextDecoration.underline : TextDecoration.none, decorationColor: fg)),
          ),
        );

    Widget body = Container(
      padding: EdgeInsets.fromLTRB(side ? GrowSnackbarTokens.sideStroke.paddingLeft! : b.paddingX!, b.paddingY!, b.paddingX!, b.paddingY!),
      child: Row(mainAxisSize: MainAxisSize.min, children: [
        glyph,
        const SizedBox(width: GrowGap.s3),
        Flexible(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
            if (title != null) Text(title!, style: style.copyWith(fontWeight: GrowFontWeight.semibold)),
            if (description != null) Text(description!, style: style.copyWith(fontSize: GrowFontSize.s12, color: fg2)),
          ]),
        ),
        if (actionLabel != null || secondaryActionLabel != null) ...[
          SizedBox(width: b.gap),
          if (secondaryActionLabel != null) action(secondaryActionLabel!, onSecondaryAction, primary: false),
          if (secondaryActionLabel != null && actionLabel != null) SizedBox(width: b.actionsGap),
          if (actionLabel != null) action(actionLabel!, onAction, primary: true),
        ],
        if (onClose != null) ...[
          SizedBox(width: b.actionsGap),
          GestureDetector(
            onTap: onClose,
            behavior: HitTestBehavior.opaque,
            child: Semantics(button: true, label: closeLabel, excludeSemantics: true, onTap: onClose, child: SizedBox(width: b.closeIconSize, height: b.closeIconSize, child: CustomPaint(painter: _SnackbarClose(fg)))),
          ),
        ],
      ]),
    );

    if (variant == GrowSnackbarVariant.loader && duration != null) {
      body = Stack(children: [
        body,
        Positioned(
          left: 0,
          right: 0,
          bottom: 0,
          height: GrowSnackbarTokens.loader.barHeight,
          child: TweenAnimationBuilder<double>(
            tween: Tween(begin: 1, end: 0),
            duration: duration!,
            builder: (_, v, __) => Align(alignment: Alignment.centerLeft, child: FractionallySizedBox(widthFactor: v, child: ColoredBox(color: accent, child: const SizedBox.expand()))),
          ),
        ),
      ]);
    }
    if (side) {
      body = Stack(children: [body, Positioned(left: 0, top: 0, bottom: 0, width: GrowBorderWidth.s4, child: ColoredBox(color: accent))]);
    }

    return Semantics(
      liveRegion: true,
      container: true,
      child: ClipRRect(
        borderRadius: shapeRadius,
        child: DecoratedBox(
          decoration: BoxDecoration(color: bg, border: solid ? null : Border.all(color: toneBorder, width: GrowBorderWidth.s1), borderRadius: shapeRadius),
          child: body,
        ),
      ),
    );
  }
}

/// Shows [snackbar] in the app's overlay for [duration] (zero keeps it until closed). A new one replaces the old one.
/// Returns a function that closes it. `onClose` of the snackbar is wired to it when you pass `closable: true`.
VoidCallback showGrowSnackbar(
  BuildContext context, {
  GrowSnackbarIntent intent = GrowSnackbarIntent.info,
  GrowSnackbarVariant variant = GrowSnackbarVariant.toned,
  String? title,
  String? description,
  String? actionLabel,
  VoidCallback? onAction,
  String? secondaryActionLabel,
  VoidCallback? onSecondaryAction,
  bool closable = true,
  String closeLabel = 'Close',
  Duration duration = const Duration(seconds: 5),
  Alignment alignment = Alignment.bottomRight,
}) {
  _GrowSnackbarHost.current?.remove();
  _GrowSnackbarHost.timer?.cancel();
  late final OverlayEntry entry;
  void close() {
    if (_GrowSnackbarHost.current == entry) {
      entry.remove();
      _GrowSnackbarHost.current = null;
    }
    _GrowSnackbarHost.timer?.cancel();
  }

  entry = OverlayEntry(
    builder: (_) => SafeArea(
      child: Padding(
        padding: const EdgeInsets.all(GrowGap.s4),
        child: Align(
          alignment: alignment,
          child: GrowSnackbar(
            intent: intent,
            variant: variant,
            title: title,
            description: description,
            actionLabel: actionLabel,
            onAction: onAction == null ? close : () { onAction(); close(); },
            secondaryActionLabel: secondaryActionLabel,
            onSecondaryAction: onSecondaryAction == null ? close : () { onSecondaryAction(); close(); },
            onClose: closable ? close : null,
            closeLabel: closeLabel,
            duration: duration == Duration.zero ? null : duration,
          ),
        ),
      ),
    ),
  );
  _GrowSnackbarHost.current = entry;
  Overlay.of(context).insert(entry);
  if (duration != Duration.zero) _GrowSnackbarHost.timer = Timer(duration, close);
  return close;
}

abstract final class _GrowSnackbarHost {
  static OverlayEntry? current;
  static Timer? timer;
}

class _SnackbarGlyph extends CustomPainter {
  _SnackbarGlyph(this.color, this.intent);
  final Color color;
  final GrowSnackbarIntent intent;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 20;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.6 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round;
    Offset o(double x, double y) => Offset(x * u, y * u);
    if (intent == GrowSnackbarIntent.warning) {
      canvas.drawPath(Path()..moveTo(10 * u, 3 * u)..lineTo(17.5 * u, 16 * u)..lineTo(2.5 * u, 16 * u)..close(), p);
      canvas.drawLine(o(10, 7.5), o(10, 11), p);
      canvas.drawCircle(o(10, 13.6), 0.4 * u, p);
      return;
    }
    canvas.drawCircle(o(10, 10), 8 * u, p);
    switch (intent) {
      case GrowSnackbarIntent.success:
        canvas.drawPath(Path()..moveTo(6.5 * u, 10.5 * u)..lineTo(9 * u, 13 * u)..lineTo(13.5 * u, 8 * u), p);
      case GrowSnackbarIntent.error:
        canvas.drawLine(o(10, 6.5), o(10, 10.5), p);
        canvas.drawCircle(o(10, 13.3), 0.4 * u, p);
      default:
        canvas.drawLine(o(10, 9), o(10, 14), p);
        canvas.drawCircle(o(10, 6.2), 0.4 * u, p);
    }
  }

  @override
  bool shouldRepaint(_SnackbarGlyph old) => old.color != color || old.intent != intent;
}

class _SnackbarClose extends CustomPainter {
  _SnackbarClose(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 20;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.6 * u..strokeCap = StrokeCap.round;
    canvas.drawLine(Offset(5 * u, 5 * u), Offset(15 * u, 15 * u), p);
    canvas.drawLine(Offset(15 * u, 5 * u), Offset(5 * u, 15 * u), p);
  }

  @override
  bool shouldRepaint(_SnackbarClose old) => old.color != color;
}
