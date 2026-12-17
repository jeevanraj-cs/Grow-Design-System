import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GSearchbar, GTopNav, GTopNavMenuItem, GTopNavNotification, GTopNavUser } from '@grow/vue'
import type { GTopNavUserDisplay } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/Top Nav' }
export default meta
type Story = StoryObj

const bar = (display: GTopNavUserDisplay, active: boolean, menu: boolean) =>
  h(GTopNav, null, {
    start: () => h('strong', 'Grow'),
    search: () => h(GSearchbar, { placeholder: 'Search', 'aria-label': 'Search' }),
    actions: () => [
      h(GTopNavNotification, { active }),
      h(GTopNavUser, { name: 'Cara Nguyen', detail: 'Designer', initials: 'CN', display }, menu ? { menu: () => [h(GTopNavMenuItem, { label: 'Profile', href: '#me' }), h(GTopNavMenuItem, { label: 'Settings', href: '#settings' }), h(GTopNavMenuItem, { label: 'Sign out' })] } : {}),
    ],
  })

export const Default: Story = { render: () => () => h('div', null, bar('avatar-name', true, true)) }
export const UserDisplays: Story = {
  render: () => ({ setup() { const n = ref(0); return () => h('div', { style: 'display:grid;gap:var(--g-gap-3)' }, (['avatar-name', 'name', 'avatar'] as const).map((d) => bar(d, n.value > 0, d !== 'name'))) } }),
}
