import 'package:flutter/gestures.dart' show PointerDeviceKind;
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(
          data: const MediaQueryData(size: Size(800, 600)),
          child: Overlay(initialEntries: [OverlayEntry(builder: (_) => Center(child: child))]),
        ),
      ),
    );

void main() {
  testWidgets('hidden until hover; shows title and description after the delay; hides on exit', (tester) async {
    await tester.pumpWidget(wrap(const GrowTooltip(title: 'Help', description: 'More detail', child: SizedBox(width: 40, height: 40))));
    expect(find.text('Help'), findsNothing);

    final mouse = await tester.createGesture(kind: PointerDeviceKind.mouse);
    await mouse.addPointer(location: Offset.zero);
    await mouse.moveTo(tester.getCenter(find.byType(SizedBox).first));
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('Help'), findsNothing);
    await tester.pump(const Duration(milliseconds: 300));
    expect(find.text('Help'), findsOneWidget);
    expect(find.text('More detail'), findsOneWidget);

    await mouse.moveTo(const Offset(5, 5));
    await tester.pump();
    expect(find.text('Help'), findsNothing);
  });

  testWidgets('side top puts the tooltip above the target', (tester) async {
    await tester.pumpWidget(wrap(const GrowTooltip(title: 'Up', delay: Duration.zero, child: SizedBox(key: Key('t'), width: 40, height: 40))));
    final mouse = await tester.createGesture(kind: PointerDeviceKind.mouse);
    await mouse.addPointer(location: Offset.zero);
    await mouse.moveTo(tester.getCenter(find.byKey(const Key('t'))));
    await tester.pump(const Duration(milliseconds: 10));
    await tester.pump();
    expect(tester.getBottomLeft(find.text('Up')).dy, lessThan(tester.getTopLeft(find.byKey(const Key('t'))).dy));
  });

  testWidgets('disabled never shows', (tester) async {
    await tester.pumpWidget(wrap(const GrowTooltip(title: 'No', enabled: false, delay: Duration.zero, child: SizedBox(key: Key('t'), width: 40, height: 40))));
    final mouse = await tester.createGesture(kind: PointerDeviceKind.mouse);
    await mouse.addPointer(location: Offset.zero);
    await mouse.moveTo(tester.getCenter(find.byKey(const Key('t'))));
    await tester.pump(const Duration(milliseconds: 500));
    expect(find.text('No'), findsNothing);
  });
}
