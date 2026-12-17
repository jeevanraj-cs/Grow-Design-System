import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GButton } from '@grow/vue'
import { h } from 'vue'

const variants = ['solid', 'toned', 'outlined', 'ghost'] as const
const intents = ['brand', 'neutral', 'danger', 'warning', 'success', 'info'] as const
const sizes = ['28', '32', '36', '40', '44', '48', '56', '64'] as const

const meta: Meta<typeof GButton> = {
  title: 'Components/Button',
  component: GButton,
  args: { variant: 'solid', intent: 'brand', size: '40', disabled: false, loading: false, type: 'button' },
  argTypes: {
    variant: { control: 'select', options: variants },
    intent: { control: 'select', options: intents },
    size: { control: 'select', options: sizes },
  },
  render: (args) => () => h(GButton, args, () => 'Button'),
}
export default meta
type Story = StoryObj<typeof GButton>

export const Playground: Story = {}

const grid = 'display:grid;gap:var(--g-gap-4)'
const row = 'display:flex;flex-wrap:wrap;gap:var(--g-gap-3);align-items:center'

export const VariantsAndIntents: Story = {
  render: () => () =>
    h('div', { style: grid }, variants.map((variant) =>
      h('div', { style: row }, intents.map((intent) => h(GButton, { variant, intent }, () => `${variant} ${intent}`))),
    )),
}

export const Sizes: Story = {
  render: () => () =>
    h('div', { style: row }, sizes.map((size) => h(GButton, { size }, () => `Size ${size}`))),
}

export const States: Story = {
  render: () => () =>
    h('div', { style: grid }, variants.map((variant) =>
      h('div', { style: row }, [
        h(GButton, { variant }, () => 'Default'),
        h(GButton, { variant, disabled: true }, () => 'Disabled'),
        h(GButton, { variant, loading: true }, () => 'Loading'),
      ]),
    )),
}

const dot = () => h('svg', { viewBox: '0 0 16 16', fill: 'currentColor' }, [h('circle', { cx: 8, cy: 8, r: 6 })])

export const WithIcons: Story = {
  render: () => () =>
    h('div', { style: row }, [
      h(GButton, null, { default: () => 'Left', 'icon-left': dot }),
      h(GButton, { variant: 'outlined' }, { default: () => 'Right', 'icon-right': dot }),
      h(GButton, { variant: 'toned' }, { default: () => 'Both', 'icon-left': dot, 'icon-right': dot }),
    ]),
}
