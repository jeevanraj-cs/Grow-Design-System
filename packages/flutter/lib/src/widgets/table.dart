part of '../../grow_ui.dart';

/// One column. `cell` builds the cell of a row; `sortValue` makes the column sortable.
class GrowTableColumn<T> {
  const GrowTableColumn({required this.key, required this.header, required this.cell, this.sortValue, this.alignEnd = false, this.hideHeader = false, this.flex = 1});
  final String key;
  final String header;
  final Widget Function(BuildContext context, T row) cell;

  /// Returns what to compare when sorting; when null the column is not sortable.
  final Comparable<Object?> Function(T row)? sortValue;
  final bool alignEnd;

  /// Hide the title but keep it for screen readers (an actions column).
  final bool hideHeader;
  final int flex;
}

@immutable
class GrowTableSort {
  const GrowTableSort(this.key, {this.desc = false});
  final String key;
  final bool desc;
}

/// Data table. Spec: specs/table/spec.md. Same props as `GTable` (Vue), except that sorting is done here
/// (no TanStack in Flutter) and each column gets a `cell` builder instead of a slot.
/// Controlled: pass [sort] and [selected] and update them in [onSortChanged] / [onSelectionChanged].
class GrowTable<T> extends StatelessWidget {
  const GrowTable({
    super.key,
    required this.columns,
    required this.rows,
    required this.rowId,
    this.selectable = false,
    this.selected = const {},
    this.onSelectionChanged,
    this.sort,
    this.onSortChanged,
    this.stroked = true,
    this.onRowTap,
    this.semanticLabel,
    this.selectAllLabel = 'Select all rows',
    this.selectRowLabel = _defaultSelectRowLabel,
    this.sortLabel = _defaultSortLabel,
  });

  final List<GrowTableColumn<T>> columns;
  final List<T> rows;
  final String Function(T row) rowId;
  final bool selectable;
  final Set<String> selected;
  final ValueChanged<Set<String>>? onSelectionChanged;
  final GrowTableSort? sort;

  /// Null means the sort was cleared (ascending → descending → none).
  final ValueChanged<GrowTableSort?>? onSortChanged;
  final bool stroked;
  final void Function(T row, int index)? onRowTap;
  final String? semanticLabel;
  final String selectAllLabel;
  final String Function(int index) selectRowLabel;
  final String Function(String header) sortLabel;

  static String _defaultSelectRowLabel(int i) => 'Select row $i';
  static String _defaultSortLabel(String h) => 'Sort by $h';

  List<T> get _sorted {
    final s = sort;
    if (s == null) return rows;
    final col = columns.where((c) => c.key == s.key && c.sortValue != null).firstOrNull;
    if (col == null) return rows;
    final copy = [...rows];
    copy.sort((a, b) => (s.desc ? -1 : 1) * Comparable.compare(col.sortValue!(a), col.sortValue!(b)));
    return copy;
  }

  void _toggleSort(GrowTableColumn<T> c) {
    final s = sort;
    if (s == null || s.key != c.key) {
      onSortChanged?.call(GrowTableSort(c.key));
    } else if (!s.desc) {
      onSortChanged?.call(GrowTableSort(c.key, desc: true));
    } else {
      onSortChanged?.call(null);
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final row = GrowTableTokens.row;
    final head = GrowTableTokens.header;
    final font = context.grow.config.fontFamilyPrimary;
    final style = TextStyle(fontSize: GrowFontSize.s14, fontFamily: font, decoration: TextDecoration.none, color: t.textPrimary);
    final shown = _sorted;
    final allIds = shown.map(rowId).toSet();
    final allSelected = allIds.isNotEmpty && allIds.every(selected.contains);
    final someSelected = allIds.any(selected.contains);

    void setSelected(Set<String> next) => onSelectionChanged?.call(next);

    Widget headerCell(GrowTableColumn<T> c) {
      final sorted = sort?.key == c.key;
      final title = Text(c.header, style: style.copyWith(color: sorted ? t.textPrimary : t.textSecondary, fontWeight: GrowFontWeight.medium));
      Widget child = c.hideHeader ? const SizedBox.shrink() : title;
      if (c.sortValue != null) {
        child = GestureDetector(
          onTap: () => _toggleSort(c),
          behavior: HitTestBehavior.opaque,
          child: MouseRegion(
            cursor: SystemMouseCursors.click,
            child: Row(mainAxisSize: MainAxisSize.min, children: [
              if (!c.hideHeader) title,
              SizedBox(width: head.gap),
              SizedBox(width: GrowIconSize.s16, height: GrowIconSize.s16, child: CustomPaint(painter: _TableSortGlyph(sorted ? t.iconPrimary : t.iconSecondary, sorted ? (sort!.desc ? 2 : 1) : 0))),
            ]),
          ),
        );
      }
      return Expanded(
        flex: c.flex,
        child: Semantics(
          header: true,
          sortKey: null,
          label: c.header,
          value: sorted ? (sort!.desc ? 'descending' : 'ascending') : null,
          button: c.sortValue != null,
          hint: c.sortValue != null ? sortLabel(c.header) : null,
          onTap: c.sortValue != null ? () => _toggleSort(c) : null,
          excludeSemantics: true,
          child: Align(alignment: c.alignEnd ? Alignment.centerRight : Alignment.centerLeft, child: child),
        ),
      );
    }

    final header = Container(
      color: t.layer02,
      padding: EdgeInsets.symmetric(horizontal: head.paddingX!, vertical: head.paddingY!),
      child: Row(children: [
        if (selectable) SizedBox(width: GrowIconSize.s24 + head.paddingX!, child: Align(alignment: Alignment.centerLeft, child: GrowCheckbox(value: allSelected ? true : someSelected ? null : false, size: GrowControlSize.s20, semanticLabel: selectAllLabel, onChanged: (_) => setSelected(allSelected ? selected.difference(allIds) : {...selected, ...allIds})))),
        for (final c in columns) headerCell(c),
      ]),
    );

    Widget body(int i, T r) {
      final id = rowId(r);
      final isSel = selected.contains(id);
      return _TableRow(
        selected: isSel,
        stroked: stroked,
        onTap: onRowTap == null ? null : () => onRowTap!(r, i),
        height: row.height!,
        padding: EdgeInsets.symmetric(horizontal: row.paddingX!, vertical: row.paddingY!),
        hover: t.layer01Hover,
        selectedColor: t.layer01Selected,
        active: t.layer01Active,
        base: t.layer01,
        border: t.borderSubtle,
        focus: t.focusBlue,
        child: Row(children: [
          if (selectable) SizedBox(width: GrowIconSize.s24 + row.paddingX!, child: Align(alignment: Alignment.centerLeft, child: GrowCheckbox(value: isSel, size: GrowControlSize.s20, semanticLabel: selectRowLabel(i + 1), onChanged: (v) => setSelected(v == true ? {...selected, id} : ({...selected}..remove(id)))))),
          for (final c in columns)
            Expanded(
              flex: c.flex,
              child: Align(alignment: c.alignEnd ? Alignment.centerRight : Alignment.centerLeft, child: DefaultTextStyle(style: style, child: c.cell(context, r))),
            ),
        ]),
      );
    }

    return Semantics(
      container: true,
      label: semanticLabel,
      child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        DecoratedBox(decoration: BoxDecoration(border: Border(bottom: BorderSide(color: t.borderSubtle, width: GrowBorderWidth.s1))), child: header),
        for (var i = 0; i < shown.length; i++) body(i, shown[i]),
      ]),
    );
  }
}

class _TableRow extends StatefulWidget {
  const _TableRow({required this.child, required this.selected, required this.stroked, required this.onTap, required this.height, required this.padding, required this.hover, required this.selectedColor, required this.active, required this.base, required this.border, required this.focus});
  final Widget child;
  final bool selected, stroked;
  final VoidCallback? onTap;
  final double height;
  final EdgeInsets padding;
  final Color hover, selectedColor, active, base, border, focus;

  @override
  State<_TableRow> createState() => _TableRowState();
}

class _TableRowState extends State<_TableRow> {
  bool _hovered = false, _pressed = false, _focused = false;

  @override
  Widget build(BuildContext context) {
    final clickable = widget.onTap != null;
    Color bg = widget.selected ? widget.selectedColor : widget.base;
    if (_hovered && !widget.selected) bg = widget.hover;
    if (_pressed && clickable) bg = widget.active;
    final box = Container(
      constraints: BoxConstraints(minHeight: widget.height),
      padding: widget.padding,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color: bg,
        border: Border(bottom: widget.stroked ? BorderSide(color: widget.border, width: GrowBorderWidth.s1) : BorderSide.none),
        boxShadow: _focused ? [BoxShadow(color: widget.focus, spreadRadius: -GrowBorderWidth.s2)] : null,
      ),
      child: widget.child,
    );
    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      cursor: clickable ? SystemMouseCursors.click : MouseCursor.defer,
      child: clickable
          ? FocusableActionDetector(
              onShowFocusHighlight: (v) => setState(() => _focused = v),
              actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onTap?.call())},
              shortcuts: const {SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(), SingleActivator(LogicalKeyboardKey.space): ActivateIntent()},
              child: GestureDetector(
                onTap: widget.onTap,
                onTapDown: (_) => setState(() => _pressed = true),
                onTapUp: (_) => setState(() => _pressed = false),
                onTapCancel: () => setState(() => _pressed = false),
                behavior: HitTestBehavior.opaque,
                child: box,
              ),
            )
          : box,
    );
  }
}

class _TableSortGlyph extends CustomPainter {
  _TableSortGlyph(this.color, this.mode);
  final Color color;

  /// 0 none (both arrows), 1 ascending, 2 descending.
  final int mode;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    final p = Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.5 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round;
    Path chevron(double x0, double y0, double x1, double y1, double x2, double y2) => Path()..moveTo(x0 * u, y0 * u)..lineTo(x1 * u, y1 * u)..lineTo(x2 * u, y2 * u);
    switch (mode) {
      case 1:
        canvas.drawPath(chevron(4.5, 9.5, 8, 6, 11.5, 9.5), p);
      case 2:
        canvas.drawPath(chevron(4.5, 6.5, 8, 10, 11.5, 6.5), p);
      default:
        canvas.drawPath(chevron(5, 7, 8, 4, 11, 7), p);
        canvas.drawPath(chevron(5, 9, 8, 12, 11, 9), p);
    }
  }

  @override
  bool shouldRepaint(_TableSortGlyph old) => old.color != color || old.mode != mode;
}
