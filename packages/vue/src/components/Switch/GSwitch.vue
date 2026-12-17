<script setup lang="ts">
import { computed } from 'vue'
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import type { GControlSize } from '../Checkbox'

const props = withDefaults(defineProps<{ size?: GControlSize; disabled?: boolean; required?: boolean; name?: string }>(), {
  size: '24',
  disabled: false,
  required: false,
  name: undefined,
})
const model = defineModel<boolean>({ default: false })

const classes = computed(() => ['g-switch', `g-switch--size-${props.size}`])
</script>

<template>
  <SwitchRoot v-model="model" :class="classes" :disabled="disabled" :required="required" :name="name">
    <SwitchThumb class="g-switch__thumb" />
  </SwitchRoot>
</template>
