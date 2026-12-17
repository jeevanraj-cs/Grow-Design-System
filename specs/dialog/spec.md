# Dialog

- Figma: Grow - DS → page Dialog → "Modal Component" `1168:5595` (one frame: header, body, footer)
- Status: ready
- Behaviour from: Reka UI `Dialog*` (wrapped; Reka is never re-exported)

## Purpose
Asks for a decision or short input that must be handled before going on (invite, confirm, edit). The page behind is blocked.

## Anatomy
1. Overlay (dims the page)
2. Surface
3. Header: title, close button
4. Body: optional description, then your content (scrolls when tall)
5. Footer: buttons, right-aligned (optional)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `v-model:open` | boolean | false | |
| `title` | string | required | names the dialog |
| `description` | string | – | muted text + `aria-describedby` |
| `showClose` | boolean | true | |
| `closeLabel` | string | `Close` | translate |

Slots: `trigger`, default (body), `footer` (scope `{ close }`). Flutter: `showGrowDialog(context:, title:, description:, child:, footer: [...])`, `GrowDialog` for the surface alone; close with `Navigator.pop`.

## States
closed · open. Opens and closes with a 150ms fade (off with reduced motion). Click on the overlay and Esc close it.

## Tokens
`--g-dialog-base-{radius (12), width (674)}`, `--g-dialog-header-{padding-top,right,bottom,left,gap}`, `--g-dialog-body-{padding-y,padding-x,gap}`, `--g-dialog-footer-{padding-y,padding-x,gap}`, overlay `--g-background-overlay`.
**Assumptions (not in Figma):** the surface is `layer-01`; title 18px semibold; dividers under the header and above the footer are `border-subtle` (from the library demo); the width shrinks to the screen minus 2 × gap-8 and the surface is at most the screen height minus that, with the body scrolling; the close button is a ghost neutral Icon Button (32px) with an inline SVG; no shadow; `z-index` 1000 / 1001 (no token); no size variants; no alert / confirm preset.

## Accessibility (WCAG 2.2 AA)
- Reka: `role="dialog"`, `aria-labelledby` the title, `aria-describedby` the description, focus trap, Esc to close, focus returns to the trigger, the page behind is hidden from screen readers, click-blocked and scroll-locked.
- Always give a title. A close button must stay reachable: do not set `showClose` to false unless the footer has a close or cancel action.
- Contrast: text on `layer.01` uses existing pairs; no new pairs.

## Examples
```vue
<GDialog v-model:open="open" title="Invite teammates" description="They get an email.">
  <template #trigger><GButton>Invite</GButton></template>
  <GInput placeholder="name@company.com" aria-label="Email" />
  <template #footer="{ close }">
    <GButton variant="outlined" intent="neutral" @click="close">Cancel</GButton>
    <GButton>Send invite</GButton>
  </template>
</GDialog>
```
```dart
showGrowDialog(context: context, title: 'Invite', child: GrowInput(), footer: [GrowButton(label: 'Send', onPressed: () => Navigator.pop(context))]);
```
