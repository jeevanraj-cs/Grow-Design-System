<script setup lang="ts">
import { useFormControlField } from '../FormControl/context'
import { computed, useAttrs, useSlots } from 'vue'
import type { GFieldSize } from '../Input'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{ size?: GFieldSize; disabled?: boolean; clearLabel?: string }>(), {
  size: 'm',
  disabled: false,
  clearLabel: 'Clear search',
})
const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ clear: [] }>()

const slots = useSlots()
const attrs = useAttrs()
const { ctxAttrs } = useFormControlField(() => false)
const inputAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs
  return { ...ctxAttrs.value, ...rest }
})
const classes = computed(() => [
  'g-field',
  'g-searchbar',
  `g-searchbar--size-${props.size}`,
  { 'g-field--disabled': props.disabled },
])

function clear() {
  model.value = ''
  emit('clear')
}
</script>

<template>
  <div :class="[classes, attrs.class]" :style="attrs.style as never" role="search">
    <span class="g-field__icon" aria-hidden="true">
      <slot name="icon-left">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round">
          <circle cx="9" cy="9" r="5.5" />
          <path d="m13.5 13.5 3.5 3.5" />
        </svg>
      </slot>
    </span>
    <input v-bind="inputAttrs" v-model="model" class="g-field__control" type="search" :disabled="disabled" />
    <span v-if="(model !== '' && !disabled) || slots.utilities" class="g-searchbar__utilities">
      <button v-if="model !== '' && !disabled" type="button" class="g-searchbar__button" :aria-label="clearLabel" @click="clear">
        <slot name="clear-icon">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
            <path d="m5.5 5.5 9 9m0-9-9 9" />
          </svg>
        </slot>
      </button>
      <slot name="utilities" />
    </span>
  </div>
</template>
