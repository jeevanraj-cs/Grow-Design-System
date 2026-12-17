<script setup lang="ts">
import { computed } from 'vue'
import { CheckboxIndicator, CheckboxRoot } from 'reka-ui'

export type GControlSize = '20' | '24'

const props = withDefaults(defineProps<{ size?: GControlSize; disabled?: boolean; invalid?: boolean; required?: boolean; name?: string; value?: string }>(), {
  size: '24',
  disabled: false,
  invalid: false,
  required: false,
  name: undefined,
  value: undefined,
})
/** `true`, `false` or `'indeterminate'`. */
const model = defineModel<boolean | 'indeterminate'>({ default: false })

const classes = computed(() => ['g-checkbox', `g-checkbox--size-${props.size}`])
</script>

<template>
  <CheckboxRoot
    v-model="model"
    :class="classes"
    :disabled="disabled"
    :required="required"
    :name="name"
    :value="value"
    :data-invalid="invalid ? '' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
  >
    <CheckboxIndicator class="g-control__indicator">
      <svg v-if="model === 'indeterminate'" class="g-checkbox__icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M3.5 8h9" />
      </svg>
      <svg v-else class="g-checkbox__icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m3.5 8.5 3 3 6-7" />
      </svg>
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
