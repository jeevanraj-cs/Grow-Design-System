import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(900, 600)), child: Overlay(initialEntries: [OverlayEntry(builder: (_) => child)])),
      ),
    );

void main() {
  testWidgets('shows title, description, actions and close; callbacks fire', (tester) async {
    var action = 0, closed = 0;
    await tester.pumpWidget(wrap(Align(
      alignment: Alignment.topLeft,
      child: GrowSnackbar(intent: GrowSnackbarIntent.success, title: 'Saved', description: 'Your changes are live', actionLabel: 'Undo', onAction: () => action++, onClose: () => closed++, closeLabel: 'Dismiss'),
    )));
    expect(find.text('Saved'), findsOneWidget);
    expect(find.text('Your changes are live'), findsOneWidget);
    await tester.tap(find.text('Undo'));
    await tester.tap(find.bySemanticsLabel('Dismiss'));
    expect(action, 1);
    expect(closed, 1);
  });

  testWidgets('showGrowSnackbar shows it, auto-closes, and a new one replaces the old', (tester) async {
    late BuildContext ctx;
    await tester.pumpWidget(wrap(Builder(builder: (c) { ctx = c; return const SizedBox(); })));
    showGrowSnackbar(ctx, title: 'One', duration: const Duration(seconds: 2));
    await tester.pump();
    expect(find.text('One'), findsOneWidget);
    showGrowSnackbar(ctx, title: 'Two', duration: const Duration(seconds: 2));
    await tester.pump();
    expect(find.text('One'), findsNothing);
    expect(find.text('Two'), findsOneWidget);
    await tester.pump(const Duration(seconds: 3));
    expect(find.text('Two'), findsNothing);
  });
}
