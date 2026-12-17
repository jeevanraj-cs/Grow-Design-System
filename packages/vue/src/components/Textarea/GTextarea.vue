<script setup lang="ts">
import { useFormControlField } from '../FormControl/context'
import { computed, useAttrs } from 'vue'
import type { GFieldSize } from '../Input'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{ size?: GFieldSize; invalid?: boolean; disabled?: boolean; readonly?: boolean }>(), {
  size: 'm',
  invalid: false,
  disabled: false,
  readonly: false,
})
const model = defineModel<string>({ default: '' })

const attrs = useAttrs()
const { ctxAttrs, invalid: isInvalid } = useFormControlField(() => props.invalid)
const textareaAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs
  return { ...ctxAttrs.value, ...rest }
})

const classes = computed(() => [
  'g-field',
  'g-textarea',
  `g-textarea--size-${props.size}`,
  { 'g-field--invalid': isInvalid.value, 'g-field--disabled': props.disabled },
])
</script>

<template>
  <div :class="[classes, attrs.class]" :style="attrs.style as never">
    <textarea
      v-bind="textareaAttrs"
      v-model="model"
      class="g-field__control"
      :disabled="disabled"
      :readonly="readonly"
      :aria-invalid="isInvalid ? 'true' : undefined"
    />
  </div>
</template>
