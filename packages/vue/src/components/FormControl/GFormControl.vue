<script setup lang="ts">
import { computed, provide, useId, useSlots } from 'vue'
import { formControlKey } from './context'
import type { GFieldSize } from '../Input'

const props = withDefaults(
  defineProps<{
    label?: string
    size?: GFieldSize
    mandatory?: boolean
    optional?: boolean
    helper?: string
    error?: string
    count?: number
    charLimit?: number
    optionalText?: string
    mandatoryLabel?: string
    disabled?: boolean
  }>(),
  {
    label: undefined,
    size: 'm',
    mandatory: false,
    optional: false,
    helper: undefined,
    error: undefined,
    count: undefined,
    charLimit: undefined,
    optionalText: '(Optional)',
    mandatoryLabel: 'required',
    disabled: false,
  },
)

const slots = useSlots()
const id = useId()
const helperId = `${id}-helper`
const hasMessage = computed(() => !!(props.error || props.helper || slots.helper))
const showCount = computed(() => props.charLimit !== undefined)
const invalid = computed(() => !!props.error)
const describedBy = computed(() => (hasMessage.value ? helperId : undefined))
const over = computed(() => showCount.value && (props.count ?? 0) > (props.charLimit ?? 0))

provide(formControlKey, { id, describedBy, invalid })
</script>

<template>
  <div class="g-form-control" :class="[`g-form-control--size-${size}`, { 'g-form-control--disabled': disabled }]">
    <div v-if="label || $slots.label" class="g-form-control__label-row">
      <label class="g-form-control__label" :for="id">
        <slot name="label">{{ label }}</slot>
        <span v-if="mandatory" class="g-form-control__mandatory" aria-hidden="true">*</span>
        <span v-if="mandatory" class="g-visually-hidden"> ({{ mandatoryLabel }})</span>
        <span v-if="optional && !mandatory" class="g-form-control__optional">{{ optionalText }}</span>
      </label>
      <span v-if="$slots.info" class="g-form-control__info"><slot name="info" /></span>
    </div>
    <slot />
    <div v-if="hasMessage || showCount" class="g-form-control__hint-row">
      <p v-if="hasMessage" :id="helperId" class="g-form-control__hint" :class="{ 'g-form-control__hint--error': error }">
        <svg v-if="error" class="g-form-control__hint-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <circle cx="8" cy="8" r="6.25" />
          <path d="M8 4.75v3.75M8 11.1v.05" />
        </svg>
        <slot name="helper">{{ error || helper }}</slot>
      </p>
      <span v-if="showCount" class="g-form-control__count" :class="{ 'g-form-control__count--over': over }" aria-hidden="true">{{ count ?? 0 }}/{{ charLimit }}</span>
    </div>
  </div>
</template>
