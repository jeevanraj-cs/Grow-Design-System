import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(child: Center(child: child)),
    );

void main() {
  testWidgets('children take the group size', (tester) async {
    await tester.pumpWidget(wrap(GrowButtonGroup(
      size: GrowButtonSize.s32,
      children: [
        GrowButton(label: 'A', onPressed: () {}),
        GrowIconButton(ariaLabel: 'B', icon: const SizedBox(), onPressed: () {}),
      ],
    )));
    expect(tester.getSize(find.byType(GrowButton).first).height, GrowButtonTokens.size32.height);
    expect(tester.getSize(find.byType(GrowIconButton)).width, GrowIconButtonTokens.size32.size);
  });

  testWidgets('a child size overrides the group size', (tester) async {
    await tester.pumpWidget(wrap(GrowButtonGroup(
      size: GrowButtonSize.s32,
      children: [GrowButton(label: 'A', size: GrowButtonSize.s48, onPressed: () {})],
    )));
    expect(tester.getSize(find.byType(GrowButton)).height, GrowButtonTokens.size48.height);
  });

  testWidgets('buttons are adjacent (no gap)', (tester) async {
    await tester.pumpWidget(wrap(GrowButtonGroup(
      children: [
        GrowButton(label: 'A', onPressed: () {}),
        GrowButton(label: 'B', onPressed: () {}),
      ],
    )));
    final a = tester.getRect(find.byType(GrowButton).at(0));
    final b = tester.getRect(find.byType(GrowButton).at(1));
    expect(b.left, a.right);
  });
}
