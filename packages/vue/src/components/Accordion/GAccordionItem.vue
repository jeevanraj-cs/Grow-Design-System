<script setup lang="ts">
import { useSlots } from 'vue'
import { AccordionContent, AccordionHeader, AccordionItem, AccordionTrigger } from 'reka-ui'

defineProps<{ value: string; title?: string; disabled?: boolean }>()
const slots = useSlots()
</script>

<template>
  <AccordionItem class="g-accordion__item" :value="value" :disabled="disabled">
    <AccordionHeader class="g-accordion__header">
      <AccordionTrigger class="g-accordion__trigger">
        <span v-if="slots.icon" class="g-accordion__lead" aria-hidden="true"><slot name="icon" /></span>
        <slot name="avatar" />
        <span class="g-accordion__title"><slot name="title">{{ title }}</slot></span>
        <slot name="badge" />
        <svg class="g-accordion__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </AccordionTrigger>
    </AccordionHeader>
    <AccordionContent class="g-accordion__content">
      <div class="g-accordion__body"><slot /></div>
    </AccordionContent>
  </AccordionItem>
</template>
