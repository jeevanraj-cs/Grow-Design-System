import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GSeparator } from '@grow/vue'
import { h } from 'vue'

const meta: Meta<typeof GSeparator> = {
  title: 'Components/Separator',
  component: GSeparator,
  args: { orientation: 'horizontal', strong: false, decorative: false },
  argTypes: { orientation: { control: 'select', options: ['horizontal', 'vertical'] } },
  render: (args) => () => h('div', { style: 'width:240px' }, [h('p', null, 'Above'), h(GSeparator, args), h('p', null, 'Below')]),
}
export default meta
type Story = StoryObj<typeof GSeparator>

export const Playground: Story = {}

export const InARow: Story = {
  render: () => () =>
    h('div', { style: 'display:flex;gap:var(--g-gap-3);align-items:center' }, [
      h('span', null, 'Left'),
      h(GSeparator, { orientation: 'vertical', decorative: true }),
      h('span', null, 'Middle'),
      h(GSeparator, { orientation: 'vertical', strong: true, decorative: true }),
      h('span', null, 'Right'),
    ]),
}
