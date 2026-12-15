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
library grow_ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';

part 'src/tokens/grow_tokens.g.dart';
part 'src/theme/grow_theme.dart';
