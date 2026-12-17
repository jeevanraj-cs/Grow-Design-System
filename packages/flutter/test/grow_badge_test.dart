import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child, {GrowThemeMode mode = GrowThemeMode.lightWarm}) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(mode: mode, child: Center(child: child)),
    );

void main() {
  testWidgets('shows the label', (tester) async {
    await tester.pumpWidget(wrap(const GrowBadge(label: 'Active')));
    expect(find.text('Active'), findsOneWidget);
  });

  testWidgets('padding comes from the size token', (tester) async {
    await tester.pumpWidget(wrap(const GrowBadge(label: '', size: GrowBadgeSize.xl)));
    final padding = tester.widget<Padding>(find.descendant(of: find.byType(GrowBadge), matching: find.byType(Padding)).first);
    final p = padding.padding as EdgeInsets;
    expect(p.left, GrowBadgeTokens.sizeXl.paddingX);
    expect(p.top, GrowBadgeTokens.sizeXl.paddingY);
  });

  testWidgets('rounded shape uses the rounded radius token', (tester) async {
    await tester.pumpWidget(wrap(const GrowBadge(label: 'x', shape: GrowBadgeShape.rounded)));
    final box = tester.widget<DecoratedBox>(find.descendant(of: find.byType(GrowBadge), matching: find.byType(DecoratedBox)).first);
    expect((box.decoration as BoxDecoration).borderRadius, BorderRadius.circular(GrowBadgeTokens.rounded.radius!));
  });

  testWidgets('every variant x intent x theme builds', (tester) async {
    for (final mode in [GrowThemeMode.lightWarm, GrowThemeMode.darkWarm]) {
      for (final v in GrowBadgeVariant.values) {
        for (final i in GrowBadgeIntent.values) {
          await tester.pumpWidget(wrap(GrowBadge(label: 'x', variant: v, intent: i), mode: mode));
          expect(tester.takeException(), isNull);
        }
      }
    }
  });
}
