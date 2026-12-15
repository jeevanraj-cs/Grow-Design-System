# @grow/vue

Vue 3 components for the Grow Design System.

- Interactive components wrap **Reka UI** internally (ADR 0005). Reka is a pinned dependency of this package; apps never import it (ADR 0006).
- Components are prefixed `G`: `GButton`, `GCombobox`.
- Props mirror the Figma component properties and `specs/<component>/meta.json`.

```ts
import { GButton } from '@grow/vue'
import '@grow/vue/style.css'
```

Reka UI is added in Phase 2 with `pnpm add reka-ui --save-exact`.
