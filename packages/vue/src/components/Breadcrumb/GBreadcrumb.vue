<script setup lang="ts">
import { computed } from 'vue'
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuPortal, DropdownMenuRoot, DropdownMenuTrigger } from 'reka-ui'

export interface GBreadcrumbItem {
  label: string
  /** Link target. Without it the item is plain text (use the `item` slot for router links). */
  href?: string
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    items: GBreadcrumbItem[]
    /** Most items shown at once. Longer trails keep the first and the last ones and fold the rest into a "..." menu. */
    maxItems?: number
    /** Name of the navigation landmark. */
    label?: string
    /** Name of the "..." button. */
    moreLabel?: string
  }>(),
  { maxItems: 4, label: 'Breadcrumb', moreLabel: 'Show hidden pages' },
)

type Part = { kind: 'item'; item: GBreadcrumbItem; current: boolean; key: string } | { kind: 'more'; hidden: GBreadcrumbItem[]; key: string }

const parts = computed<Part[]>(() => {
  const all = props.items
  const last = all.length - 1
  const mk = (i: number): Part => ({ kind: 'item', item: all[i], current: i === last, key: `i${i}` })
  if (all.length <= Math.max(props.maxItems, 3)) return all.map((_, i) => mk(i))
  const tail = Math.max(props.maxItems, 3) - 2 // items kept after the "..."
  const hidden = all.slice(1, all.length - tail)
  return [mk(0), { kind: 'more', hidden, key: 'more' }, ...all.slice(all.length - tail).map((_, k) => mk(all.length - tail + k))]
})
</script>

<template>
  <nav class="g-breadcrumb" :aria-label="label">
    <ol class="g-breadcrumb__list">
      <li v-for="(p, n) in parts" :key="p.key" class="g-breadcrumb__item">
        <template v-if="p.kind === 'item'">
          <slot name="item" :item="p.item" :current="p.current">
            <span v-if="p.current" class="g-breadcrumb__current" aria-current="page">{{ p.item.label }}</span>
            <a v-else class="g-breadcrumb__link" :href="p.item.disabled ? undefined : p.item.href" :aria-disabled="p.item.disabled ? 'true' : undefined">{{ p.item.label }}</a>
          </slot>
        </template>
        <DropdownMenuRoot v-else>
          <DropdownMenuTrigger class="g-breadcrumb__ellipsis" :aria-label="moreLabel">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="3" cy="8" r="1.3" /><circle cx="8" cy="8" r="1.3" /><circle cx="13" cy="8" r="1.3" /></svg>
          </DropdownMenuTrigger>
          <DropdownMenuPortal>
            <DropdownMenuContent class="g-breadcrumb__menu" align="start" :side-offset="4">
              <DropdownMenuItem v-for="(h, k) in p.hidden" :key="k" as-child :disabled="h.disabled">
                <a class="g-breadcrumb__menu-item" :href="h.href">{{ h.label }}</a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenuPortal>
        </DropdownMenuRoot>
        <span v-if="n < parts.length - 1" class="g-breadcrumb__separator" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 3.5 4.5 4.5L6 12.5" /></svg>
        </span>
      </li>
    </ol>
  </nav>
</template>
