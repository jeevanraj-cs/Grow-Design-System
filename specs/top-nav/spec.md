# Top Nav

- Figma: Grow - DS → page Top Navigation → "Top Navigation Bar/Default" `3391:27780`, "Top Navigation / Notification" `950:7783` (State Default / Active), "Top Navigation / User Details" `950:51` (Avatar & Name / Name Only / Avatar Only, Has Options)
- Status: ready
- Agreed scope: slots plus two parts (bell, user); the user's options are a menu slot; the bell is a button with a dot and no notification panel.

## Purpose
The app's top bar: where you are, search, what is new, and who is signed in.

## Anatomy
1. `start` area (logo or title)
2. `search` (the Searchbar, up to 400px)
3. `actions` area: bell and user

## Properties
See `meta.json`. Compose:
```vue
<GTopNav>
  <template #start><Logo /></template>
  <template #search><GSearchbar v-model="q" placeholder="Search" /></template>
  <template #actions>
    <GTopNavNotification :active="unread > 0" @click="openInbox" />
    <GTopNavUser name="Cara Nguyen" detail="Designer" initials="CN">
      <template #menu><GTopNavMenuItem label="Profile" href="/me" /><GTopNavMenuItem label="Sign out" @select="signOut" /></template>
    </GTopNavUser>
  </template>
</GTopNav>
```
```dart
GrowTopNav(start: logo, search: GrowSearchbar(...), actions: [GrowTopNavNotification(active: true, onPressed: openInbox), GrowTopNavUser(name: 'Cara', avatar: GrowAvatar(initials: 'C', size: GrowAvatarSize.lg), menuItems: [GrowTopNavMenuItem(label: 'Sign out', onTap: signOut)])]);
```

## States
Bell: rest · hover · pressed · focus-visible · active (dot). User button (with menu): rest · hover · focus-visible · open. Menu item: rest · highlighted · disabled.

## Tokens
Layout in `meta.json` (80px bar, 32px side padding, avatar `lg` = the 48px user height).
**Assumptions (not in Figma):** bar on `layer.01` with a 1px `border.subtle` bottom line; the bell's dot is `support.error`, 8px, ringed in the bar colour; the bell icon is a standard outline bell (replace through the slot); the user menu opens under the button, right-aligned, with the same look as the Breadcrumb menu; name 14px medium, detail 12px secondary; search is on the left after the start area and the actions are pushed right.
**Not built:** the notification panel, a mobile layout (collapse to a menu button), sticky or scrolling behaviour, a theme or language switcher.

## Accessibility (WCAG 2.2 AA)
- The bar is a `<header>`. If it holds a link list, wrap that in a `<nav aria-label>`.
- The bell is a button named "Notifications" (and "Notifications, new" when active): the dot is decorative, so the name carries the meaning. Pass your own count in `activeLabel` ("3 new notifications").
- The avatar is decorative next to the name; when only the avatar is shown the control is named with the user's name.
- The user menu is a Reka menu: arrow keys, Esc, focus returns to the button.
- Contrast: existing text and icon pairs on `layer.01`; none new.
