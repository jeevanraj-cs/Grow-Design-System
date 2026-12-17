import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GCheckbox, GFormControl, GFormItem, GInput, GRadio, GRadioGroup, GSwitch, GTextarea } from '@grow/vue'
import { h, ref } from 'vue'

const col = 'display:grid;gap:var(--g-gap-6);justify-items:start'
const info = () => h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }, [h('circle', { cx: 8, cy: 8, r: 6 })])

const meta: Meta = { title: 'Components/Form Control' }
export default meta
type Story = StoryObj

export const Field: Story = {
  render: () => ({
    setup() {
      const bio = ref('A very long biography that goes over')
      return () =>
        h('div', { style: col }, [
          h(GFormControl, { label: 'Email', mandatory: true, helper: 'We never share it' }, { default: () => h(GInput, { placeholder: 'you@example.com' }), info }),
          h(GFormControl, { label: 'Nickname', optional: true }, () => h(GInput)),
          h(GFormControl, { label: 'Email', mandatory: true, error: 'Enter a valid email', helper: 'ignored' }, () => h(GInput, { modelValue: 'nope' })),
          h(GFormControl, { label: 'Bio', charLimit: 20, count: bio.value.length, helper: 'Over the limit' }, () =>
            h(GTextarea, { modelValue: bio.value, 'onUpdate:modelValue': (v: string) => (bio.value = v) })),
          ...(['s', 'xl'] as const).map((size) => h(GFormControl, { label: `Size ${size}`, size, helper: 'Helper text', charLimit: 50, count: 3 }, () => h(GInput, { size }))),
          h(GFormControl, { label: 'Disabled', disabled: true, helper: 'Not available' }, () => h(GInput, { disabled: true })),
        ])
    },
  }),
}

export const Items: Story = {
  render: () => () =>
    h('div', { style: col }, [
      h(GFormItem, { title: 'Accept terms', description: 'You agree to the terms of use.' }, () => h(GCheckbox)),
      h(GFormItem, { title: 'Notifications', description: 'Email me weekly' }, () => h(GSwitch, { modelValue: true })),
      h(GFormItem, { title: 'Disabled', description: 'Not available', disabled: true }, () => h(GCheckbox, { disabled: true })),
      h(GRadioGroup, { modelValue: 'a', 'aria-label': 'Plan' }, () => [
        h(GFormItem, { title: 'Free', description: 'For trying it out' }, () => h(GRadio, { value: 'a' })),
        h(GFormItem, { title: 'Pro' }, () => h(GRadio, { value: 'b' })),
      ]),
    ]),
}
