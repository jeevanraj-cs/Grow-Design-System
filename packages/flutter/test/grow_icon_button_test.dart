import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(child: Center(child: child)),
    );

void main() {
  testWidgets('is square with the size token and calls onPressed', (tester) async {
    var taps = 0;
    await tester.pumpWidget(wrap(GrowIconButton(
      ariaLabel: 'Close',
      icon: const SizedBox(),
      size: GrowButtonSize.s48,
      onPressed: () => taps++,
    )));
    final size = tester.getSize(find.byType(GrowIconButton));
    expect(size.width, GrowIconButtonTokens.size48.size);
    expect(size.height, GrowIconButtonTokens.size48.size);
    await tester.tap(find.byType(GrowIconButton));
    expect(taps, 1);
  });

  testWidgets('exposes ariaLabel as the semantics label', (tester) async {
    await tester.pumpWidget(wrap(GrowIconButton(ariaLabel: 'Close', icon: const SizedBox(), onPressed: () {})));
    expect(find.bySemanticsLabel('Close'), findsOneWidget);
  });

  testWidgets('loading ignores taps', (tester) async {
    var taps = 0;
    await tester.pumpWidget(wrap(GrowIconButton(
      ariaLabel: 'Save',
      icon: const SizedBox(),
      loading: true,
      onPressed: () => taps++,
    )));
    await tester.tap(find.byType(GrowIconButton));
    expect(taps, 0);
  });
}
