<script setup lang="ts">
import { computed } from 'vue'

export type GSeparatorOrientation = 'horizontal' | 'vertical'

const props = withDefaults(defineProps<{ orientation?: GSeparatorOrientation; strong?: boolean; decorative?: boolean }>(), {
  orientation: 'horizontal',
  strong: false,
  decorative: false,
})

const classes = computed(() => ['g-separator', `g-separator--${props.orientation}`, { 'g-separator--strong': props.strong }])
</script>

<template>
  <div
    :class="classes"
    :role="decorative ? 'none' : 'separator'"
    :aria-orientation="!decorative && orientation === 'vertical' ? 'vertical' : undefined"
  />
</template>
