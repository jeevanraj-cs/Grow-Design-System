part of '../../grow_ui.dart';

enum GrowPaginationVariant { numbers, entry, loadMore }

/// Page controls with a summary on the left. Spec: specs/pagination/spec.md. Same props as `GPagination` (Vue).
/// Controlled: pass [page] (1-based) and update it in [onPageChanged].
class GrowPagination extends StatefulWidget {
  const GrowPagination({
    super.key,
    required this.total,
    required this.page,
    required this.onPageChanged,
    this.pageSize = 10,
    this.variant = GrowPaginationVariant.numbers,
    this.siblingCount = 1,
    this.enabled = true,
    this.summary,
    this.pageSizeControl,
    this.onLoadMore,
    this.prevLabel = 'Previous page',
    this.nextLabel = 'Next page',
    this.entryLabel = 'Page',
    this.loadMoreLabel = 'Load more',
    this.pageLabel = _defaultPageLabel,
    this.ofLabel = _defaultOfLabel,
  });

  final int total;
  final int page;
  final ValueChanged<int> onPageChanged;
  final int pageSize;
  final GrowPaginationVariant variant;
  final int siblingCount;
  final bool enabled;

  /// Text on the left. Default `1–10 of 240` (`Showing 10 of 240` for load more). Pass an empty string to hide it.
  final String? summary;

  /// Items-per-page control, shown after the summary (Vue slot `page-size`).
  final Widget? pageSizeControl;
  final VoidCallback? onLoadMore;
  final String prevLabel;
  final String nextLabel;
  final String entryLabel;
  final String loadMoreLabel;
  final String Function(int page) pageLabel;
  final String Function(int pages) ofLabel;

  static String _defaultPageLabel(int p) => 'Page $p';
  static String _defaultOfLabel(int n) => 'of $n';

  @override
  State<GrowPagination> createState() => _GrowPaginationState();
}

class _GrowPaginationState extends State<GrowPagination> {
  late final TextEditingController _entry = TextEditingController(text: '${widget.page}');

  int get _count => widget.total <= 0 ? 1 : (widget.total / widget.pageSize).ceil();

  @override
  void didUpdateWidget(GrowPagination old) {
    super.didUpdateWidget(old);
    if (old.page != widget.page) _entry.text = '${widget.page}';
  }

  @override
  void dispose() {
    _entry.dispose();
    super.dispose();
  }

  /// Page numbers with `null` for a gap: first, last, current ± siblings.
  List<int?> _items() {
    final n = _count;
    final s = widget.siblingCount;
    final shown = <int>{1, n, for (var i = widget.page - s; i <= widget.page + s; i++) if (i >= 1 && i <= n) i}.toList()..sort();
    final out = <int?>[];
    for (var i = 0; i < shown.length; i++) {
      if (i > 0) {
        final gap = shown[i] - shown[i - 1];
        if (gap == 2) {
          out.add(shown[i] - 1);
        } else if (gap > 2) {
          out.add(null);
        }
      }
      out.add(shown[i]);
    }
    return out;
  }

  void _go(int p) {
    final next = p.clamp(1, _count);
    if (next != widget.page) widget.onPageChanged(next);
  }

  void _commitEntry() {
    final n = int.tryParse(_entry.text.trim());
    if (n != null) _go(n);
    _entry.text = '${n == null ? widget.page : n.clamp(1, _count)}';
  }

  String get _summary {
    if (widget.summary != null) return widget.summary!;
    final to = (widget.page * widget.pageSize).clamp(0, widget.total);
    if (widget.variant == GrowPaginationVariant.loadMore) return 'Showing $to of ${widget.total}';
    final from = widget.total == 0 ? 0 : (widget.page - 1) * widget.pageSize + 1;
    return '$from–$to of ${widget.total}';
  }

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final sec = GrowPaginationTokens.section;
    final pages = GrowPaginationTokens.pages;
    final style = TextStyle(fontSize: GrowFontSize.s14, color: t.textSecondary, fontFamily: context.grow.config.fontFamilyPrimary, decoration: TextDecoration.none);

    Widget section(Widget child) => Padding(padding: EdgeInsets.symmetric(horizontal: sec.paddingX!, vertical: sec.paddingY!), child: child);

    Widget arrow(String label, bool prev) {
      final atEdge = prev ? widget.page <= 1 : widget.page >= _count;
      return GrowIconButton(
        ariaLabel: label,
        variant: GrowButtonVariant.outlined,
        intent: GrowButtonIntent.neutral,
        size: GrowButtonSize.s32,
        onPressed: widget.enabled && !atEdge ? () => _go(widget.page + (prev ? -1 : 1)) : null,
        icon: CustomPaint(painter: _PaginationArrow(widget.enabled && !atEdge ? t.iconSecondary : t.iconDisabled, prev)),
      );
    }

    Widget controls;
    switch (widget.variant) {
      case GrowPaginationVariant.loadMore:
        controls = GrowButton(
          label: widget.loadMoreLabel,
          variant: GrowButtonVariant.outlined,
          intent: GrowButtonIntent.neutral,
          size: GrowButtonSize.s36,
          onPressed: widget.enabled && widget.page < _count
              ? () {
                  widget.onLoadMore?.call();
                  _go(widget.page + 1);
                }
              : null,
        );
      case GrowPaginationVariant.entry:
        controls = Row(mainAxisSize: MainAxisSize.min, children: [
          arrow(widget.prevLabel, true),
          SizedBox(width: pages.gap),
          Text(widget.entryLabel, style: style),
          SizedBox(width: pages.gap),
          Focus(
            onFocusChange: (f) => f ? null : _commitEntry(),
            child: SizedBox(
              width: 56,
              child: GrowInput(controller: _entry, size: GrowFieldSize.s, enabled: widget.enabled, keyboardType: TextInputType.number, semanticLabel: widget.entryLabel),
            ),
          ),
          SizedBox(width: pages.gap),
          Text(widget.ofLabel(_count), style: style),
          SizedBox(width: pages.gap),
          arrow(widget.nextLabel, false),
        ]);
      case GrowPaginationVariant.numbers:
        controls = Row(mainAxisSize: MainAxisSize.min, children: [
          arrow(widget.prevLabel, true),
          SizedBox(width: pages.gap),
          for (final p in _items()) ...[
            if (p == null)
              SizedBox(width: GrowIconSize.s32, height: GrowIconSize.s32, child: Center(child: ExcludeSemantics(child: Text('…', style: style))))
            else
              GrowButton(
                label: '$p',
                variant: p == widget.page ? GrowButtonVariant.toned : GrowButtonVariant.ghost,
                intent: p == widget.page ? GrowButtonIntent.brand : GrowButtonIntent.neutral,
                size: GrowButtonSize.s32,
                onPressed: widget.enabled ? () => _go(p) : null,
              ),
            SizedBox(width: pages.numberGap),
          ],
          SizedBox(width: pages.gap! - pages.numberGap!),
          arrow(widget.nextLabel, false),
        ]);
    }

    final summary = _summary;
    return Wrap(
      alignment: widget.variant == GrowPaginationVariant.loadMore ? WrapAlignment.center : WrapAlignment.spaceBetween,
      crossAxisAlignment: WrapCrossAlignment.center,
      runSpacing: sec.gap!,
      children: [
        Row(mainAxisSize: MainAxisSize.min, children: [
          if (summary.isNotEmpty) section(Semantics(liveRegion: true, child: Text(summary, style: style))),
          if (widget.pageSizeControl != null) section(widget.pageSizeControl!),
        ]),
        section(controls),
      ],
    );
  }
}

class _PaginationArrow extends CustomPainter {
  _PaginationArrow(this.color, this.prev);
  final Color color;
  final bool prev;

  @override
  void paint(Canvas canvas, Size size) {
    final u = size.width / 16;
    final p = Path();
    if (prev) {
      p..moveTo(10 * u, 4 * u)..lineTo(6 * u, 8 * u)..lineTo(10 * u, 12 * u);
    } else {
      p..moveTo(6 * u, 4 * u)..lineTo(10 * u, 8 * u)..lineTo(6 * u, 12 * u);
    }
    canvas.drawPath(p, Paint()..color = color..style = PaintingStyle.stroke..strokeWidth = 1.5 * u..strokeCap = StrokeCap.round..strokeJoin = StrokeJoin.round);
  }

  @override
  bool shouldRepaint(_PaginationArrow old) => old.color != color || old.prev != prev;
}
