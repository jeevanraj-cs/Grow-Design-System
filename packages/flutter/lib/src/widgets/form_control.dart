part of '../../grow_ui.dart';

/// Label, helper / error text and character counter around a field. Spec: specs/form-control/spec.md.
/// Same props as `GFormControl` (Vue). Pass the same text to the field's `semanticLabel`.
class GrowFormControl extends StatelessWidget {
  const GrowFormControl({
    super.key,
    required this.child,
    this.label,
    this.size = GrowFieldSize.m,
    this.mandatory = false,
    this.optional = false,
    this.info,
    this.helper,
    this.error,
    this.count,
    this.charLimit,
    this.optionalText = '(Optional)',
    this.enabled = true,
  });

  final Widget child;
  final String? label;
  final GrowFieldSize size;
  final bool mandatory;
  final bool optional;

  /// Info icon after the label (Figma `Show Info Icon`). Wrap it in a Tooltip when that exists.
  final Widget? info;
  final String? helper;

  /// Replaces [helper], shown in the error colour with an icon.
  final String? error;
  final int? count;
  final int? charLimit;
  final String optionalText;
  final bool enabled;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final m = size.input;
    final labelSize = size == GrowFieldSize.s ? GrowFontSize.s12 : size == GrowFieldSize.xl ? GrowFontSize.s16 : GrowFontSize.s14;
    final hintSize = (size == GrowFieldSize.l || size == GrowFieldSize.xl) ? GrowFontSize.s14 : GrowFontSize.s12;
    final message = error ?? helper;
    final over = charLimit != null && (count ?? 0) > charLimit!;
    final hintStyle = TextStyle(fontSize: hintSize, height: 1.25, color: error != null ? t.textError : t.textHelper);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        if (label != null) ...[
          Row(mainAxisSize: MainAxisSize.min, children: [
            Text(label!, style: TextStyle(fontSize: labelSize, height: 1.25, fontWeight: GrowFontWeight.medium, color: enabled ? t.textLabel : t.textDisabled)),
            if (mandatory) Padding(padding: const EdgeInsets.only(left: GrowGap.s1), child: Text('*', style: TextStyle(fontSize: labelSize, color: t.textError))),
            if (optional && !mandatory)
              Padding(padding: const EdgeInsets.only(left: GrowGap.s1), child: Text(optionalText, style: TextStyle(fontSize: labelSize, height: 1.25, color: t.textHelper))),
            if (info != null)
              Padding(
                padding: const EdgeInsets.only(left: GrowGap.s1),
                child: IconTheme(data: IconThemeData(color: t.iconInfo, size: m.hintIconSize), child: info!),
              ),
          ]),
          SizedBox(height: m.labelGap),
        ],
        child,
        if (message != null || charLimit != null) ...[
          SizedBox(height: m.hintGap),
          SizedBox(
            width: m.width,
            child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              if (message != null)
                Expanded(
                  child: Semantics(
                    liveRegion: error != null,
                    child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      if (error != null) ...[
                        SizedBox(width: m.hintIconSize, height: m.hintIconSize, child: CustomPaint(painter: _ErrorGlyphPainter(t.iconError))),
                        SizedBox(width: m.hintGap),
                      ],
                      Expanded(child: Text(message, style: hintStyle)),
                    ]),
                  ),
                )
              else
                const Spacer(),
              if (charLimit != null)
                Padding(
                  padding: const EdgeInsets.only(left: GrowGap.s3),
                  child: ExcludeSemantics(
                    child: Text('${count ?? 0}/$charLimit',
                        style: hintStyle.copyWith(color: over ? t.textError : t.textHelper, fontFeatures: const [FontFeature.tabularFigures()])),
                  ),
                ),
            ]),
          ),
        ],
      ],
    );
  }
}

class _ErrorGlyphPainter extends CustomPainter {
  _ErrorGlyphPainter(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    final p = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5 * u
      ..strokeCap = StrokeCap.round;
    canvas.drawCircle(Offset(8 * u, 8 * u), 6.25 * u, p);
    canvas.drawLine(Offset(8 * u, 4.75 * u), Offset(8 * u, 8.5 * u), p);
    canvas.drawLine(Offset(8 * u, 11.1 * u), Offset(8 * u, 11.15 * u), p);
  }

  @override
  bool shouldRepaint(_ErrorGlyphPainter old) => old.color != color;
}

/// Checkbox / radio / switch with a title and description beside it (Figma "Form Control - Template").
/// Tapping the text activates the control through [onTap].
class GrowFormItem extends StatelessWidget {
  const GrowFormItem({super.key, required this.control, this.title, this.description, this.enabled = true, this.onTap});

  final Widget control;
  final String? title;
  final String? description;
  final bool enabled;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final text = (title == null && description == null)
        ? null
        : Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
            if (title != null)
              Text(title!, style: TextStyle(fontSize: GrowFontSize.s14, height: 1.25, fontWeight: GrowFontWeight.medium, color: enabled ? t.textPrimary : t.textDisabled)),
            if (title != null && description != null) const SizedBox(height: GrowGap.s1),
            if (description != null) Text(description!, style: TextStyle(fontSize: GrowFontSize.s14, height: 1.25, color: enabled ? t.textHelper : t.textDisabled)),
          ]);
    return Row(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
      control,
      if (text != null) ...[
        SizedBox(width: GrowFormControlTokens.base.gap),
        Flexible(
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTap: enabled ? onTap : null,
            child: Padding(padding: const EdgeInsets.only(top: GrowGap.s1), child: text),
          ),
        ),
      ],
    ]);
  }
}
