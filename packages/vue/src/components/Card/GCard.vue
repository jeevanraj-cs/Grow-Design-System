<script setup lang="ts">
import { computed, useSlots } from 'vue'

export type GCardVariant = 'info' | 'callout'
export type GCardImagePosition = 'left' | 'right'

const props = withDefaults(
  defineProps<{
    variant?: GCardVariant
    imagePosition?: GCardImagePosition
    title?: string
    description?: string
    href?: string
    disabled?: boolean
  }>(),
  { variant: 'info', imagePosition: 'right', title: undefined, description: undefined, href: undefined, disabled: false },
)

const slots = useSlots()
const isLink = computed(() => !!props.href && !props.disabled)
const classes = computed(() => [
  'g-card',
  `g-card--${props.variant}`,
  props.variant === 'callout' && `g-card--image-${props.imagePosition}`,
  { 'g-card--disabled': props.disabled },
])
</script>

<template>
  <component :is="isLink ? 'a' : 'div'" :class="classes" :href="isLink ? href : undefined" :aria-disabled="disabled ? 'true' : undefined">
    <div v-if="slots.image" class="g-card__image"><slot name="image" /></div>
    <div class="g-card__body">
      <div v-if="slots.tags" class="g-card__tags"><slot name="tags" /></div>
      <div v-if="title || description || slots.title || slots.description" class="g-card__text">
        <h3 v-if="title || slots.title" class="g-card__title"><slot name="title">{{ title }}</slot></h3>
        <p v-if="description || slots.description" class="g-card__description"><slot name="description">{{ description }}</slot></p>
      </div>
      <slot />
      <div v-if="slots.actions" class="g-card__actions"><slot name="actions" /></div>
    </div>
  </component>
</template>
