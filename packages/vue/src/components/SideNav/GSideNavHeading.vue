<script setup lang="ts">
defineProps<{ label: string; /** Figma Style Block: a tinted bar behind the heading. */ block?: boolean }>()
</script>

<template>
  <li role="presentation"><div :class="['g-side-nav__heading', { 'g-side-nav__heading--block': block }]">{{ label }}</div></li>
</template>
