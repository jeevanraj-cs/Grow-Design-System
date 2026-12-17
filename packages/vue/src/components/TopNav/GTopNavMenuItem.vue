<script setup lang="ts">
import { DropdownMenuItem } from 'reka-ui'

defineProps<{ label: string; href?: string; disabled?: boolean }>()
const emit = defineEmits<{ select: [] }>()
</script>

<template>
  <DropdownMenuItem as-child :disabled="disabled" @select="emit('select')">
    <a v-if="href" class="g-top-nav__menu-item" :href="href">{{ label }}</a>
    <div v-else class="g-top-nav__menu-item">{{ label }}</div>
  </DropdownMenuItem>
</template>
