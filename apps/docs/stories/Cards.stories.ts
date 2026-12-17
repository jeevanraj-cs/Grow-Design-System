import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GBadge, GButton, GCard, GMetricCard } from '@grow/vue'
import { h } from 'vue'

const wrap = 'display:flex;flex-wrap:wrap;gap:var(--g-gap-6);align-items:flex-start;padding:var(--g-gap-4)'
const banner = () => h('div', { style: 'height:140px;background:linear-gradient(135deg,var(--g-background-brand-subtle),var(--g-background-brand-accent))' })
const side = () => h('div', { style: 'min-height:120px;height:100%;background:linear-gradient(135deg,var(--g-background-brand-subtle),var(--g-background-brand-accent))' })
const tags = () => [h(GBadge, { size: 's' }, () => 'Design'), h(GBadge, { size: 's', intent: 'info' }, () => 'Docs')]
const svg = (d: string) => () => h('svg', { viewBox: '0 0 32 32', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [h('path', { d })])

const meta: Meta = { title: 'Components/Cards' }
export default meta
type Story = StoryObj

export const Info: Story = {
  render: () => () =>
    h('div', { style: wrap }, [
      h('div', { style: 'width:300px' }, h(GCard, { title: 'Info card', description: 'Image, tags, title and text.' }, { image: banner, tags, actions: () => h(GButton, { size: '32' }, () => 'Open') })),
      h('div', { style: 'width:300px' }, h(GCard, { title: 'Link card', description: 'The whole card is a link.', href: '#link' }, { tags })),
      h('div', { style: 'width:300px' }, h(GCard, { title: 'Disabled', description: 'Not available.', href: '#x', disabled: true })),
    ]),
}

export const Callout: Story = {
  render: () => () =>
    h('div', { style: wrap + ';flex-direction:column' },
      (['right', 'left'] as const).map((imagePosition) =>
        h('div', { style: 'width:480px' }, h(GCard, { variant: 'callout', imagePosition, title: `Callout, image ${imagePosition}`, description: 'Use for a single call to action.' }, { image: side, actions: () => h(GButton, { size: '32' }, () => 'Get started') })))),
}

export const Metric: Story = {
  render: () => () =>
    h('div', { style: wrap }, [
      h('div', { style: 'width:280px' }, h(GMetricCard, { title: 'Revenue', value: '$48.2k' })),
      h('div', { style: 'width:300px' }, h(GMetricCard, { title: 'Active users', value: '12,480', trend: 'positive', trendValue: '8.2%' }, { icon: svg('M4 24c2-8 6-12 12-12s10 4 12 12M16 12a4 4 0 100-8 4 4 0 000 8') })),
      h('div', { style: 'width:300px' }, h(GMetricCard, { title: 'Churn', value: '2.1%', trend: 'negative', trendValue: '0.4%', trendFilled: false }, { info: () => h('span', { 'aria-hidden': 'true' }, 'ⓘ') })),
      h('div', { style: 'width:340px' }, h(GMetricCard, { title: 'Sessions', value: '9,310', trend: 'positive', trendValue: '2%', trendIcon: false }, { graph: () => h('svg', { width: 64, height: 28, viewBox: '0 0 64 28', fill: 'none', stroke: 'var(--g-icon-success)', 'stroke-width': 2 }, [h('path', { d: 'M2 22l12-6 10 4 14-12 12 6 12-10' })]) })),
    ]),
}
