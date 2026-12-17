<script setup lang="ts">
import { inject, useSlots } from 'vue'
import { StepperDescription, StepperIndicator, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from 'reka-ui'
import { stepperKey } from './context'

defineProps<{ step: number; title?: string; description?: string; disabled?: boolean }>()
const kind = inject(stepperKey, null)?.indicator ?? (() => 'number' as const)
const slots = useSlots()
</script>

<template>
  <StepperItem :step="step" :disabled="disabled" class="g-stepper__item" v-slot="{ state }">
    <StepperTrigger class="g-stepper__trigger">
      <StepperIndicator class="g-stepper__indicator">
        <svg v-if="state === 'completed'" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>
        <slot v-else-if="kind() === 'icon' && slots.icon" name="icon" />
        <span v-else-if="kind() === 'dot'" class="g-stepper__dot" aria-hidden="true" />
        <template v-else>{{ step }}</template>
      </StepperIndicator>
      <span v-if="title || description || slots.title || slots.description" class="g-stepper__text">
        <StepperTitle class="g-stepper__title"><slot name="title">{{ title }}</slot></StepperTitle>
        <StepperDescription v-if="description || slots.description" class="g-stepper__description"><slot name="description">{{ description }}</slot></StepperDescription>
      </span>
    </StepperTrigger>
    <StepperSeparator class="g-stepper__separator" />
  </StepperItem>
</template>
