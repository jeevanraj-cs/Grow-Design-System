import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(child: SizedBox(width: 200, child: Row(children: [Expanded(child: Column(children: [child]))]))),
    );

void main() {
  testWidgets('horizontal is 1px tall and fills the width', (tester) async {
    await tester.pumpWidget(wrap(const Align(alignment: Alignment.topLeft, child: SizedBox(width: 200, child: GrowSeparator()))));
    final s = tester.getSize(find.byType(GrowSeparator));
    expect(s.height, GrowBorderWidth.s1);
    expect(s.width, 200);
  });

  testWidgets('vertical uses the length token', (tester) async {
    await tester.pumpWidget(wrap(const GrowSeparator(orientation: GrowSeparatorOrientation.vertical)));
    final s = tester.getSize(find.byType(GrowSeparator));
    expect(s.width, GrowBorderWidth.s1);
    expect(s.height, GrowSeparatorTokens.vertical.length);
  });

  testWidgets('strong uses the strong colour', (tester) async {
    await tester.pumpWidget(wrap(const GrowSeparator(strong: true)));
    final box = tester.widget<ColoredBox>(find.descendant(of: find.byType(GrowSeparator), matching: find.byType(ColoredBox)));
    final t = const GrowThemeData(product: GrowProduct.flowstax, mode: GrowThemeMode.lightWarm).theme;
    expect(box.color, t.separatorStrong);
  });
}
