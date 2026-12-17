<script setup lang="ts">
import { TooltipArrow, TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger } from 'reka-ui'

export type GTooltipSide = 'top' | 'bottom' | 'left' | 'right'
export type GTooltipAlign = 'center' | 'start' | 'end'

withDefaults(
  defineProps<{
    title?: string
    description?: string
    side?: GTooltipSide
    align?: GTooltipAlign
    delay?: number
    disabled?: boolean
  }>(),
  { title: undefined, description: undefined, side: 'top', align: 'center', delay: 300, disabled: false },
)
/** Controlled open state (optional). */
const open = defineModel<boolean | undefined>('open')
</script>

<template>
  <TooltipProvider :delay-duration="delay">
    <TooltipRoot v-model:open="open" :disabled="disabled">
      <TooltipTrigger as-child><slot /></TooltipTrigger>
      <TooltipPortal>
        <TooltipContent class="g-tooltip" :side="side" :align="align" :side-offset="8" :collision-padding="8">
          <slot name="content">
            <span v-if="title" class="g-tooltip__title">{{ title }}</span>
            <span v-if="description" class="g-tooltip__description">{{ description }}</span>
          </slot>
          <TooltipArrow class="g-tooltip__arrow" :width="12" :height="6" />
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>
