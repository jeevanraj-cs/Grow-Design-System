import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(800, 600)), child: Align(alignment: Alignment.topLeft, child: SizedBox(width: 350, child: child))),
      ),
    );

void main() {
  testWidgets('closed: title and preview visible, content hidden', (tester) async {
    await tester.pumpWidget(wrap(GrowCollapsible(title: '3 repos', open: false, onChanged: (_) {}, preview: const Text('one'), child: const Text('two'))));
    expect(find.text('3 repos'), findsOneWidget);
    expect(find.text('one'), findsOneWidget);
    expect(find.text('two'), findsNothing);
  });

  testWidgets('open shows the content; tapping the toggle reports the new value', (tester) async {
    bool? last;
    await tester.pumpWidget(wrap(GrowCollapsible(title: 'T', open: true, onChanged: (v) => last = v, child: const Text('two'))));
    expect(find.text('two'), findsOneWidget);
    await tester.tap(find.byType(CustomPaint).last);
    expect(last, false);
  });

  testWidgets('disabled does not report', (tester) async {
    bool? last;
    await tester.pumpWidget(wrap(GrowCollapsible(title: 'T', open: false, enabled: false, onChanged: (v) => last = v, child: const Text('two'))));
    await tester.tap(find.byType(CustomPaint).last);
    expect(last, isNull);
  });
}
