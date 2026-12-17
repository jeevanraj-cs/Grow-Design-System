import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:grow_ui/grow_ui.dart';

Widget wrap(Widget child) => Directionality(
      textDirection: TextDirection.ltr,
      child: GrowTheme(
        mode: GrowThemeMode.lightWarm,
        child: MediaQuery(data: const MediaQueryData(size: Size(900, 800)), child: Align(alignment: Alignment.topLeft, child: SizedBox(width: 700, child: child))),
      ),
    );

class P {
  const P(this.id, this.name, this.age);
  final String id, name;
  final int age;
}

const data = [P('a', 'Cara', 31), P('b', 'Abe', 45), P('c', 'Bo', 22)];

class _Host extends StatefulWidget {
  const _Host({this.selectable = false, this.onTap});
  final bool selectable;
  final void Function(P, int)? onTap;

  @override
  State<_Host> createState() => _HostState();
}

class _HostState extends State<_Host> {
  GrowTableSort? sort;
  Set<String> selected = {};

  @override
  Widget build(BuildContext context) => GrowTable<P>(
        rows: data,
        rowId: (r) => r.id,
        selectable: widget.selectable,
        selected: selected,
        onSelectionChanged: (s) => setState(() => selected = s),
        sort: sort,
        onSortChanged: (s) => setState(() => sort = s),
        onRowTap: widget.onTap,
        columns: [
          GrowTableColumn<P>(key: 'name', header: 'Name', sortValue: (r) => r.name, cell: (_, r) => Text(r.name)),
          GrowTableColumn<P>(key: 'age', header: 'Age', alignEnd: true, sortValue: (r) => r.age, cell: (_, r) => Text('${r.age}')),
        ],
      );
}

List<String> names(WidgetTester t) {
  final all = ['Cara', 'Abe', 'Bo'];
  final found = all.map((n) => MapEntry(n, t.getTopLeft(find.text(n)).dy)).toList()..sort((a, b) => a.value.compareTo(b.value));
  return found.map((e) => e.key).toList();
}

void main() {
  testWidgets('shows headers and rows; sort cycles ascending, descending, none', (tester) async {
    await tester.pumpWidget(wrap(const _Host()));
    expect(find.text('Name'), findsOneWidget);
    expect(names(tester), ['Cara', 'Abe', 'Bo']);
    await tester.tap(find.text('Name'));
    await tester.pump();
    expect(names(tester), ['Abe', 'Bo', 'Cara']);
    await tester.tap(find.text('Name'));
    await tester.pump();
    expect(names(tester), ['Cara', 'Bo', 'Abe']);
    await tester.tap(find.text('Name'));
    await tester.pump();
    expect(names(tester), ['Cara', 'Abe', 'Bo']);
  });

  testWidgets('selectable: row checkbox and select-all', (tester) async {
    await tester.pumpWidget(wrap(const _Host(selectable: true)));
    await tester.tap(find.bySemanticsLabel('Select row 2'));
    await tester.pump();
    await tester.tap(find.bySemanticsLabel('Select all rows'));
    await tester.pump();
    await tester.tap(find.bySemanticsLabel('Select all rows'));
    await tester.pump();
    expect(find.bySemanticsLabel('Select row 1'), findsOneWidget);
  });

  testWidgets('row tap reports row and index', (tester) async {
    String? got;
    await tester.pumpWidget(wrap(_Host(onTap: (r, i) => got = '${r.name}$i')));
    await tester.tap(find.text('Abe'));
    expect(got, 'Abe1');
  });
}
