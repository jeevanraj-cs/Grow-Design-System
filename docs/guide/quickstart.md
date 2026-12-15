# Quickstart

> The packages are not published yet. Until they are, use them from the repository (Git dependency or a local workspace). The token CSS works today; Vue and Flutter components arrive in Phase 2.

## 1. Web (any framework) — tokens

Add the token stylesheet and set the product and theme on `<html>`:

```html
<link rel="stylesheet" href="node_modules/@grow/tokens/dist/css/grow.css" />

<html data-g-product="flowstax" data-g-theme="light-warm">
```

Use semantic and component tokens in your CSS:

```css
.panel {
  background: var(--g-layer-01);
  color: var(--g-text-primary);
  border: var(--g-border-width-1) solid var(--g-border-subtle);
  border-radius: var(--g-radius-lg);
  padding: var(--g-padding-p-4);
}
```

Without the attributes you get the defaults: **FlowStax, light-warm**.

## 2. Vue 3

```bash
pnpm add @grow/vue @grow/tokens
```

```ts
// main.ts
import '@grow/tokens/css'
import '@grow/vue/style.css'
import { applyTheme } from '@grow/tokens'

applyTheme({ product: 'finstax', theme: 'light-warm' })
```

```vue
<script setup>
import { GButton } from '@grow/vue'
</script>

<template>
  <GButton size="40" intent="brand" variant="solid">Save</GButton>
</template>
```

Do not install Reka UI yourself — `@grow/vue` includes it.

## 3. Flutter

```yaml
# pubspec.yaml
dependencies:
  grow_ui:
    git:
      url: https://github.com/jeevanraj-cs/Grow-Design-System.git
      path: packages/flutter
```

```dart
import 'package:grow_ui/grow_ui.dart';

GrowTheme(
  product: GrowProduct.flowstax,
  mode: GrowThemeMode.lightWarm,
  child: MyApp(),
);

// in a widget
final g = context.grow;
Container(
  color: g.theme.layer01,
  padding: const EdgeInsets.all(GrowPadding.p4),
  child: Text('Hello', style: TextStyle(color: g.theme.textPrimary)),
);
```

## 4. Find the right component and code

Open the component in this library, pick an example in **Preview**, choose **Vue**, **Flutter**, **HTML** or **Tokens**, and press **Copy**. Every token on the page has a copy button too.

## 5. Using AI tools

Point your AI tool at `AGENTS.md` in the repository. It tells the tool which tokens and components to use and what is not allowed. Ask it to "use Grow DS components and tokens" and to check the component's `specs/<component>/spec.md`.

## 6. Working on Grow DS itself

Requirements: Node 20+, pnpm 10 (for packages), Flutter 3.24+ (for `grow_ui`).

```bash
git clone https://github.com/jeevanraj-cs/Grow-Design-System.git
cd Grow-Design-System
npm run tokens     # import Figma exports, build outputs, check contrast
npm run preview    # this library on http://localhost:4173
```

Read `AGENTS.md` and `docs/development-plan.md` before changing anything.
