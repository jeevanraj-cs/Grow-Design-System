import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(900, 600)), child: Align(alignment: Alignment.topLeft, child: SizedBox(width: 800, child: child))),
      ),
    );

void main() {
  testWidgets('numbers: summary, first and last, gap, tap a page', (tester) async {
    int? went;
    await tester.pumpWidget(wrap(GrowPagination(total: 240, page: 5, onPageChanged: (p) => went = p)));
    expect(find.text('41–50 of 240'), findsOneWidget);
    for (final s in ['1', '4', '5', '6', '24']) {
      expect(find.text(s), findsOneWidget);
    }
    expect(find.text('…'), findsNWidgets(2));
    await tester.tap(find.text('6'));
    expect(went, 6);
  });

  testWidgets('arrows move one page and stop at the ends', (tester) async {
    int? went;
    await tester.pumpWidget(wrap(GrowPagination(total: 240, page: 1, onPageChanged: (p) => went = p)));
    await tester.tap(find.bySemanticsLabel('Previous page'));
    expect(went, isNull);
    await tester.tap(find.bySemanticsLabel('Next page'));
    expect(went, 2);
  });

  testWidgets('load more reports and moves on', (tester) async {
    var loaded = 0;
    int? went;
    await tester.pumpWidget(wrap(GrowPagination(total: 240, page: 1, variant: GrowPaginationVariant.loadMore, onLoadMore: () => loaded++, onPageChanged: (p) => went = p)));
    expect(find.text('Showing 10 of 240'), findsOneWidget);
    await tester.tap(find.text('Load more'));
    expect(loaded, 1);
    expect(went, 2);
  });

  testWidgets('entry shows the page box and the page count', (tester) async {
    await tester.pumpWidget(wrap(GrowPagination(total: 240, page: 2, variant: GrowPaginationVariant.entry, onPageChanged: (_) {})));
    expect(find.text('of 24'), findsOneWidget);
    expect(find.byType(EditableText), findsOneWidget);
  });
}
