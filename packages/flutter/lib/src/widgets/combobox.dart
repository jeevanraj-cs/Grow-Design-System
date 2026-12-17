part of '../../grow_ui.dart';

/// One choice in a [GrowCombobox]. Same fields as `GComboboxOption` (Vue).
@immutable
class GrowComboboxOption {
  const GrowComboboxOption({
    required this.value,
    required this.label,
    this.description,
    this.enabled = true,
    this.group,
    this.leading,
    this.trailing,
  });

  final String value;
  final String label;
  final String? description;
  final bool enabled;

  /// Options with the same group name are listed together under that heading.
  final String? group;

  /// Icon, avatar or image before the text (Vue slot `option-leading`).
  final Widget? leading;

  /// Badge or other trailing content (Vue slot `option-trailing`).
  final Widget? trailing;
}

/// Text field with a filtered list of options. Spec: specs/combobox/spec.md.
/// Same props as `GCombobox` (Vue). Controlled: pass [values] and update them in [onChanged].
/// Single mode keeps at most one value. Not done yet: arrow-key navigation of the list (see docs/pending.md).
class GrowCombobox extends StatefulWidget {
  const GrowCombobox({
    super.key,
    required this.options,
    required this.values,
    required this.onChanged,
    this.multiple = false,
    this.placeholder,
    this.size = GrowFieldSize.m,
    this.invalid = false,
    this.enabled = true,
    this.emptyText = 'No results',
    this.semanticLabel,
  });

  final List<GrowComboboxOption> options;
  final Set<String> values;
  final ValueChanged<Set<String>> onChanged;
  final bool multiple;
  final String? placeholder;
  final GrowFieldSize size;
  final bool invalid;
  final bool enabled;
  final String emptyText;
  final String? semanticLabel;

  @override
  State<GrowCombobox> createState() => _GrowComboboxState();
}

class _GrowComboboxState extends State<GrowCombobox> {
  final _portal = OverlayPortalController();
  final _link = LayerLink();
  final _controller = TextEditingController();
  String _query = '';
  double _width = 0;

  @override
  void initState() {
    super.initState();
    _syncText();
  }

  @override
  void didUpdateWidget(GrowCombobox old) {
    super.didUpdateWidget(old);
    if (old.values != widget.values && !widget.multiple && !_portal.isShowing) _syncText();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  GrowComboboxOption? _find(String v) {
    for (final o in widget.options) {
      if (o.value == v) return o;
    }
    return null;
  }

  void _syncText() {
    final text = widget.multiple || widget.values.isEmpty ? '' : (_find(widget.values.first)?.label ?? '');
    _controller.value = TextEditingValue(text: text, selection: TextSelection.collapsed(offset: text.length));
    _query = '';
  }

  void _open() {
    if (!widget.enabled || _portal.isShowing) return;
    setState(() => _portal.show());
  }

  void _close() {
    if (!_portal.isShowing) return;
    setState(() {
      _portal.hide();
      _syncText();
    });
  }

  void _pick(GrowComboboxOption o) {
    if (!o.enabled) return;
    if (widget.multiple) {
      final next = {...widget.values};
      next.contains(o.value) ? next.remove(o.value) : next.add(o.value);
      widget.onChanged(next);
      setState(() {});
    } else {
      widget.onChanged({o.value});
      _portal.hide();
      _controller.text = o.label;
      _query = '';
      setState(() {});
    }
  }

  List<GrowComboboxOption> get _filtered {
    final q = _query.trim().toLowerCase();
    if (q.isEmpty) return widget.options;
    return widget.options.where((o) => o.label.toLowerCase().contains(q)).toList();
  }

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final chevron = GestureDetector(
      behavior: HitTestBehavior.opaque,
      onTap: widget.enabled ? () => _portal.isShowing ? _close() : _open() : null,
      child: Semantics(
        button: true,
        label: 'Show options',
        enabled: widget.enabled,
        expanded: _portal.isShowing,
        child: AnimatedRotation(
          turns: _portal.isShowing ? 0.5 : 0,
          duration: const Duration(milliseconds: 150),
          child: CustomPaint(painter: _ComboboxChevron(widget.enabled ? t.iconSecondary : t.iconDisabled)),
        ),
      ),
    );

    return TapRegion(
      onTapOutside: (_) => _close(),
      child: CompositedTransformTarget(
        link: _link,
        child: LayoutBuilder(builder: (context, c) {
          _width = c.maxWidth.isFinite ? c.maxWidth : widget.size.input.width!;
          return OverlayPortal(
            controller: _portal,
            overlayChildBuilder: (_) => _panel(context),
            child: GestureDetector(
              behavior: HitTestBehavior.translucent,
              onTap: _open,
              child: GrowInput(
                controller: _controller,
                placeholder: widget.multiple && widget.values.isNotEmpty ? widget.values.map((v) => _find(v)?.label ?? v).join(', ') : widget.placeholder,
                size: widget.size,
                invalid: widget.invalid,
                enabled: widget.enabled,
                semanticLabel: widget.semanticLabel,
                iconRight: chevron,
                onChanged: (v) => setState(() {
                  _query = v;
                  _portal.show();
                }),
              ),
            ),
          );
        }),
      ),
    );
  }

  Widget _panel(BuildContext context) {
    final t = context.grow.theme;
    final panel = GrowComboboxTokens.panel;
    final item = GrowComboboxTokens.item;
    final options = _filtered;
    final groups = <String, List<GrowComboboxOption>>{};
    for (final o in options) {
      groups.putIfAbsent(o.group ?? '', () => []).add(o);
    }
    final style = TextStyle(fontSize: GrowFontSize.s14, height: 1.25, color: t.textPrimary, fontFamily: context.grow.config.fontFamilyPrimary, decoration: TextDecoration.none);

    Widget row(GrowComboboxOption o) {
      final selected = widget.values.contains(o.value);
      final fg = !o.enabled ? t.textDisabled : selected ? context.grow.brand.textBrandPrimary : t.textSecondary;
      return _ComboboxRow(
        selected: selected,
        enabled: o.enabled,
        onTap: () => _pick(o),
        builder: (hovered, pressed) => Container(
          padding: EdgeInsets.symmetric(horizontal: item.paddingX!, vertical: item.paddingY!),
          decoration: BoxDecoration(
            color: !o.enabled ? null : selected ? t.layer01Selected : pressed ? t.layer01Active : hovered ? t.layer01Hover : null,
            borderRadius: BorderRadius.circular(item.radius!),
          ),
          child: Row(children: [
            if (widget.multiple) ...[
              CustomPaint(size: const Size.square(GrowIconSize.s16), painter: _ComboboxBox(checked: selected, fill: context.grow.brand.backgroundBrandPrimary, border: t.borderStrong, tick: t.iconOnColor)),
              SizedBox(width: item.gap),
            ],
            if (o.leading != null) ...[o.leading!, SizedBox(width: item.gap)],
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                Text(o.label, maxLines: 1, overflow: TextOverflow.ellipsis, style: style.copyWith(color: hovered && o.enabled && !selected ? t.textPrimary : fg, fontWeight: selected ? GrowFontWeight.medium : null)),
                if (o.description != null) Text(o.description!, style: style.copyWith(fontSize: GrowFontSize.s12, color: o.enabled ? t.textSecondary : t.textDisabled)),
              ]),
            ),
            if (o.trailing != null) ...[SizedBox(width: item.gap), o.trailing!],
            if (!widget.multiple && selected) ...[SizedBox(width: item.gap), CustomPaint(size: const Size.square(GrowIconSize.s16), painter: _ComboboxTick(context.grow.brand.iconBrandPrimary))],
          ]),
        ),
        label: o.label,
      );
    }

    return Align(
      alignment: Alignment.topLeft,
      child: CompositedTransformFollower(
        link: _link,
        targetAnchor: Alignment.bottomLeft,
        followerAnchor: Alignment.topLeft,
        offset: const Offset(0, GrowGap.s1),
        child: TapRegion(
          groupId: null,
          child: SizedBox(
            width: _width,
            child: DecoratedBox(
              decoration: BoxDecoration(
                color: t.layer01,
                borderRadius: BorderRadius.circular(panel.radius!),
                border: Border.all(color: t.borderSubtle, width: panel.borderWidth!),
              ),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxHeight: 320),
                child: SingleChildScrollView(
                  padding: EdgeInsets.all(panel.padding!),
                  child: DefaultTextStyle(
                    style: style,
                    child: Semantics(
                      container: true,
                      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, mainAxisSize: MainAxisSize.min, children: [
                        if (options.isEmpty)
                          Padding(padding: EdgeInsets.symmetric(horizontal: item.paddingX!, vertical: item.paddingY!), child: Text(widget.emptyText, style: style.copyWith(color: t.textHelper))),
                        for (final e in groups.entries) ...[
                          if (e.key.isNotEmpty)
                            Padding(
                              padding: const EdgeInsets.symmetric(horizontal: GrowPadding.p4, vertical: GrowPadding.p2),
                              child: Text(e.key, style: style.copyWith(fontSize: GrowFontSize.s12, fontWeight: GrowFontWeight.medium, color: t.textHelper)),
                            ),
                          for (final o in e.value) ...[row(o), SizedBox(height: panel.gap)],
                        ],
                      ]),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _ComboboxRow extends StatefulWidget {
  const _ComboboxRow({required this.builder, required this.onTap, required this.selected, required this.enabled, required this.label});
  final Widget Function(bool hovered, bool pressed) builder;
  final VoidCallback onTap;
  final bool selected;
  final bool enabled;
  final String label;

  @override
  State<_ComboboxRow> createState() => _ComboboxRowState();
}

class _ComboboxRowState extends State<_ComboboxRow> {
  bool _hovered = false;
  bool _pressed = false;

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        selected: widget.selected,
        enabled: widget.enabled,
        label: widget.label,
        excludeSemantics: true,
        onTap: widget.enabled ? widget.onTap : null,
        child: MouseRegion(
          cursor: widget.enabled ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
          onEnter: (_) => setState(() => _hovered = true),
          onExit: (_) => setState(() => _hovered = false),
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTapDown: widget.enabled ? (_) => setState(() => _pressed = true) : null,
            onTapCancel: () => setState(() => _pressed = false),
            onTapUp: (_) => setState(() => _pressed = false),
            onTap: widget.enabled ? widget.onTap : null,
            child: widget.builder(_hovered, _pressed),
          ),
        ),
      );
}

class _ComboboxChevron extends CustomPainter {
  _ComboboxChevron(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    canvas.drawPath(
      Path()
        ..moveTo(4 * u, 6 * u)
        ..lineTo(8 * u, 10 * u)
        ..lineTo(12 * u, 6 * u),
      Paint()
        ..color = color
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1.5 * u
        ..strokeCap = StrokeCap.round
        ..strokeJoin = StrokeJoin.round,
    );
  }

  @override
  bool shouldRepaint(_ComboboxChevron old) => old.color != color;
}

class _ComboboxTick extends CustomPainter {
  _ComboboxTick(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    canvas.drawPath(
      Path()
        ..moveTo(3.5 * u, 8.5 * u)
        ..lineTo(6.5 * u, 11.5 * u)
        ..lineTo(12.5 * u, 4.5 * u),
      Paint()
        ..color = color
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1.75 * u
        ..strokeCap = StrokeCap.round
        ..strokeJoin = StrokeJoin.round,
    );
  }

  @override
  bool shouldRepaint(_ComboboxTick old) => old.color != color;
}

class _ComboboxBox extends CustomPainter {
  _ComboboxBox({required this.checked, required this.fill, required this.border, required this.tick});
  final bool checked;
  final Color fill;
  final Color border;
  final Color tick;

  @override
  void paint(Canvas canvas, Size size) {
    final r = RRect.fromRectAndRadius(Offset.zero & size, const Radius.circular(GrowRadius.sm));
    if (checked) {
      canvas.drawRRect(r, Paint()..color = fill);
      _ComboboxTick(tick).paint(canvas, size);
    } else {
      canvas.drawRRect(r.deflate(0.5), Paint()..color = border..style = PaintingStyle.stroke..strokeWidth = GrowBorderWidth.s1);
    }
  }

  @override
  bool shouldRepaint(_ComboboxBox old) => old.checked != checked || old.fill != fill || old.border != border || old.tick != tick;
}
