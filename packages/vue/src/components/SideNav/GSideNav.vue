<script setup lang="ts">
import { provide, toRef } from 'vue'
import { sideNavKey } from './context'
import type { GSideNavVariant } from './context'

withDefaults(
  defineProps<{
    /** `curve` rounded blocks, `sharp` square blocks with an edge bar, `tree` a plain list with a guide line under sub-menus. */
    variant?: GSideNavVariant
    /** Name of the navigation landmark. */
    label?: string
    /** Show the collapse button. */
    collapsible?: boolean
    collapseLabel?: string
    expandLabel?: string
  }>(),
  { variant: 'curve', label: 'Main', collapsible: true, collapseLabel: 'Collapse sidebar', expandLabel: 'Expand sidebar' },
)
/** Icon-only rail. */
const collapsed = defineModel<boolean>('collapsed', { default: false })
provide(sideNavKey, { collapsed: toRef(collapsed), setCollapsed: (v: boolean) => (collapsed.value = v) })
</script>

<template>
  <nav :class="['g-side-nav', `g-side-nav--${variant}`, { 'g-side-nav--collapsed': collapsed }]" :aria-label="label">
    <div v-if="$slots.header" class="g-side-nav__header"><slot name="header" /></div>
    <ul class="g-side-nav__list"><slot /></ul>
    <div v-if="collapsible || $slots.footer" class="g-side-nav__footer">
      <slot name="footer" />
      <button
        v-if="collapsible"
        type="button"
        class="g-side-nav__toggle"
        :aria-label="collapsed ? expandLabel : collapseLabel"
        :aria-expanded="!collapsed"
        @click="collapsed = !collapsed"
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="14" height="12" rx="2" /><path d="M8 4v12" /><path :d="collapsed ? 'm11.5 8.5 1.5 1.5-1.5 1.5' : 'm13 8.5-1.5 1.5 1.5 1.5'" />
        </svg>
      </button>
    </div>
  </nav>
</template>
