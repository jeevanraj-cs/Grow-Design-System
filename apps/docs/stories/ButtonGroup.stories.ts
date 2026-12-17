import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GButton, GButtonGroup, GIconButton } from '@grow/vue'
import { h } from 'vue'

const sizes = ['28', '32', '36', '40', '44', '48', '56', '64'] as const
const glyph = () => h('svg', { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [h('path', { d: 'M3 8h10' })])

const meta: Meta<typeof GButtonGroup> = {
  title: 'Components/Button Group',
  component: GButtonGroup,
  args: { size: '40', ariaLabel: 'Range' },
  argTypes: { size: { control: 'select', options: sizes } },
}
export default meta
type Story = StoryObj<typeof GButtonGroup>

const group = (props: object, variant: 'solid' | 'toned' | 'outlined' | 'ghost', intent: 'brand' | 'neutral' = 'neutral') =>
  h(GButtonGroup, props, () => ['Day', 'Week', 'Month'].map((t) => h(GButton, { variant, intent }, () => t)))

export const Playground: Story = {
  render: (args) => () => group(args, 'outlined'),
}

export const Variants: Story = {
  render: () => () =>
    h('div', { style: 'display:grid;gap:var(--g-gap-4);justify-items:start' },
      (['solid', 'toned', 'outlined', 'ghost'] as const).map((v) => group({ ariaLabel: v }, v, v === 'solid' ? 'brand' : 'neutral'))),
}

export const Sizes: Story = {
  render: () => () =>
    h('div', { style: 'display:grid;gap:var(--g-gap-4);justify-items:start' },
      sizes.map((size) => group({ size, ariaLabel: `Size ${size}` }, 'outlined'))),
}

export const WithIconButtons: Story = {
  render: () => () =>
    h(GButtonGroup, { ariaLabel: 'Zoom', size: '36' }, () => [
      h(GIconButton, { ariaLabel: 'Zoom out', variant: 'outlined', intent: 'neutral' }, glyph),
      h(GButton, { variant: 'outlined', intent: 'neutral' }, () => '100%'),
      h(GIconButton, { ariaLabel: 'Zoom in', variant: 'outlined', intent: 'neutral' }, glyph),
    ]),
}
