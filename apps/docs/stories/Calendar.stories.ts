import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GButton, GCalendar } from '@grow/vue'
import type { GDateRange } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/Calendar' }
export default meta
type Story = StoryObj
const frame = (...kids: unknown[]) => h('div', { style: 'padding:var(--g-gap-4);display:flex;gap:var(--g-gap-8);flex-wrap:wrap;align-items:flex-start' }, kids as never)

export const Single: Story = {
  render: () => ({
    setup() {
      const v = ref<string | GDateRange | undefined>('2026-12-15')
      return () => frame(h(GCalendar, { modelValue: v.value, 'onUpdate:modelValue': (x: string | GDateRange | undefined) => (v.value = x), min: '2026-12-03', isDateDisabled: (d: string) => d === '2026-12-24' }))
    },
  }),
}

export const RangeWithPresetsAndActions: Story = {
  name: 'Range, presets, actions',
  render: () => ({
    setup() {
      const v = ref<string | GDateRange | undefined>({ start: '2026-12-08', end: '2026-12-12' })
      return () =>
        frame(h(GCalendar, { range: true, showActions: true, modelValue: v.value, 'onUpdate:modelValue': (x: string | GDateRange | undefined) => (v.value = x) }, {
          presets: () => [
            h(GButton, { size: '28', variant: 'outlined', intent: 'neutral', onClick: () => (v.value = { start: '2026-12-09', end: '2026-12-15' }) }, () => 'Last 7 days'),
            h(GButton, { size: '28', variant: 'outlined', intent: 'neutral', onClick: () => (v.value = { start: '2026-12-01', end: '2026-12-31' }) }, () => 'This month'),
          ],
        }))
    },
  }),
}
