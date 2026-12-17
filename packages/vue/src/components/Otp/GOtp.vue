<script setup lang="ts">
import { computed, useId } from 'vue'
import { PinInputInput, PinInputRoot } from 'reka-ui'
import { useFormControlField } from '../FormControl/context'
import type { GFieldSize } from '../Input'

const props = withDefaults(
  defineProps<{
    length?: number
    /** `numeric` shows a number keypad and accepts digits only. */
    type?: 'numeric' | 'text'
    /** Hide the typed characters. */
    mask?: boolean
    size?: GFieldSize
    invalid?: boolean
    disabled?: boolean
    label?: string
    description?: string
    /** Accessible name when there is no visible `label`. */
    ariaLabel?: string
    /** Accessible name of one box. */
    cellLabel?: (index: number, length: number) => string
  }>(),
  {
    length: 6, type: 'numeric', mask: false, size: 'l', invalid: false, disabled: false, label: undefined, description: undefined, ariaLabel: undefined,
    cellLabel: (i: number, n: number) => `Character ${i} of ${n}`,
  },
)
const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ complete: [value: string] }>()

const { invalid: isInvalid } = useFormControlField(() => props.invalid)
const labelId = useId()
const descId = useId()

const chars = computed({
  get: () => Array.from({ length: props.length }, (_, i) => model.value[i] ?? ''),
  set: (v: string[]) => { model.value = v.join('') },
})
</script>

<template>
  <div class="g-otp" role="group" :aria-labelledby="label ? labelId : undefined" :aria-label="label ? undefined : ariaLabel" :aria-describedby="description ? descId : undefined">
    <div v-if="label || description" class="g-otp__header">
      <span v-if="label" :id="labelId" class="g-otp__label">{{ label }}</span>
      <span v-if="description" :id="descId" class="g-otp__description">{{ description }}</span>
    </div>
    <PinInputRoot
      v-model="chars"
      :type="type === 'numeric' ? 'number' : 'text'"
      :mask="mask"
      otp
      :disabled="disabled"
      class="g-otp__cells"
      @complete="emit('complete', $event.join(''))"
    >
      <PinInputInput
        v-for="(_, i) in length"
        :key="i"
        :index="i"
        :class="['g-field', 'g-input', `g-input--size-${size}`, 'g-otp__cell', { 'g-field--invalid': isInvalid }]"
        :aria-label="cellLabel(i + 1, length)"
        :aria-invalid="isInvalid ? 'true' : undefined"
        :inputmode="type === 'numeric' ? 'numeric' : undefined"
      />
    </PinInputRoot>
  </div>
</template>
