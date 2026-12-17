<script setup lang="ts">
defineProps<{ title?: string; description?: string; disabled?: boolean }>()
</script>

<template>
  <label class="g-form-item" :class="{ 'g-form-item--disabled': disabled }">
    <span class="g-form-item__control"><slot /></span>
    <span v-if="title || description || $slots.title || $slots.description" class="g-form-item__text">
      <span v-if="title || $slots.title" class="g-form-item__title"><slot name="title">{{ title }}</slot></span>
      <span v-if="description || $slots.description" class="g-form-item__description"><slot name="description">{{ description }}</slot></span>
    </span>
  </label>
</template>
