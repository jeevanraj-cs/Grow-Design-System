import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GAvatar, GAvatarGroup } from '@grow/vue'
import { h } from 'vue'

const sizes = ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const
const shapes = ['circle', 'rounded'] as const

// Inline SVG picture so the story works offline.
const picture =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#9ab"/><circle cx="32" cy="26" r="12" fill="#fff"/><rect x="12" y="42" width="40" height="30" rx="16" fill="#fff"/></svg>',
  )

const meta: Meta<typeof GAvatar> = {
  title: 'Components/Avatar',
  component: GAvatar,
  args: { size: 'md', shape: 'circle' },
  argTypes: { size: { control: 'select', options: sizes }, shape: { control: 'select', options: shapes } },
  render: (args) => () => h(GAvatar, { ...args, alt: '' }, () => 'JR'),
}
export default meta
type Story = StoryObj<typeof GAvatar>

const row = 'display:flex;gap:var(--g-gap-3);align-items:center'

export const Playground: Story = {}

export const SizesAndShapes: Story = {
  render: () => () =>
    h('div', { style: 'display:grid;gap:var(--g-gap-4)' }, shapes.map((shape) =>
      h('div', { style: row }, [
        ...sizes.map((size) => h(GAvatar, { size, shape }, () => 'JR')),
        ...sizes.map((size) => h(GAvatar, { size, shape, src: picture, alt: 'Sample person' })),
      ]),
    )),
}

export const Groups: Story = {
  render: () => () => {
    const people = () => ['AK', 'BL', 'CM', 'DN', 'EO'].map((t) => h(GAvatar, null, () => t))
    return h('div', { style: 'display:grid;gap:var(--g-gap-4)' }, [
      h(GAvatarGroup, { ariaLabel: 'Stacked' }, people),
      h(GAvatarGroup, { layout: 'spaced', ariaLabel: 'Spaced' }, people),
      h(GAvatarGroup, { max: 3, size: 'lg', ariaLabel: 'With overflow' }, people),
    ])
  },
}
