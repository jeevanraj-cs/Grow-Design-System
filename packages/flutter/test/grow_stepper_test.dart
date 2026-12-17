import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(900, 300)), child: Align(alignment: Alignment.topLeft, child: SizedBox(width: 800, child: child))),
      ),
    );

const steps = [
  GrowStep(title: 'Account', description: 'Your details'),
  GrowStep(title: 'Company'),
  GrowStep(title: 'Billing'),
  GrowStep(title: 'Done'),
];

void main() {
  testWidgets('shows titles; completed steps show a check instead of the number', (tester) async {
    await tester.pumpWidget(wrap(GrowStepper(steps: steps, current: 2, onChanged: (_) {})));
    for (final s in ['Account', 'Your details', 'Company', 'Billing', 'Done']) {
      expect(find.text(s), findsOneWidget);
    }
    expect(find.text('1'), findsNothing);
    expect(find.text('2'), findsOneWidget);
    expect(find.text('3'), findsOneWidget);
  });

  testWidgets('can go back and to the next step; linear blocks further ahead', (tester) async {
    int? went;
    await tester.pumpWidget(wrap(GrowStepper(steps: steps, current: 2, onChanged: (n) => went = n)));
    await tester.tap(find.text('Account'));
    expect(went, 1);
    went = null;
    await tester.tap(find.text('Done'));
    expect(went, isNull);
    await tester.tap(find.text('Billing'));
    expect(went, 3);
  });

  testWidgets('without onChanged nothing is tappable', (tester) async {
    await tester.pumpWidget(wrap(const GrowStepper(steps: steps, current: 2)));
    await tester.tap(find.text('Account'));
    expect(find.text('Account'), findsOneWidget);
  });
}
