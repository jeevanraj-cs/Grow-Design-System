import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GInlineMessage } from '@grow/vue'
import type { GInlineMessageIntent, GInlineMessageSize } from '@grow/vue'
import { h } from 'vue'

const meta: Meta = { title: 'Components/Inline Message' }
export default meta
type Story = StoryObj

const intents: GInlineMessageIntent[] = ['success', 'error', 'info', 'warning']
const sizes: GInlineMessageSize[] = ['s', 'm', 'l']

export const Default: Story = {
  render: () => () => h('div', { style: 'padding:var(--g-gap-4)' }, h(GInlineMessage, { intent: 'error', title: 'Email is already used', description: 'Try signing in instead.' })),
}
export const AllIntentsAndSizes: Story = {
  render: () => () =>
    h('div', { style: 'padding:var(--g-gap-4);display:grid;gap:var(--g-gap-6)' }, sizes.map((s) =>
      h('div', { key: s, style: 'display:grid;gap:var(--g-gap-3)' }, intents.map((i) => h(GInlineMessage, { key: i, intent: i, size: s, title: `${i} message (${s})`, description: 'Extra detail goes here', role: 'none' }))),
    )),
}
export const TitleOnly: Story = {
  render: () => () => h('div', { style: 'padding:var(--g-gap-4);display:grid;gap:var(--g-gap-3)' }, intents.map((i) => h(GInlineMessage, { key: i, intent: i, title: `${i} title only`, role: 'none' }))),
}
