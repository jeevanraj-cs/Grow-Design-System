import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(800, 600)), child: Align(alignment: Alignment.topLeft, child: child)),
      ),
    );

void main() {
  testWidgets('info card shows title, description, tags and actions', (tester) async {
    await tester.pumpWidget(wrap(const SizedBox(
      width: 300,
      child: GrowCard(title: 'Plan', description: 'Details', tags: [Text('New')], actions: [Text('Go')]),
    )));
    for (final s in ['Plan', 'Details', 'New', 'Go']) {
      expect(find.text(s), findsOneWidget);
    }
  });

  testWidgets('padding comes from the token', (tester) async {
    await tester.pumpWidget(wrap(const SizedBox(width: 300, child: GrowCard(title: 'A'))));
    final title = tester.getTopLeft(find.text('A'));
    final card = tester.getTopLeft(find.byType(GrowCard));
    expect(title.dx - card.dx, GrowCardTokens.info.paddingX! + GrowCardTokens.info.borderWidth!);
  });

  testWidgets('onTap works; disabled does not', (tester) async {
    var taps = 0;
    await tester.pumpWidget(wrap(SizedBox(width: 300, child: GrowCard(title: 'A', onTap: () => taps++))));
    await tester.tap(find.text('A'));
    expect(taps, 1);
    await tester.pumpWidget(wrap(SizedBox(width: 300, child: GrowCard(title: 'A', enabled: false, onTap: () => taps++))));
    await tester.tap(find.text('A'));
    expect(taps, 1);
  });

  testWidgets('callout card with image on the left puts the image first', (tester) async {
    await tester.pumpWidget(wrap(const SizedBox(
      width: 400,
      child: GrowCard(variant: GrowCardVariant.callout, imagePosition: GrowCardImagePosition.left, title: 'Go', image: SizedBox(key: Key('img'), height: 80)),
    )));
    expect(tester.getTopLeft(find.byKey(const Key('img'))).dx, lessThan(tester.getTopLeft(find.text('Go')).dx));
  });

  testWidgets('metric card shows title, value and trend', (tester) async {
    await tester.pumpWidget(wrap(const GrowMetricCard(title: 'Users', value: '12,480', trend: GrowMetricTrend.positive, trendValue: '8.2%', icon: SizedBox())));
    expect(find.text('Users'), findsOneWidget);
    expect(find.text('12,480'), findsOneWidget);
    expect(find.text('8.2%'), findsOneWidget);
  });

  testWidgets('everything builds in dark and with every option', (tester) async {
    await tester.pumpWidget(Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.darkWarm,
        child: const MediaQuery(
          data: MediaQueryData(size: Size(800, 600)),
          child: Column(children: [
            GrowMetricCard(title: 'A', value: '1', trend: GrowMetricTrend.negative, trendValue: '3%', trendFilled: false, trendIcon: false, info: SizedBox(), graph: SizedBox(width: 40, height: 20)),
            GrowCard(title: 'A', onTap: null),
          ]),
        ),
      ),
    ));
    expect(tester.takeException(), isNull);
  });
}
