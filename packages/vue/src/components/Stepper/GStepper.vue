<script setup lang="ts">
import { provide } from 'vue'
import { StepperRoot } from 'reka-ui'
import { stepperKey } from './context'
import type { GStepperIndicator } from './context'

export type GStepperShape = 'circled' | 'squared'

const props = withDefaults(defineProps<{ shape?: GStepperShape; indicator?: GStepperIndicator; linear?: boolean }>(), {
  shape: 'circled',
  indicator: 'number',
  linear: true,
})
const step = defineModel<number>({ default: 1 })
provide(stepperKey, { indicator: () => props.indicator })
</script>

<template>
  <StepperRoot v-model="step" :linear="linear" :class="['g-stepper', `g-stepper--${shape}`]">
    <slot />
  </StepperRoot>
</template>
