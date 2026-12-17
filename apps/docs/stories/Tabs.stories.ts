import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GCountBadge, GTab, GTabs, GTabsList, GTabsPanel } from '@grow/vue'
import { h, ref } from 'vue'

const icon = () => h('svg', { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }, [h('circle', { cx: 8, cy: 8, r: 5 })])
const col = 'display:grid;gap:var(--g-gap-8);padding:var(--g-gap-4)'

const demo = (props: Record<string, unknown>, withExtras = true) => ({
  setup() {
    const v = ref('overview')
    return () =>
      h(GTabs, { modelValue: v.value, 'onUpdate:modelValue': (n: string) => (v.value = n), ...props }, () => [
        h(GTabsList, { 'aria-label': 'Sections' }, () => [
          h(GTab, { value: 'overview' }, { default: () => 'Overview', ...(withExtras ? { icon } : {}) }),
          h(GTab, { value: 'activity' }, { default: () => 'Activity', ...(withExtras ? { icon, badge: () => h(GCountBadge, { size: 's' }, () => '3') } : {}) }),
          h(GTab, { value: 'settings' }, { default: () => 'Settings', ...(withExtras ? { icon } : {}) }),
          h(GTab, { value: 'billing', disabled: true }, () => 'Billing'),
        ]),
        h(GTabsPanel, { value: 'overview' }, () => 'Overview panel'),
        h(GTabsPanel, { value: 'activity' }, () => 'Activity panel'),
        h(GTabsPanel, { value: 'settings' }, () => 'Settings panel'),
      ])
  },
})

const meta: Meta = { title: 'Components/Tabs' }
export default meta
type Story = StoryObj

export const Filled: Story = { render: () => ({ setup: () => () => h('div', { style: col }, (['s', 'm', 'l', 'xl'] as const).map((size) => h(demo({ size })))) }) }
export const Rounded: Story = { render: () => ({ setup: () => () => h('div', { style: col }, [h(demo({ shape: 'rounded' })), h(demo({ shape: 'rounded', size: 'xl' }, false))]) }) }
export const Stroked: Story = { render: () => ({ setup: () => () => h('div', { style: col }, (['s', 'm', 'xl'] as const).map((size) => h(demo({ variant: 'stroked', size })))) }) }
