import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(1200, 400)), child: Overlay(initialEntries: [OverlayEntry(builder: (_) => Align(alignment: Alignment.topLeft, child: child))])),
      ),
    );

void main() {
  testWidgets('bar shows start, search and actions', (tester) async {
    await tester.pumpWidget(wrap(const GrowTopNav(start: Text('Grow'), search: Text('SEARCH'), actions: [Text('A1'), Text('A2')])));
    for (final s in ['Grow', 'SEARCH', 'A1', 'A2']) {
      expect(find.text(s), findsOneWidget);
    }
  });

  testWidgets('notification: name changes when active and press fires', (tester) async {
    var n = 0;
    await tester.pumpWidget(wrap(GrowTopNavNotification(active: true, onPressed: () => n++)));
    await tester.tap(find.bySemanticsLabel('Notifications, new'));
    expect(n, 1);
  });

  testWidgets('user with menu opens items and runs the tapped one', (tester) async {
    var out = 0;
    await tester.pumpWidget(wrap(GrowTopNavUser(name: 'Cara Nguyen', detail: 'Designer', menuItems: [const GrowTopNavMenuItem(label: 'Profile'), GrowTopNavMenuItem(label: 'Sign out', onTap: () => out++)])));
    expect(find.text('Cara Nguyen'), findsOneWidget);
    expect(find.text('Sign out'), findsNothing);
    await tester.tap(find.text('Cara Nguyen'));
    await tester.pump();
    await tester.tap(find.text('Sign out'));
    await tester.pump();
    expect(out, 1);
    expect(find.text('Sign out'), findsNothing);
  });
}
