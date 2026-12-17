import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GStepper, GStepperItem } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/Stepper' }
export default meta
type Story = StoryObj

const icon = () => h('svg', { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }, [h('circle', { cx: 8, cy: 8, r: 4 })])
const make = (props: Record<string, unknown>, withIcon = false): Story => ({
  render: () => ({
    setup() {
      const step = ref(2)
      return () =>
        h('div', { style: 'padding:var(--g-gap-4);max-width:720px' }, [
          h(GStepper, { modelValue: step.value, 'onUpdate:modelValue': (v: number) => (step.value = v), ...props }, () =>
            ['Account', 'Company', 'Billing', 'Done'].map((t, i) => h(GStepperItem, { step: i + 1, title: t, description: i === 0 ? 'Your details' : undefined }, withIcon ? { icon } : undefined)),
          ),
        ])
    },
  }),
})

export const Numbers: Story = make({})
export const Squared: Story = make({ shape: 'squared' })
export const Icons: Story = make({ indicator: 'icon' }, true)
export const Dots: Story = make({ indicator: 'dot' })
