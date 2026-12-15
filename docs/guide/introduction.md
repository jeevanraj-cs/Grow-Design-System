# Introduction

**Grow Design System (Grow DS)** is the shared set of design tokens, styles and components used to build every CodeStax product: **FlowStax, FinStax, LaunchPad and HelpStax**.

It gives designers and developers one language. A colour, a spacing step or a button is defined once in Figma, generated into code, and used the same way in Vue, Flutter and (later) React.

## What is in it

| Part | What it gives you | Package |
|---|---|---|
| Tokens | Colours, spacing, radius, typography and component layout as CSS variables, JS/TS, JSON and Dart | `@grow/tokens` |
| Styles | Framework-agnostic CSS for every component | `@grow/css` |
| Vue components | `GButton`, `GInput`, `GDialog`… built on Reka UI | `@grow/vue` |
| Flutter widgets | `GrowButton`, `GrowInput`… with `GrowTheme` | `grow_ui` |
| React components | Same API on Radix (later) | `@grow/react` |
| Specs | One spec per component: props, states, tokens, accessibility | `specs/` |
| Library | This site: foundations, every component with live preview and copy-ready code | `apps/library` |

## Who it is for

- **Product developers** — use the components and tokens instead of writing styles by hand.
- **Designers** — Figma is the source; changes flow into code through the token export.
- **AI coding tools** — `AGENTS.md`, the specs and this library describe exactly which component and token to use.

## How it fits together

```
Figma (Grow - Colors, Grow - DS)
   └─ export plugin ─► tokens/ (generated JSON)
         └─ npm run tokens ─► CSS variables · JS/TS · JSON · Dart
                 └─ @grow/css ─► @grow/vue · grow_ui · @grow/react ─► product apps
```

## Status

| Phase | Scope | State |
|---|---|---|
| 0 | Foundations: repo, decisions (ADRs), Figma export | Done |
| 1 | Tokens, theming, component layout tokens, library | Done |
| 2 | Core components (Button, Input, Badge, Avatar…) | Next |
| 3 | Interactive components (Tabs, Dialog, Combobox, Calendar…) | Planned |
| 4 | Data tables and navigation | Planned |
| 5 | React package and AI layer | Planned |

Tokens and the HTML snippets in this library can be used today. Vue and Flutter snippets show the agreed component API; the packages are being built (see the [Changelog](#/docs/changelog)).

## Next steps

- [Quickstart](#/docs/quickstart) — add Grow DS to a project.
- [Rules](#/docs/rules) — the rules every screen must follow.
- [Colour](#/foundations/colors) and [Theme](#/foundations/theme) — how colours and product themes work.
