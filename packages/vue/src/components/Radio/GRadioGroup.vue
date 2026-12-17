<script setup lang="ts">
import { provide } from 'vue'
import { RadioGroupRoot } from 'reka-ui'
import type { GControlSize } from '../Checkbox'
import { radioGroupKey } from './group'

const props = withDefaults(
  defineProps<{ size?: GControlSize; disabled?: boolean; required?: boolean; name?: string; orientation?: 'horizontal' | 'vertical' }>(),
  { size: '24', disabled: false, required: false, name: undefined, orientation: 'vertical' },
)
const model = defineModel<string>()

provide(radioGroupKey, { size: () => props.size })
</script>

<template>
  <RadioGroupRoot
    v-model="model"
    class="g-radio-group"
    :class="`g-radio-group--${orientation}`"
    :disabled="disabled"
    :required="required"
    :name="name"
    :orientation="orientation"
  >
    <slot />
  </RadioGroupRoot>
</template>
