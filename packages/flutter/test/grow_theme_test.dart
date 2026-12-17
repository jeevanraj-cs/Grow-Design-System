import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

void main() {
  testWidgets('GrowTheme provides tokens for product and mode', (tester) async {
    late GrowThemeData data;
    await tester.pumpWidget(
      GrowTheme(
        product: GrowProduct.finstax,
        mode: GrowThemeMode.darkCool,
        child: Builder(builder: (context) {
          data = context.grow;
          return const SizedBox();
        }),
      ),
    );
    expect(data.product, GrowProduct.finstax);
    expect(data.mode, GrowThemeMode.darkCool);
    expect(data.brightness, Brightness.dark);
    expect(data.theme.textPrimary, isA<Color>());
  });

  testWidgets('nested GrowTheme overrides the mode for its subtree', (tester) async {
    late GrowThemeData inner;
    await tester.pumpWidget(
      GrowTheme(
        child: GrowTheme(
          mode: GrowThemeMode.darkWarm,
          child: Builder(builder: (context) {
            inner = context.grow;
            return const SizedBox();
          }),
        ),
      ),
    );
    expect(inner.brightness, Brightness.dark);
  });
}
