import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GButton, GDialog, GFormControl, GInput } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/Dialog' }
export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => ({
    setup() {
      const open = ref(false)
      return () =>
        h('div', { style: 'padding:var(--g-gap-8)' }, h(GDialog, { open: open.value, 'onUpdate:open': (v: boolean) => (open.value = v), title: 'Invite teammates', description: 'They will get an email with a link.' }, {
          trigger: () => h(GButton, null, () => 'Open dialog'),
          default: () => h(GFormControl, { label: 'Email', mandatory: true }, () => h(GInput, { placeholder: 'name@company.com' })),
          footer: ({ close }: { close: () => void }) => [h(GButton, { variant: 'outlined', intent: 'neutral', onClick: close }, () => 'Cancel'), h(GButton, { onClick: close }, () => 'Send invite')],
        }))
    },
  }),
}

export const OpenTall: Story = {
  name: 'Open, scrolling body',
  render: () => () =>
    h(GDialog, { open: true, title: 'Terms of use' }, {
      default: () => Array.from({ length: 24 }, (_, i) => h('p', { style: 'margin:0' }, `Paragraph ${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`)),
      footer: () => h(GButton, null, () => 'Accept'),
    }),
}
