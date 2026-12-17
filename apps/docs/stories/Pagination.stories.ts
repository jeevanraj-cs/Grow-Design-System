import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GPagination } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/Pagination' }
export default meta
type Story = StoryObj
const make = (variant: 'numbers' | 'entry' | 'load-more', start = 5): Story => ({
  render: () => ({
    setup() {
      const page = ref(start)
      return () => h('div', { style: 'padding:var(--g-gap-4);max-width:760px' }, h(GPagination, { page: page.value, 'onUpdate:page': (p: number) => (page.value = p), total: 240, variant }))
    },
  }),
})

export const PageNumbers: Story = make('numbers')
export const PageEntry: Story = make('entry', 3)
export const LoadMore: Story = make('load-more', 1)
