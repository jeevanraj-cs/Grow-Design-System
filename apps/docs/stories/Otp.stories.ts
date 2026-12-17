import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GOtp } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/OTP' }
export default meta
type Story = StoryObj

const make = (props: Record<string, unknown>, start = ''): Story => ({
  render: () => ({
    setup() {
      const v = ref(start)
      return () => h('div', { style: 'padding:var(--g-gap-4);display:grid;gap:var(--g-gap-4)' }, [h(GOtp, { modelValue: v.value, 'onUpdate:modelValue': (x: string) => (v.value = x), ...props }), h('code', { 'data-testid': 'value' }, v.value)])
    },
  }),
})

export const Default: Story = make({ length: 4, label: 'Verification code', description: 'We sent a 4-digit code by SMS' })
export const SixMasked: Story = make({ mask: true, ariaLabel: 'PIN' }, '48')
export const Sizes: Story = {
  render: () => () => h('div', { style: 'padding:var(--g-gap-4);display:grid;gap:var(--g-gap-6)' }, (['s', 'm', 'l', 'xl'] as const).map((s) => h(GOtp, { key: s, size: s, length: 4, ariaLabel: `Size ${s}` }))),
}
export const InvalidAndDisabled: Story = {
  render: () => () => h('div', { style: 'padding:var(--g-gap-4);display:grid;gap:var(--g-gap-6)' }, [h(GOtp, { length: 4, invalid: true, modelValue: '1234', ariaLabel: 'Invalid' }), h(GOtp, { length: 4, disabled: true, ariaLabel: 'Disabled' })]),
}
