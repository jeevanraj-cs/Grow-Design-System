import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(child: Align(alignment: Alignment.topLeft, child: child)),
    );

void main() {
  testWidgets('shows initials and uses the size token', (tester) async {
    await tester.pumpWidget(wrap(const GrowAvatar(initials: 'JR', size: GrowAvatarSize.lg)));
    expect(find.text('JR'), findsOneWidget);
    expect(tester.getSize(find.byType(GrowAvatar)).width, GrowAvatarTokens.sizeLg.size);
  });

  testWidgets('group gives avatars its size and shows +N overflow', (tester) async {
    await tester.pumpWidget(wrap(const GrowAvatarGroup(
      size: GrowAvatarSize.sm,
      max: 2,
      children: [
        GrowAvatar(initials: 'AK'),
        GrowAvatar(initials: 'BL'),
        GrowAvatar(initials: 'CM'),
        GrowAvatar(initials: 'DN'),
      ],
    )));
    expect(find.text('AK'), findsOneWidget);
    expect(find.text('CM'), findsNothing);
    expect(find.text('+2'), findsOneWidget);
    expect(tester.getSize(find.byType(GrowAvatar).first).width, GrowAvatarTokens.sizeSm.size);
  });

  testWidgets('stacked avatars overlap by the overlap token, spaced avatars are separated by the gap', (tester) async {
    Future<double> distance(GrowAvatarGroupLayout layout) async {
      await tester.pumpWidget(wrap(GrowAvatarGroup(
        layout: layout,
        children: const [GrowAvatar(initials: 'A'), GrowAvatar(initials: 'B')],
      )));
      final a = tester.getRect(find.byType(GrowAvatar).at(0));
      final b = tester.getRect(find.byType(GrowAvatar).at(1));
      return b.left - a.right;
    }

    expect(await distance(GrowAvatarGroupLayout.stacked), GrowAvatarTokens.groupStacked.overlap);
    expect(await distance(GrowAvatarGroupLayout.spaced), GrowAvatarTokens.groupSpaced.gap);
  });
}
