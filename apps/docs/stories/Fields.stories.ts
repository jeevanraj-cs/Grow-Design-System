import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GInput, GSearchbar, GTextarea } from '@grow/vue'
import { h, ref } from 'vue'

const sizes = ['s', 'm', 'l', 'xl'] as const
const glyph = () => h('svg', { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }, [h('circle', { cx: 8, cy: 8, r: 5 })])
const col = 'display:grid;gap:var(--g-gap-4);justify-items:start'

const meta: Meta = { title: 'Components/Fields' }
export default meta
type Story = StoryObj

export const InputSizes: Story = {
  name: 'Input / sizes',
  render: () => () => h('div', { style: col }, sizes.map((size) => h(GInput, { size, placeholder: `Size ${size}`, 'aria-label': `Size ${size}` }))),
}

export const InputStates: Story = {
  name: 'Input / states',
  render: () => () =>
    h('div', { style: col }, [
      h(GInput, { placeholder: 'Default', 'aria-label': 'Default' }),
      h(GInput, { modelValue: 'With value', 'aria-label': 'With value' }),
      h(GInput, { invalid: true, modelValue: 'Invalid', 'aria-label': 'Invalid' }),
      h(GInput, { disabled: true, placeholder: 'Disabled', 'aria-label': 'Disabled' }),
      h(GInput, { readonly: true, modelValue: 'Read only', 'aria-label': 'Read only' }),
      h(GInput, { 'aria-label': 'Weight', modelValue: '70' }, { 'icon-left': glyph, units: () => 'kg' }),
    ]),
}

export const TextareaSizes: Story = {
  name: 'Textarea / sizes',
  render: () => () =>
    h('div', { style: col }, [
      ...sizes.map((size) => h(GTextarea, { size, placeholder: `Size ${size}`, 'aria-label': `Size ${size}` })),
      h(GTextarea, { invalid: true, modelValue: 'Invalid', 'aria-label': 'Invalid' }),
      h(GTextarea, { disabled: true, placeholder: 'Disabled', 'aria-label': 'Disabled' }),
    ]),
}

export const SearchbarDemo: Story = {
  name: 'Searchbar',
  render: () => () => {
    const q = ref('grow')
    return h('div', { style: col }, [
      ...sizes.map((size) => h(GSearchbar, { size, placeholder: 'Search', 'aria-label': 'Search', modelValue: size === 'm' ? q.value : '' })),
      h(GSearchbar, { disabled: true, placeholder: 'Disabled', 'aria-label': 'Search disabled' }),
    ])
  },
}
