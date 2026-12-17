<script setup lang="ts">
import { computed } from 'vue'
import { ToastAction, ToastClose, ToastDescription, ToastRoot, ToastTitle } from 'reka-ui'

export type GSnackbarIntent = 'info' | 'success' | 'warning' | 'error'
export type GSnackbarVariant = 'solid' | 'toned' | 'loader' | 'side-stroke' | 'solid-icon'

const props = withDefaults(
  defineProps<{
    intent?: GSnackbarIntent
    /** `loader` shows the time left, `side-stroke` a coloured edge, `solid-icon` a filled icon. */
    variant?: GSnackbarVariant
    title?: string
    description?: string
    /** Time on screen in ms. `0` keeps it until closed. Defaults to the provider's. */
    duration?: number
    actionLabel?: string
    secondaryActionLabel?: string
    closable?: boolean
    closeLabel?: string
    /** Use `assertive` for errors that need attention now. */
    politeness?: 'polite' | 'assertive'
  }>(),
  { intent: 'info', variant: 'toned', title: undefined, description: undefined, duration: undefined, actionLabel: undefined, secondaryActionLabel: undefined, closable: true, closeLabel: 'Close', politeness: undefined },
)
const open = defineModel<boolean>('open', { default: true })
const emit = defineEmits<{ action: []; secondaryAction: [] }>()

const type = computed(() => ((props.politeness ?? (props.intent === 'error' ? 'assertive' : 'polite')) === 'assertive' ? 'foreground' : 'background'))
const ms = computed(() => (props.duration === 0 ? 2147483647 : props.duration))
const modifiers = computed(() => [`g-snackbar--${props.intent}`, props.variant === 'toned' ? '' : `g-snackbar--${props.variant}`, props.duration === 0 ? 'g-snackbar--persistent' : ''])
const paths: Record<GSnackbarIntent, string> = {
  info: 'M10 9v5m0-8h.01M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z',
  success: 'm6.5 10.5 2.5 2.5 4.5-5M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z',
  warning: 'M10 7.5v3.5m0 3h.01M8.6 3.6 2.4 14.4A1.6 1.6 0 0 0 3.8 16.8h12.4a1.6 1.6 0 0 0 1.4-2.4L11.4 3.6a1.6 1.6 0 0 0-2.8 0Z',
  error: 'M10 6.5v4m0 3h.01M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z',
}
</script>

<template>
  <ToastRoot v-model:open="open" :type="type" :duration="ms" :class="['g-snackbar', ...modifiers]" :style="duration ? { '--_duration': `${duration}ms` } : undefined">
    <span class="g-snackbar__icon" aria-hidden="true">
      <slot name="icon">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path :d="paths[intent]" /></svg>
      </slot>
    </span>
    <span class="g-snackbar__text">
      <ToastTitle v-if="title" class="g-snackbar__title">{{ title }}</ToastTitle>
      <ToastDescription v-if="description || $slots.default" class="g-snackbar__description"><slot>{{ description }}</slot></ToastDescription>
    </span>
    <span v-if="actionLabel || secondaryActionLabel" class="g-snackbar__actions">
      <ToastAction v-if="secondaryActionLabel" :alt-text="secondaryActionLabel" class="g-snackbar__action g-snackbar__action--secondary" @click="emit('secondaryAction')">{{ secondaryActionLabel }}</ToastAction>
      <ToastAction v-if="actionLabel" :alt-text="actionLabel" class="g-snackbar__action" @click="emit('action')">{{ actionLabel }}</ToastAction>
    </span>
    <ToastClose v-if="closable" class="g-snackbar__close" :aria-label="closeLabel">
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
    </ToastClose>
  </ToastRoot>
</template>
