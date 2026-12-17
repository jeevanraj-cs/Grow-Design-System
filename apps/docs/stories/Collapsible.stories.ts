import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GCollapsible } from '@grow/vue'
import { h, ref } from 'vue'

const repo = (name: string) => h('div', { style: 'padding:var(--g-padding-p-3) var(--g-padding-p-4);border:1px solid var(--g-border-subtle);border-radius:var(--g-radius-md);font-family:monospace' }, name)

const meta: Meta = { title: 'Components/Collapsible' }
export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => ({
    setup() {
      const open = ref(false)
      return () =>
        h('div', { style: 'width:350px;padding:var(--g-gap-4);display:grid;gap:var(--g-gap-8)' }, [
          h(GCollapsible, { open: open.value, 'onUpdate:open': (v: boolean) => (open.value = v), title: '3 starred repositories' }, { preview: () => repo('grow/tokens'), default: () => [repo('grow/vue'), repo('grow/flutter')] }),
          h(GCollapsible, { open: true, title: 'Starts open' }, () => repo('Content')),
          h(GCollapsible, { open: false, title: 'Disabled', disabled: true }, () => repo('Hidden')),
        ])
    },
  }),
}
