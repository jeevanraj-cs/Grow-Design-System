import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(900, 300)), child: Align(alignment: Alignment.topLeft, child: child)),
      ),
    );

class _Host extends StatefulWidget {
  const _Host({this.mask = false, required this.onComplete}) : numeric = true;
  final bool mask;
  final bool numeric;
  final ValueChanged<String> onComplete;

  @override
  State<_Host> createState() => _HostState();
}

class _HostState extends State<_Host> {
  String v = '';

  @override
  Widget build(BuildContext context) => GrowOtp(
        value: v,
        length: 4,
        mask: widget.mask,
        numeric: widget.numeric,
        label: 'Code',
        description: 'Sent by SMS',
        onChanged: (x) => setState(() => v = x),
        onComplete: widget.onComplete,
      );
}

void main() {
  testWidgets('shows label, description and typed characters; completes when full', (tester) async {
    String? done;
    await tester.pumpWidget(wrap(_Host(onComplete: (v) => done = v)));
    expect(find.text('Code'), findsOneWidget);
    expect(find.text('Sent by SMS'), findsOneWidget);
    await tester.tap(find.byType(GestureDetector).first);
    await tester.enterText(find.byType(EditableText), '12');
    await tester.pump();
    expect(find.text('1'), findsOneWidget);
    expect(find.text('2'), findsOneWidget);
    expect(done, isNull);
    await tester.enterText(find.byType(EditableText), '1234');
    await tester.pump();
    expect(done, '1234');
  });

  testWidgets('numeric ignores letters; mask draws dots', (tester) async {
    await tester.pumpWidget(wrap(_Host(mask: true, onComplete: (_) {})));
    await tester.enterText(find.byType(EditableText), '1a2');
    await tester.pump();
    expect(find.text('•'), findsNWidgets(2));
    expect(find.text('1'), findsNothing);
  });
}
