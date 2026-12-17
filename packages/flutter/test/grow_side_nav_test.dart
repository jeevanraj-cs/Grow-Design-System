import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(900, 700)), child: Overlay(initialEntries: [OverlayEntry(builder: (_) => Align(alignment: Alignment.topLeft, child: SizedBox(height: 600, child: child)))])),
      ),
    );

class _Host extends StatefulWidget {
  const _Host({this.onHome});
  final VoidCallback? onHome;

  @override
  State<_Host> createState() => _HostState();
}

class _HostState extends State<_Host> {
  bool collapsed = false;

  @override
  Widget build(BuildContext context) => GrowSideNav(
        collapsed: collapsed,
        onCollapsedChanged: (v) => setState(() => collapsed = v),
        entries: [
          const GrowSideNavHeading('Workspace'),
          GrowSideNavItem(label: 'Home', selected: true, onTap: widget.onHome, shortcut: 'G H'),
          const GrowSideNavItem(label: 'Billing', tag: 'New'),
          const GrowSideNavSeparator(),
          GrowSideNavItem(label: 'Settings', children: [GrowSideNavSubItem(label: 'Profile', selected: true, onTap: () {}), const GrowSideNavSubItem(label: 'Team')]),
        ],
      );
}

void main() {
  testWidgets('shows heading, items, tag and shortcut; item tap fires', (tester) async {
    var n = 0;
    await tester.pumpWidget(wrap(_Host(onHome: () => n++)));
    for (final s in ['Workspace', 'Home', 'Billing', 'New', 'G H', 'Settings']) {
      expect(find.text(s), findsOneWidget);
    }
    await tester.tap(find.text('Home'));
    expect(n, 1);
  });

  testWidgets('sub-menu opens and closes', (tester) async {
    await tester.pumpWidget(wrap(const _Host()));
    expect(find.text('Profile'), findsNothing);
    await tester.tap(find.text('Settings'));
    await tester.pump(const Duration(milliseconds: 200));
    expect(find.text('Profile'), findsOneWidget);
    await tester.tap(find.text('Settings'));
    await tester.pump(const Duration(milliseconds: 200));
    expect(find.text('Profile'), findsNothing);
  });

  testWidgets('toggle collapses to icon rail and back', (tester) async {
    await tester.pumpWidget(wrap(const _Host()));
    await tester.tap(find.bySemanticsLabel('Collapse sidebar'));
    await tester.pump(const Duration(milliseconds: 300));
    expect(find.text('Billing'), findsNothing);
    expect(find.bySemanticsLabel('Expand sidebar'), findsOneWidget);
    await tester.tap(find.bySemanticsLabel('Expand sidebar'));
    await tester.pump(const Duration(milliseconds: 300));
    expect(find.text('Billing'), findsOneWidget);
  });
}
