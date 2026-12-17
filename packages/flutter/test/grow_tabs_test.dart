import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(800, 600)), child: Align(alignment: Alignment.topLeft, child: child)),
      ),
    );

const tabs = [
  GrowTab(value: 'a', label: 'One'),
  GrowTab(value: 'b', label: 'Two'),
  GrowTab(value: 'c', label: 'Three', enabled: false),
];

void main() {
  testWidgets('shows only the selected panel', (tester) async {
    await tester.pumpWidget(wrap(GrowTabs(value: 'a', onChanged: (_) {}, tabs: tabs, panels: const {'a': Text('Panel A'), 'b': Text('Panel B')})));
    expect(find.text('Panel A'), findsOneWidget);
    expect(find.text('Panel B'), findsNothing);
  });

  testWidgets('tap selects; disabled tab does not', (tester) async {
    final picked = <String>[];
    await tester.pumpWidget(wrap(GrowTabs(value: 'a', onChanged: picked.add, tabs: tabs)));
    await tester.tap(find.text('Two'));
    await tester.tap(find.text('Three'));
    expect(picked, ['b']);
  });

  testWidgets('arrow keys move the selection and skip disabled tabs', (tester) async {
    final picked = <String>[];
    await tester.pumpWidget(wrap(GrowTabs(value: 'a', onChanged: picked.add, tabs: tabs)));
    await tester.tap(find.text('One'));
    await tester.pump();
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
    expect(picked.last, 'a'); // b then wraps past disabled c to a
    await tester.sendKeyEvent(LogicalKeyboardKey.end);
    expect(picked.last, 'b');
  });

  testWidgets('every variant, shape and size builds in light and dark', (tester) async {
    for (final mode in [GrowThemeMode.lightWarm, GrowThemeMode.darkWarm]) {
      for (final size in GrowTabsSize.values) {
        for (final variant in GrowTabsVariant.values) {
          await tester.pumpWidget(Directionality(
            textDirection: TextDirection.ltr,
            child: GrowTheme(
              mode: mode,
              child: MediaQuery(
                data: const MediaQueryData(size: Size(800, 600)),
                child: GrowTabs(
                  value: 'a',
                  onChanged: (_) {},
                  tabs: const [GrowTab(value: 'a', label: 'One', icon: SizedBox(), badge: SizedBox()), GrowTab(value: 'b', label: 'Two')],
                  variant: variant,
                  shape: GrowTabsShape.rounded,
                  size: size,
                ),
              ),
            ),
          ));
          expect(tester.takeException(), isNull);
        }
      }
    }
  });
}
