import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GCheckbox, GRadio, GRadioGroup, GSwitch } from '@grow/vue'
import { h, ref } from 'vue'

const row = 'display:flex;gap:var(--g-gap-4);align-items:center'
const col = 'display:grid;gap:var(--g-gap-4);justify-items:start'

const meta: Meta = { title: 'Components/Selection controls' }
export default meta
type Story = StoryObj

export const Checkbox: Story = {
  render: () => () =>
    h('div', { style: col }, (['24', '20'] as const).map((size) =>
      h('div', { style: row }, [
        h(GCheckbox, { size, modelValue: false, 'aria-label': `Unchecked ${size}` }),
        h(GCheckbox, { size, modelValue: true, 'aria-label': `Checked ${size}` }),
        h(GCheckbox, { size, modelValue: 'indeterminate', 'aria-label': `Indeterminate ${size}` }),
        h(GCheckbox, { size, modelValue: false, invalid: true, 'aria-label': `Invalid ${size}` }),
        h(GCheckbox, { size, modelValue: false, disabled: true, 'aria-label': `Disabled ${size}` }),
        h(GCheckbox, { size, modelValue: true, disabled: true, 'aria-label': `Checked disabled ${size}` }),
      ]),
    )),
}

export const Radio: Story = {
  render: () => ({
    setup() {
      const v = ref('b')
      return () =>
        h('div', { style: row }, [
          h(GRadioGroup, { modelValue: v.value, 'onUpdate:modelValue': (n: string) => (v.value = n), 'aria-label': 'Plan' }, () => [
            h(GRadio, { value: 'a', 'aria-label': 'Free' }),
            h(GRadio, { value: 'b', 'aria-label': 'Pro' }),
            h(GRadio, { value: 'c', disabled: true, 'aria-label': 'Disabled' }),
          ]),
          h(GRadioGroup, { modelValue: 'a', size: '20', orientation: 'horizontal', 'aria-label': 'Small' }, () => [
            h(GRadio, { value: 'a', 'aria-label': 'One' }),
            h(GRadio, { value: 'b', 'aria-label': 'Two' }),
          ]),
        ])
    },
  }),
}

export const Switch: Story = {
  render: () => () =>
    h('div', { style: col }, (['24', '20'] as const).map((size) =>
      h('div', { style: row }, [
        h(GSwitch, { size, modelValue: false, 'aria-label': `Off ${size}` }),
        h(GSwitch, { size, modelValue: true, 'aria-label': `On ${size}` }),
        h(GSwitch, { size, modelValue: false, disabled: true, 'aria-label': `Disabled off ${size}` }),
        h(GSwitch, { size, modelValue: true, disabled: true, 'aria-label': `Disabled on ${size}` }),
      ]),
    )),
}
