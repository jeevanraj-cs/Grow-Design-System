# Snackbar

- Figma: Grow - DS → page Snackbar → "Snackbar" `1099:1911` (State Alert / Error / Info / Success × Style Solid / Toned / Toned - Loader / Toned - Side Stroke / Toned - Solid Icon; Has Title Message, Show Description, Has primary-btn, Has secondary-btn, Has close-btn)
- Status: ready
- Behaviour from: Reka UI `Toast*` (wrapped; Reka is never re-exported)

## Purpose
Tell people something happened ("Saved", "Upload failed") without taking them out of what they are doing. It goes away by itself and may offer an action such as Undo.

## Anatomy
1. Icon (by intent)
2. Title and description
3. Actions (secondary, primary) and close button

## Properties
See `meta.json`. `intent` Info / Success / Warning (Figma Alert) / Error; `variant` toned (default) / solid / loader / side-stroke / solid-icon. Put one `GSnackbarProvider` at the app root (it holds the position and the default time); render `GSnackbar` inside it, controlled by `v-model:open`.
Flutter: `showGrowSnackbar(context, …)` puts one on the app overlay, and a new one replaces the old; `GrowSnackbar` is the visual only.

## States
Entering (fade and rise) · open · paused while hovered or focused · leaving (fade) · swiped away. Hover / focus pause the timer (Reka); the loader bar pauses too.

## Tokens
Layout tokens in `meta.json`. Toned: `support.<intent>-background` fill and `-border` 1px border, title `text.primary`, description `text.secondary`, icon `icon.<intent>`. Solid: `chip.solid.<intent>.bg-default` with `text.on-color`. Side stroke: 4px left bar in `support.<intent>`. Solid icon: the icon sits on a `support.<intent>` circle. Loader: 6px bar in `support.<intent>` that empties over `duration`.
**Assumptions (not in Figma):** actions are plain underlined / regular text buttons in the text colour (so they stay readable on every fill); layout is icon, text, then actions and close; 4px side-stroke width; solid-icon circle is 16px glyph + 4px padding; viewport sits 16px from the screen edge with 12px between snackbars; default 5s; no shadow (the Figma file has no elevation token); errors are announced assertively; reduced motion turns off the animations (the loader bar then stays full).
**Not built:** stacking or queue limits, an imperative `toast()` helper in Vue (use `v-for` over your own list), a progress or "uploading" snackbar.

## Accessibility (WCAG 2.2 AA)
- Reka makes a live region per toast (polite, or assertive for errors) and a named region for the viewport; `F8` jumps to it.
- A snackbar must not hold the only copy of important information, and `duration` should give time to read (5s default; use 0 for ones with actions people may need).
- Hover and focus pause the timer (WCAG 2.2.1). The close button is named `closeLabel`.
- Contrast: text, icon and on-colour pairs added to `tokens/contrast-pairs.json`. Solid warning (white on amber) is a known Figma colour failure, same as Badge.

## Examples
```vue
<GSnackbarProvider position="bottom-right">
  <GSnackbar v-model:open="saved" intent="success" title="Saved" description="Your changes are live" action-label="Undo" @action="undo" />
</GSnackbarProvider>
```
```dart
showGrowSnackbar(context, intent: GrowSnackbarIntent.success, title: 'Saved', actionLabel: 'Undo', onAction: undo);
```
