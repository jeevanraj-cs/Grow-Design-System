# 0005 — Vue components use Reka UI (headless) with Grow styles

- Status: Accepted · 2026-12-15

## Options considered
1. Styled library themed to Grow (PrimeVue, Vuetify, Element Plus) — rejected: their visual language and API fight ours; AI tools would generate their API.
2. Everything from scratch — rejected: keyboard, focus, ARIA, positioning and RTL for Combobox, Calendar, Dialog, Tooltip, Tabs are months of work and the main source of bugs.
3. **Headless behaviour + Grow styles — chosen.** Same approach as IBM Carbon (own components and styles; downshift, flatpickr, floating-ui for hard behaviour).

## Decision
- **Vue:** Reka UI for interactive components (Accordion, Collapsible, Tabs, Dialog, Tooltip, Popover, Combobox, Select, Calendar/Date picker, Pagination, Stepper, Toast, Checkbox, Radio, Switch, Menus).
- **From scratch:** Button, Icon Button, Button Group, Badge, Avatar, Card, Separator, Breadcrumb, Input, Form Control, Metrics, Aspect Ratio, File Upload UI.
- **Data Tables:** TanStack Table (headless).
- **React (later):** Radix Primitives + TanStack Table, same Grow API.
- **Flutter:** own widgets on Flutter's base layer (`FocusableActionDetector`, `OverlayPortal`, `RawAutocomplete`, `TableView`), no Material styling.
- All visuals come from `@grow/css` and tokens.

## Consequences
- See 0006 for how Reka is wrapped and upgraded.
