import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget app(Widget Function(BuildContext) home) => WidgetsApp(
      color: const Color(0xFFFFFFFF),
      pageRouteBuilder: <T>(settings, builder) => PageRouteBuilder<T>(settings: settings, pageBuilder: (c, _, __) => builder(c)),
      builder: (context, child) => GrowTheme(mode: GrowThemeMode.lightWarm, child: child!),
      home: Builder(builder: home),
    );

void main() {
  testWidgets('surface shows title, description, body and footer', (tester) async {
    await tester.pumpWidget(Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: const MediaQuery(
          data: MediaQueryData(size: Size(900, 700)),
          child: GrowDialog(title: 'Invite', description: 'Add people', footer: [Text('Send')], child: Text('Body')),
        ),
      ),
    ));
    for (final s in ['Invite', 'Add people', 'Body', 'Send']) {
      expect(find.text(s), findsOneWidget);
    }
  });

  testWidgets('showGrowDialog opens it and the close button dismisses it', (tester) async {
    await tester.pumpWidget(app((ctx) => GestureDetector(
          onTap: () => showGrowDialog<void>(context: ctx, title: 'Invite', child: const Text('Body')),
          child: const Text('open'),
        )));
    expect(find.text('Invite'), findsNothing);
    await tester.tap(find.text('open'));
    await tester.pumpAndSettle();
    expect(find.text('Invite'), findsOneWidget);
    expect(find.text('Body'), findsOneWidget);
    await tester.tap(find.byType(GrowIconButton));
    await tester.pumpAndSettle();
    expect(find.text('Invite'), findsNothing);
  });
}
