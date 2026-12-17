<script setup lang="ts">
import { computed } from 'vue'

export type GInlineMessageIntent = 'info' | 'success' | 'warning' | 'error'
export type GInlineMessageSize = 's' | 'm' | 'l'

const props = withDefaults(
  defineProps<{
    intent?: GInlineMessageIntent
    size?: GInlineMessageSize
    title?: string
    description?: string
    /** `alert` is read out at once, `status` politely. Default: `alert` for error, `status` otherwise. Use `none` for static text. */
    role?: 'alert' | 'status' | 'none'
  }>(),
  { intent: 'info', size: 'm', title: undefined, description: undefined, role: undefined },
)

const paths: Record<GInlineMessageIntent, string> = {
  info: 'M10 9v5m0-8h.01M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z',
  success: 'm6.5 10.5 2.5 2.5 4.5-5M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z',
  warning: 'M10 7.5v3.5m0 3h.01M8.6 3.6 2.4 14.4A1.6 1.6 0 0 0 3.8 16.8h12.4a1.6 1.6 0 0 0 1.4-2.4L11.4 3.6a1.6 1.6 0 0 0-2.8 0Z',
  error: 'M10 6.5v4m0 3h.01M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z',
}
const role = computed(() => {
  const r = props.role ?? (props.intent === 'error' ? 'alert' : 'status')
  return r === 'none' ? undefined : r
})
</script>

<template>
  <div :class="['g-inline-message', `g-inline-message--${intent}`, `g-inline-message--${size}`]" :role="role">
    <span class="g-inline-message__icon" aria-hidden="true">
      <slot name="icon">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path :d="paths[intent]" /></svg>
      </slot>
    </span>
    <span class="g-inline-message__text">
      <span v-if="title" class="g-inline-message__title">{{ title }}</span>
      <span v-if="description || $slots.default" class="g-inline-message__description"><slot>{{ description }}</slot></span>
    </span>
  </div>
</template>
