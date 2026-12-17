<script setup lang="ts">
withDefaults(defineProps<{ /** Name of the banner landmark's navigation, if the bar holds links. Optional. */ label?: string }>(), { label: undefined })
</script>

<template>
  <header class="g-top-nav" :aria-label="label">
    <div v-if="$slots.start" class="g-top-nav__start"><slot name="start" /></div>
    <div v-if="$slots.search" class="g-top-nav__search"><slot name="search" /></div>
    <slot />
    <div v-if="$slots.actions" class="g-top-nav__actions"><slot name="actions" /></div>
  </header>
</template>
