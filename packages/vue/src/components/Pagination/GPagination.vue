<script setup lang="ts">
import { computed, ref, useSlots, watch } from 'vue'
import { PaginationEllipsis, PaginationList, PaginationListItem, PaginationNext, PaginationPrev, PaginationRoot } from 'reka-ui'
import GButton from '../Button/GButton.vue'
import GIconButton from '../IconButton/GIconButton.vue'
import GInput from '../Input/GInput.vue'

export type GPaginationVariant = 'numbers' | 'entry' | 'load-more'

const props = withDefaults(
  defineProps<{
    /** Number of items in all pages. */
    total: number
    pageSize?: number
    variant?: GPaginationVariant
    /** How many page numbers show on each side of the current one. */
    siblingCount?: number
    disabled?: boolean
    /** Builds the text on the left. Default: `1–10 of 240`. */
    formatSummary?: (range: { from: number; to: number; total: number }) => string
    prevLabel?: string
    nextLabel?: string
    ellipsisLabel?: string
    pageLabel?: (page: number) => string
    /** Text before the page box in the `entry` variant, after it comes `ofLabel`. */
    entryLabel?: string
    ofLabel?: (pages: number) => string
    loadMoreLabel?: string
    /** Hide the text on the left. */
    hideSummary?: boolean
  }>(),
  {
    pageSize: 10, variant: 'numbers', siblingCount: 1, disabled: false, formatSummary: undefined,
    prevLabel: 'Previous page', nextLabel: 'Next page', ellipsisLabel: 'More pages', pageLabel: (p: number) => `Page ${p}`,
    entryLabel: 'Page', ofLabel: (n: number) => `of ${n}`, loadMoreLabel: 'Load more', hideSummary: false,
  },
)
const page = defineModel<number>('page', { default: 1 })
const emit = defineEmits<{ loadMore: [] }>()
const slots = useSlots()

const pageCount = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))
const range = computed(() => {
  const loadMore = props.variant === 'load-more'
  const from = props.total === 0 ? 0 : loadMore ? 1 : (page.value - 1) * props.pageSize + 1
  const to = Math.min(props.total, page.value * props.pageSize)
  return { from, to, total: props.total }
})
const summary = computed(() => {
  if (props.formatSummary) return props.formatSummary(range.value)
  return props.variant === 'load-more' ? `Showing ${range.value.to} of ${range.value.total}` : `${range.value.from}–${range.value.to} of ${range.value.total}`
})

const entry = ref(String(page.value))
watch(page, (p) => (entry.value = String(p)))
function commitEntry() {
  const n = Math.round(Number(entry.value))
  if (Number.isFinite(n)) page.value = Math.min(pageCount.value, Math.max(1, n))
  entry.value = String(page.value)
}
function loadMore() {
  emit('loadMore')
  if (page.value < pageCount.value) page.value += 1
}
</script>

<template>
  <PaginationRoot
    v-model:page="page"
    :total="total"
    :items-per-page="pageSize"
    :sibling-count="siblingCount"
    :disabled="disabled"
    show-edges
    :class="['g-pagination', `g-pagination--${variant}`]"
  >
    <p v-if="!hideSummary" class="g-pagination__section g-pagination__summary" aria-live="polite">{{ summary }}</p>
    <div v-if="slots['page-size']" class="g-pagination__section"><slot name="page-size" /></div>

    <div v-if="variant === 'load-more'" class="g-pagination__section">
      <GButton variant="outlined" intent="neutral" size="36" :disabled="disabled || page >= pageCount" @click="loadMore">{{ loadMoreLabel }}</GButton>
    </div>

    <div v-else class="g-pagination__section">
      <div class="g-pagination__pages">
        <PaginationPrev as-child>
          <GIconButton variant="outlined" intent="neutral" size="32" :ariaLabel="prevLabel">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 4-4 4 4 4" /></svg>
          </GIconButton>
        </PaginationPrev>

        <PaginationList v-if="variant === 'numbers'" v-slot="{ items }" class="g-pagination__numbers">
          <template v-for="(item, i) in items" :key="i">
            <li v-if="item.type === 'page'">
              <PaginationListItem :value="item.value" as-child>
                <GButton class="g-pagination__number" size="32" :variant="item.value === page ? 'toned' : 'ghost'" :intent="item.value === page ? 'brand' : 'neutral'" :aria-label="pageLabel(item.value)">{{ item.value }}</GButton>
              </PaginationListItem>
            </li>
            <li v-else>
              <PaginationEllipsis class="g-pagination__ellipsis"><span aria-hidden="true">…</span><span class="g-visually-hidden">{{ ellipsisLabel }}</span></PaginationEllipsis>
            </li>
          </template>
        </PaginationList>

        <form v-else class="g-pagination__entry" @submit.prevent="commitEntry">
          <label :for="'g-pagination-entry'">{{ entryLabel }}</label>
          <GInput id="g-pagination-entry" v-model="entry" size="s" class="g-pagination__entry-input" inputmode="numeric" :disabled="disabled" @blur="commitEntry" />
          <span>{{ ofLabel(pageCount) }}</span>
        </form>

        <PaginationNext as-child>
          <GIconButton variant="outlined" intent="neutral" size="32" :ariaLabel="nextLabel">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 4 4 4-4 4" /></svg>
          </GIconButton>
        </PaginationNext>
      </div>
    </div>
  </PaginationRoot>
</template>
