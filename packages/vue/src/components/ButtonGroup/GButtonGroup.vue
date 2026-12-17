<script setup lang="ts">
import { provide } from 'vue'
import { buttonGroupKey } from '../Button/group'
import type { GButtonSize } from '../Button'

const props = withDefaults(defineProps<{ size?: GButtonSize; ariaLabel?: string }>(), { size: '40' })

// Buttons inside the group use this size unless they set their own.
provide(buttonGroupKey, { size: () => props.size })
</script>

<template>
  <div class="g-button-group" role="group" :aria-label="ariaLabel">
    <slot />
  </div>
</template>
