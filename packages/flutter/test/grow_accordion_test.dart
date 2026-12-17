import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(800, 600)), child: Align(alignment: Alignment.topLeft, child: SizedBox(width: 400, child: child))),
      ),
    );

const items = [
  GrowAccordionItem(value: 'a', title: 'First', content: Text('Body A')),
  GrowAccordionItem(value: 'b', title: 'Second', content: Text('Body B')),
  GrowAccordionItem(value: 'c', title: 'Third', content: Text('Body C'), enabled: false),
];

void main() {
  testWidgets('only open sections show their content', (tester) async {
    await tester.pumpWidget(wrap(GrowAccordion(items: items, openValues: const {'a'}, onChanged: (_) {})));
    expect(find.text('Body A'), findsOneWidget);
    expect(find.text('Body B'), findsNothing);
  });

  testWidgets('single: opening another reports only that one; tapping the open one closes it', (tester) async {
    Set<String>? last;
    await tester.pumpWidget(wrap(GrowAccordion(items: items, openValues: const {'a'}, onChanged: (v) => last = v)));
    await tester.tap(find.text('Second'));
    expect(last, {'b'});
    await tester.tap(find.text('First'));
    expect(last, <String>{});
  });

  testWidgets('collapsible false keeps one open', (tester) async {
    Set<String>? last;
    await tester.pumpWidget(wrap(GrowAccordion(items: items, openValues: const {'a'}, collapsible: false, onChanged: (v) => last = v)));
    await tester.tap(find.text('First'));
    expect(last, isNull);
  });

  testWidgets('multiple adds to the open set; disabled does nothing', (tester) async {
    Set<String>? last;
    await tester.pumpWidget(wrap(GrowAccordion(items: items, openValues: const {'a'}, multiple: true, onChanged: (v) => last = v)));
    await tester.tap(find.text('Second'));
    expect(last, {'a', 'b'});
    last = null;
    await tester.tap(find.text('Third'));
    expect(last, isNull);
  });
}
