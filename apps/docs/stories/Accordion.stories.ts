import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GAccordion, GAccordionItem, GAvatar, GBadge } from '@grow/vue'
import { h, ref } from 'vue'

const icon = () => h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [h('circle', { cx: 12, cy: 12, r: 8 })])

const meta: Meta = { title: 'Components/Accordion' }
export default meta
type Story = StoryObj

export const Single: Story = {
  render: () => ({
    setup() {
      const open = ref<string | string[] | undefined>('a')
      return () =>
        h('div', { style: 'width:min(100%,520px);padding:var(--g-gap-4)' }, h(GAccordion, { modelValue: open.value, 'onUpdate:modelValue': (v: string | string[] | undefined) => (open.value = v) }, () => [
          h(GAccordionItem, { value: 'a', title: 'What is Grow?' }, () => 'The design system for every CodeStax product.'),
          h(GAccordionItem, { value: 'b', title: 'Which platforms?' }, () => 'Vue and Flutter now, React later.'),
          h(GAccordionItem, { value: 'c', title: 'Where do tokens come from?' }, () => 'They are exported from Figma.'),
        ]))
    },
  }),
}

export const MultipleWithExtras: Story = {
  name: 'Multiple, icon, avatar, badge, disabled',
  render: () => ({
    setup() {
      const open = ref<string[]>(['a', 'b'])
      return () =>
        h('div', { style: 'width:min(100%,520px);padding:var(--g-gap-4)' }, h(GAccordion, { multiple: true, modelValue: open.value, 'onUpdate:modelValue': (v: string | string[] | undefined) => (open.value = v as string[]) }, () => [
          h(GAccordionItem, { value: 'a', title: 'With icon' }, { default: () => 'Content A', icon }),
          h(GAccordionItem, { value: 'b', title: 'With avatar and badge' }, { default: () => 'Content B', avatar: () => h(GAvatar, { size: 'sm' }, () => 'AB'), badge: () => h(GBadge, { size: 's' }, () => 'New') }),
          h(GAccordionItem, { value: 'c', title: 'Disabled', disabled: true }, () => 'Content C'),
        ]))
    },
  }),
}
