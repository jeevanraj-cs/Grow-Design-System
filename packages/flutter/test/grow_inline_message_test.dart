import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(600, 300)), child: Align(alignment: Alignment.topLeft, child: child)),
      ),
    );

void main() {
  testWidgets('shows title and description for every intent and size', (tester) async {
    for (final i in GrowInlineMessageIntent.values) {
      for (final s in GrowInlineMessageSize.values) {
        await tester.pumpWidget(wrap(GrowInlineMessage(intent: i, size: s, title: 'Title', description: 'Details')));
        expect(find.text('Title'), findsOneWidget);
        expect(find.text('Details'), findsOneWidget);
      }
    }
  });

  testWidgets('description is optional and the icon box has the token size', (tester) async {
    await tester.pumpWidget(wrap(const GrowInlineMessage(title: 'Only title', size: GrowInlineMessageSize.l)));
    expect(find.text('Only title'), findsOneWidget);
    final box = tester.getSize(find.byType(SizedBox).first);
    expect(box.width, GrowInlineMessageTokens.sizeL.iconBox);
  });
}
