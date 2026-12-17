import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child, {GrowThemeMode mode = GrowThemeMode.lightWarm}) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: mode,
        child: MediaQuery(
          data: const MediaQueryData(),
          child: Align(alignment: Alignment.topLeft, child: child),
        ),
      ),
    );

void main() {
  testWidgets('input: size comes from tokens and shows the placeholder', (tester) async {
    await tester.pumpWidget(wrap(const GrowInput(placeholder: 'Name', size: GrowFieldSize.l)));
    final s = tester.getSize(find.byType(GrowInput));
    expect(s.height, GrowInputTokens.sizeL.height);
    expect(s.width, GrowInputTokens.sizeL.width);
    expect(find.text('Name'), findsOneWidget);
  });

  testWidgets('input: typing calls onChanged and hides the placeholder', (tester) async {
    final c = TextEditingController();
    final changes = <String>[];
    await tester.pumpWidget(wrap(GrowInput(controller: c, placeholder: 'Name', onChanged: changes.add)));
    await tester.tap(find.byType(GrowInput));
    await tester.pump();
    tester.testTextInput.enterText('Ada');
    await tester.pump();
    expect(changes, ['Ada']);
    expect(c.text, 'Ada');
    expect(find.text('Name'), findsNothing);
  });

  testWidgets('input: disabled ignores typing', (tester) async {
    final c = TextEditingController();
    await tester.pumpWidget(wrap(GrowInput(controller: c, enabled: false)));
    await tester.tap(find.byType(GrowInput));
    await tester.pump();
    expect(tester.testTextInput.isVisible, isFalse);
  });

  testWidgets('textarea: at least the min-height token', (tester) async {
    await tester.pumpWidget(wrap(const GrowTextarea(size: GrowFieldSize.s)));
    expect(tester.getSize(find.byType(GrowTextarea)).height, greaterThanOrEqualTo(GrowTextareaTokens.sizeS.minHeight!));
  });

  testWidgets('searchbar: clear button appears with text, clears and calls onClear', (tester) async {
    final c = TextEditingController(text: 'abc');
    var cleared = 0;
    await tester.pumpWidget(wrap(GrowSearchbar(controller: c, onClear: () => cleared++)));
    expect(find.bySemanticsLabel('Clear search'), findsOneWidget);
    await tester.tap(find.bySemanticsLabel('Clear search'));
    await tester.pump();
    expect(c.text, '');
    expect(cleared, 1);
    expect(find.bySemanticsLabel('Clear search'), findsNothing);
  });

  testWidgets('every field builds in light and dark', (tester) async {
    for (final mode in [GrowThemeMode.lightWarm, GrowThemeMode.darkWarm]) {
      for (final size in GrowFieldSize.values) {
        await tester.pumpWidget(wrap(
          Column(children: [
            GrowInput(size: size, invalid: true, units: 'kg'),
            GrowTextarea(size: size),
            GrowSearchbar(size: size),
          ]),
          mode: mode,
        ));
        expect(tester.takeException(), isNull);
      }
    }
  });
}
