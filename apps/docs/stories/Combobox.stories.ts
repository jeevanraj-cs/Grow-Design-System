import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GBadge, GCombobox, GFormControl } from '@grow/vue'
import { h, ref } from 'vue'

const teams = [
  { value: 'design', label: 'Design', description: 'Product and brand' },
  { value: 'eng', label: 'Engineering' },
  { value: 'mkt', label: 'Marketing' },
  { value: 'ops', label: 'Operations', disabled: true },
]
const grouped = [
  { value: 'in', label: 'India', group: 'Asia' },
  { value: 'jp', label: 'Japan', group: 'Asia' },
  { value: 'de', label: 'Germany', group: 'Europe' },
  { value: 'fr', label: 'France', group: 'Europe' },
]

const meta: Meta = { title: 'Components/Combobox' }
export default meta
type Story = StoryObj
const frame = (...kids: unknown[]) => h('div', { style: 'padding:var(--g-gap-4);display:grid;gap:var(--g-gap-8);min-height:420px;align-content:start' }, kids as never)

export const Single: Story = {
  render: () => ({
    setup() {
      const v = ref<string | string[] | undefined>('eng')
      return () => frame(h(GFormControl, { label: 'Team' }, () => h(GCombobox, { options: teams, modelValue: v.value, 'onUpdate:modelValue': (x: string | string[] | undefined) => (v.value = x), placeholder: 'Pick a team' })))
    },
  }),
}

export const MultipleGroupedWithBadge: Story = {
  name: 'Multiple, groups, leading and trailing',
  render: () => ({
    setup() {
      const v = ref<string[]>(['in'])
      return () =>
        frame(h(GFormControl, { label: 'Countries' }, () => h(GCombobox, { multiple: true, options: grouped, modelValue: v.value, 'onUpdate:modelValue': (x: string | string[] | undefined) => (v.value = x as string[]), placeholder: 'Pick countries' }, {
          'option-trailing': ({ option }: { option: { value: string } }) => (option.value === 'in' ? h(GBadge, { size: 's' }, () => 'New') : null),
        })))
    },
  }),
}

export const InvalidAndDisabled: Story = {
  render: () => ({
    render: () => frame(h(GCombobox, { options: teams, invalid: true, placeholder: 'Invalid', 'aria-label': 'Invalid' }), h(GCombobox, { options: teams, disabled: true, placeholder: 'Disabled', 'aria-label': 'Disabled' })),
  }),
}
