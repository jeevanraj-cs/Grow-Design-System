import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(), child: Align(alignment: Alignment.topLeft, child: child)),
      ),
    );

void main() {
  testWidgets('shows label, mandatory marker and helper', (tester) async {
    await tester.pumpWidget(wrap(const GrowFormControl(label: 'Email', mandatory: true, helper: 'We never share it', child: GrowInput())));
    expect(find.text('Email'), findsOneWidget);
    expect(find.text('*'), findsOneWidget);
    expect(find.text('We never share it'), findsOneWidget);
  });

  testWidgets('optional text only without mandatory', (tester) async {
    await tester.pumpWidget(wrap(const GrowFormControl(label: 'Name', optional: true, child: GrowInput())));
    expect(find.text('(Optional)'), findsOneWidget);
    await tester.pumpWidget(wrap(const GrowFormControl(label: 'Name', optional: true, mandatory: true, child: GrowInput())));
    expect(find.text('(Optional)'), findsNothing);
  });

  testWidgets('error replaces helper; counter shows count / limit', (tester) async {
    await tester.pumpWidget(wrap(const GrowFormControl(
      label: 'Bio',
      helper: 'Hint',
      error: 'Too long',
      count: 12,
      charLimit: 10,
      child: GrowTextarea(invalid: true),
    )));
    expect(find.text('Too long'), findsOneWidget);
    expect(find.text('Hint'), findsNothing);
    expect(find.text('12/10'), findsOneWidget);
  });

  testWidgets('form item: tapping the title calls onTap; disabled does not', (tester) async {
    var taps = 0;
    await tester.pumpWidget(wrap(GrowFormItem(
      control: GrowSwitch(value: false, onChanged: (_) {}),
      title: 'Notifications',
      description: 'Email me',
      onTap: () => taps++,
    )));
    await tester.tap(find.text('Notifications'));
    expect(taps, 1);
    await tester.pumpWidget(wrap(GrowFormItem(control: const SizedBox(), title: 'X', enabled: false, onTap: () => taps++)));
    await tester.tap(find.text('X'));
    expect(taps, 1);
  });
}
