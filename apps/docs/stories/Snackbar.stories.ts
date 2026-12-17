import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GButton, GSnackbar, GSnackbarProvider } from '@grow/vue'
import type { GSnackbarIntent, GSnackbarVariant } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/Snackbar' }
export default meta
type Story = StoryObj

export const Interactive: Story = {
  render: () => ({
    setup() {
      const open = ref(false)
      const undone = ref(0)
      return () =>
        h('div', { style: 'padding:var(--g-gap-4)' }, [
          h(GButton, { onClick: () => (open.value = false, setTimeout(() => (open.value = true), 20)) }, () => 'Show snackbar'),
          h('p', { 'data-testid': 'undone' }, `undone: ${undone.value}`),
          h(GSnackbarProvider, { position: 'bottom-right' }, () => h(GSnackbar, { open: open.value, 'onUpdate:open': (v: boolean) => (open.value = v), intent: 'success', variant: 'loader', title: 'Saved', description: 'Your changes are live', actionLabel: 'Undo', onAction: () => undone.value++ })),
        ])
    },
  }),
}

const intents: GSnackbarIntent[] = ['info', 'success', 'warning', 'error']
const variants: GSnackbarVariant[] = ['toned', 'solid', 'loader', 'side-stroke', 'solid-icon']
export const AllStatic: Story = {
  render: () => () =>
    h('div', { style: 'padding:var(--g-gap-4);display:grid;gap:var(--g-gap-3);justify-items:start' }, h(GSnackbarProvider, { position: 'top-right' }, () =>
      variants.flatMap((v) => intents.map((i) => h(GSnackbar, { key: `${v}-${i}`, open: true, duration: 0, intent: i, variant: v, title: `${v} ${i}`, description: 'Description text', actionLabel: 'Action', secondaryActionLabel: 'Dismiss' }))),
    )),
}
