part of '../../grow_ui.dart';

/// Size of [GrowInput], [GrowTextarea] and [GrowSearchbar] (Figma S / M / L / XL).
enum GrowFieldSize {
  s(GrowInputTokens.sizeS, GrowTextareaTokens.sizeS, GrowSearchbarTokens.sizeS, GrowFontSize.s12, GrowIconSize.s16),
  m(GrowInputTokens.sizeM, GrowTextareaTokens.sizeM, GrowSearchbarTokens.sizeM, GrowFontSize.s14, GrowIconSize.s16),
  l(GrowInputTokens.sizeL, GrowTextareaTokens.sizeL, GrowSearchbarTokens.sizeL, GrowFontSize.s14, GrowIconSize.s20),
  xl(GrowInputTokens.sizeXl, GrowTextareaTokens.sizeXl, GrowSearchbarTokens.sizeXl, GrowFontSize.s16, GrowIconSize.s20);

  const GrowFieldSize(this.input, this.textarea, this.searchbar, this.fontSize, this.iconSize);

  final GrowInputMetrics input;
  final GrowTextareaMetrics textarea;
  final GrowSearchbarMetrics searchbar;
  final double fontSize;
  final double iconSize;
}

enum _FieldKind { input, textarea, searchbar }

/// Shared field: box, states and an [EditableText]. Used by the three public fields.
class _GrowTextField extends StatefulWidget {
  const _GrowTextField({
    required this.kind,
    required this.size,
    required this.controller,
    required this.placeholder,
    required this.invalid,
    required this.enabled,
    required this.readOnly,
    required this.onChanged,
    required this.iconLeft,
    required this.trailing,
    required this.keyboardType,
    required this.obscureText,
    required this.semanticLabel,
  });

  final _FieldKind kind;
  final GrowFieldSize size;
  final TextEditingController? controller;
  final String? placeholder;
  final bool invalid;
  final bool enabled;
  final bool readOnly;
  final ValueChanged<String>? onChanged;
  final Widget? iconLeft;
  final List<Widget> Function(BuildContext, TextEditingController)? trailing;
  final TextInputType? keyboardType;
  final bool obscureText;
  final String? semanticLabel;

  @override
  State<_GrowTextField> createState() => _GrowTextFieldState();
}

class _GrowTextFieldState extends State<_GrowTextField> {
  TextEditingController? _own;
  late final FocusNode _focus = FocusNode(debugLabel: 'GrowField');
  bool _hovered = false;
  bool _focused = false;

  TextEditingController get _controller => widget.controller ?? (_own ??= TextEditingController());

  @override
  void initState() {
    super.initState();
    _focus.addListener(() => setState(() => _focused = _focus.hasFocus));
  }

  @override
  void dispose() {
    _focus.dispose();
    _own?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final g = context.grow;
    final t = g.theme;
    final s = widget.size;
    final kind = widget.kind;
    final enabled = widget.enabled;
    _focus.canRequestFocus = enabled;

    final double padY, padX, radius;
    switch (kind) {
      case _FieldKind.input:
        padY = s.input.paddingY!;
        padX = s.input.paddingX!;
        radius = s.input.radius!;
      case _FieldKind.textarea:
        padY = s.textarea.paddingY!;
        padX = s.textarea.paddingX!;
        radius = s.textarea.radius!;
      case _FieldKind.searchbar:
        padY = s.searchbar.paddingY!;
        padX = s.searchbar.paddingX!;
        radius = s.searchbar.radius!;
    }

    Color bg = t.field01;
    Color border = t.borderStrong;
    Color fg = t.textPrimary;
    if (!enabled) {
      bg = t.fieldDisabled;
      border = t.borderDisabled;
      fg = t.textDisabled;
    } else if (widget.invalid) {
      bg = t.fieldError;
      border = t.borderError;
    } else if (_hovered) {
      bg = t.field01Hover;
    }
    if (_focused && enabled) border = t.fieldFocusedBlue;

    final iconSize = kind == _FieldKind.searchbar ? s.searchbar.iconSize! : s.iconSize;
    final gap = kind == _FieldKind.searchbar ? s.searchbar.iconGap! : GrowGap.s2;
    final style = TextStyle(
      color: fg,
      fontSize: s.fontSize,
      height: 1.25,
      fontFamily: g.config.fontFamilyPrimary,
    );
    final multiline = kind == _FieldKind.textarea;

    Widget icon(Widget w, Color color) => SizedBox(
          width: iconSize,
          height: iconSize,
          child: IconTheme(data: IconThemeData(color: color, size: iconSize), child: w),
        );
    final iconColor = enabled ? t.iconSecondary : t.iconDisabled;

    final editable = Stack(
      alignment: multiline ? Alignment.topLeft : Alignment.centerLeft,
      children: [
        if (widget.placeholder != null)
          ValueListenableBuilder<TextEditingValue>(
            valueListenable: _controller,
            builder: (_, v, __) => v.text.isEmpty
                ? IgnorePointer(
                    child: Text(
                      widget.placeholder!,
                      maxLines: multiline ? null : 1,
                      overflow: TextOverflow.ellipsis,
                      style: style.copyWith(color: enabled ? t.textPlaceholder : t.textDisabled),
                    ),
                  )
                : const SizedBox.shrink(),
          ),
        EditableText(
          controller: _controller,
          focusNode: _focus,
          style: style,
          cursorColor: fg,
          backgroundCursorColor: t.field01Hover,
          readOnly: !enabled || widget.readOnly,
          maxLines: multiline ? null : 1,
          minLines: multiline ? 1 : null,
          keyboardType: widget.keyboardType ?? (multiline ? TextInputType.multiline : TextInputType.text),
          obscureText: widget.obscureText,
          onChanged: widget.onChanged,
        ),
      ],
    );

    final row = Row(
      crossAxisAlignment: multiline ? CrossAxisAlignment.start : CrossAxisAlignment.center,
      children: [
        if (widget.iconLeft != null) ...[icon(widget.iconLeft!, iconColor), SizedBox(width: gap)],
        Expanded(child: editable),
        if (widget.trailing != null) ...[
          SizedBox(width: gap),
          ...widget.trailing!(context, _controller),
        ],
      ],
    );

    final minWidth = s.input.minWidth!;
    final box = ConstrainedBox(
      constraints: BoxConstraints(
        minWidth: minWidth,
        minHeight: kind == _FieldKind.textarea ? s.textarea.minHeight! : 0,
      ),
      child: Container(
        width: s.input.width,
        height: kind == _FieldKind.input ? s.input.height : null,
        padding: EdgeInsets.symmetric(horizontal: padX, vertical: padY),
        decoration: BoxDecoration(
          color: bg,
          borderRadius: BorderRadius.circular(radius),
          border: Border.all(color: border, width: GrowBorderWidth.s1),
        ),
        child: row,
      ),
    );

    return Semantics(
      textField: true,
      enabled: enabled,
      readOnly: widget.readOnly,
      label: widget.semanticLabel ?? widget.placeholder,
      child: MouseRegion(
        cursor: enabled ? SystemMouseCursors.text : SystemMouseCursors.forbidden,
        onEnter: (_) => setState(() => _hovered = true),
        onExit: (_) => setState(() => _hovered = false),
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: enabled ? () => _focus.requestFocus() : null,
          child: Stack(
            clipBehavior: Clip.none,
            children: [
              box,
              if (_focused && enabled)
                Positioned.fill(
                  child: IgnorePointer(
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(radius),
                        border: Border.all(color: t.fieldFocusedBlue, width: GrowBorderWidth.s2),
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Single-line text field. Spec: specs/input/spec.md. Same props as `GInput` (Vue).
/// Label, helper text and counters are not part of it (Form Control).
class GrowInput extends StatelessWidget {
  const GrowInput({
    super.key,
    this.controller,
    this.placeholder,
    this.size = GrowFieldSize.m,
    this.invalid = false,
    this.enabled = true,
    this.readOnly = false,
    this.onChanged,
    this.iconLeft,
    this.iconRight,
    this.units,
    this.keyboardType,
    this.obscureText = false,
    this.semanticLabel,
  });

  final TextEditingController? controller;
  final String? placeholder;
  final GrowFieldSize size;
  final bool invalid;
  final bool enabled;
  final bool readOnly;
  final ValueChanged<String>? onChanged;
  final Widget? iconLeft;
  final Widget? iconRight;
  final String? units;
  final TextInputType? keyboardType;
  final bool obscureText;
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    return _GrowTextField(
      kind: _FieldKind.input,
      size: size,
      controller: controller,
      placeholder: placeholder,
      invalid: invalid,
      enabled: enabled,
      readOnly: readOnly,
      onChanged: onChanged,
      iconLeft: iconLeft,
      keyboardType: keyboardType,
      obscureText: obscureText,
      semanticLabel: semanticLabel,
      trailing: (iconRight == null && units == null)
          ? null
          : (ctx, _) => [
                if (units != null)
                  Text(units!, style: TextStyle(color: t.textHelper, fontSize: size.fontSize, height: 1.25)),
                if (units != null && iconRight != null) const SizedBox(width: GrowGap.s2),
                if (iconRight != null)
                  SizedBox(
                    width: size.iconSize,
                    height: size.iconSize,
                    child: IconTheme(
                      data: IconThemeData(color: enabled ? t.iconSecondary : t.iconDisabled, size: size.iconSize),
                      child: iconRight!,
                    ),
                  ),
              ],
    );
  }
}

/// Multi-line text field. Spec: specs/textarea/spec.md. Same props as `GTextarea` (Vue).
class GrowTextarea extends StatelessWidget {
  const GrowTextarea({
    super.key,
    this.controller,
    this.placeholder,
    this.size = GrowFieldSize.m,
    this.invalid = false,
    this.enabled = true,
    this.readOnly = false,
    this.onChanged,
    this.semanticLabel,
  });

  final TextEditingController? controller;
  final String? placeholder;
  final GrowFieldSize size;
  final bool invalid;
  final bool enabled;
  final bool readOnly;
  final ValueChanged<String>? onChanged;
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) => _GrowTextField(
        kind: _FieldKind.textarea,
        size: size,
        controller: controller,
        placeholder: placeholder,
        invalid: invalid,
        enabled: enabled,
        readOnly: readOnly,
        onChanged: onChanged,
        iconLeft: null,
        trailing: null,
        keyboardType: TextInputType.multiline,
        obscureText: false,
        semanticLabel: semanticLabel,
      );
}

/// Search field with a built-in search icon and clear button.
/// Spec: specs/searchbar/spec.md. Same props as `GSearchbar` (Vue).
class GrowSearchbar extends StatelessWidget {
  const GrowSearchbar({
    super.key,
    this.controller,
    this.placeholder,
    this.size = GrowFieldSize.m,
    this.enabled = true,
    this.onChanged,
    this.onClear,
    this.iconLeft,
    this.clearIcon,
    this.utilities = const [],
    this.clearLabel = 'Clear search',
    this.semanticLabel,
  });

  final TextEditingController? controller;
  final String? placeholder;
  final GrowFieldSize size;
  final bool enabled;
  final ValueChanged<String>? onChanged;
  final VoidCallback? onClear;
  final Widget? iconLeft;
  final Widget? clearIcon;

  /// Extra buttons after the input (voice, filter). Figma "Has Utilities".
  final List<Widget> utilities;
  final String clearLabel;
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final m = size.searchbar;
    return _GrowTextField(
      kind: _FieldKind.searchbar,
      size: size,
      controller: controller,
      placeholder: placeholder,
      invalid: false,
      enabled: enabled,
      readOnly: false,
      onChanged: onChanged,
      iconLeft: iconLeft ?? CustomPaint(painter: _GlyphPainter(_Glyph.search, context.grow.theme.iconSecondary)),
      keyboardType: TextInputType.text,
      obscureText: false,
      semanticLabel: semanticLabel ?? placeholder,
      trailing: (ctx, c) => [
        ValueListenableBuilder<TextEditingValue>(
          valueListenable: c,
          builder: (_, v, __) => (v.text.isEmpty || !enabled)
              ? const SizedBox.shrink()
              : Semantics(
                  button: true,
                  label: clearLabel,
                  child: GestureDetector(
                    behavior: HitTestBehavior.opaque,
                    onTap: () {
                      c.clear();
                      onChanged?.call('');
                      onClear?.call();
                    },
                    child: SizedBox(
                      width: m.iconSize,
                      height: m.iconSize,
                      child: IconTheme(
                        data: IconThemeData(color: context.grow.theme.iconSecondary, size: m.iconSize),
                        child: clearIcon ??
                            CustomPaint(painter: _GlyphPainter(_Glyph.clear, context.grow.theme.iconSecondary)),
                      ),
                    ),
                  ),
                ),
        ),
        for (final u in utilities) ...[SizedBox(width: m.iconGap), u],
      ],
    );
  }
}

enum _Glyph { search, clear }

class _GlyphPainter extends CustomPainter {
  _GlyphPainter(this.glyph, this.color);
  final _Glyph glyph;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 20; // glyphs are drawn on a 20 x 20 grid
    final p = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.75 * u
      ..strokeCap = StrokeCap.round;
    switch (glyph) {
      case _Glyph.search:
        canvas.drawCircle(Offset(9 * u, 9 * u), 5.5 * u, p);
        canvas.drawLine(Offset(13.5 * u, 13.5 * u), Offset(17 * u, 17 * u), p);
      case _Glyph.clear:
        canvas.drawLine(Offset(5.5 * u, 5.5 * u), Offset(14.5 * u, 14.5 * u), p);
        canvas.drawLine(Offset(14.5 * u, 5.5 * u), Offset(5.5 * u, 14.5 * u), p);
    }
  }

  @override
  bool shouldRepaint(_GlyphPainter old) => old.glyph != glyph || old.color != color;
}
