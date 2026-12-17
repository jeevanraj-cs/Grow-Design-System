<script setup lang="ts">
import { useFormControlField } from '../FormControl/context'
import { computed, useAttrs, useSlots } from 'vue'

export type GFieldSize = 's' | 'm' | 'l' | 'xl'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{ size?: GFieldSize; invalid?: boolean; disabled?: boolean; readonly?: boolean }>(), {
  size: 'm',
  invalid: false,
  disabled: false,
  readonly: false,
})
const model = defineModel<string | number>({ default: '' })

const slots = useSlots()
const attrs = useAttrs()
const { ctxAttrs, invalid: isInvalid } = useFormControlField(() => props.invalid)
// class and style go to the wrapper, every other attribute (placeholder, name, id, type, aria-*) to the <input>.
const rootAttrs = computed(() => ({ class: attrs.class, style: attrs.style }))
const inputAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs
  return { ...ctxAttrs.value, ...rest }
})

const classes = computed(() => [
  'g-field',
  'g-input',
  `g-input--size-${props.size}`,
  { 'g-field--invalid': isInvalid.value, 'g-field--disabled': props.disabled },
])
</script>

<template>
  <div :class="[classes, rootAttrs.class]" :style="rootAttrs.style as never">
    <span v-if="slots['icon-left']" class="g-field__icon" aria-hidden="true"><slot name="icon-left" /></span>
    <input
      v-bind="inputAttrs"
      v-model="model"
      class="g-field__control"
      :disabled="disabled"
      :readonly="readonly"
      :aria-invalid="isInvalid ? 'true' : undefined"
    />
    <span v-if="slots.units" class="g-field__units"><slot name="units" /></span>
    <span v-if="slots['icon-right']" class="g-field__icon" aria-hidden="true"><slot name="icon-right" /></span>
  </div>
</template>
