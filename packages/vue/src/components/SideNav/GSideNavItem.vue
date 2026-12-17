<script setup lang="ts">
import { computed, inject, useSlots } from 'vue'
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from 'reka-ui'
import GBadge from '../Badge/GBadge.vue'
import GTooltip from '../Tooltip/GTooltip.vue'
import { sideNavKey } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    label: string
    href?: string
    /** The page you are on (`aria-current="page"`). For an item with a sub-menu: highlights it while the sub-menu is closed. */
    selected?: boolean
    disabled?: boolean
    /** Small badge after the label, for example "New". */
    tag?: string
    /** Shortcut hint after the label, for example "⌘K". */
    shortcut?: string
  }>(),
  { href: undefined, selected: false, disabled: false, tag: undefined, shortcut: undefined },
)
/** Sub-menu open state (only for items with sub-items). */
const open = defineModel<boolean>('open', { default: false })

const slots = useSlots()
const nav = inject(sideNavKey, null)
const collapsed = computed(() => nav?.collapsed.value ?? false)
const hasSub = computed(() => !!slots.default)
const aria = computed(() => ({ 'aria-current': props.selected && !hasSub.value ? ('page' as const) : undefined, 'aria-disabled': props.disabled ? ('true' as const) : undefined }))

function onTrigger(e: Event) {
  if (props.disabled) return e.preventDefault()
  if (collapsed.value) {
    // A collapsed rail has no room for the sub-menu: open the sidebar and the sub-menu together.
    e.preventDefault()
    nav?.setCollapsed(false)
    open.value = true
  }
}
function onLink(e: MouseEvent) {
  if (props.disabled) e.preventDefault()
}
</script>

<template>
  <li>
    <CollapsibleRoot v-if="hasSub" v-model:open="open" :disabled="disabled">
      <GTooltip :disabled="!collapsed" :title="label" side="right">
        <CollapsibleTrigger
          v-bind="{ ...$attrs, ...aria }"
          :class="['g-side-nav__item', { 'g-side-nav__item--selected': selected && !open }]"
          :aria-label="collapsed ? label : undefined"
          @click.capture="onTrigger"
        >
          <span v-if="$slots.icon" class="g-side-nav__icon" aria-hidden="true"><slot name="icon" /></span>
          <span class="g-side-nav__label">{{ label }}</span>
          <GBadge v-if="tag" class="g-side-nav__tag" size="s" intent="brand">{{ tag }}</GBadge>
          <span class="g-side-nav__chevron" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 4 4 4-4" /></svg>
          </span>
        </CollapsibleTrigger>
      </GTooltip>
      <CollapsibleContent as="ul" class="g-side-nav__sub"><slot /></CollapsibleContent>
    </CollapsibleRoot>

    <GTooltip v-else :disabled="!collapsed" :title="label" side="right">
      <component
        :is="href ? 'a' : 'button'"
        v-bind="{ ...$attrs, ...aria }"
        :href="disabled ? undefined : href"
        :type="href ? undefined : 'button'"
        class="g-side-nav__item"
        :aria-label="collapsed ? label : undefined"
        @click="onLink"
      >
        <span v-if="$slots.icon" class="g-side-nav__icon" aria-hidden="true"><slot name="icon" /></span>
        <span class="g-side-nav__label">{{ label }}</span>
        <GBadge v-if="tag" class="g-side-nav__tag" size="s" intent="brand">{{ tag }}</GBadge>
        <kbd v-if="shortcut" class="g-side-nav__shortcut">{{ shortcut }}</kbd>
      </component>
    </GTooltip>
  </li>
</template>
