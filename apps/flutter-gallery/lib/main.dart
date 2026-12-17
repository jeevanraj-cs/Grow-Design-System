import 'package:flutter/widgets.dart';
import 'package:grow_ui/grow_ui.dart';

void main() => runApp(const GalleryApp());

class GalleryApp extends StatefulWidget {
  const GalleryApp({super.key});
  @override
  State<GalleryApp> createState() => _GalleryAppState();
}

class _GalleryAppState extends State<GalleryApp> {
  GrowThemeMode mode = GrowThemeMode.lightWarm;

  @override
  Widget build(BuildContext context) {
    return WidgetsApp(
      color: const Color(0xFFFFFFFF),
      debugShowCheckedModeBanner: false,
      pageRouteBuilder: <T>(settings, builder) => PageRouteBuilder<T>(settings: settings, pageBuilder: (c, _, __) => builder(c)),
      home: _Page(mode: mode, onMode: (m) => setState(() => mode = m)),
      builder: (context, child) => GrowTheme(mode: mode, child: child!),
    );
  }
}

class _Section extends StatelessWidget {
  const _Section(this.title, this.child);
  final String title;
  final Widget child;
  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    return Padding(
      padding: const EdgeInsets.only(bottom: 32),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(title, style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600, color: t.textPrimary, decoration: TextDecoration.none)),
        const SizedBox(height: 12),
        child,
      ]),
    );
  }
}

class _Page extends StatefulWidget {
  const _Page({required this.mode, required this.onMode});
  final GrowThemeMode mode;
  final ValueChanged<GrowThemeMode> onMode;
  @override
  State<_Page> createState() => _PageState();
}

class _PageState extends State<_Page> {
  String tab = 'a';
  Set<String> open = {'a'};
  bool check = true, sw = true, collapsed = false;
  String radio = 'a';
  int step = 1, page = 3;
  Set<String> comboValues = {};
  String otp = '';
  Set<String> selected = {};
  GrowDateRange range = const GrowDateRange();
  DateTime day = DateTime(2026, 12, 15);

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final dark = widget.mode == GrowThemeMode.darkWarm;
    Widget row(List<Widget> c) => Wrap(spacing: 12, runSpacing: 12, crossAxisAlignment: WrapCrossAlignment.center, children: c);
    return ColoredBox(
      color: t.background,
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(32),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          row([
            GrowButton(label: dark ? 'Switch to light' : 'Switch to dark', variant: GrowButtonVariant.outlined, intent: GrowButtonIntent.neutral, onPressed: () => widget.onMode(dark ? GrowThemeMode.lightWarm : GrowThemeMode.darkWarm)),
          ]),
          const SizedBox(height: 24),
          _Section('Button', Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            for (final v in GrowButtonVariant.values)
              Padding(padding: const EdgeInsets.only(bottom: 8), child: row([
                for (final i in [GrowButtonIntent.brand, GrowButtonIntent.neutral, GrowButtonIntent.danger, GrowButtonIntent.success])
                  GrowButton(label: '${v.name} ${i.name}', variant: v, intent: i, onPressed: () {}),
                GrowButton(label: 'disabled', variant: v, onPressed: null),
                GrowButton(label: 'loading', variant: v, loading: true, onPressed: () {}),
              ])),
          ])),
          _Section('Badge, count badge, avatar', row([
            for (final i in GrowBadgeIntent.values) GrowBadge(label: i.name, intent: i),
            for (final i in GrowBadgeIntent.values) GrowBadge(label: i.name, intent: i, variant: GrowBadgeVariant.solid),
            const GrowCountBadge(count: '12'),
            const GrowAvatar(initials: 'JR', size: GrowAvatarSize.lg),
            const GrowAvatar(initials: 'AB'),
          ])),
          _Section('Card and metric card', row([
            const SizedBox(width: 300, child: GrowCard(title: 'Card title')),
            const SizedBox(width: 300, child: GrowMetricCard(title: 'Users', value: '12,480', trend: GrowMetricTrend.positive, trendValue: '8.2%')),
          ])),
          _Section('Fields', SizedBox(width: 420, child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            const GrowFormControl(label: 'Email', mandatory: true, helper: 'We never share it', child: GrowInput(placeholder: 'you@company.com')),
            const SizedBox(height: 12),
            const GrowSearchbar(placeholder: 'Search'),
            const SizedBox(height: 12),
            const GrowTextarea(placeholder: 'Notes'),
          ]))),
          _Section('Checkbox, radio, switch', row([
            GrowCheckbox(value: check, onChanged: (v) => setState(() => check = v ?? false)),
            GrowRadioGroup(value: radio, onChanged: (v) => setState(() => radio = v), children: const [GrowRadio(value: 'a'), GrowRadio(value: 'b')]),
            GrowSwitch(value: sw, onChanged: (v) => setState(() => sw = v)),
          ])),
          _Section('Tabs', SizedBox(width: 520, child: GrowTabs(
            value: tab,
            onChanged: (v) => setState(() => tab = v),
            tabs: const [GrowTab(value: 'a', label: 'Overview'), GrowTab(value: 'b', label: 'Activity'), GrowTab(value: 'c', label: 'Disabled', enabled: false)],
            panels: const {'a': Padding(padding: EdgeInsets.all(12), child: Text('Panel A')), 'b': Padding(padding: EdgeInsets.all(12), child: Text('Panel B'))},
          ))),
          _Section('Accordion', SizedBox(width: 520, child: GrowAccordion(
            items: const [GrowAccordionItem(value: 'a', title: 'First', content: Text('Body A')), GrowAccordionItem(value: 'b', title: 'Second', content: Text('Body B'))],
            openValues: open,
            onChanged: (v) => setState(() => open = v),
          ))),
          _Section('Inline message', Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            for (final i in GrowInlineMessageIntent.values)
              Padding(padding: const EdgeInsets.only(bottom: 8), child: SizedBox(width: 520, child: GrowInlineMessage(intent: i, title: i.name, description: 'Something happened that you should know about.'))),
          ])),
          _Section('Snackbar', Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            for (final i in GrowSnackbarIntent.values)
              Padding(padding: const EdgeInsets.only(bottom: 8), child: SizedBox(width: 420, child: GrowSnackbar(intent: i, title: i.name, description: 'Your changes are live', actionLabel: 'Undo', onAction: () {}, onClose: () {}, closeLabel: 'Dismiss'))),
          ])),
          _Section('Stepper', SizedBox(width: 600, child: GrowStepper(
            steps: const [GrowStep(title: 'Account', description: 'Your details'), GrowStep(title: 'Company'), GrowStep(title: 'Review')],
            current: step,
            onChanged: (v) => setState(() => step = v),
          ))),
          _Section('Pagination', GrowPagination(total: 240, page: page, onPageChanged: (p) => setState(() => page = p))),
          _Section('Breadcrumb', GrowBreadcrumb(items: [for (var i = 1; i <= 6; i++) GrowBreadcrumbItem(label: 'Page $i', onTap: () {})])),
          _Section('Calendar', row([
            GrowCalendar(value: day, onChanged: (d) => setState(() => day = d)),
            GrowCalendar(isRange: true, range: range, initialMonth: DateTime(2026, 12), onRangeChanged: (v) => setState(() => range = v)),
          ])),
          _Section('Combobox', SizedBox(width: 320, child: GrowCombobox(
            options: const [GrowComboboxOption(value: 'design', label: 'Design', description: 'Product design'), GrowComboboxOption(value: 'eng', label: 'Engineering'), GrowComboboxOption(value: 'mkt', label: 'Marketing')],
            values: comboValues,
            multiple: true,
            placeholder: 'Pick teams',
            onChanged: (v) => setState(() => comboValues = v),
          ))),
          _Section('OTP', GrowOtp(value: otp, length: 6, label: 'Code', description: 'Sent by SMS', onChanged: (v) => setState(() => otp = v), onComplete: (_) {})),
          _Section('File upload', SizedBox(width: 480, child: GrowFileUpload(description: 'PDF up to 10 MB', onBrowse: () {}))),
          _Section('Table', SizedBox(width: 640, child: GrowTable<_P>(
            rows: const [_P('a', 'Cara', 31), _P('b', 'Abe', 45), _P('c', 'Bo', 22)],
            rowId: (r) => r.id,
            selectable: true,
            selected: selected,
            onSelectionChanged: (s) => setState(() => selected = s),
            columns: [
              GrowTableColumn<_P>(key: 'name', header: 'Name', sortValue: (r) => r.name, cell: (_, r) => Text(r.name)),
              GrowTableColumn<_P>(key: 'age', header: 'Age', sortValue: (r) => r.age, cell: (_, r) => Text('${r.age}')),
            ],
          ))),
          _Section('Tooltip', const GrowTooltip(title: 'Help', description: 'More detail', child: SizedBox(width: 80, height: 32, child: Text('Hover me')))),
          _Section('Separator', const SizedBox(width: 320, child: GrowSeparator())),
          _Section('Side nav', SizedBox(height: 420, child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            GrowSideNav(
              collapsed: collapsed,
              onCollapsedChanged: (v) => setState(() => collapsed = v),
              entries: [
                const GrowSideNavHeading('Workspace'),
                GrowSideNavItem(label: 'Home', selected: true, onTap: () {}, shortcut: 'G H'),
                const GrowSideNavItem(label: 'Billing', tag: 'New'),
                const GrowSideNavSeparator(),
                GrowSideNavItem(label: 'Settings', children: [GrowSideNavSubItem(label: 'Profile', selected: true, onTap: () {}), const GrowSideNavSubItem(label: 'Team')]),
              ],
            ),
          ]))),
          _Section('Top nav', GrowTopNav(
            start: const Text('Grow'),
            search: const GrowSearchbar(placeholder: 'Search'),
            actions: [
              GrowTopNavNotification(active: true, onPressed: () {}),
              GrowTopNavUser(name: 'Cara Nguyen', detail: 'Designer', avatar: const GrowAvatar(initials: 'CN', size: GrowAvatarSize.lg), menuItems: [const GrowTopNavMenuItem(label: 'Profile'), const GrowTopNavMenuItem(label: 'Sign out')]),
            ],
          )),
        ]),
      ),
    );
  }
}

class _P {
  const _P(this.id, this.name, this.age);
  final String id, name;
  final int age;
}
