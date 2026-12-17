import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GSideNav, GSideNavHeading, GSideNavItem, GSideNavSeparator, GSideNavSubItem } from '@grow/vue'
import type { GSideNavVariant } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/Side Nav' }
export default meta
type Story = StoryObj

const icon = (d: string) => () => h('svg', { viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, h('path', { d }))
const home = 'M3 9.5 10 3l7 6.5V17H12v-5H8v5H3V9.5Z'
const card = 'M3 6h14v9H3zM3 9h14'
const cog = 'M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm0-9.5v2m0 10v2M3 10h2m10 0h2'

const nav = (variant: GSideNavVariant, collapsed: { value: boolean }) =>
  h(GSideNav, { variant, label: `${variant} menu`, collapsed: collapsed.value, 'onUpdate:collapsed': (v: boolean) => (collapsed.value = v) }, () => [
    h(GSideNavHeading, { label: 'Workspace' }),
    h(GSideNavItem, { label: 'Home', href: '#home', selected: true, shortcut: 'G H' }, { icon: icon(home) }),
    h(GSideNavItem, { label: 'Billing', href: '#billing', tag: 'New' }, { icon: icon(card) }),
    h(GSideNavItem, { label: 'Archive', href: '#archive', disabled: true }, { icon: icon(card) }),
    h(GSideNavSeparator),
    h(GSideNavHeading, { label: 'Account', block: true }),
    h(GSideNavItem, { label: 'Settings', selected: true }, { icon: icon(cog), default: () => [h(GSideNavSubItem, { label: 'Profile', href: '#profile', selected: true }), h(GSideNavSubItem, { label: 'Team', href: '#team' })] }),
  ])

export const Interactive: Story = {
  render: () => ({
    setup() {
      const collapsed = ref(false)
      return () => h('div', { style: 'height:560px;display:flex' }, [nav('curve', collapsed), h('p', { style: 'padding:var(--g-gap-4)', 'data-testid': 'state' }, `collapsed: ${collapsed.value}`)])
    },
  }),
}
export const Looks: Story = {
  render: () => ({
    setup() {
      const c = ref(false)
      return () => h('div', { style: 'height:560px;display:flex;gap:var(--g-gap-4)' }, (['curve', 'sharp', 'tree'] as const).map((v) => nav(v, c)))
    },
  }),
}
