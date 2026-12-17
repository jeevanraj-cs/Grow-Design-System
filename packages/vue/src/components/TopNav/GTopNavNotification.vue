<script setup lang="ts">
withDefaults(
  defineProps<{
    /** There is something new: shows a dot. */
    active?: boolean
    label?: string
    activeLabel?: string
  }>(),
  { active: false, label: 'Notifications', activeLabel: 'Notifications, new' },
)
</script>

<template>
  <button type="button" class="g-top-nav__notification" :aria-label="active ? activeLabel : label">
    <slot>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9Z" /><path d="M10 19a2 2 0 0 0 4 0" /></svg>
    </slot>
    <span v-if="active" class="g-top-nav__dot" aria-hidden="true" />
  </button>
</template>
