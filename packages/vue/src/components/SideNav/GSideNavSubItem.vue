<script setup lang="ts">
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ label: string; href?: string; selected?: boolean; disabled?: boolean }>(), { href: undefined, selected: false, disabled: false })
function onClick(e: MouseEvent) {
  if (props.disabled) e.preventDefault()
}
</script>

<template>
  <li>
    <component
      :is="href ? 'a' : 'button'"
      v-bind="$attrs"
      :href="disabled ? undefined : href"
      :type="href ? undefined : 'button'"
      class="g-side-nav__subitem"
      :aria-current="selected ? 'page' : undefined"
      :aria-disabled="disabled ? 'true' : undefined"
      @click="onClick"
    >
      <span v-if="$slots.icon" class="g-side-nav__icon" aria-hidden="true"><slot name="icon" /></span>
      <span class="g-side-nav__label">{{ label }}</span>
    </component>
  </li>
</template>
