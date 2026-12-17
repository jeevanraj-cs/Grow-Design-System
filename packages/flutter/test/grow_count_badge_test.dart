import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(child: Center(child: child)),
    );

void main() {
  testWidgets('shows the count', (tester) async {
    await tester.pumpWidget(wrap(const GrowCountBadge(count: '12')));
    expect(find.text('12'), findsOneWidget);
  });

  testWidgets('single digit is at least as wide as it is tall (fully rounded)', (tester) async {
    await tester.pumpWidget(wrap(const GrowCountBadge(count: '3', shape: GrowCountBadgeShape.fullyRounded)));
    final s = tester.getSize(find.byType(GrowCountBadge));
    expect(s.width, greaterThanOrEqualTo(s.height));
  });

  testWidgets('radius comes from the size token (standard) and radius.full (fully rounded)', (tester) async {
    BorderRadiusGeometry? radiusOf() => (tester
            .widget<DecoratedBox>(find.descendant(of: find.byType(GrowCountBadge), matching: find.byType(DecoratedBox)).first)
            .decoration as BoxDecoration)
        .borderRadius;
    await tester.pumpWidget(wrap(const GrowCountBadge(count: '1', size: GrowCountBadgeSize.l)));
    expect(radiusOf(), BorderRadius.circular(GrowCountBadgeTokens.sizeL.radius!));
    await tester.pumpWidget(wrap(const GrowCountBadge(count: '1', shape: GrowCountBadgeShape.fullyRounded)));
    expect(radiusOf(), BorderRadius.circular(GrowRadius.full));
  });
}
