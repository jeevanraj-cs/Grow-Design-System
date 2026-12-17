/// Grow Design System for Flutter.
///
/// ```dart
/// GrowTheme(
///   product: GrowProduct.flowstax,
///   mode: GrowThemeMode.lightWarm,
///   child: const MyApp(),
/// );
///
/// final g = context.grow;
/// Container(color: g.theme.layer01, padding: const EdgeInsets.all(GrowPadding.p4));
/// ```
library;

import 'dart:async' show Timer;
import 'dart:math' as math;

import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

part 'src/tokens/grow_tokens.g.dart';
part 'src/theme/grow_theme.dart';
part 'src/widgets/button.dart';
part 'src/widgets/badge.dart';
part 'src/widgets/count_badge.dart';
part 'src/widgets/avatar.dart';
part 'src/widgets/separator.dart';
part 'src/widgets/field.dart';
part 'src/widgets/selection.dart';
part 'src/widgets/form_control.dart';
part 'src/widgets/tooltip.dart';
part 'src/widgets/card.dart';
part 'src/widgets/metric_card.dart';
part 'src/widgets/tabs.dart';
part 'src/widgets/accordion.dart';
part 'src/widgets/collapsible.dart';
part 'src/widgets/dialog.dart';
part 'src/widgets/combobox.dart';
part 'src/widgets/calendar.dart';
part 'src/widgets/pagination.dart';
part 'src/widgets/stepper.dart';
part 'src/widgets/otp.dart';
part 'src/widgets/file_upload.dart';
part 'src/widgets/snackbar.dart';
part 'src/widgets/inline_message.dart';
part 'src/widgets/breadcrumb.dart';
part 'src/widgets/table.dart';
part 'src/widgets/side_nav.dart';
part 'src/widgets/top_nav.dart';
