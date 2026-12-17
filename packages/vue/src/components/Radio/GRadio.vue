<script setup lang="ts">
import { computed, inject } from 'vue'
import { RadioGroupIndicator, RadioGroupItem } from 'reka-ui'
import type { GControlSize } from '../Checkbox'
import { radioGroupKey } from './group'

const props = withDefaults(defineProps<{ value: string; size?: GControlSize; disabled?: boolean; invalid?: boolean }>(), {
  size: undefined,
  disabled: false,
  invalid: false,
})

const group = inject(radioGroupKey, null)
const size = computed(() => props.size ?? group?.size() ?? '24')
const classes = computed(() => ['g-radio', `g-radio--size-${size.value}`])
</script>

<template>
  <RadioGroupItem :class="classes" :value="value" :disabled="disabled" :data-invalid="invalid ? '' : undefined" :aria-invalid="invalid ? 'true' : undefined">
    <RadioGroupIndicator class="g-control__indicator"><span class="g-radio__dot" /></RadioGroupIndicator>
  </RadioGroupItem>
</template>
