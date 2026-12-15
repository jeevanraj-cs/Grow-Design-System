# Grow — Figma fix list

Generated 2026-12-14 from the variables in **Grow - Colors** and **Grow - DS**.
Every "proposed" value below was checked against WCAG 2.2 AA (4.5:1 text, 3:1 UI). After fixing, re-export and run:

```
node scripts/figma-colors-to-dtcg.mjs
node scripts/figma-ds-to-dtcg.mjs
node scripts/check-contrast.mjs
```

Priority: **P1** = wrong value already visible in products · **P2** = accessibility failure · **P3** = consistency / structure.

---

## A. Grow - Colors (primitives)

### Wrong values — P1
- [ ] `supporting-colors / lime/950` is `#111111` (placeholder) → `#1a2e05`
- [ ] `supporting-colors / orange/50` is `#fffbeb` (amber-50) → `#fff7ed`
- [ ] `supporting-colors / emerald/50` is `#f0fdf4` (green-50) → `#ecfdf5`
- [ ] `supporting-colors / sky/50` is `#eff6ff` (blue-50) → `#f0f9ff`
- [ ] `supporting-colors / purple/*` uses Tailwind **v4** values; every other family is v3. Pick one (e.g. v3 purple-300 = `#d8b4fe`). Used by `link-visited`.

### Hover ramps — P3 (will be replaced)
Decision: hover follows the IBM Carbon half-step rule and will be **generated** by the token pipeline. These hand-made ramps can then be deleted:
- [ ] `neutral-colors / neutrals-hover/*` (grey 500/600 and warm 500/600 out of order)
- [ ] `semantic-colors / semantics-hover/*` (red 400/500 and green 500/600 out of order)
- [ ] `flowstax`, `finstax`, `launch-pad`, `helpstax` / `brand-colors-hover/*` (flowstax 600 ≈ 700; finstax 500/600 out of order)
- [ ] Until then: keep them, but do not add new tokens that point at them.

### Ramp quality — P3
- [ ] FlowStax `brand-primary` 300 `#ad8cf2` → 400 `#531c98` is a huge jump; 400 is not a mid tone. Rebalance 400 (and FinStax 300 `#8eeedc` → 400 `#71d6c3` → 500 `#127764`).

### Structure — P3
- [ ] Merge the four product collections into **one `brand` collection with modes** `flowstax`, `finstax`, `helpstax`, `launch-pad`.
- [ ] Page labels: "neutral-cool (tailwind-grey)" is actually Tailwind **slate**; "neutral-grey" is Tailwind **neutral**. Rename labels.
- [ ] Delete the empty `------` collection.
- [ ] MiniApps, GenAi, Custom Dev palettes exist only as drawings — add as brand modes or remove.
- [ ] Re-order variables (`orange/50` sits before `yellow`; `fuchsia/50`, `pink/50` are detached from their ramps).

---

## B. Grow - DS (semantic tokens)

### Brand tokens have no dark-mode values — P2 (biggest failure)
Brand 500 on dark surfaces gives **1.04–1.41**. Fix with a light/dark pair per brand role:
- [ ] In **Brand Tokens**, add `text/text-brand-primary-on-dark`, `icon/icon-brand-primary-on-dark`, `focus/brand-on-dark`, `link/link-brand-primary-on-dark`.
  Proposed values (checked on dark layer-03 `#334155`): FlowStax **200** (5.73), FinStax **400** (5.97), LaunchPad **300** (4.43), HelpStax **300** (4.62).
- [ ] In **Theme Tokens**, add `text/text-brand`, `icon/icon-brand`, `focus/focus-brand`, `link/link-brand` that alias the Brand Tokens *light* variable in light modes and the *on-dark* variable in dark modes. (Cross-collection aliases resolve with each collection's own mode, so product × theme works automatically.)
- [ ] Components use the Theme Tokens versions, never Brand Tokens text/icon directly.

### White text on status colors — P2
| Token | Now | Proposed | Ratio after |
|---|---|---|---|
| `button/solid/error/button-danger-default` | red 500 (3.66) | **red 600** | 4.96 |
| `button/solid/success/button-success-default` | green 500 (3.08) | **green 700** | 5.74 |
| `button/solid/info/button-info-default` | blue 500 (3.56) | **blue 600** | 5.06 |
| `button/solid/alert/button-alert-default` | amber 500 + white (2.06) | keep amber 500, text **dark** (`neutral-cool/900`) | 8.68 |
| `chip/solid/*/chip-bg-default`, `layer/layer-*-solid` | 400–500 | same shades as the buttons above | ≥ 4.96 |
| HelpStax `button-primary-default`, `background-brand-primary`, `background-brand-solid` | brand 500 `#826dff` (3.76) | **brand 600** `#6752e4` | 5.38 |

- [ ] Add a token `text/text-on-alert` (dark) for text and icons on amber surfaces.
- [ ] Hover/active of these buttons are then generated from the new default (half step / two steps).

### Status text too light — P2
| Token | Now | Proposed | Ratio after (worst background) |
|---|---|---|---|
| `text/text-alert` (light modes) | amber 600 (2.64) | **amber 800** | 7.26 on amber-100 |
| `text/text-success` (light) | green 600 (3.36) | **green 700** | 5.16 on green-100 |
| `text/text-error` (light) | red 600 (3.93) | **red 700** | 5.16 on red-100 |
| `text/text-info` (light) | blue 600 (4.13) | **blue 700** | 5.80 on blue-100 |
| `link/link-primary` (light) | blue 500 (3.41) | **blue 600** | 4.84 on cool-50 |
| `icon/icon-alert` (light) | amber 500 (1.88) | **amber 700** | 4.30 on cool-100 |
| `icon/icon-success` (light) | green 500 (2.81) | **green 600** | 3.42 on cool-100 |

### Placeholder, helper, input border — P2
- [ ] `text/text-placeholder` (light) 400 (2.31) → **500**; on `field-01` (shade 100) use **600** or lighten `field-01` (500 on warm-100 = 4.40, fails).
- [ ] `text/text-helper` light-cool 400 (2.45) → **500** (4.55).
- [ ] `border/border-strong` (light) 400 (2.41) → **500** (4.59). Input boundaries need 3:1.

### Dark mode, layer-03 and status backgrounds — P2
- [ ] `text/text-secondary` dark 400 (4.04 on layer-03) → **300** (6.97).
- [ ] `text/text-helper` and `text/text-placeholder` dark: 400/500 fail on layer-03 (4.04 / 1.24) → **300**, and do not put inputs on dark layer-03 — or make dark `field-03` shade 800.
- [ ] `text/text-error` dark red 500 → **red 300** (4.30 on layer-03 — still fails; use **red 200** for text on layer-03, or keep error text off layer-03).
- [ ] `focus/blue` dark blue 500 (2.88 on layer-03) → **blue 300** (4.71).
- [ ] `support/support-*-background` stay shade **50** in dark modes while text switches to 400 → dark modes use **900/950** backgrounds (blue-400 on blue-950 = 5.84, red-400 on red-950 = 4.80).

### Brand toned states — P2
- [ ] `text-brand-primary` on toned backgrounds (brand 100 / 50) fails for HelpStax (2.73 / 3.40) → toned text uses brand **700** (5.50 / 6.85).
- [ ] `button/toned/button-primary-hover` (brand-hover 200) is too dark under brand text for every product except FlowStax (1.62) → generate hover from brand 100 with the half-step rule; HelpStax text on it needs brand **800**.

### Theme modes using the wrong neutral family — P1
- [ ] `dark-warm` uses **grey** instead of warm in: `border-inverse`, `icon-primary`, `icon-primary-bg`, `icon-secondary`, `icon-secondary-bg`, `icon-placeholder`, `icon-disabled`, `button-neutral-disabled`, `separator/subtle`, `separator/strong`, `chip/solid/neutral/chip-bg-active`, `button/solid/neutral/button-neutral-active`.
- [ ] `chip/solid/disabled/chip-bg` and `chip-border` use grey in `light-warm`, `light-warm-w`, `light-cool`.
- [ ] `field/field-02` in `light-neutral-w` uses **cool**.

### Dark modes mixing base and hover ramps — P1
- [ ] `dark-warm` points at the **hover** ramp where `dark-cool` / `dark-neutral` use the base ramp: `background-active`, `layer-01-active`, `layer-02-active`, `layer-03-active`, `text-label`, `text-placeholder`.
- [ ] `background-selected-hover`: the opposite (dark-warm uses base).

### Single wrong values — P1
- [ ] `icon/icon-error-bg` in `light-neutral-w` = red **500** (others red 100).
- [ ] `field/field-success` in `light-cool-w` = neutral-cool 100 (should be green 50).
- [ ] `text/text-disabled` and `text/text-helper` swap 400/500 between `light-cool` and `light-cool-w`.
- [ ] `icon/icon-on-color-disabled` in `light-cool-w` = 60% (others in light = 70%; `text-on-color-disabled` = 70%).
- [ ] `link/link-secondary-hover` = same as `link-secondary` (no visible hover).
- [ ] FinStax `background-brand-hover` / `background-brand-active-hover` use the **secondary** ramp; FinStax `chip/toned/chip-bg-active` uses the **hover** ramp.

### Layering — P3
- [ ] Light modes: `layer-03` is shade 100 instead of alternating back (Carbon: white ↔ 10 strictly). Decide whether layer-03 should alternate.
- [ ] Borders: add per-layer `border-subtle-01/02/03` and `border-strong-01/02/03` (one border colour disappears on layer-02/03).
- [ ] Add inverse tokens: `background-inverse`, `text-inverse`, `icon-inverse`, `link-inverse` (+hover/visited), `support-*-inverse` (tooltips, toasts, dark panels).

### Naming and scopes — P3
- [ ] Rename collection `Typograhy` → `Typography`.
- [ ] `font-style/*` values are `0, 120%, 140%, 150%, 160%` — these look like **line heights**. Rename to `line-height/*` or fix values.
- [ ] `gap/gap-0,5`, `padding/p-2,5`… commas → `gap-0-5` (or `gap-0.5`). Fix `padding/p-4, 5` (stray space).
- [ ] `button/solid/button-brand-disabled` → `button/solid/button-primary-disabled`.
- [ ] One button pattern: `button/{solid|toned}/{intent}/{state}` — brand buttons are currently `button/solid/button-primary-*` (no intent folder).
  The intent is also repeated today, which shows up in code as `--g-button-solid-alert-alert-default`, `--g-button-solid-error-danger-default`. Target: `--g-button-solid-alert-default`, `--g-button-solid-danger-default` (same for `chip/*`). Use one word per intent: `primary | neutral | danger | alert | success | info`.
- [ ] Decide state order: Carbon uses `layer-hover-01`; Grow uses `layer-01-hover`. Keep Grow's, but apply everywhere.
- [ ] Scopes: set real scopes (fill / stroke / text) on the variables currently at **ALL_SCOPES**: `button-brand-disabled`, `layer-*-toned`, `layer-*-solid`, `support-violet`, `chip/toned/neutral/*`.
- [ ] Transparent `#ffffff00` placeholders in Brand Tokens (`*-brand-secondary`, `*-brand-accent` for products without them): decide fallback (e.g. alias to primary) instead of transparent.

### Missing from Figma variables — P3
- [ ] Text styles (font + size + line height + letter spacing) as styles or variables — needed for the typography tokens.
- [ ] Effect styles (focus ring `focus-blue`, shadows/elevation).
- [ ] Motion (duration, easing) — not defined yet.
- [ ] Breakpoints (only `max-w-screen-*` exist).

## C. Grow - DS components (spacing, radius, sizes)

Full row-by-row list: `reports/component-spacing-audit.md` (regenerated by `npm run tokens:import`, also shown in the library under *Figma spacing audit*). The token build already uses the corrected values; these fixes make Figma match.

### Values not on a Grow scale — P1
- [ ] Count Badge padding-x 4.5 / 5.5 / 7 px (S, L, XL). Use `padding/p-1` (4), `p-1,5` (6), `p-2` (8) or add steps.
- [ ] Checkbox and Switch borders are 1.5 px. The border-width scale has 1 and 2; pick one or add 1.5.
- [ ] Stepper circled indicator radius is 10 px on a 24 px circle. Use `border-radius/rounded-full`.

### Bound to another library's variables — P1
- [ ] Combobox item padding (`Space/400`), item radius (`4`), panel radius (`Radius/200`); Pagination select radius (`border radius (rounded)/rounded-md`); Top Nav notification radius (`radius/radius`). Rebind to Grow variables.

### Bound to the wrong collection — P2
- [ ] 37 layers use `icon-size/*` or `gap/*` variables for padding (and similar). Bind padding to `padding/*`, spacing between items to `gap/*`.

### Raw values with a matching token — P3
- [ ] 101 paddings, gaps and radii are typed in. Each one has an exact Grow variable; bind it.

### Naming — P3
- [ ] `padding/p-4, 5` has a space after the comma (2 bindings). Rename to `padding/p-4,5`.
- [ ] Calendar and Date Picker each exist twice as component sets with the same name. Remove or rename the duplicate.

### Dark mode in components — P2
- [ ] Toned brand chips and `support-*-background` keep light values in dark themes while `text.primary` turns light, so toned/status surfaces have light text on light background (see B, "Brand tokens have no dark-mode values").
