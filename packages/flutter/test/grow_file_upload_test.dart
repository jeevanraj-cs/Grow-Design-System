import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(900, 800)), child: Align(alignment: Alignment.topLeft, child: child)),
      ),
    );

void main() {
  test('growFormatBytes', () {
    expect([growFormatBytes(500), growFormatBytes(2048), growFormatBytes(5 * 1024 * 1024), growFormatBytes(25 * 1024 * 1024)], ['500 B', '2.0 KB', '5.0 MB', '25 MB']);
  });

  testWidgets('tapping the zone calls onBrowse; disabled does not', (tester) async {
    var n = 0;
    await tester.pumpWidget(wrap(GrowFileUpload(description: 'PDF up to 10 MB', onBrowse: () => n++)));
    expect(find.text('Drop files or browse'), findsOneWidget);
    expect(find.text('PDF up to 10 MB'), findsOneWidget);
    await tester.tap(find.text('Drop files or browse'));
    expect(n, 1);
    await tester.pumpWidget(wrap(GrowFileUpload(enabled: false, onBrowse: () => n++)));
    await tester.tap(find.text('Drop files or browse'));
    expect(n, 1);
  });

  testWidgets('lists files with size or message and removes by id', (tester) async {
    String? removed;
    await tester.pumpWidget(wrap(GrowFileUpload(
      files: const [
        GrowUploadFile(id: '1', name: 'brand.pdf', size: 2048),
        GrowUploadFile(id: '2', name: 'huge.zip', status: GrowUploadStatus.error, message: 'File is too large'),
      ],
      onRemove: (id) => removed = id,
    )));
    expect(find.text('2.0 KB'), findsOneWidget);
    expect(find.text('File is too large'), findsOneWidget);
    await tester.tap(find.bySemanticsLabel('Remove brand.pdf'));
    expect(removed, '1');
  });
}
