import 'dart:ui' show Tristate;
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child, {GrowThemeMode mode = GrowThemeMode.lightWarm}) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(mode: mode, child: Center(child: child)),
    );

void main() {
  testWidgets('shows label and calls onPressed on tap', (tester) async {
    var taps = 0;
    await tester.pumpWidget(wrap(GrowButton(label: 'Save', onPressed: () => taps++)));
    expect(find.text('Save'), findsOneWidget);
    await tester.tap(find.text('Save'));
    expect(taps, 1);
  });

  testWidgets('height comes from the size token', (tester) async {
    await tester.pumpWidget(wrap(GrowButton(label: 'A', size: GrowButtonSize.s56, onPressed: () {})));
    expect(tester.getSize(find.byType(GrowButton)).height, GrowButtonTokens.size56.height);
  });

  testWidgets('onPressed null is disabled: no tap, semantics disabled', (tester) async {
    await tester.pumpWidget(wrap(const GrowButton(label: 'Save', onPressed: null)));
    expect(tester.getSemantics(find.byType(GrowButton)).flagsCollection.isEnabled != Tristate.none, isTrue);
    expect(tester.getSemantics(find.byType(GrowButton)).flagsCollection.isEnabled == Tristate.isTrue, isFalse);
  });

  testWidgets('loading ignores taps', (tester) async {
    var taps = 0;
    await tester.pumpWidget(wrap(GrowButton(label: 'Save', loading: true, onPressed: () => taps++)));
    await tester.tap(find.text('Save'));
    expect(taps, 0);
  });

  testWidgets('Enter activates a focused button', (tester) async {
    var taps = 0;
    await tester.pumpWidget(wrap(GrowButton(label: 'Save', onPressed: () => taps++)));
    FocusScope.of(tester.element(find.byType(GrowButton))).nextFocus();
    await tester.pump();
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    expect(taps, 1);
  });

  testWidgets('every variant x intent x theme builds', (tester) async {
    for (final mode in [GrowThemeMode.lightWarm, GrowThemeMode.darkWarm]) {
      for (final v in GrowButtonVariant.values) {
        for (final i in GrowButtonIntent.values) {
          await tester.pumpWidget(wrap(GrowButton(label: 'x', variant: v, intent: i, onPressed: () {}), mode: mode));
          expect(tester.takeException(), isNull);
        }
      }
    }
  });
}
