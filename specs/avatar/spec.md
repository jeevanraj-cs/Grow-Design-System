# Avatar and Avatar Group

- Figma: Grow - DS → page Avatar → "Avatar" `701:3733` (Type × Size) and "Avatar Group" `141:903`
- Status: ready
- Behaviour from: scratch (`<span>` + `<img>`)

## Purpose
Identifies a person or entity with a picture, or initials when there is no picture. The group shows several avatars in one row.

## Anatomy
1. Container (circle or rounded square)
2. Image **or** fallback text (initials)

Group: row of avatars + optional overflow avatar (`+N`).

## Properties — Avatar
| Prop | Values | Default | Notes |
|---|---|---|---|
| `src` | URL | — | Figma `Type=Image / Image Rounded` when set, `Fallback` when not |
| `alt` | string | `""` | Empty when the person's name is shown next to it |
| `size` | `xxs` `xs` `sm` `md` `lg` `xl` `2xl` | `md` | 16 · 24 · 32 · 40 · 48 · 56 · 64 px |
| `shape` | `circle` `rounded` | `circle` | Figma `Type` mixes content and shape: split into `src` (content) and `shape` |

Slot: default = fallback content (Figma `Text`). If `src` fails to load, the slot is shown. Flutter: `GrowAvatar(initials:, image:, size:, shape:)`.

## Properties — Avatar Group
| Prop | Values | Default | Notes |
|---|---|---|---|
| `layout` | `stacked` `spaced` | `stacked` | Figma `State` Stacked / Spaced (layout, not an interaction state, so a prop named by its meaning) |
| `size` | as Avatar | `md` | Given to avatars without their own `size` |
| `max` | number | — (show all) | Shows the first `max` avatars and a `+N` avatar for the rest. Replaces Figma `Avatar 1–5` and `Show Overflow Value` |
| `ariaLabel` | string | — | Names the group |

Slot: the avatars. Flutter: `GrowAvatarGroup(children:, layout:, size:, max:)`.

## States
None (static).

## Tokens
| Part | Property | Token |
|---|---|---|
| Avatar | size, radius (circle) | `--g-avatar-size-<s>-{size,radius}` / `GrowAvatarTokens.sizeMd.size` |
| Avatar | radius (rounded) | `--g-avatar-rounded-<s>-radius` |
| Fallback | background / text | `--g-background-brand-subtle` / `--g-text-brand-primary` |
| Avatar | border | `--g-border-width-1` `--g-border-subtle` |
| Group spaced | gap | `--g-avatar-group-spaced-gap` |
| Group stacked | overlap | `--g-avatar-group-stacked-overlap`; ring `--g-border-width-2` in `--g-background` |

**Assumptions (not in Figma; designers please confirm):** initials font size = 40% of the avatar size, weight semibold; 1px subtle border; fallback colours as the library preview used. The stacked overlap (−8px) is the same for all sizes, as exported, so it is large on `xxs` (16px).

## Accessibility (WCAG 2.2 AA)
- Image: `alt` text. Decorative when `alt=""`. Fallback initials are `aria-hidden`; name the person with text next to the avatar or `aria-label`.
- Group: `role="group"`; the overflow avatar's text is `+N`, with `aria-label` "N more".
- Contrast: `text.brand-primary` on `background.brand-subtle` already in `contrast-pairs.json`; no new pairs.

## Do / Don't
- Do: show initials (max 2 letters) as fallback.
- Don't: put long names in the slot; stack more than 5 (use `max`).

## Examples
```vue
<GAvatar src="/me.jpg" alt="Jeevan R" />
<GAvatar size="lg">JR</GAvatar>
<GAvatarGroup :max="3"><GAvatar>AK</GAvatar><GAvatar>BL</GAvatar><GAvatar>CM</GAvatar><GAvatar>DN</GAvatar></GAvatarGroup>
```
```dart
GrowAvatar(initials: 'JR', size: GrowAvatarSize.lg);
GrowAvatarGroup(max: 3, children: [GrowAvatar(initials: 'AK'), GrowAvatar(initials: 'BL')]);
```
