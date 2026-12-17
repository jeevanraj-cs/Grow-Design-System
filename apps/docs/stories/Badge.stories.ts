import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GBadge } from '@grow/vue'
import { h } from 'vue'

const variants = ['toned', 'solid'] as const
const intents = ['brand', 'neutral', 'danger', 'warning', 'success', 'info'] as const
const sizes = ['s', 'm', 'l', 'xl'] as const
const shapes = ['rectangle', 'rounded'] as const

const dot = () => h('svg', { viewBox: '0 0 16 16', fill: 'currentColor' }, [h('circle', { cx: 8, cy: 8, r: 5 })])

const meta: Meta<typeof GBadge> = {
  title: 'Components/Badge',
  component: GBadge,
  args: { variant: 'toned', intent: 'brand', size: 'm', shape: 'rectangle' },
  argTypes: {
    variant: { control: 'select', options: variants },
    intent: { control: 'select', options: intents },
    size: { control: 'select', options: sizes },
    shape: { control: 'select', options: shapes },
  },
  render: (args) => () => h(GBadge, args, () => 'Badge'),
}
export default meta
type Story = StoryObj<typeof GBadge>

const grid = 'display:grid;gap:var(--g-gap-4)'
const row = 'display:flex;flex-wrap:wrap;gap:var(--g-gap-3);align-items:center'

export const Playground: Story = {}

export const VariantsAndIntents: Story = {
  render: () => () =>
    h('div', { style: grid }, variants.map((variant) =>
      h('div', { style: row }, intents.map((intent) => h(GBadge, { variant, intent }, () => intent))),
    )),
}

export const SizesAndShapes: Story = {
  render: () => () =>
    h('div', { style: grid }, shapes.map((shape) =>
      h('div', { style: row }, sizes.map((size) => h(GBadge, { shape, size }, () => `${shape} ${size}`))),
    )),
}

export const WithIcons: Story = {
  render: () => () =>
    h('div', { style: row }, [
      h(GBadge, { intent: 'success' }, { default: () => 'Active', 'icon-left': dot }),
      h(GBadge, { intent: 'info', shape: 'rounded' }, { default: () => 'New', 'icon-right': dot }),
    ]),
}
