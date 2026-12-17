import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GFormControl, GInput, GTooltip } from '@grow/vue'
import { h } from 'vue'

const trig = (label: string) => () => h('button', { type: 'button', style: 'padding:8px 12px' }, label)
const info = () =>
  h(GTooltip, { title: 'Why we ask', description: 'Used only to send your receipt.', side: 'right' }, () =>
    h('button', { type: 'button', 'aria-label': 'More about email', style: 'all:unset;display:inline-flex;cursor:help' }, [
      h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }, [h('circle', { cx: 8, cy: 8, r: 6 })]),
    ]))

const meta: Meta = { title: 'Components/Tooltip' }
export default meta
type Story = StoryObj

export const Open: Story = {
  name: 'Sides and alignment (all open)',
  render: () => () =>
    h('div', { style: 'display:grid;grid-template-columns:repeat(3,max-content);gap:80px 120px;padding:80px 140px' },
      (['top', 'bottom', 'left', 'right'] as const).flatMap((side) =>
        (['start', 'center', 'end'] as const).slice(0, side === 'top' || side === 'bottom' ? 3 : 1).map((align) =>
          h(GTooltip, { open: true, side, align, title: `${side} / ${align}`, description: side === 'top' ? 'Description text' : undefined }, trig(`${side} ${align}`))))),
}

export const Hover: Story = {
  render: () => () => h('div', { style: 'padding:80px;display:flex;gap:24px' }, [
    h(GTooltip, { title: 'Hover or focus me', description: 'Esc closes it.' }, trig('Hover me')),
    h(GTooltip, { title: 'Never opens', disabled: true }, trig('Disabled')),
  ]),
}

export const InFormControl: Story = {
  name: 'Info icon in a Form Control',
  render: () => () => h('div', { style: 'padding:40px' }, h(GFormControl, { label: 'Email', mandatory: true }, { default: () => h(GInput), info })),
}
