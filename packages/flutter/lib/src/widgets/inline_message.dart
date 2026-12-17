part of '../../grow_ui.dart';

enum GrowInlineMessageIntent { info, success, warning, error }

enum GrowInlineMessageSize { s, m, l }

/// Short status text with an icon, shown next to what it is about (a field, a section). No background.
/// Spec: specs/inline-message/spec.md. Same props as `GInlineMessage` (Vue).
class GrowInlineMessage extends StatelessWidget {
  const GrowInlineMessage({
    super.key,
    this.intent = GrowInlineMessageIntent.info,
    this.size = GrowInlineMessageSize.m,
    this.title,
    this.description,
    this.icon,
    this.live = true,
  });

  final GrowInlineMessageIntent intent;
  final GrowInlineMessageSize size;
  final String? title;
  final String? description;

  /// Replaces the intent icon.
  final Widget? icon;

  /// Announce changes to screen readers.
  final bool live;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final m = switch (size) {
      GrowInlineMessageSize.s => GrowInlineMessageTokens.sizeS,
      GrowInlineMessageSize.m => GrowInlineMessageTokens.sizeM,
      GrowInlineMessageSize.l => GrowInlineMessageTokens.sizeL,
    };
    final (double fs, double fs2) = switch (size) {
      GrowInlineMessageSize.s => (GrowFontSize.s12, GrowFontSize.s12),
      GrowInlineMessageSize.m => (GrowFontSize.s14, GrowFontSize.s12),
      GrowInlineMessageSize.l => (GrowFontSize.s16, GrowFontSize.s14),
    };
    final (Color text, Color iconColor, GrowSnackbarIntent glyph) = switch (intent) {
      GrowInlineMessageIntent.success => (t.textSuccess, t.iconSuccess, GrowSnackbarIntent.success),
      GrowInlineMessageIntent.error => (t.textError, t.iconError, GrowSnackbarIntent.error),
      GrowInlineMessageIntent.warning => (t.textAlert, t.iconAlert, GrowSnackbarIntent.warning),
      GrowInlineMessageIntent.info => (t.textInfo, t.iconInfo, GrowSnackbarIntent.info),
    };
    final font = context.grow.config.fontFamilyPrimary;
    final base = TextStyle(fontFamily: font, decoration: TextDecoration.none, height: 1.4);

    final content = Row(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
      SizedBox(
        width: m.iconBox,
        height: m.iconBox,
        child: Center(
          child: SizedBox(
            width: m.iconSize,
            height: m.iconSize,
            child: icon != null ? IconTheme(data: IconThemeData(color: iconColor, size: m.iconSize), child: icon!) : CustomPaint(painter: _SnackbarGlyph(iconColor, glyph)),
          ),
        ),
      ),
      SizedBox(width: m.gap),
      Flexible(
        child: Padding(
          padding: EdgeInsets.symmetric(vertical: math.max(0.0, (m.iconBox! - fs * 1.4) / 2)),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
            if (title != null) Text(title!, style: base.copyWith(fontSize: fs, fontWeight: GrowFontWeight.medium, color: text)),
            if (title != null && description != null) SizedBox(height: m.textGap),
            if (description != null) Text(description!, style: base.copyWith(fontSize: fs2, color: t.textSecondary)),
          ]),
        ),
      ),
    ]);
    return Semantics(container: true, liveRegion: live, child: content);
  }
}
