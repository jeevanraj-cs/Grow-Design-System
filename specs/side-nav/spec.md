# Side Nav

- Figma: Grow - DS → page Side Navigation → "Side Menu" `345:1953` (Version Sharp Block / Tree List / Curve Block; Type Main Menu / With Sub-menu; State Default / Hover / Selected / Disabled / Focus; Menu Title, Show Menu Tag, Show Shortcut Key, Icons), "Submenu (Curve Block)" `144:377`, "Menu Heading" `1773:4568` (Plain / Block), "Menu Separator" `144:545`, "Sidebar Icons" `1766:1616` (Expand / Collapse), page template `356:945`
- Status: ready
- Agreed scope: all three looks as one `variant` prop; core items plus collapse to an icon-only rail. No mobile drawer, no resizing, no remembered state.

## Purpose
Primary navigation for an app. Always visible on wide screens, can shrink to icons to give the page room.

## Anatomy
1. Optional header (logo or workspace)
2. List: headings, separators, items; an item may carry an icon, a tag, a shortcut hint, or a sub-menu
3. Footer with the collapse button

## Properties
See `meta.json`. Compose with `GSideNavItem`, `GSideNavSubItem`, `GSideNavHeading`, `GSideNavSeparator`. For router links render the item with your router's link by passing its attributes (extra attributes land on the link element) or handle `click` and navigate.
`State` (hover, focus, pressed) is not a prop; `Selected` = `selected`; `Disabled` = `disabled`.

## Looks (assumptions marked)
- **curve:** rounded blocks (radius lg); selected = tinted block, brand text and icon.
- **sharp:** square blocks with the sharp padding tokens; selected = tinted block plus a 2px brand bar on the left edge (assumed).
- **tree:** no block on hover or selected (selected shows brand text and icon only, assumed); sub-menus hang on a 1px guide line (assumed).

## Collapsed rail
Width = icon + item padding + nav padding (derived from tokens). Labels, tags, shortcuts, headings, chevrons and sub-menus are hidden; each item shows a right-side tooltip with its name and an `aria-label`. Clicking an item that has a sub-menu expands the sidebar and opens that sub-menu. The rail stays in the page flow; nothing is remembered between visits.

## States
Item: rest · hover · pressed · focus-visible (2px ring inside the item) · selected · disabled (no link, `aria-disabled`). Sub-menu: closed · open (chevron turns). Nav: expanded · collapsed.

## Tokens
Layout in `meta.json` (width 220px; item padding 8, gap 8, icon 20; sub-item icon 16). Font 14px; headings 12px medium `text.secondary`.
**Not in Figma / assumed:** the tag is a small brand Badge; the shortcut is plain secondary text; the nav has a 1px `border.subtle` right edge on `layer.01`; collapse animation 160ms in Vue (off for reduced motion); Flutter collapses instantly (an animated width overflowed mid-animation). The collapsed width includes the 1px edge so the icon keeps its full size.

## Accessibility (WCAG 2.2 AA)
- `<nav aria-label>` (name it; if the page has two navs, give them different names) with lists; current page `aria-current="page"` (an item with a sub-menu does not claim it; its selected sub-item does).
- Sub-menu button: `aria-expanded`, controls the list (Reka Collapsible). Toggle: named, `aria-expanded`.
- Collapsed items keep their accessible name; the tooltip is a bonus, not the only name.
- Disabled items are not links.
- Contrast: existing text / icon pairs on `layer.01-hover`, `-selected` and `layer.02`; none new.

## Examples
```vue
<GSideNav v-model:collapsed="collapsed" label="Main menu">
  <GSideNavHeading label="Workspace" />
  <GSideNavItem label="Home" href="/" selected><template #icon><HomeIcon /></template></GSideNavItem>
  <GSideNavItem label="Settings">
    <template #icon><CogIcon /></template>
    <GSideNavSubItem label="Profile" href="/settings/profile" selected />
    <GSideNavSubItem label="Team" href="/settings/team" />
  </GSideNavItem>
</GSideNav>
```
```dart
GrowSideNav(collapsed: collapsed, onCollapsedChanged: (v) => setState(() => collapsed = v),
  entries: [GrowSideNavHeading('Workspace'), GrowSideNavItem(label: 'Home', icon: Icon(Icons.home), selected: true, onTap: goHome)]);
```
