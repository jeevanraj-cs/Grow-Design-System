<script setup lang="ts">
import { computed } from 'vue'
import { TabsRoot } from 'reka-ui'

export type GTabsVariant = 'filled' | 'stroked'
export type GTabsShape = 'cornered' | 'rounded'
export type GTabsSize = 's' | 'm' | 'l' | 'xl'

const props = withDefaults(defineProps<{ variant?: GTabsVariant; shape?: GTabsShape; size?: GTabsSize }>(), {
  variant: 'filled',
  shape: 'cornered',
  size: 'm',
})
/** Value of the selected tab. */
const model = defineModel<string>()

const classes = computed(() => [
  'g-tabs',
  `g-tabs--${props.variant}`,
  `g-tabs--size-${props.size}`,
  { 'g-tabs--rounded': props.variant === 'filled' && props.shape === 'rounded' },
])
</script>

<template>
  <TabsRoot v-model="model" :class="classes" activation-mode="automatic">
    <slot />
  </TabsRoot>
</template>
