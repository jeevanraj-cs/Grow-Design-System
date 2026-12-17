<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { ComboboxAnchor, ComboboxContent, ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxPortal, ComboboxRoot, ComboboxTrigger, ComboboxViewport } from 'reka-ui'
import { useFormControlField } from '../FormControl/context'
import type { GFieldSize } from '../Input'

export interface GComboboxOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
  /** Options with the same group name are listed together under that heading. */
  group?: string
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    options: GComboboxOption[]
    multiple?: boolean
    placeholder?: string
    size?: GFieldSize
    invalid?: boolean
    disabled?: boolean
    emptyText?: string
    toggleLabel?: string
  }>(),
  { multiple: false, placeholder: undefined, size: 'm', invalid: false, disabled: false, emptyText: 'No results', toggleLabel: 'Show options' },
)
const model = defineModel<string | string[] | undefined>()
const open = defineModel<boolean>('open', { default: false })

const attrs = useAttrs()
const { ctxAttrs, invalid: isInvalid } = useFormControlField(() => props.invalid)
const inputAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs
  return { ...ctxAttrs.value, ...rest }
})

const selected = computed(() => (props.multiple ? ((model.value as string[] | undefined) ?? []) : model.value ? [model.value as string] : []))
const selectedOptions = computed(() => selected.value.map((v) => props.options.find((o) => o.value === v)).filter((o): o is GComboboxOption => !!o))

const groups = computed(() => {
  const map = new Map<string, GComboboxOption[]>()
  for (const o of props.options) {
    const g = o.group ?? ''
    map.set(g, [...(map.get(g) ?? []), o])
  }
  return [...map.entries()].map(([name, items]) => ({ name, items }))
})

function display(v: unknown) {
  if (props.multiple) return ''
  return props.options.find((o) => o.value === v)?.label ?? ''
}
</script>

<template>
  <ComboboxRoot v-model="model" v-model:open="open" :multiple="multiple" :disabled="disabled" :class="['g-combobox']" :style="attrs.style as never">
    <ComboboxAnchor :class="['g-field', 'g-input', `g-input--size-${size}`, 'g-combobox', attrs.class, { 'g-field--invalid': isInvalid, 'g-field--disabled': disabled }]">
      <template v-if="multiple">
        <span v-for="o in selectedOptions" :key="o.value" class="g-combobox__chip">{{ o.label }}</span>
      </template>
      <ComboboxInput
        v-bind="inputAttrs"
        class="g-field__control"
        :placeholder="multiple && selectedOptions.length ? undefined : placeholder"
        :display-value="display"
        :aria-invalid="isInvalid ? 'true' : undefined"
      />
      <ComboboxTrigger class="g-combobox__trigger" :aria-label="toggleLabel">
        <svg class="g-combobox__chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </ComboboxTrigger>
    </ComboboxAnchor>

    <ComboboxPortal>
      <ComboboxContent class="g-combobox__panel" position="popper" :side-offset="4" align="start">
        <ComboboxViewport class="g-combobox__viewport">
          <ComboboxEmpty class="g-combobox__empty">{{ emptyText }}</ComboboxEmpty>
          <ComboboxGroup v-for="g in groups" :key="g.name" class="g-combobox__group">
            <ComboboxLabel v-if="g.name" class="g-combobox__group-label">{{ g.name }}</ComboboxLabel>
            <ComboboxItem v-for="o in g.items" :key="o.value" :value="o.value" :text-value="o.label" :disabled="o.disabled" class="g-combobox__item">
              <span v-if="multiple" class="g-combobox__box" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 8.5 2.5 2.5 4.5-5" /></svg>
              </span>
              <span v-if="$slots['option-leading']" class="g-combobox__lead"><slot name="option-leading" :option="o" /></span>
              <span class="g-combobox__item-text">
                <span class="g-combobox__item-label">{{ o.label }}</span>
                <span v-if="o.description" class="g-combobox__item-description">{{ o.description }}</span>
              </span>
              <span v-if="$slots['option-trailing']" class="g-combobox__trail"><slot name="option-trailing" :option="o" /></span>
              <svg v-if="!multiple" class="g-combobox__check g-combobox__check--single" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" :style="{ visibility: selected.includes(o.value) ? 'visible' : 'hidden' }"><path d="m3.5 8.5 3 3 6-7" /></svg>
            </ComboboxItem>
          </ComboboxGroup>
        </ComboboxViewport>
      </ComboboxContent>
    </ComboboxPortal>
  </ComboboxRoot>
</template>
