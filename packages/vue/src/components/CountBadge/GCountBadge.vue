<script setup lang="ts">
import { computed } from 'vue'

export type GCountBadgeSize = 's' | 'm' | 'l' | 'xl'
export type GCountBadgeShape = 'standard' | 'fully-rounded'

const props = withDefaults(defineProps<{ size?: GCountBadgeSize; shape?: GCountBadgeShape }>(), {
  size: 'm',
  shape: 'standard',
})

const classes = computed(() => [
  'g-count-badge',
  `g-count-badge--size-${props.size}`,
  { 'g-count-badge--fully-rounded': props.shape === 'fully-rounded' },
])
</script>

<template>
  <span :class="classes"><slot /></span>
</template>
