import type { Decorator, Preview } from '@storybook/vue3-vite'
import { defaults, products, themes } from '@grow/tokens'
import '@grow/tokens/css'
import '@grow/vue/style.css'

// Product and theme toolbar → data-g-product / data-g-theme on <html> (ADR 0007).
const withGrowTheme: Decorator = (story, context) => {
  const el = document.documentElement
  el.setAttribute('data-g-product', context.globals.product)
  el.setAttribute('data-g-theme', context.globals.theme)
  document.body.style.background = 'var(--g-background)'
  document.body.style.color = 'var(--g-text-primary)'
  document.body.style.fontFamily = 'var(--g-font-family-primary)'
  return story()
}

const preview: Preview = {
  decorators: [withGrowTheme],
  initialGlobals: { product: defaults.product, theme: defaults.theme },
  globalTypes: {
    product: {
      description: 'Grow product',
      toolbar: { title: 'Product', icon: 'paintbrush', items: [...products], dynamicTitle: true },
    },
    theme: {
      description: 'Grow theme',
      toolbar: { title: 'Theme', icon: 'mirror', items: [...themes], dynamicTitle: true },
    },
  },
  parameters: { layout: 'padded', a11y: { test: 'error' } },
}
export default preview
