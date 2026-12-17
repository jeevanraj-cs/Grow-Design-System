part of '../../grow_ui.dart';

enum GrowTabsVariant { filled, stroked }

enum GrowTabsShape { cornered, rounded }

enum GrowTabsSize {
  s(GrowTabsTokens.filledS, GrowTabsTokens.strokedS, GrowFontSize.s12),
  m(GrowTabsTokens.filledM, GrowTabsTokens.strokedM, GrowFontSize.s14),
  l(GrowTabsTokens.filledL, GrowTabsTokens.strokedL, GrowFontSize.s14),
  xl(GrowTabsTokens.filledXl, GrowTabsTokens.strokedXl, GrowFontSize.s16);

  const GrowTabsSize(this.filled, this.stroked, this.fontSize);
  final GrowTabsMetrics filled;
  final GrowTabsMetrics stroked;
  final double fontSize;
}

/// One tab of a [GrowTabs]. [value] identifies it; [icon] and [badge] are optional (Figma HasIcon / HasBadge).
class GrowTab {
  const GrowTab({required this.value, required this.label, this.icon, this.badge, this.enabled = true});

  final String value;
  final String label;
  final Widget? icon;
  final Widget? badge;
  final bool enabled;
}

/// Tab list with optional panels. Spec: specs/tabs/spec.md. Same props as `GTabs` (Vue).
/// Arrow keys move between tabs, Home / End jump to the first / last.
class GrowTabs extends StatefulWidget {
  const GrowTabs({
    super.key,
    required this.value,
    required this.onChanged,
    required this.tabs,
    this.panels = const {},
    this.variant = GrowTabsVariant.filled,
    this.shape = GrowTabsShape.cornered,
    this.size = GrowTabsSize.m,
  });

  final String value;
  final ValueChanged<String> onChanged;
  final List<GrowTab> tabs;

  /// Content by tab value; only the selected one is built.
  final Map<String, Widget> panels;
  final GrowTabsVariant variant;
  final GrowTabsShape shape;
  final GrowTabsSize size;

  @override
  State<GrowTabs> createState() => _GrowTabsState();
}

class _GrowTabsState extends State<GrowTabs> {
  late final List<FocusNode> _nodes = [];

  void _sync() {
    while (_nodes.length < widget.tabs.length) {
      _nodes.add(FocusNode(debugLabel: 'GrowTab'));
    }
    while (_nodes.length > widget.tabs.length) {
      _nodes.removeLast().dispose();
    }
  }

  @override
  void dispose() {
    for (final n in _nodes) {
      n.dispose();
    }
    super.dispose();
  }

  void _move(int from, int step) {
    final n = widget.tabs.length;
    var i = from;
    for (var k = 0; k < n; k++) {
      i = (i + step + n) % n;
      if (widget.tabs[i].enabled) {
        _nodes[i].requestFocus();
        widget.onChanged(widget.tabs[i].value);
        return;
      }
    }
  }

  void _edge(bool first) {
    final order = first ? widget.tabs.asMap().keys : widget.tabs.asMap().keys.toList().reversed;
    for (final i in order) {
      if (widget.tabs[i].enabled) {
        _nodes[i].requestFocus();
        widget.onChanged(widget.tabs[i].value);
        return;
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    _sync();
    final t = context.grow.theme;
    final filled = widget.variant == GrowTabsVariant.filled;
    final rounded = filled && widget.shape == GrowTabsShape.rounded;
    final list = GrowTabsTokens.list;

    final items = [
      for (var i = 0; i < widget.tabs.length; i++)
        _GrowTabItem(
          tab: widget.tabs[i],
          selected: widget.tabs[i].value == widget.value,
          size: widget.size,
          filled: filled,
          rounded: rounded,
          focusNode: _nodes[i],
          onSelect: () {
            _nodes[i].requestFocus();
            widget.onChanged(widget.tabs[i].value);
          },
          onPrev: () => _move(i, -1),
          onNext: () => _move(i, 1),
          onFirst: () => _edge(true),
          onLast: () => _edge(false),
        ),
    ];

    Widget bar = Row(mainAxisSize: MainAxisSize.min, children: [
      for (var i = 0; i < items.length; i++) ...[if (i > 0) SizedBox(width: filled ? list.gap : 0), items[i]],
    ]);
    bar = filled
        ? Container(
            padding: EdgeInsets.all(list.padding!),
            decoration: BoxDecoration(
              color: t.layer02,
              borderRadius: BorderRadius.circular(rounded ? GrowTabsTokens.filledRounded.radius! : list.radius!),
              border: Border.all(color: t.borderSubtle, width: list.borderWidth!),
            ),
            child: bar,
          )
        : DecoratedBox(
            decoration: BoxDecoration(border: Border(bottom: BorderSide(color: t.borderSubtle, width: GrowBorderWidth.s1))),
            child: bar,
          );

    final panel = widget.panels[widget.value];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        Semantics(container: true, explicitChildNodes: true, child: SingleChildScrollView(scrollDirection: Axis.horizontal, child: bar)),
        if (panel != null) ...[const SizedBox(height: GrowGap.s3), panel],
      ],
    );
  }
}

class _GrowTabItem extends StatefulWidget {
  const _GrowTabItem({
    required this.tab,
    required this.selected,
    required this.size,
    required this.filled,
    required this.rounded,
    required this.focusNode,
    required this.onSelect,
    required this.onPrev,
    required this.onNext,
    required this.onFirst,
    required this.onLast,
  });

  final GrowTab tab;
  final bool selected;
  final GrowTabsSize size;
  final bool filled;
  final bool rounded;
  final FocusNode focusNode;
  final VoidCallback onSelect;
  final VoidCallback onPrev;
  final VoidCallback onNext;
  final VoidCallback onFirst;
  final VoidCallback onLast;

  @override
  State<_GrowTabItem> createState() => _GrowTabItemState();
}

class _GrowTabItemState extends State<_GrowTabItem> {
  bool _hovered = false;
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final m = widget.filled ? widget.size.filled : widget.size.stroked;
    final enabled = widget.tab.enabled;
    final selected = widget.selected;
    final radius = widget.filled ? (widget.rounded ? GrowTabsTokens.filledRounded.radius! : m.radius!) : 0.0;

    Color fg = t.textSecondary;
    if (!enabled) {
      fg = t.textDisabled;
    } else if (selected) {
      fg = widget.filled ? t.textPrimary : context.grow.brand.textBrandPrimary;
    } else if (_hovered) {
      fg = t.textPrimary;
    }

    final content = Row(mainAxisSize: MainAxisSize.min, children: [
      if (widget.tab.icon != null) ...[
        SizedBox(width: m.iconSize, height: m.iconSize, child: IconTheme(data: IconThemeData(color: fg, size: m.iconSize), child: widget.tab.icon!)),
        SizedBox(width: m.gap),
      ],
      Text(widget.tab.label, style: TextStyle(fontSize: widget.size.fontSize, height: 1.25, fontWeight: GrowFontWeight.medium, color: fg)),
      if (widget.tab.badge != null) ...[SizedBox(width: m.gap), widget.tab.badge!],
    ]);

    return Semantics(
      selected: selected,
      enabled: enabled,
      inMutuallyExclusiveGroup: true,
      button: true,
      child: FocusableActionDetector(
        focusNode: widget.focusNode,
        enabled: enabled,
        mouseCursor: enabled ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
        onShowHoverHighlight: (v) => setState(() => _hovered = v),
        onShowFocusHighlight: (v) => setState(() => _focused = v),
        actions: {
          ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onSelect()),
          VoidCallbackIntent: VoidCallbackAction(),
        },
        shortcuts: {
          const SingleActivator(LogicalKeyboardKey.enter): const ActivateIntent(),
          const SingleActivator(LogicalKeyboardKey.space): const ActivateIntent(),
          const SingleActivator(LogicalKeyboardKey.arrowLeft): VoidCallbackIntent(widget.onPrev),
          const SingleActivator(LogicalKeyboardKey.arrowRight): VoidCallbackIntent(widget.onNext),
          const SingleActivator(LogicalKeyboardKey.home): VoidCallbackIntent(widget.onFirst),
          const SingleActivator(LogicalKeyboardKey.end): VoidCallbackIntent(widget.onLast),
        },
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: enabled ? widget.onSelect : null,
          child: Container(
            padding: EdgeInsets.symmetric(horizontal: m.paddingX!, vertical: m.paddingY!),
            decoration: BoxDecoration(
              color: widget.filled && selected ? t.layer01 : null,
              borderRadius: BorderRadius.circular(radius),
              border: _focused
                  ? Border.all(color: t.focusBlue, width: GrowBorderWidth.s2)
                  : widget.filled
                      ? null
                      : Border(bottom: BorderSide(color: selected ? context.grow.brand.borderBrandSolid : const Color(0x00000000), width: GrowBorderWidth.s2)),
            ),
            child: content,
          ),
        ),
      ),
    );
  }
}
