part of '../../grow_ui.dart';

/// The dialog surface: header (title, close), scrolling body, optional footer. Spec: specs/dialog/spec.md.
/// Same props as `GDialog` (Vue). Normally opened with [showGrowDialog].
class GrowDialog extends StatelessWidget {
  const GrowDialog({
    super.key,
    required this.title,
    this.description,
    this.child,
    this.footer,
    this.showClose = true,
    this.closeLabel = 'Close',
    this.onClose,
  });

  final String title;
  final String? description;
  final Widget? child;

  /// Buttons in the footer, right-aligned. No footer when null or empty.
  final List<Widget>? footer;
  final bool showClose;
  final String closeLabel;
  final VoidCallback? onClose;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final base = GrowDialogTokens.base;
    final h = GrowDialogTokens.header;
    final b = GrowDialogTokens.body;
    final f = GrowDialogTokens.footer;
    final line = BorderSide(color: t.borderSubtle, width: GrowBorderWidth.s1);

    return Semantics(
      scopesRoute: true,
      namesRoute: true,
      label: title,
      explicitChildNodes: true,
      child: Center(
        child: ConstrainedBox(
          constraints: BoxConstraints(maxWidth: base.width!),
          child: Padding(
            padding: const EdgeInsets.all(GrowGap.s4),
            child: Container(
              clipBehavior: Clip.antiAlias,
              decoration: BoxDecoration(color: t.layer01, borderRadius: BorderRadius.circular(base.radius!)),
              child: DefaultTextStyle(
                style: TextStyle(fontSize: GrowFontSize.s14, color: t.textPrimary, fontFamily: context.grow.config.fontFamilyPrimary, decoration: TextDecoration.none),
                child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                  Container(
                    padding: EdgeInsets.fromLTRB(h.paddingLeft!, h.paddingTop!, h.paddingRight!, h.paddingBottom!),
                    decoration: BoxDecoration(border: Border(bottom: line)),
                    child: Row(children: [
                      Expanded(
                        child: Semantics(
                          header: true,
                          child: Text(title, style: TextStyle(fontSize: GrowFontSize.s18, height: 1.25, fontWeight: GrowFontWeight.semibold, color: t.textPrimary)),
                        ),
                      ),
                      if (showClose) ...[
                        SizedBox(width: h.gap),
                        GrowIconButton(
                          ariaLabel: closeLabel,
                          variant: GrowButtonVariant.ghost,
                          intent: GrowButtonIntent.neutral,
                          size: GrowButtonSize.s32,
                          onPressed: onClose ?? () => Navigator.maybePop(context),
                          icon: CustomPaint(painter: _DialogCloseGlyph(t.iconSecondary)),
                        ),
                      ],
                    ]),
                  ),
                  Flexible(
                    child: SingleChildScrollView(
                      padding: EdgeInsets.symmetric(horizontal: b.paddingX!, vertical: b.paddingY!),
                      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, mainAxisSize: MainAxisSize.min, children: [
                        if (description != null) Text(description!, style: TextStyle(fontSize: GrowFontSize.s14, height: 1.4, color: t.textSecondary)),
                        if (description != null && child != null) SizedBox(height: b.gap),
                        if (child != null) child!,
                      ]),
                    ),
                  ),
                  if (footer != null && footer!.isNotEmpty)
                    Container(
                      padding: EdgeInsets.symmetric(horizontal: f.paddingX!, vertical: f.paddingY!),
                      decoration: BoxDecoration(border: Border(top: line)),
                      child: Wrap(alignment: WrapAlignment.end, spacing: f.gap!, runSpacing: f.gap!, children: footer!),
                    ),
                ]),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// Opens a [GrowDialog] above the current route with the overlay colour behind it.
/// Close it with `Navigator.pop(context, result)`.
Future<T?> showGrowDialog<T>({
  required BuildContext context,
  required String title,
  String? description,
  Widget? child,
  List<Widget>? footer,
  bool showClose = true,
  String closeLabel = 'Close',
  bool barrierDismissible = true,
}) {
  final barrier = context.grow.theme.backgroundOverlay;
  return showGeneralDialog<T>(
    context: context,
    barrierDismissible: barrierDismissible,
    barrierLabel: closeLabel,
    barrierColor: barrier,
    transitionDuration: const Duration(milliseconds: 150),
    transitionBuilder: (_, a, __, c) => FadeTransition(opacity: a, child: c),
    pageBuilder: (ctx, _, __) => GrowDialog(
      title: title,
      description: description,
      footer: footer,
      showClose: showClose,
      closeLabel: closeLabel,
      onClose: () => Navigator.of(ctx).pop(),
      child: child,
    ),
  );
}

class _DialogCloseGlyph extends CustomPainter {
  _DialogCloseGlyph(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 20;
    final p = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.75 * u
      ..strokeCap = StrokeCap.round;
    canvas.drawLine(Offset(5 * u, 5 * u), Offset(15 * u, 15 * u), p);
    canvas.drawLine(Offset(15 * u, 5 * u), Offset(5 * u, 15 * u), p);
  }

  @override
  bool shouldRepaint(_DialogCloseGlyph old) => old.color != color;
}
