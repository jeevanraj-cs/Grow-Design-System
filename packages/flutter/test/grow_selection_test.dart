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
  testWidgets('checkbox: box size comes from the token (plus the 4px focus ring space)', (tester) async {
    await tester.pumpWidget(wrap(GrowCheckbox(value: false, onChanged: (_) {}, size: GrowControlSize.s20)));
    final box = tester.getSize(find.byType(Container).first);
    expect(box.width, GrowCheckboxTokens.size20.size);
  });

  testWidgets('checkbox: tap toggles; null (indeterminate) turns on', (tester) async {
    bool? v = false;
    await tester.pumpWidget(wrap(StatefulBuilder(
      builder: (_, set) => GrowCheckbox(value: v, onChanged: (n) => set(() => v = n), semanticLabel: 'Accept'),
    )));
    await tester.tap(find.byType(GrowCheckbox));
    await tester.pump();
    expect(v, true);
    await tester.tap(find.byType(GrowCheckbox));
    await tester.pump();
    expect(v, false);
    v = null;
    await tester.pumpWidget(wrap(GrowCheckbox(value: null, onChanged: (n) => v = n)));
    await tester.tap(find.byType(GrowCheckbox));
    expect(v, true);
  });

  testWidgets('checkbox: disabled does not call onChanged', (tester) async {
    var calls = 0;
    await tester.pumpWidget(wrap(GrowCheckbox(value: false, enabled: false, onChanged: (_) => calls++)));
    await tester.tap(find.byType(GrowCheckbox));
    expect(calls, 0);
  });

  testWidgets('radio group: selecting calls onChanged with the value', (tester) async {
    String? picked;
    await tester.pumpWidget(wrap(GrowRadioGroup(
      value: 'b',
      onChanged: (v) => picked = v,
      children: const [GrowRadio(value: 'a'), GrowRadio(value: 'b')],
    )));
    await tester.tap(find.byType(GrowRadio).first);
    expect(picked, 'a');
  });

  testWidgets('switch: tap flips the value; disabled does not', (tester) async {
    var on = false;
    await tester.pumpWidget(wrap(GrowSwitch(value: on, onChanged: (v) => on = v)));
    await tester.tap(find.byType(GrowSwitch));
    expect(on, true);
    var calls = 0;
    await tester.pumpWidget(wrap(GrowSwitch(value: false, enabled: false, onChanged: (_) => calls++)));
    await tester.tap(find.byType(GrowSwitch));
    expect(calls, 0);
  });

  testWidgets('all controls build in light and dark, both sizes', (tester) async {
    for (final mode in [GrowThemeMode.lightWarm, GrowThemeMode.darkWarm]) {
      for (final size in GrowControlSize.values) {
        await tester.pumpWidget(wrap(
          Column(children: [
            GrowCheckbox(value: true, onChanged: (_) {}, size: size),
            GrowCheckbox(value: null, onChanged: (_) {}, size: size, invalid: true),
            GrowRadioGroup(value: 'a', onChanged: (_) {}, size: size, children: const [GrowRadio(value: 'a'), GrowRadio(value: 'b')]),
            GrowSwitch(value: true, onChanged: (_) {}, size: size),
            GrowSwitch(value: false, enabled: false, onChanged: null, size: size),
          ]),
          mode: mode,
        ));
        expect(tester.takeException(), isNull);
      }
    }
  });
}
