import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(
          data: const MediaQueryData(size: Size(800, 600)),
          child: Overlay(initialEntries: [OverlayEntry(builder: (_) => Align(alignment: Alignment.topLeft, child: SizedBox(width: 320, child: child)))]),
        ),
      ),
    );

const options = [
  GrowComboboxOption(value: 'design', label: 'Design', description: 'Product design'),
  GrowComboboxOption(value: 'eng', label: 'Engineering'),
  GrowComboboxOption(value: 'mkt', label: 'Marketing', enabled: false),
];

void main() {
  testWidgets('options hidden until the chevron is tapped', (tester) async {
    await tester.pumpWidget(wrap(GrowCombobox(options: options, values: const {}, onChanged: (_) {}, placeholder: 'Pick')));
    expect(find.text('Engineering'), findsNothing);
    await tester.tap(find.bySemanticsLabel('Show options'));
    await tester.pumpAndSettle();
    for (final s in ['Design', 'Product design', 'Engineering', 'Marketing']) {
      expect(find.text(s), findsOneWidget);
    }
  });

  testWidgets('single: choosing reports one value; disabled does nothing', (tester) async {
    Set<String>? last;
    await tester.pumpWidget(wrap(GrowCombobox(options: options, values: const {}, onChanged: (v) => last = v)));
    await tester.tap(find.bySemanticsLabel('Show options'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Marketing'));
    expect(last, isNull);
    await tester.tap(find.text('Engineering'));
    expect(last, {'eng'});
  });

  testWidgets('typing filters; no match shows the empty text', (tester) async {
    await tester.pumpWidget(wrap(GrowCombobox(options: options, values: const {}, onChanged: (_) {})));
    await tester.tap(find.byType(EditableText));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(EditableText), 'eng');
    await tester.pumpAndSettle();
    expect(find.text('Engineering'), findsOneWidget);
    expect(find.text('Design'), findsNothing);
    await tester.enterText(find.byType(EditableText), 'zzz');
    await tester.pumpAndSettle();
    expect(find.text('No results'), findsOneWidget);
  });

  testWidgets('multiple adds and removes values', (tester) async {
    Set<String>? last;
    await tester.pumpWidget(wrap(GrowCombobox(options: options, values: const {'design'}, multiple: true, onChanged: (v) => last = v)));
    await tester.tap(find.bySemanticsLabel('Show options'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Engineering'));
    expect(last, {'design', 'eng'});
    await tester.tap(find.text('Design').last);
    expect(last, <String>{});
  });
}
