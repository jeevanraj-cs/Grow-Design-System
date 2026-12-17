import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GIconButton } from '@grow/vue'
import { h } from 'vue'

const variants = ['solid', 'toned', 'outlined', 'ghost'] as const
const intents = ['brand', 'neutral', 'danger', 'warning', 'success', 'info'] as const
const sizes = ['28', '32', '36', '40', '44', '48', '56', '64'] as const

// Placeholder glyph: the icon set is not decided, icons come in through the slot.
const glyph = () => h('svg', { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [h('path', { d: 'M8 3v10M3 8h10' })])

const meta: Meta<typeof GIconButton> = {
  title: 'Components/Icon Button',
  component: GIconButton,
  args: { ariaLabel: 'Add', variant: 'solid', intent: 'brand', size: '40', disabled: false, loading: false },
  argTypes: {
    variant: { control: 'select', options: variants },
    intent: { control: 'select', options: intents },
    size: { control: 'select', options: sizes },
  },
  render: (args) => () => h(GIconButton, args, glyph),
}
export default meta
type Story = StoryObj<typeof GIconButton>

export const Playground: Story = {}

const grid = 'display:grid;gap:var(--g-gap-4)'
const row = 'display:flex;flex-wrap:wrap;gap:var(--g-gap-3);align-items:center'

export const VariantsAndIntents: Story = {
  render: () => () =>
    h('div', { style: grid }, variants.map((variant) =>
      h('div', { style: row }, intents.map((intent) => h(GIconButton, { ariaLabel: `${variant} ${intent}`, variant, intent }, glyph))),
    )),
}

export const Sizes: Story = {
  render: () => () => h('div', { style: row }, sizes.map((size) => h(GIconButton, { ariaLabel: `Size ${size}`, size }, glyph))),
}

export const States: Story = {
  render: () => () =>
    h('div', { style: grid }, variants.map((variant) =>
      h('div', { style: row }, [
        h(GIconButton, { ariaLabel: 'Default', variant }, glyph),
        h(GIconButton, { ariaLabel: 'Disabled', variant, disabled: true }, glyph),
        h(GIconButton, { ariaLabel: 'Loading', variant, loading: true }, glyph),
      ]),
    )),
}
