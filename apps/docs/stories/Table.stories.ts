import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { GBadge, GIconButton, GTable } from '@grow/vue'
import type { GTableSort } from '@grow/vue'
import { h, ref } from 'vue'

const meta: Meta = { title: 'Components/Table' }
export default meta
type Story = StoryObj

const people = [
  { id: 'p1', name: 'Cara Nguyen', role: 'Designer', status: 'Active', age: 31 },
  { id: 'p2', name: 'Abe Fischer', role: 'Engineer', status: 'Invited', age: 45 },
  { id: 'p3', name: 'Bo Lindqvist', role: 'Product', status: 'Active', age: 22 },
  { id: 'p4', name: 'Dee Okafor', role: 'Engineer', status: 'Paused', age: 38 },
]
const columns = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'role', header: 'Role', sortable: true },
  { key: 'status', header: 'Status' },
  { key: 'age', header: 'Age', sortable: true, align: 'end' as const },
  { key: 'actions', header: 'Actions', hideHeader: true, align: 'end' as const },
]

export const Interactive: Story = {
  render: () => ({
    setup() {
      const selection = ref<string[]>(['p2'])
      const sorting = ref<GTableSort | null>(null)
      return () =>
        h('div', { style: 'padding:var(--g-gap-4)' }, [
          h('p', { 'data-testid': 'sel' }, `selected: ${selection.value.join(',')}`),
          h(GTable, {
            data: people, columns, rowId: 'id', selectable: true, label: 'People',
            selection: selection.value, 'onUpdate:selection': (v: string[]) => (selection.value = v),
            sorting: sorting.value, 'onUpdate:sorting': (v: GTableSort | null) => (sorting.value = v),
          }, {
            'cell-status': ({ value }: { value: string }) => h(GBadge, { intent: value === 'Active' ? 'success' : value === 'Paused' ? 'warning' : 'info', size: 's' }, () => value),
            'cell-actions': ({ row }: { row: { name: string } }) => h(GIconButton, { variant: 'ghost', intent: 'neutral', size: '32', ariaLabel: `Edit ${row.name}` }, () => h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, h('path', { d: 'M3 13l1-3 7-7 2 2-7 7-3 1Z' }))),
          }),
        ])
    },
  }),
}

export const PlainAndClickable: Story = {
  render: () => () => h('div', { style: 'padding:var(--g-gap-4)' }, h(GTable, { data: people, columns: columns.slice(0, 4), rowId: 'id', stroked: false, clickable: true, label: 'People' })),
}
