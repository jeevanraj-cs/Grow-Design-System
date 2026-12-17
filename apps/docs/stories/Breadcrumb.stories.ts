import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GBreadcrumb } from '@grow/vue'
import { h } from 'vue'

const meta: Meta = { title: 'Components/Breadcrumb' }
export default meta
type Story = StoryObj

const wrap = (...c: ReturnType<typeof h>[]) => h('div', { style: 'padding:var(--g-gap-4);display:grid;gap:var(--g-gap-6)' }, c)

export const Default: Story = {
  render: () => () => wrap(h(GBreadcrumb, { items: [{ label: 'Home', href: '#home' }, { label: 'Billing', href: '#billing' }, { label: 'Invoices' }] })),
}
export const Folded: Story = {
  render: () => () => wrap(h(GBreadcrumb, { maxItems: 4, items: [{ label: 'Home', href: '#' }, { label: 'Workspace', href: '#w' }, { label: 'Projects', href: '#p' }, { label: 'Grow', href: '#g' }, { label: 'Settings', href: '#s' }, { label: 'Members' }] })),
}
export const WithDisabled: Story = {
  render: () => () => wrap(h(GBreadcrumb, { items: [{ label: 'Home', href: '#' }, { label: 'Archived', href: '#a', disabled: true }, { label: 'Report' }] })),
}
