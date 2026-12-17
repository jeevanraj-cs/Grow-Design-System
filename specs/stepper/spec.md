# Stepper

- Figma: Grow - DS → page Stepper → "Stepper-State" `954:97` (the indicator), "Stepper-Text" `954:90`, "Initial Node" `1101:3453`
- Status: ready (horizontal only)
- Behaviour from: Reka UI `Stepper*` (wrapped; Reka is never re-exported)

## Purpose
Shows where someone is in a multi-step flow and what is done, current and still to come.

## Anatomy
Per step: indicator (number, icon or dot; a check when done) · title · optional description. A line joins each step to the next.

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| v-model | number | 1 | current step, from 1 |
| `shape` | `circled` `squared` | `circled` | Figma `Type` |
| `indicator` | `number` `icon` `dot` | `number` | Figma `Model` Numbers / Icon / Blank |
| `linear` | boolean | true | |
| item `step` | number | required | |
| item `title`, `description` | string | – | |
| item `disabled` | boolean | false | |

States are derived, not props: steps before the current one are **completed**, the current one is **active**, the rest are **muted** (Figma `State`). Figma `Initial Node` (the first step) needs no special case. The step content (forms) is not part of the component: show it yourself according to the current step.

## States
completed · active · muted · hover (none) · focus-visible · disabled.

## Tokens
`--g-stepper-indicator-{size (24), radius (10)}`, `--g-stepper-indicator-squared-radius (4)`, `--g-stepper-step-{padding-x (8), gap (4)}`, `--g-stepper-label-{padding-x (4), gap (8)}`. Border 2px (`--g-border-width-2`).
**Assumptions (not in Figma):** the whole step (indicator + text) is the button; title 14px medium, description 12px secondary; colours by state as in the library demo; connector lines are 2px `border-subtle` and turn brand once the step before them is completed; connector minimum length 40px (`--g-gap-10`); the check is an inline SVG.
**Not built:** Figma `Model` FlowStax (brand mark), `Stepper-Text` `Size` sm / md / Hug and States 4–6 (no meaning found), vertical layout. Ask design.

## Accessibility (WCAG 2.2 AA)
- Reka: each step is a button named by its title and description; `data-state` marks the state. Add `aria-current="step"` yourself if your screen-reader testing needs it.
- A completed step is told by the check and the colour only; keep the title meaningful.
- Contrast: reuses existing pairs (see meta). Brand text and border on dark themes fail because of Figma's brand colour (known).

## Examples
```vue
<GStepper v-model="step">
  <GStepperItem :step="1" title="Account" description="Your details" />
  <GStepperItem :step="2" title="Company" />
  <GStepperItem :step="3" title="Billing" />
</GStepper>
```
```dart
GrowStepper(steps: const [GrowStep(title: 'Account'), GrowStep(title: 'Company')], current: step, onChanged: (n) => setState(() => step = n));
```
