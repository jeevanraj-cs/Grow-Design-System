<script setup lang="ts">
import { buttonGroupKey } from './group'
import { computed, inject, useSlots } from 'vue'

export type GButtonVariant = 'solid' | 'toned' | 'outlined' | 'ghost'
export type GButtonIntent = 'brand' | 'neutral' | 'danger' | 'warning' | 'success' | 'info'
export type GButtonSize = '28' | '32' | '36' | '40' | '44' | '48' | '56' | '64'

const props = withDefaults(
  defineProps<{
    variant?: GButtonVariant
    intent?: GButtonIntent
    size?: GButtonSize
    disabled?: boolean
    loading?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  { variant: 'solid', intent: 'brand', size: undefined, disabled: false, loading: false, type: 'button' },
)

const group = inject(buttonGroupKey, null)
const size = computed(() => props.size ?? group?.size() ?? '40')

const emit = defineEmits<{ click: [event: MouseEvent] }>()
const slots = useSlots()

const classes = computed(() => [
  'g-button',
  `g-button--${props.variant}`,
  `g-button--${props.intent}`,
  `g-button--size-${size.value}`,
])

function onClick(event: MouseEvent) {
  if (props.loading) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    :class="classes"
    :type="type"
    :disabled="disabled"
    :aria-busy="loading ? 'true' : undefined"
    :aria-disabled="loading ? 'true' : undefined"
    :data-loading="loading ? '' : undefined"
    @click="onClick"
  >
    <span v-if="loading" class="g-button__spinner" aria-hidden="true" />
    <span v-if="slots['icon-left']" class="g-button__icon" aria-hidden="true"><slot name="icon-left" /></span>
    <span class="g-button__label"><slot /></span>
    <span v-if="slots['icon-right']" class="g-button__icon" aria-hidden="true"><slot name="icon-right" /></span>
  </button>
</template>
