part of '../../grow_ui.dart';

/// A start and end day (date only). Used by [GrowCalendar] in range mode.
@immutable
class GrowDateRange {
  const GrowDateRange({this.start, this.end});
  final DateTime? start;
  final DateTime? end;

  @override
  bool operator ==(Object other) => other is GrowDateRange && other.start == start && other.end == end;

  @override
  int get hashCode => Object.hash(start, end);
}

const _monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const _weekdayShort = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

DateTime _day(DateTime d) => DateTime(d.year, d.month, d.day);

/// Month grid for picking one day or a range. Spec: specs/calendar/spec.md. Same props as `GCalendar` (Vue).
/// Controlled: pass [value] (single) or [range] and update them in [onChanged] / [onRangeChanged].
/// English month and weekday names by default; pass your own lists to translate. Arrow-key navigation is not done yet.
class GrowCalendar extends StatefulWidget {
  const GrowCalendar({
    super.key,
    this.value,
    this.onChanged,
    this.range,
    this.onRangeChanged,
    this.isRange = false,
    this.initialMonth,
    this.min,
    this.max,
    this.isDateDisabled,
    this.enabled = true,
    this.weekStartsOn = DateTime.sunday,
    this.presets,
    this.showActions = false,
    this.onApply,
    this.onCancel,
    this.applyLabel = 'Apply',
    this.cancelLabel = 'Cancel',
    this.prevLabel = 'Previous month',
    this.nextLabel = 'Next month',
    this.monthNames = _monthNames,
    this.weekdayNames = _weekdayShort,
  });

  final DateTime? value;
  final ValueChanged<DateTime>? onChanged;
  final GrowDateRange? range;
  final ValueChanged<GrowDateRange>? onRangeChanged;
  final bool isRange;

  /// Month shown first. Default: the month of the value or range start, else this month.
  final DateTime? initialMonth;
  final DateTime? min;
  final DateTime? max;
  final bool Function(DateTime)? isDateDisabled;
  final bool enabled;

  /// `DateTime.monday` … `DateTime.sunday`.
  final int weekStartsOn;
  final Widget? presets;
  final bool showActions;
  final VoidCallback? onApply;
  final VoidCallback? onCancel;
  final String applyLabel;
  final String cancelLabel;
  final String prevLabel;
  final String nextLabel;

  /// 12 names, January first.
  final List<String> monthNames;

  /// 7 names, Sunday first.
  final List<String> weekdayNames;

  @override
  State<GrowCalendar> createState() => _GrowCalendarState();
}

class _GrowCalendarState extends State<GrowCalendar> {
  late DateTime _month;

  @override
  void initState() {
    super.initState();
    final anchor = widget.isRange ? (widget.range?.start ?? widget.range?.end) : widget.value;
    final a = _day(widget.initialMonth ?? anchor ?? DateTime.now());
    _month = DateTime(a.year, a.month);
  }

  bool _disabled(DateTime d) {
    if (!widget.enabled) return true;
    if (widget.min != null && d.isBefore(_day(widget.min!))) return true;
    if (widget.max != null && d.isAfter(_day(widget.max!))) return true;
    return widget.isDateDisabled?.call(d) ?? false;
  }

  void _shift(int months) => setState(() => _month = DateTime(_month.year, _month.month + months));

  void _pick(DateTime d) {
    if (_disabled(d)) return;
    if (!widget.isRange) {
      widget.onChanged?.call(d);
      return;
    }
    final r = widget.range ?? const GrowDateRange();
    if (r.start == null || r.end != null) {
      widget.onRangeChanged?.call(GrowDateRange(start: d));
    } else if (d.isBefore(r.start!)) {
      widget.onRangeChanged?.call(GrowDateRange(start: d, end: r.start));
    } else {
      widget.onRangeChanged?.call(GrowDateRange(start: r.start, end: d));
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final base = GrowCalendarTokens.base;
    final dayM = GrowCalendarTokens.day;
    final today = _day(DateTime.now());

    final firstOfMonth = _month;
    final lead = (firstOfMonth.weekday % 7 - widget.weekStartsOn % 7 + 7) % 7;
    final gridStart = DateTime(_month.year, _month.month, 1 - lead);
    final weekdays = [for (var i = 0; i < 7; i++) widget.weekdayNames[(widget.weekStartsOn % 7 + i) % 7]];

    Widget navButton(String label, bool prev) => GrowIconButton(
          ariaLabel: label,
          variant: GrowButtonVariant.ghost,
          intent: GrowButtonIntent.neutral,
          size: GrowButtonSize.s28,
          onPressed: () => _shift(prev ? -1 : 1),
          icon: CustomPaint(painter: _CalendarArrow(t.iconSecondary, prev)),
        );

    Widget dayCell(DateTime d) {
      final outside = d.month != _month.month;
      if (outside) return SizedBox(width: dayM.size, height: dayM.size);
      final disabled = _disabled(d);
      final start = widget.isRange ? widget.range?.start : widget.value;
      final end = widget.isRange ? widget.range?.end : widget.value;
      final isStart = start != null && _day(start) == d;
      final isEnd = end != null && _day(end) == d;
      final inside = widget.isRange && start != null && end != null && d.isAfter(_day(start)) && d.isBefore(_day(end));
      final selected = isStart || isEnd;
      final isToday = d == today;
      final r = dayM.radius!;
      final radius = !widget.isRange || (isStart && isEnd)
          ? BorderRadius.circular(r)
          : isStart
              ? BorderRadius.horizontal(left: Radius.circular(r))
              : isEnd
                  ? BorderRadius.horizontal(right: Radius.circular(r))
                  : BorderRadius.zero;
      final fg = disabled ? t.textDisabled : selected ? t.textOnColor : isToday ? context.grow.brand.textBrandPrimary : t.textPrimary;
      return _CalendarDay(
        label: '${widget.monthNames[d.month - 1]} ${d.day}, ${d.year}',
        selected: selected || inside,
        enabled: !disabled,
        onTap: () => _pick(d),
        builder: (hovered, pressed) => Container(
          width: dayM.size,
          height: dayM.size,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: selected ? context.grow.brand.backgroundBrandPrimary : inside ? t.layer01Selected : (!disabled && pressed) ? t.layer01Active : (!disabled && hovered) ? t.layer01Hover : null,
            borderRadius: radius,
            border: Border.all(color: isToday && !selected ? context.grow.brand.borderBrandSolid : const Color(0x00000000), width: dayM.borderWidth!),
          ),
          child: Text('${d.day}', style: TextStyle(fontSize: GrowFontSize.s14, color: fg, fontFamily: context.grow.config.fontFamilyPrimary, decoration: TextDecoration.none)),
        ),
      );
    }

    return Container(
      width: base.width,
      padding: EdgeInsets.all(base.padding!),
      decoration: BoxDecoration(
        color: t.layer01,
        borderRadius: BorderRadius.circular(base.radius!),
        border: Border.all(color: t.borderSubtle, width: base.borderWidth!),
      ),
      child: DefaultTextStyle(
        style: TextStyle(fontSize: GrowFontSize.s14, color: t.textPrimary, fontFamily: context.grow.config.fontFamilyPrimary, decoration: TextDecoration.none),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          if (widget.presets != null) ...[widget.presets!, SizedBox(height: base.gap)],
          Row(children: [
            Expanded(
              child: Semantics(
                header: true,
                liveRegion: true,
                child: Text('${widget.monthNames[_month.month - 1]} ${_month.year}', style: TextStyle(fontSize: GrowFontSize.s14, fontWeight: GrowFontWeight.semibold, color: t.textPrimary)),
              ),
            ),
            navButton(widget.prevLabel, true),
            const SizedBox(width: GrowGap.s2),
            navButton(widget.nextLabel, false),
          ]),
          SizedBox(height: base.gap),
          Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
            for (final w in weekdays)
              Expanded(child: SizedBox(height: 28, child: Center(child: ExcludeSemantics(child: Text(w, style: TextStyle(fontSize: GrowFontSize.s12, fontWeight: GrowFontWeight.medium, color: t.textHelper)))))),
          ]),
          for (var week = 0; week < 6; week++)
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              for (var i = 0; i < 7; i++) Expanded(child: Center(child: dayCell(DateTime(gridStart.year, gridStart.month, gridStart.day + week * 7 + i)))),
            ]),
          if (widget.showActions) ...[
            SizedBox(height: base.gap),
            Row(mainAxisAlignment: MainAxisAlignment.end, children: [
              GrowButton(label: widget.cancelLabel, variant: GrowButtonVariant.outlined, intent: GrowButtonIntent.neutral, size: GrowButtonSize.s36, onPressed: widget.onCancel),
              const SizedBox(width: GrowGap.s3),
              GrowButton(label: widget.applyLabel, size: GrowButtonSize.s36, onPressed: widget.onApply),
            ]),
          ],
        ]),
      ),
    );
  }
}

class _CalendarDay extends StatefulWidget {
  const _CalendarDay({required this.builder, required this.onTap, required this.selected, required this.enabled, required this.label});
  final Widget Function(bool hovered, bool pressed) builder;
  final VoidCallback onTap;
  final bool selected;
  final bool enabled;
  final String label;

  @override
  State<_CalendarDay> createState() => _CalendarDayState();
}

class _CalendarDayState extends State<_CalendarDay> {
  bool _hovered = false;
  bool _pressed = false;
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    return Semantics(
      button: true,
      selected: widget.selected,
      enabled: widget.enabled,
      label: widget.label,
      excludeSemantics: true,
      onTap: widget.enabled ? widget.onTap : null,
      child: FocusableActionDetector(
        enabled: widget.enabled,
        mouseCursor: widget.enabled ? SystemMouseCursors.click : SystemMouseCursors.forbidden,
        onShowHoverHighlight: (v) => setState(() => _hovered = v),
        onShowFocusHighlight: (v) => setState(() => _focused = v),
        actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onTap())},
        shortcuts: const {
          SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(),
          SingleActivator(LogicalKeyboardKey.space): ActivateIntent(),
        },
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTapDown: widget.enabled ? (_) => setState(() => _pressed = true) : null,
          onTapCancel: () => setState(() => _pressed = false),
          onTapUp: (_) => setState(() => _pressed = false),
          onTap: widget.enabled ? widget.onTap : null,
          child: DecoratedBox(
            position: DecorationPosition.foreground,
            decoration: BoxDecoration(border: _focused ? Border.all(color: t.focusBlue, width: GrowBorderWidth.s2) : null, borderRadius: BorderRadius.circular(GrowCalendarTokens.day.radius!)),
            child: widget.builder(_hovered, _pressed),
          ),
        ),
      ),
    );
  }
}

class _CalendarArrow extends CustomPainter {
  _CalendarArrow(this.color, this.prev);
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
  bool shouldRepaint(_CalendarArrow old) => old.color != color || old.prev != prev;
}
