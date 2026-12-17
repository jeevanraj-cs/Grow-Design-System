<script setup lang="ts" generic="T extends Record<string, any>">
import { computed } from 'vue'
import {
  createSortedRowModel,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
  useTable,
} from '@tanstack/vue-table'
import GCheckbox from '../Checkbox/GCheckbox.vue'

export interface GTableColumn<R> {
  /** Property of the row to show. Also the name of the `cell-<key>` and `header-<key>` slots. */
  key: Extract<keyof R, string> | (string & {})
  header: string
  sortable?: boolean
  align?: 'start' | 'end'
  /** Header only; hides the title but keeps it for screen readers (the Figma "Blank" header, for an actions column). */
  hideHeader?: boolean
}
export interface GTableSort {
  key: string
  desc: boolean
}

const props = withDefaults(
  defineProps<{
    data: T[]
    columns: GTableColumn<T>[]
    /** Property of the row, or a function, that gives each row a stable id. Default: the position in `data`. */
    rowId?: Extract<keyof T, string> | ((row: T, index: number) => string)
    selectable?: boolean
    /** Lines between rows. */
    stroked?: boolean
    /** Rows can be focused and pressed (emits `rowClick`). */
    clickable?: boolean
    /** Name of the table for screen readers. */
    label?: string
    selectAllLabel?: string
    selectRowLabel?: (index: number) => string
    sortLabel?: (header: string) => string
  }>(),
  {
    rowId: undefined, selectable: false, stroked: true, clickable: false, label: undefined, selectAllLabel: 'Select all rows',
    selectRowLabel: (i: number) => `Select row ${i}`, sortLabel: (h: string) => `Sort by ${h}`,
  },
)
/** Ids of the selected rows. */
const selection = defineModel<string[]>('selection', { default: () => [] })
/** One column at a time: ascending, then descending, then none. */
const sorting = defineModel<GTableSort | null>('sorting', { default: null })
const emit = defineEmits<{ rowClick: [row: T, index: number] }>()

const features = tableFeatures({
  rowSortingFeature,
  rowSelectionFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
})
const cols = computed(() => props.columns.map((c) => ({ id: c.key, accessorKey: c.key, header: c.header, enableSorting: !!c.sortable })))
const getRowId = (row: T, index: number) =>
  typeof props.rowId === 'function' ? props.rowId(row, index) : props.rowId ? String(row[props.rowId]) : String(index)

const state = computed(() => ({
  sorting: sorting.value ? [{ id: sorting.value.key, desc: sorting.value.desc }] : [],
  rowSelection: Object.fromEntries(selection.value.map((id) => [id, true])),
}))
const table = useTable({
  features,
  columns: cols,
  data: computed(() => props.data),
  getRowId,
  enableMultiSort: false,
  sortDescFirst: false,
  state,
  onSortingChange: (u: any) => {
    const next: { id: string; desc: boolean }[] = typeof u === 'function' ? u(state.value.sorting) : u
    sorting.value = next[0] ? { key: next[0].id, desc: next[0].desc } : null
  },
  onRowSelectionChange: (u: any) => {
    const next: Record<string, boolean> = typeof u === 'function' ? u(state.value.rowSelection) : u
    selection.value = Object.keys(next).filter((k) => next[k])
  },
} as any)

const allState = computed<boolean | 'indeterminate'>(() => (table.getIsAllRowsSelected() ? true : table.getIsSomeRowsSelected() ? 'indeterminate' : false))
const ariaSort = (key: string) => (sorting.value?.key !== key ? 'none' : sorting.value.desc ? 'descending' : 'ascending')
const rows = computed(() => table.getRowModel().rows)
const sortIcon = (key: string) => (sorting.value?.key !== key ? 'M5 9l3-3 3 3M5 7l3 3 3-3' : sorting.value.desc ? 'M4.5 6.5 8 10l3.5-3.5' : 'M4.5 9.5 8 6l3.5 3.5')
function toggleSort(key: string) {
  table.getColumn(key)?.toggleSorting(undefined, false)
}
function onRowKey(e: KeyboardEvent, row: T, i: number) {
  if (e.target !== e.currentTarget) return
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    emit('rowClick', row, i)
  }
}
</script>

<template>
  <div class="g-table-wrap">
    <table :class="['g-table', { 'g-table--stroked': stroked }]" :aria-label="label">
      <thead>
        <tr>
          <th v-if="selectable" class="g-table__th g-table__th--select" scope="col">
            <GCheckbox size="20" :model-value="allState" :aria-label="selectAllLabel" @update:model-value="table.toggleAllRowsSelected(allState !== true)" />
          </th>
          <th
            v-for="c in columns"
            :key="c.key"
            scope="col"
            :class="['g-table__th', { 'g-table__th--end': c.align === 'end' }]"
            :aria-sort="c.sortable ? ariaSort(c.key) : undefined"
          >
            <slot :name="`header-${c.key}`" :column="c">
              <button v-if="c.sortable" type="button" class="g-table__sort" :aria-label="sortLabel(c.header)" @click="toggleSort(c.key)">
                <span :class="{ 'g-visually-hidden': c.hideHeader }">{{ c.header }}</span>
                <span class="g-table__sort-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path :d="sortIcon(c.key)" /></svg>
                </span>
              </button>
              <span v-else :class="{ 'g-visually-hidden': c.hideHeader }">{{ c.header }}</span>
            </slot>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(r, i) in rows"
          :key="r.id"
          class="g-table__row"
          :data-selected="r.getIsSelected() ? '' : undefined"
          :data-clickable="clickable ? '' : undefined"
          :tabindex="clickable ? 0 : undefined"
          :aria-selected="selectable ? r.getIsSelected() : undefined"
          @click="clickable && emit('rowClick', r.original as T, i)"
          @keydown="clickable && onRowKey($event, r.original as T, i)"
        >
          <td v-if="selectable" class="g-table__td g-table__td--select" @click.stop>
            <GCheckbox size="20" :model-value="r.getIsSelected()" :aria-label="selectRowLabel(i + 1)" @update:model-value="r.toggleSelected(!r.getIsSelected())" />
          </td>
          <td v-for="c in columns" :key="c.key" :class="['g-table__td', { 'g-table__td--end': c.align === 'end' }]">
            <div class="g-table__cell">
              <slot :name="`cell-${c.key}`" :row="r.original as T" :value="(r.original as any)[c.key]" :index="i">{{ (r.original as any)[c.key] }}</slot>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
