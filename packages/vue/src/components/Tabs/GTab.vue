<script setup lang="ts">
import { useSlots } from 'vue'
import { TabsTrigger } from 'reka-ui'

defineProps<{ value: string; disabled?: boolean }>()
const slots = useSlots()
</script>

<template>
  <TabsTrigger class="g-tab" :value="value" :disabled="disabled">
    <span v-if="slots.icon" class="g-tab__icon" aria-hidden="true"><slot name="icon" /></span>
    <slot />
    <slot name="badge" />
  </TabsTrigger>
</template>
