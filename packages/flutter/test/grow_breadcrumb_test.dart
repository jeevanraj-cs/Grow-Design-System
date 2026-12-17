import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(900, 400)), child: Overlay(initialEntries: [OverlayEntry(builder: (_) => Align(alignment: Alignment.topLeft, child: child))])),
      ),
    );

List<GrowBreadcrumbItem> items(int n, {void Function(int)? onTap}) => [for (var i = 1; i <= n; i++) GrowBreadcrumbItem(label: 'P$i', onTap: () => onTap?.call(i))];

void main() {
  testWidgets('shows every item when it fits and taps a link', (tester) async {
    int? tapped;
    await tester.pumpWidget(wrap(GrowBreadcrumb(items: items(3, onTap: (i) => tapped = i))));
    for (final l in ['P1', 'P2', 'P3']) {
      expect(find.text(l), findsOneWidget);
    }
    await tester.tap(find.text('P2'));
    expect(tapped, 2);
    expect(find.bySemanticsLabel('Show hidden pages'), findsNothing);
  });

  testWidgets('long trail folds the middle into a menu that opens and navigates', (tester) async {
    int? tapped;
    await tester.pumpWidget(wrap(GrowBreadcrumb(items: items(7, onTap: (i) => tapped = i), maxItems: 4)));
    expect(find.text('P1'), findsOneWidget);
    expect(find.text('P6'), findsOneWidget);
    expect(find.text('P7'), findsOneWidget);
    expect(find.text('P3'), findsNothing);
    await tester.tap(find.bySemanticsLabel('Show hidden pages'));
    await tester.pump();
    expect(find.text('P2'), findsOneWidget);
    expect(find.text('P5'), findsOneWidget);
    await tester.tap(find.text('P3'));
    await tester.pump();
    expect(tapped, 3);
    expect(find.text('P3'), findsNothing);
  });
}
