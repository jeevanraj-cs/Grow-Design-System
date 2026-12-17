import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(800, 900)), child: Align(alignment: Alignment.topLeft, child: child)),
      ),
    );

void main() {
  testWidgets('shows the month of the value and picks a day', (tester) async {
    DateTime? picked;
    await tester.pumpWidget(wrap(GrowCalendar(value: DateTime(2026, 12, 15), onChanged: (d) => picked = d)));
    expect(find.text('December 2026'), findsOneWidget);
    await tester.tap(find.text('20'));
    expect(picked, DateTime(2026, 12, 20));
  });

  testWidgets('next month button changes the heading', (tester) async {
    await tester.pumpWidget(wrap(GrowCalendar(value: DateTime(2026, 12, 15), onChanged: (_) {})));
    await tester.tap(find.bySemanticsLabel('Next month'));
    await tester.pump();
    expect(find.text('January 2027'), findsOneWidget);
  });

  testWidgets('min and max days cannot be picked', (tester) async {
    DateTime? picked;
    await tester.pumpWidget(wrap(GrowCalendar(value: DateTime(2026, 12, 15), min: DateTime(2026, 12, 10), max: DateTime(2026, 12, 25), onChanged: (d) => picked = d)));
    await tester.tap(find.text('5'));
    await tester.tap(find.text('28'));
    expect(picked, isNull);
    await tester.tap(find.text('11'));
    expect(picked, DateTime(2026, 12, 11));
  });

  testWidgets('range: first tap sets start, second sets end, earlier second tap swaps', (tester) async {
    GrowDateRange? r;
    await tester.pumpWidget(wrap(GrowCalendar(isRange: true, range: const GrowDateRange(), initialMonth: DateTime(2026, 12), onRangeChanged: (v) => r = v)));
    await tester.tap(find.text('10'));
    expect(r, GrowDateRange(start: DateTime(2026, 12, 10)));
    await tester.pumpWidget(wrap(GrowCalendar(isRange: true, range: GrowDateRange(start: DateTime(2026, 12, 10)), onRangeChanged: (v) => r = v)));
    await tester.tap(find.text('14'));
    expect(r, GrowDateRange(start: DateTime(2026, 12, 10), end: DateTime(2026, 12, 14)));
    await tester.tap(find.text('3'));
    expect(r, GrowDateRange(start: DateTime(2026, 12, 3), end: DateTime(2026, 12, 10)));
  });
}
