<script setup lang="ts">
import { computed, useSlots } from 'vue'

export type GBadgeVariant = 'solid' | 'toned'
export type GBadgeIntent = 'brand' | 'neutral' | 'danger' | 'warning' | 'success' | 'info'
export type GBadgeSize = 's' | 'm' | 'l' | 'xl'
export type GBadgeShape = 'rectangle' | 'rounded'

const props = withDefaults(
  defineProps<{ variant?: GBadgeVariant; intent?: GBadgeIntent; size?: GBadgeSize; shape?: GBadgeShape }>(),
  { variant: 'toned', intent: 'brand', size: 'm', shape: 'rectangle' },
)
const slots = useSlots()

const classes = computed(() => [
  'g-badge',
  `g-badge--${props.variant}`,
  `g-badge--${props.intent}`,
  `g-badge--size-${props.size}`,
  { 'g-badge--rounded': props.shape === 'rounded' },
])
</script>

<template>
  <span :class="classes">
    <span v-if="slots['icon-left']" class="g-badge__icon" aria-hidden="true"><slot name="icon-left" /></span>
    <span class="g-badge__label"><slot /></span>
    <span v-if="slots['icon-right']" class="g-badge__icon" aria-hidden="true"><slot name="icon-right" /></span>
  </span>
</template>
