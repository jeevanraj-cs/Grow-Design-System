import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GCountBadge } from '@grow/vue'
import { h } from 'vue'

const sizes = ['s', 'm', 'l', 'xl'] as const
const shapes = ['standard', 'fully-rounded'] as const

const meta: Meta<typeof GCountBadge> = {
  title: 'Components/Count Badge',
  component: GCountBadge,
  args: { size: 'm', shape: 'standard' },
  argTypes: { size: { control: 'select', options: sizes }, shape: { control: 'select', options: shapes } },
  render: (args) => () => h(GCountBadge, { ...args, 'aria-label': '12 unread' }, () => '12'),
}
export default meta
type Story = StoryObj<typeof GCountBadge>

export const Playground: Story = {}

export const SizesAndShapes: Story = {
  render: () => () =>
    h('div', { style: 'display:grid;gap:var(--g-gap-4)' }, shapes.map((shape) =>
      h('div', { style: 'display:flex;gap:var(--g-gap-3);align-items:center' }, [
        ...sizes.map((size) => h(GCountBadge, { shape, size, 'aria-label': '7 items' }, () => '7')),
        ...sizes.map((size) => h(GCountBadge, { shape, size, 'aria-label': '128 items' }, () => '128')),
      ]),
    )),
}
