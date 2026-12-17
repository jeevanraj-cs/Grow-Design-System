<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import { avatarGroupKey } from './group'

export type GAvatarSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type GAvatarShape = 'circle' | 'rounded'

const props = withDefaults(defineProps<{ src?: string; alt?: string; size?: GAvatarSize; shape?: GAvatarShape }>(), {
  src: undefined,
  alt: '',
  size: undefined,
  shape: 'circle',
})

const group = inject(avatarGroupKey, null)
const size = computed(() => props.size ?? group?.size() ?? 'md')

// A broken image falls back to the slot.
const failed = ref(false)
watch(() => props.src, () => (failed.value = false))
const showImage = computed(() => !!props.src && !failed.value)

const classes = computed(() => [
  'g-avatar',
  `g-avatar--size-${size.value}`,
  { 'g-avatar--rounded': props.shape === 'rounded' },
])
</script>

<template>
  <span :class="classes" :role="showImage && alt ? 'img' : undefined" :aria-label="showImage && alt ? alt : undefined">
    <img v-if="showImage" class="g-avatar__image" :src="src" alt="" @error="failed = true" />
    <span v-else aria-hidden="true"><slot /></span>
  </span>
</template>
