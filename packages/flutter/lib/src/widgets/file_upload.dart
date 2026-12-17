part of '../../grow_ui.dart';

enum GrowUploadStatus { uploaded, error }

/// One row of the file list. Same fields as `GUploadFile` (Vue).
@immutable
class GrowUploadFile {
  const GrowUploadFile({required this.id, required this.name, this.size, this.status = GrowUploadStatus.uploaded, this.message});
  final String id;
  final String name;

  /// Bytes.
  final int? size;
  final GrowUploadStatus status;

  /// Shown instead of the size, for example the error text.
  final String? message;
}

/// Dropzone and file list. Spec: specs/file-upload/spec.md. Same look and props as `GFileUpload` (Vue).
/// It does not pick or upload files itself: [onBrowse] runs when the zone is tapped, and the app opens its own picker
/// (no file-picker package is a dependency of grow_ui). Dropping files from the desktop is not supported here.
class GrowFileUpload extends StatefulWidget {
  const GrowFileUpload({
    super.key,
    this.files = const [],
    this.onBrowse,
    this.onRemove,
    this.title = 'Drop files or browse',
    this.description,
    this.icon,
    this.enabled = true,
    this.removeLabel = _defaultRemoveLabel,
    this.formatSize = growFormatBytes,
  });

  final List<GrowUploadFile> files;
  final VoidCallback? onBrowse;
  final ValueChanged<String>? onRemove;
  final String title;
  final String? description;

  /// Replaces the upload arrow.
  final Widget? icon;
  final bool enabled;
  final String Function(String name) removeLabel;
  final String Function(int bytes) formatSize;

  static String _defaultRemoveLabel(String name) => 'Remove $name';

  @override
  State<GrowFileUpload> createState() => _GrowFileUploadState();
}

/// `500 B`, `2.0 KB`, `5.0 MB`.
String growFormatBytes(int n) {
  if (n < 1024) return '$n B';
  final kb = n / 1024;
  if (kb < 1024) return '${kb < 10 ? kb.toStringAsFixed(1) : kb.round()} KB';
  final mb = kb / 1024;
  return '${mb < 10 ? mb.toStringAsFixed(1) : mb.round()} MB';
}

class _GrowFileUploadState extends State<GrowFileUpload> {
  bool _hovered = false;
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final dz = GrowFileUploadTokens.dropzone;
    final file = GrowFileUploadTokens.file;
    final font = context.grow.config.fontFamilyPrimary;
    final on = widget.enabled;
    final style = TextStyle(fontSize: GrowFontSize.s14, color: on ? t.textPrimary : t.textDisabled, fontFamily: font, decoration: TextDecoration.none);

    final zone = FocusableActionDetector(
      enabled: on,
      mouseCursor: on ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
      onShowHoverHighlight: (v) => setState(() => _hovered = v),
      onShowFocusHighlight: (v) => setState(() => _focused = v),
      actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onBrowse?.call())},
      shortcuts: const {
        SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(),
        SingleActivator(LogicalKeyboardKey.space): ActivateIntent(),
      },
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: on ? widget.onBrowse : null,
        child: CustomPaint(
          foregroundPainter: _DashedBorder(color: !on ? t.borderDisabled : t.borderStrong, radius: dz.radius!, width: dz.borderWidth!),
          child: DecoratedBox(
            position: DecorationPosition.foreground,
            decoration: BoxDecoration(border: _focused ? Border.all(color: t.focusBlue, width: GrowBorderWidth.s2) : null, borderRadius: BorderRadius.circular(dz.radius!)),
            child: Container(
              width: double.infinity,
              padding: EdgeInsets.all(dz.padding!),
              decoration: BoxDecoration(color: !on ? t.fieldDisabled : _hovered ? t.layer01Hover : t.layer01, borderRadius: BorderRadius.circular(dz.radius!)),
              child: Column(mainAxisSize: MainAxisSize.min, children: [
                SizedBox(
                  width: dz.iconSize,
                  height: dz.iconSize,
                  child: IconTheme(
                    data: IconThemeData(color: on ? context.grow.brand.iconBrandPrimary : t.iconDisabled, size: dz.iconSize),
                    child: widget.icon ?? CustomPaint(painter: _UploadArrow(on ? context.grow.brand.iconBrandPrimary : t.iconDisabled)),
                  ),
                ),
                SizedBox(height: dz.gap),
                Text(widget.title, textAlign: TextAlign.center, style: style.copyWith(fontWeight: GrowFontWeight.semibold)),
                if (widget.description != null) ...[
                  SizedBox(height: dz.textGap),
                  Text(widget.description!, textAlign: TextAlign.center, style: style.copyWith(fontSize: GrowFontSize.s12, color: on ? t.textSecondary : t.textDisabled)),
                ],
              ]),
            ),
          ),
        ),
      ),
    );

    Widget row(GrowUploadFile f) {
      final error = f.status == GrowUploadStatus.error;
      final meta = f.message ?? (f.size == null ? null : widget.formatSize(f.size!));
      return Container(
        padding: const EdgeInsets.all(GrowPadding.p3),
        decoration: BoxDecoration(color: t.layer01, borderRadius: BorderRadius.circular(dz.radius!), border: Border.all(color: error ? t.borderError : t.borderSubtle, width: GrowBorderWidth.s1)),
        child: Row(children: [
          Container(
            width: file.iconBox,
            height: file.iconBox,
            padding: EdgeInsets.all(file.iconBoxPadding!),
            decoration: BoxDecoration(color: error ? t.layerErrorToned : context.grow.brand.iconBrandPrimaryBg, borderRadius: BorderRadius.circular(file.iconBoxRadius!)),
            child: CustomPaint(painter: _FileGlyph(error ? t.iconError : context.grow.brand.iconBrandPrimary, error)),
          ),
          SizedBox(width: file.gap),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
              Text(f.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: style),
              if (meta != null) Text(meta, style: style.copyWith(fontSize: GrowFontSize.s12, color: error ? t.textError : t.textSecondary)),
            ]),
          ),
          GrowIconButton(
            ariaLabel: widget.removeLabel(f.name),
            variant: GrowButtonVariant.ghost,
            intent: GrowButtonIntent.neutral,
            size: GrowButtonSize.s28,
            onPressed: widget.onRemove == null ? null : () => widget.onRemove!(f.id),
            icon: CustomPaint(painter: _CloseGlyph(t.iconSecondary)),
          ),
        ]),
      );
    }

    return ConstrainedBox(
      constraints: BoxConstraints(maxWidth: dz.width!),
      child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Semantics(button: true, enabled: on, label: [widget.title, widget.description].whereType<String>().join('. '), excludeSemantics: true, onTap: on ? widget.onBrowse : null, child: zone),
        if (widget.files.isNotEmpty) ...[
          SizedBox(height: file.listGap),
          for (var i = 0; i < widget.files.length; i++) ...[if (i > 0) const SizedBox(height: GrowGap.s3), row(widget.files[i])],
        ],
      ]),
    );
  }
}

class _DashedBorder extends CustomPainter {
  _DashedBorder({required this.color, required this.radius, required this.width});
  final Color color;
  final double radius;
  final double width;

  @override
  void paint(Canvas canvas, Size size) {
    final path = Path()..addRRect(RRect.fromRectAndRadius((Offset.zero & size).deflate(width / 2), Radius.circular(radius)));
    final paint = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = width;
    const dash = 6.0, gap = 4.0;
    for (final m in path.computeMetrics()) {
      for (var d = 0.0; d < m.length; d += dash + gap) {
        canvas.drawPath(m.extractPath(d, math.min(d + dash, m.length)), paint);
      }
    }
  }

  @override
  bool shouldRepaint(_DashedBorder old) => old.color != color || old.radius != radius || old.width != width;
}

class _UploadArrow extends CustomPainter {
  _UploadArrow(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 40;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 2.5 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round;
    canvas.drawPath(Path()..moveTo(20 * u, 27 * u)..lineTo(20 * u, 8 * u), p);
    canvas.drawPath(Path()..moveTo(13 * u, 15 * u)..lineTo(20 * u, 8 * u)..lineTo(27 * u, 15 * u), p);
    canvas.drawPath(Path()..moveTo(7 * u, 27 * u)..lineTo(7 * u, 30 * u)..quadraticBezierTo(7 * u, 33 * u, 10 * u, 33 * u)..lineTo(30 * u, 33 * u)..quadraticBezierTo(33 * u, 33 * u, 33 * u, 30 * u)..lineTo(33 * u, 27 * u), p);
  }

  @override
  bool shouldRepaint(_UploadArrow old) => old.color != color;
}

class _FileGlyph extends CustomPainter {
  _FileGlyph(this.color, this.error);
  final Color color;
  final bool error;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.5 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round;
    if (error) {
      canvas.drawCircle(Offset(8 * u, 8 * u), 6 * u, p);
      canvas.drawLine(Offset(8 * u, 5 * u), Offset(8 * u, 8.5 * u), p);
      canvas.drawCircle(Offset(8 * u, 11 * u), 0.4 * u, p);
    } else {
      canvas.drawPath(Path()..moveTo(9.5 * u, 2 * u)..lineTo(5 * u, 2 * u)..quadraticBezierTo(3.5 * u, 2 * u, 3.5 * u, 3.5 * u)..lineTo(3.5 * u, 12.5 * u)..quadraticBezierTo(3.5 * u, 14 * u, 5 * u, 14 * u)..lineTo(11 * u, 14 * u)..quadraticBezierTo(12.5 * u, 14 * u, 12.5 * u, 12.5 * u)..lineTo(12.5 * u, 5 * u)..close(), p);
      canvas.drawPath(Path()..moveTo(9.5 * u, 2 * u)..lineTo(9.5 * u, 5 * u)..lineTo(12.5 * u, 5 * u), p);
    }
  }

  @override
  bool shouldRepaint(_FileGlyph old) => old.color != color || old.error != error;
}

class _CloseGlyph extends CustomPainter {
  _CloseGlyph(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.5 * u..strokeCap = StrokeCap.round;
    canvas.drawLine(Offset(4 * u, 4 * u), Offset(12 * u, 12 * u), p);
    canvas.drawLine(Offset(12 * u, 4 * u), Offset(4 * u, 12 * u), p);
  }

  @override
  bool shouldRepaint(_CloseGlyph old) => old.color != color;
}
