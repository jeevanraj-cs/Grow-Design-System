part of '../../grow_ui.dart';

/// One-time code boxes. Spec: specs/otp/spec.md. Same props as `GOtp` (Vue).
/// One hidden text field takes the typing, pasting and one-time-code autofill; the boxes only draw it.
/// Controlled: pass [value] and update it in [onChanged]; [onComplete] runs when every box is filled.
class GrowOtp extends StatefulWidget {
  const GrowOtp({
    super.key,
    required this.value,
    required this.onChanged,
    this.length = 6,
    this.numeric = true,
    this.mask = false,
    this.size = GrowFieldSize.l,
    this.invalid = false,
    this.enabled = true,
    this.label,
    this.description,
    this.semanticLabel,
    this.onComplete,
  });

  final String value;
  final ValueChanged<String> onChanged;
  final int length;

  /// Digits only, with a number keypad.
  final bool numeric;

  /// Draw dots instead of the characters.
  final bool mask;
  final GrowFieldSize size;
  final bool invalid;
  final bool enabled;
  final String? label;
  final String? description;
  final String? semanticLabel;
  final ValueChanged<String>? onComplete;

  @override
  State<GrowOtp> createState() => _GrowOtpState();
}

class _GrowOtpState extends State<GrowOtp> {
  late final TextEditingController _controller = TextEditingController(text: widget.value);
  final FocusNode _focus = FocusNode(debugLabel: 'GrowOtp');

  @override
  void initState() {
    super.initState();
    _focus.addListener(() => setState(() {}));
  }

  @override
  void didUpdateWidget(GrowOtp old) {
    super.didUpdateWidget(old);
    if (_controller.text != widget.value) {
      _controller.value = TextEditingValue(text: widget.value, selection: TextSelection.collapsed(offset: widget.value.length));
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    _focus.dispose();
    super.dispose();
  }

  void _changed(String v) {
    widget.onChanged(v);
    if (v.length == widget.length) widget.onComplete?.call(v);
  }

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final m = GrowOtpTokens.base;
    final box = widget.size.input.height!;
    final radius = widget.size.input.radius!;
    final font = context.grow.config.fontFamilyPrimary;
    final textStyle = TextStyle(fontSize: widget.size.index >= GrowFieldSize.l.index ? GrowFontSize.s20 : widget.size.fontSize, height: 1.25, fontFamily: font, decoration: TextDecoration.none);
    final active = _focus.hasFocus ? widget.value.length.clamp(0, widget.length - 1) : -1;

    Widget cell(int i) {
      final has = i < widget.value.length;
      final focused = i == active && widget.enabled;
      Color bg = t.field01, border = t.borderStrong, fg = t.textPrimary;
      if (!widget.enabled) {
        bg = t.fieldDisabled;
        border = t.borderDisabled;
        fg = t.textDisabled;
      } else if (widget.invalid) {
        bg = t.fieldError;
        border = t.borderError;
      }
      if (focused) border = t.fieldFocusedBlue;
      return Container(
        width: box,
        height: box,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          color: bg,
          borderRadius: BorderRadius.circular(radius),
          border: Border.all(color: border, width: focused ? GrowBorderWidth.s2 : GrowBorderWidth.s1),
        ),
        child: has ? Text(widget.mask ? '•' : widget.value[i], style: textStyle.copyWith(color: fg)) : null,
      );
    }

    final inputStyle = const TextStyle(color: Color(0x00000000), fontSize: 1);
    final cells = Stack(children: [
      Row(mainAxisSize: MainAxisSize.min, children: [
        for (var i = 0; i < widget.length; i++) ...[if (i > 0) SizedBox(width: m.gap), cell(i)],
      ]),
      Positioned.fill(
        child: Opacity(
          opacity: 0,
          child: EditableText(
            controller: _controller,
            focusNode: _focus,
            readOnly: !widget.enabled,
            style: inputStyle,
            cursorColor: const Color(0x00000000),
            backgroundCursorColor: const Color(0x00000000),
            keyboardType: widget.numeric ? TextInputType.number : TextInputType.text,
            autofillHints: const [AutofillHints.oneTimeCode],
            inputFormatters: [
              if (widget.numeric) FilteringTextInputFormatter.digitsOnly,
              LengthLimitingTextInputFormatter(widget.length),
            ],
            onChanged: _changed,
          ),
        ),
      ),
    ]);

    final body = GestureDetector(
      behavior: HitTestBehavior.opaque,
      onTap: widget.enabled ? _focus.requestFocus : null,
      child: Semantics(
        textField: true,
        enabled: widget.enabled,
        obscured: widget.mask,
        label: widget.semanticLabel ?? widget.label ?? 'One-time code',
        value: widget.mask ? null : widget.value,
        child: ExcludeSemantics(child: cells),
      ),
    );

    return Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
      if (widget.label != null || widget.description != null) ...[
        if (widget.label != null) Text(widget.label!, style: TextStyle(fontSize: GrowFontSize.s14, fontWeight: GrowFontWeight.medium, color: t.textPrimary, fontFamily: font, decoration: TextDecoration.none)),
        if (widget.description != null) Padding(padding: const EdgeInsets.only(top: GrowGap.s1), child: Text(widget.description!, style: TextStyle(fontSize: GrowFontSize.s12, color: t.textSecondary, fontFamily: font, decoration: TextDecoration.none))),
        SizedBox(height: m.sectionGap),
      ],
      body,
    ]);
  }
}
