import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GFileUpload } from '@grow/vue'
import type { GFileRejection, GUploadFile } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/File Upload' }
export default meta
type Story = StoryObj

export const Interactive: Story = {
  render: () => ({
    setup() {
      const files = ref<GUploadFile[]>([{ id: 'a', name: 'brand-guidelines.pdf', size: 2_400_000 }])
      let n = 0
      return () =>
        h('div', { style: 'padding:var(--g-gap-4)' }, h(GFileUpload, {
          files: files.value,
          accept: '.pdf,image/*',
          maxSize: 1_000_000,
          description: 'PDF or image, up to 1 MB',
          onSelect: (list: File[]) => (files.value = [...files.value, ...list.map((f) => ({ id: `n${n++}`, name: f.name, size: f.size }))]),
          onReject: (r: GFileRejection[]) => (files.value = [...files.value, ...r.map((x) => ({ id: `n${n++}`, name: x.file.name, status: 'error' as const, message: x.reason === 'size' ? 'File is too large' : 'File type not allowed' }))]),
          onRemove: (id: string) => (files.value = files.value.filter((f) => f.id !== id)),
        }))
    },
  }),
}

export const StatesAndDisabled: Story = {
  render: () => () =>
    h('div', { style: 'padding:var(--g-gap-4);display:grid;gap:var(--g-gap-8)' }, [
      h(GFileUpload, { description: 'PDF, PNG up to 10 MB', files: [{ id: '1', name: 'brand-guidelines.pdf', size: 2048 }, { id: '2', name: 'huge-video.mov', status: 'error', message: 'File is too large' }] }),
      h(GFileUpload, { disabled: true, title: 'Uploads are off', description: 'Ask an admin' }),
    ]),
}
