# Tabs

- Figma: Grow - DS → page Tabs → "Filled Tab: Size, Shape" `3717:3119`, "Stroked Tab: Size" `3782:2984`, "Tab Molecule" `3782:3219` (the tab list; State Toned Rect / Toned Round / Filled Stroke)
- Status: ready
- Behaviour from: Reka UI `TabsRoot`, `TabsList`, `TabsTrigger`, `TabsContent` (wrapped; Reka is never re-exported)

## Purpose
Show one of several related views at a time without leaving the page.

## Anatomy
1. Tab list (tray for filled, underline row for stroked)
2. Tabs: icon (optional), title, badge (optional)
3. Panel for the selected tab

## Components
`GTabs` (root, v-model, variant / shape / size) → `GTabsList` → `GTab` × n; then `GTabsPanel` × n. Flutter: one widget, `GrowTabs(value:, onChanged:, tabs: [GrowTab(...)], panels: {value: widget})`.

## Properties
| Prop (on `GTabs`) | Values | Default | Notes |
|---|---|---|---|
| `variant` | `filled` `stroked` | `filled` | Figma "Toned" and "Filled Stroke" list styles |
| `shape` | `cornered` `rounded` | `cornered` | filled only |
| `size` | `s` `m` `l` `xl` | `m` | |
| v-model | string | – | selected tab value |

`GTab`: `value`, `disabled`; slots default (title), `icon`, `badge`. `GTabsPanel`: `value`. Give `GTabsList` an `aria-label`.

## States
inactive · hover · active (selected) · focus-visible · disabled.

## Tokens
Filled: `--g-tabs-filled-<size>-{padding-y,padding-x,gap,radius,icon-size}`, rounded `--g-tabs-filled-rounded-radius`, tray `--g-tabs-list-{padding,gap,radius,border-width}`. Stroked: `--g-tabs-stroked-<size>-{padding-y,padding-x,gap,icon-size}`. Colours in `meta.json`.
**Assumptions (not in Figma):** font 12 / 14 / 14 / 16px medium; selected filled tab is `layer-01` on a `layer-02` tray (the library demo also added a raw shadow, left out: no shadow token); selected stroked tab: 2px `border-width-2` underline in `border-brand-solid` and `text-brand-primary`; stroked list has a 1px `border-subtle` line; tab list scrolls sideways when too narrow; automatic activation (arrow keys select); no vertical orientation.

## Accessibility (WCAG 2.2 AA)
- Reka gives `role="tablist" / "tab" / "tabpanel"`, `aria-selected`, roving focus and arrow-key navigation.
- Do not rely on colour alone: the selected tab also changes background (filled) or gets an underline (stroked).
- Pairs added to `contrast-pairs.json`: `text.secondary` / `text.primary` / `text.brand-primary` on `layer.01` and `layer.02`, UI `border.brand-solid` on `layer.01`. **Known Figma failure:** `text.brand-primary` and `border.brand-solid` are dark purple in the dark themes (≈1.0–1.4:1), so the selected stroked tab is hard to see in dark flowstax themes; same root cause as the other brand-on-dark failures in the fix list.

## Examples
```vue
<GTabs v-model="tab" variant="stroked">
  <GTabsList aria-label="Account">
    <GTab value="overview">Overview</GTab>
    <GTab value="activity"><template #badge><GCountBadge>3</GCountBadge></template>Activity</GTab>
    <GTab value="settings" disabled>Settings</GTab>
  </GTabsList>
  <GTabsPanel value="overview">…</GTabsPanel>
  <GTabsPanel value="activity">…</GTabsPanel>
</GTabs>
```
```dart
GrowTabs(value: tab, onChanged: (v) => setState(() => tab = v), tabs: const [GrowTab(value: 'a', label: 'One')], panels: {'a': Text('…')});
```
