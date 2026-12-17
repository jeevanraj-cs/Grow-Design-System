<script setup lang="ts">
import { buttonGroupKey } from '../Button/group'
import { computed, inject } from 'vue'
import type { GButtonIntent, GButtonSize, GButtonVariant } from '../Button'

const props = withDefaults(
  defineProps<{
    /** Accessible name. Required: an icon button has no visible text. */
    ariaLabel: string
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

// Colours and states come from .g-button; .g-icon-button--size-* sets the square size.
const classes = computed(() => [
  'g-button',
  'g-icon-button',
  `g-button--${props.variant}`,
  `g-button--${props.intent}`,
  `g-icon-button--size-${size.value}`,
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
    :aria-label="ariaLabel"
    :aria-busy="loading ? 'true' : undefined"
    :aria-disabled="loading ? 'true' : undefined"
    :data-loading="loading ? '' : undefined"
    @click="onClick"
  >
    <span v-if="loading" class="g-button__spinner" aria-hidden="true" />
    <span v-else class="g-button__icon" aria-hidden="true"><slot /></span>
  </button>
</template>
