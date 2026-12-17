# Calendar

- Figma: Grow - DS → page Calendar → "Calendar" `1819:6058` (State Default / Date Range / With Presets) and "Date Picker" `1819:6028` (= the day cell: Default, Hover, Today, Range, Disabled, Holiday, Disabled Selection, Selection)
- Status: ready (calendar only; the date field with a pop-up is not built)
- Behaviour from: Reka UI `Calendar*` and `RangeCalendar*` (wrapped; Reka is never re-exported)
- New dependency: `@internationalized/date` 3.12.4, pinned. Reka needs it already (reka-ui depends on it); it is now a direct dependency of `@grow/vue` and kept external in the build. Our API never exposes it.

## Purpose
Pick a day or a range of days from a month grid. Use it on its own, or later inside a popover for a date field.

## Anatomy
1. Presets row (optional)
2. Header: month and year, previous and next buttons
3. Weekday row, then 6 weeks of days
4. Actions: Cancel, Apply (optional)

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| v-model | `YYYY-MM-DD` \| `{ start, end }` | – | text, so it is the same on every platform (Flutter: `DateTime`) |
| `range` | boolean | false | Figma `Date Range` |
| `min`, `max` | `YYYY-MM-DD` | – | |
| `isDateDisabled` | `(date) => boolean` | – | holidays, weekends |
| `disabled`, `readonly` | boolean | false | |
| `locale` | string | `en-US` | |
| `weekStartsOn` | 0–6 | locale | |
| `label` | string | `Calendar` | accessible name |
| `showActions` | boolean | false | Figma `Button Apply` / `Button Cancel` |
| label props | string | English | translate |

Slot `presets`. Events `apply`, `cancel`. The value updates on every click; `showActions` only adds the buttons and events (the app decides whether to keep or discard).
Figma `Current Month`, `To Month`, `previous-btn`, `next-btn` are content / always on: no props.

## States (day)
default · hover · pressed · focus-visible · today · selected · in range (start, end, between) · outside the month (hidden) · disabled.

## Tokens
`--g-calendar-base-{padding (20), gap (16), radius (6), border-width (1), width (320)}`, `--g-calendar-day-{size (40), radius (8), border-width (1)}`. `calendar.range.gap` (24) is not used: only one month is shown.
**Assumptions (not in Figma):** the surface is `layer-01` with a `border-subtle` border; month title 14px semibold; weekday labels 12px `text-helper`; fixed 6 weeks so the height does not jump; prev / next are ghost neutral 28px icon buttons with inline SVG; range days between the ends use `layer-01-selected`, the ends are solid brand with square inner corners; a disabled day (from `min`, `max` or `isDateDisabled`) is plain `text-disabled`; weekday labels are the short form (Sun, Mon); `data-outside-view` days are hidden.
**Not built:** Figma day types `Holiday` and `Show Event` (a dot or label under a day), `Disabled Selection`, a two-month range view, and the date field with pop-up. Ask design what Holiday and Event look like.

## Accessibility (WCAG 2.2 AA)
- Reka: every day is a button with a full date label (`Saturday, December 12, 2026`), selected days are `aria-pressed`, the month title is announced when it changes, the grid has weekday headers.
- Keyboard: arrows move by day or week, PageUp / PageDown by month, Home / End to the week ends, Enter or Space picks.
- Contrast: `text.on-color` on `background.brand-primary` (new pair); the others are shared with Combobox. Today (brand text and border) fails in dark themes because of Figma's brand colour (known).
- Flutter: arrow-key navigation is not done yet (pending).

## Examples
```vue
<GCalendar v-model="day" min="2026-12-01" />
<GCalendar v-model="period" range show-actions @apply="save" @cancel="close">
  <template #presets><GButton size="28" variant="outlined" intent="neutral" @click="setLast7()">Last 7 days</GButton></template>
</GCalendar>
```
```dart
GrowCalendar(value: day, onChanged: (d) => setState(() => day = d));
GrowCalendar(isRange: true, range: range, onRangeChanged: (r) => setState(() => range = r));
```
