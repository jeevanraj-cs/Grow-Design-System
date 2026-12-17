part of '../../grow_ui.dart';

enum GrowCardVariant { info, callout }

enum GrowCardImagePosition { left, right }

/// Surface with title, description, tags, image and actions. Spec: specs/card/spec.md.
/// Same props as `GCard` (Vue). Give it `onTap` to make the whole card a button.
class GrowCard extends StatefulWidget {
  const GrowCard({
    super.key,
    this.variant = GrowCardVariant.info,
    this.imagePosition = GrowCardImagePosition.right,
    this.title,
    this.description,
    this.image,
    this.tags,
    this.child,
    this.actions,
    this.onTap,
    this.enabled = true,
  });

  final GrowCardVariant variant;
  final GrowCardImagePosition imagePosition;
  final String? title;
  final String? description;
  final Widget? image;

  /// Row of badges, laid out with the tags gap.
  final List<Widget>? tags;
  final Widget? child;
  final List<Widget>? actions;
  final VoidCallback? onTap;
  final bool enabled;

  @override
  State<GrowCard> createState() => _GrowCardState();
}

class _GrowCardState extends State<GrowCard> {
  bool _hovered = false;
  bool _focused = false;

  @override
  Widget build(BuildContext context) {
    final t = context.grow.theme;
    final info = widget.variant == GrowCardVariant.info;
    final m = info ? GrowCardTokens.info : GrowCardTokens.callout;
    final radius = BorderRadius.circular(m.radius!);
    final link = widget.onTap != null && widget.enabled;
    final borderColor = !widget.enabled ? t.borderDisabled : (link && _hovered) ? t.borderStrong : t.borderSubtle;
    final textGap = info ? GrowCardTokens.info.gap! : m.contentGap!;

    final body = Padding(
      padding: EdgeInsets.symmetric(horizontal: m.paddingX!, vertical: m.paddingY!),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: _gap(m.gap!, [
          if (widget.tags != null && widget.tags!.isNotEmpty)
            Wrap(spacing: GrowCardTokens.tags.gap!, runSpacing: GrowCardTokens.tags.gap!, children: widget.tags!),
          if (widget.title != null || widget.description != null)
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: _gap(textGap, [
                if (widget.title != null)
                  Semantics(
                    header: true,
                    child: Text(widget.title!,
                        style: TextStyle(fontSize: GrowFontSize.s16, height: 1.25, fontWeight: GrowFontWeight.semibold, color: widget.enabled ? t.textPrimary : t.textDisabled)),
                  ),
                if (widget.description != null)
                  Text(widget.description!, style: TextStyle(fontSize: GrowFontSize.s14, height: 1.4, color: widget.enabled ? t.textSecondary : t.textDisabled)),
              ]),
            ),
          if (widget.child != null) widget.child!,
          if (widget.actions != null && widget.actions!.isNotEmpty) Wrap(spacing: GrowGap.s3, runSpacing: GrowGap.s3, children: widget.actions!),
        ]),
      ),
    );

    final Widget content;
    if (widget.image == null) {
      content = body;
    } else if (info) {
      content = Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [widget.image!, body]);
    } else {
      final img = Expanded(flex: 2, child: widget.image!);
      final txt = Expanded(flex: 3, child: body);
      content = IntrinsicHeight(
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: widget.imagePosition == GrowCardImagePosition.left ? [img, txt] : [txt, img],
        ),
      );
    }

    Widget card = Container(
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: t.layer01,
        borderRadius: radius,
        border: Border.all(color: borderColor, width: GrowCardTokens.info.borderWidth!),
      ),
      child: content,
    );
    if (_focused && link) {
      card = DecoratedBox(
        position: DecorationPosition.foreground,
        decoration: BoxDecoration(borderRadius: radius, border: Border.all(color: t.focusBlue, width: GrowBorderWidth.s2)),
        child: card,
      );
    }
    if (!link) return Semantics(container: true, enabled: widget.enabled, child: card);

    return Semantics(
      button: true,
      child: FocusableActionDetector(
        mouseCursor: SystemMouseCursors.click,
        onShowHoverHighlight: (v) => setState(() => _hovered = v),
        onShowFocusHighlight: (v) => setState(() => _focused = v),
        actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onTap!())},
        shortcuts: const {SingleActivator(LogicalKeyboardKey.enter): ActivateIntent()},
        child: GestureDetector(behavior: HitTestBehavior.opaque, onTap: widget.onTap, child: card),
      ),
    );
  }
}

List<Widget> _gap(double gap, List<Widget> children) => [
      for (var i = 0; i < children.length; i++) ...[if (i > 0) SizedBox(height: gap), children[i]],
    ];
