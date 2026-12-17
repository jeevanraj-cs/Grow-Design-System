<script setup lang="ts">
import { useId, useSlots } from 'vue'
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from 'reka-ui'

withDefaults(defineProps<{ title?: string; disabled?: boolean }>(), { title: undefined, disabled: false })
const open = defineModel<boolean>('open', { default: false })
const slots = useSlots()
const titleId = useId()
</script>

<template>
  <CollapsibleRoot v-model:open="open" class="g-collapsible" :disabled="disabled">
    <div class="g-collapsible__header">
      <h3 :id="titleId" class="g-collapsible__title"><slot name="title">{{ title }}</slot></h3>
      <CollapsibleTrigger class="g-collapsible__trigger" :aria-labelledby="titleId">
        <svg class="g-collapsible__chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </CollapsibleTrigger>
    </div>
    <div v-if="slots.preview" class="g-collapsible__preview"><slot name="preview" /></div>
    <CollapsibleContent class="g-collapsible__content">
      <div class="g-collapsible__body"><slot /></div>
    </CollapsibleContent>
  </CollapsibleRoot>
</template>
