# Phase 5 — AI layer, React, Figma Code Connect

Planned 2026-12-17. Status: **5.0.1, 5.0.3 and 5.1 done 2026-12-17; 5.2 and 5.3 not started.** **Update 2026-12-17: Flutter is back in scope** (a short hold the same day was lifted). Flutter stays a primary platform, but it has never been run, so it is checked first (5.0.1). Part of `docs/development-plan.md` §9. Planning only: nothing here is built.

## Decision
Do it in this order, as four small releases:

| Step | What | Size | Why this order |
|---|---|---|---|
| **5.0** | Prerequisites: run Flutter once, commit Phases 0–4, fix `meta.json` against the schema | small | React copies the API of 33 components. Vue is the reference (tested and browser-checked); Flutter has **never been run**, so its API mistakes are not known yet. |
| **5.1** | AI layer: `ai/components.json` + `ai/README.md` generated from `specs/*/meta.json` | small | Cheap, no new dependency, useful at once for AI tools, and it forces every `meta.json` to be complete: the contract React is built from. |
| **5.2** | `@grow/react`: setup, then 3 waves of components | **large** (most of the phase) | Reuses `@grow/css` and the specs, so React is markup + behaviour only. |
| **5.3** | Figma Code Connect for React (and Vue if supported) | small–medium | Needs real React components to point at. |

**Not now:** React Storybook (use a plain gallery page), React Native, Angular, SSR/Next.js packaging beyond "does not break on the server", automatic Vue→React code conversion.

## Architecture (Recommendation → Why)
1. **Shared CSS, new markup.** `@grow/react` renders the same `.g-*` BEM classes and `data-*` attributes as Vue. *Why:* styles, tokens and the visual look are already done and verified; React only needs structure and behaviour.
2. **The contract is `specs/<slug>/meta.json`.** Props, slots (→ React props/children), events (→ `onX`), class names. A parity script fails the build when a platform is missing a prop the meta lists. *Why:* three platforms stay aligned without people remembering.
3. **Naming (plan §5 table):** `Button`, `value` + `onChange`, `onClick`; Vue slots become `children` or named props (`icon`, `trailing`). Same prop names and values as Vue otherwise.
4. **Radix Primitives, wrapped, never re-exported** (ADR 0005 / 0006), pinned exactly, one package per primitive (`@radix-ui/react-dialog`, …). **TanStack Table** `@tanstack/react-table` at the same major as Vue for Table.
5. **Build:** Vite library mode like `@grow/vue`; `react` and `react-dom` as peer dependencies (`>=18`); ESM + types; `"sideEffects": false`; CSS stays in `@grow/css`.
6. **Tests:** Vitest + React Testing Library + happy-dom. **Port the Vue test cases one by one** (same assertions) so behaviour is proven equal. Same rules as Vue for lint, strict TypeScript, no hex, no raw px.
7. **Form Control context, ids, controllable-state hook** live in one internal folder (`src/internal/`), not exported.
8. **Gallery:** `apps/react-gallery` (Vite page, one section per component) for the browser check. A React Storybook is *Later*.

### Conflict to decide: Radix has no primitive for 5 components
Radix has no Combobox, Calendar, PinInput (OTP), Stepper or Pagination (Reka has all five).

**Recommendation:** build Pagination, Stepper and OTP by hand (simple, APG patterns, ~100 lines each). For **Combobox** and **Calendar**, which are hard to make accessible, allow **`react-aria-components`** (Apache-2.0) for those two only, wrapped behind the Grow API, with a short ADR 0010. Reuse `@internationalized/date` (already pinned) for Calendar.
**Alternative:** build both by hand too (no new library, more risk and time; budget ~2 extra sessions each).

## Waves (React components, 34 specs)
| Wave | Components | Primitive |
|---|---|---|
| **W1: no primitive** (14) | Button, Icon Button, Button Group, Badge, Count Badge, Avatar (+ Group), Card, Metric Card, Separator, Inline Message, Input, Textarea, Searchbar, Form Control | none |
| **W2: Radix** (11) | Checkbox, Radio, Switch, Tabs, Accordion, Collapsible, Dialog, Tooltip, Snackbar (Toast), Breadcrumb (+ DropdownMenu), Side Nav (Collapsible + Tooltip), Top Nav (DropdownMenu) | `@radix-ui/react-*` |
| **W3: hand-built / other** (7) | Pagination, Stepper, OTP, File Upload, Table (TanStack), Combobox, Calendar | own code, `@tanstack/react-table`, `react-aria-components` (if approved) |

Each wave ends with a release candidate and a parity report.

## Task list (add to plan §9 when you start)
- [x] **5.0.1** *(done 2026-12-17: Flutter 3.50.3 at D:\tools\flutter; analyze clean, 100/100 tests)* Install Flutter; run `flutter analyze` and `flutter test` in `packages/flutter`; fix what fails; update the "Flutter not run" notes. *(needs your OK to install a global tool)*
- [ ] **5.0.2** Commit Phases 0–4 in reviewable chunks (you decide the split).
- [x] **5.0.3** *(done 2026-12-17)* Validate every `specs/*/meta.json` against `specs/meta.schema.json` (add `npm run specs:check`); fix the files that fail (later specs use `source` values and extra keys such as `subcomponents`, `provider`, `behaviour.source` text that the schema may reject: extend the schema, do not weaken the specs).
- [x] **5.1.1** *(done 2026-12-17)* `scripts/build-ai-manifest.mjs` → `ai/components.json` (per component: name per platform, description, when to use / not, props with type / default / allowed values, slots, events, tokens used, a11y rules, example, spec path) + `ai/tokens.json` (semantic tokens only) + `ai/README.md` (how an AI tool should use them, the hard rules from AGENTS.md).
- [x] **5.1.2** *(done 2026-12-17)* `npm run ai` + a CI check that `ai/` is up to date; add `"ai"` entry to `AGENTS.md` and the library guide.
- [ ] **5.2.1** `packages/react` setup: package.json, Vite lib build, tsconfig strict, Vitest + RTL, lint, `src/internal/`, exports map, README. Add to workspace and CI.
- [ ] **5.2.2** `scripts/check-parity.mjs`: compares meta props/events against Vue and React exports (and Flutter by class name) → report in `reports/parity.md`.
- [ ] **5.2.3** W1 components (one commit each: component + tests ported from Vue + CHANGELOG line).
- [ ] **5.2.4** W2 components. **5.2.5** W3 components (after the Combobox/Calendar decision).
- [ ] **5.2.6** `apps/react-gallery` and the browser check per wave (same checks as Vue: computed styles, keyboard, console).
- [ ] **5.3.1** Spike: confirm which Figma plan you have (Code Connect needs Organization or Enterprise) and the supported frameworks (React yes; check Vue / HTML). One component (Button) end to end.
- [ ] **5.3.2** Generate `*.figma.tsx` files from `specs/*/meta.json` + `specs/*/figma.json` (prop mapping: `Style`→`variant`, colour `Type`→`intent`, booleans → slots) for all components; publish with `figma connect publish` using a token from the environment (never committed).
- [ ] **5.4** Docs: React quickstart in `docs/guide`, version policy (all `@grow/*` packages share one version via Changesets), CHANGELOG, update the library switcher with a React snippet.

## Acceptance criteria
- `npm run ai` produces valid JSON for all 33 components with no empty required field; a test fails if a `meta.json` changes and `ai/` is stale.
- Every React component: same props and defaults as the meta; all Vue test cases ported and green; keyboard and `axe` checks pass in the gallery; no Radix or Aria type in the public `.d.ts` (a test greps the build output).
- `check-parity` reports **0 missing props** across Vue and React; Flutter differences are listed as known gaps.
- Lint, typecheck, build, tests green in CI on Node 22; contrast check not worse than today (118/223 failing from Figma values).
- Code Connect: every component with a Figma node shows the React snippet in Dev Mode (verify in Figma).

## Risks
| Risk | Mitigation |
|---|---|
| Flutter bugs found late (33 components unrun) | 5.0.1 first. |
| API drift between platforms | meta as contract + parity script. |
| Hard-to-make-accessible widgets (Combobox, Calendar) | proven library behind our API, last wave. |
| Code Connect plan or auth blocker | spike 5.3.1 early (can run in parallel with W1). |
| Scope creep ("React Storybook", SSR, Next.js) | listed as Later. |

## Open questions (answer before the step that needs them)
1. **Flutter:** may I install Flutter (global tool) to run the 33 untested widgets? *(needed for 5.0.1)*
2. **Combobox and Calendar in React:** `react-aria-components` for those two (recommended) or hand-built? *(needed before W3)*
3. **Figma plan:** do you have Dev Mode with Code Connect (Organization / Enterprise)? Who holds the Figma token? *(needed for 5.3)*
4. **Commit strategy:** one commit per phase, or per component? *(needed for 5.0.2)*

## SONNET HANDOFF (first session = 5.0.3 + 5.1)
- **Build:** `npm run specs:check` (schema validation of all `specs/*/meta.json`), then `scripts/build-ai-manifest.mjs` and `ai/` outputs (5.0.3, 5.1.1, 5.1.2).
- **Files:** `scripts/check-specs.mjs`, `scripts/build-ai-manifest.mjs`, `ai/components.json`, `ai/tokens.json`, `ai/README.md`, `specs/meta.schema.json` (extend), root `package.json` scripts, CI step, `AGENTS.md` line.
- **Key decisions:** meta.json stays the single source; extend the schema to cover `subcomponents`, `provider`, `behaviour.source` free text → enum + `notes`; manifest is generated, never hand-edited; no new dependency (Node only, like the other scripts).
- **Contracts:** each manifest entry has `name {vue, flutter, react}`, `slug`, `description`, `useInstead[]`, `props[]`, `slots[]`, `events[]`, `tokens[]`, `a11y`, `figma`, `specPath`.
- **Tests:** script run exits 1 on an invalid meta; a unit test builds the manifest from a fixture; CI checks `git diff --exit-code ai/`.
- **Do NOT change:** component code, generated token files, `specs/*/figma.json`, `specs/index.json`, ADR 0005/0006 text (a new ADR 0010 is added only if the Combobox/Calendar decision says so).
- **Open questions:** none for this session.
