<script setup lang="ts">
import { ToastProvider, ToastViewport } from 'reka-ui'

export type GSnackbarPosition = 'bottom-right' | 'bottom-center' | 'top-right' | 'top-center'

withDefaults(
  defineProps<{
    position?: GSnackbarPosition
    /** Default time on screen in ms, for snackbars that do not set their own. */
    duration?: number
    /** Name of the notification region, announced by screen readers. */
    label?: string
  }>(),
  { position: 'bottom-right', duration: 5000, label: 'Notifications' },
)
</script>

<template>
  <ToastProvider :duration="duration" swipe-direction="right">
    <slot />
    <ToastViewport :label="`${label} ({hotkey})`" :class="['g-snackbar-viewport', `g-snackbar-viewport--${position}`]" />
  </ToastProvider>
</template>
