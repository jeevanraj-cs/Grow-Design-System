<script setup lang="ts">
import { AccordionRoot } from 'reka-ui'

withDefaults(defineProps<{ multiple?: boolean; collapsible?: boolean; disabled?: boolean }>(), {
  multiple: false,
  collapsible: true,
  disabled: false,
})
/** Open item value (string), or an array of values when `multiple`. */
const model = defineModel<string | string[]>()
</script>

<template>
  <AccordionRoot v-model="model as never" class="g-accordion" :type="multiple ? 'multiple' : 'single'" :collapsible="collapsible" :disabled="disabled">
    <slot />
  </AccordionRoot>
</template>
