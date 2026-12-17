<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { DropdownMenuContent, DropdownMenuPortal, DropdownMenuRoot, DropdownMenuTrigger } from 'reka-ui'
import GAvatar from '../Avatar/GAvatar.vue'

export type GTopNavUserDisplay = 'avatar-name' | 'name' | 'avatar'

const props = withDefaults(
  defineProps<{
    name: string
    /** Second line under the name, for example the role or email. */
    detail?: string
    /** Avatar picture. Without it the `initials` are shown. */
    avatarSrc?: string
    initials?: string
    /** Figma User Details: Avatar & Name, Name Only, Avatar Only. */
    display?: GTopNavUserDisplay
  }>(),
  { detail: undefined, avatarSrc: undefined, initials: undefined, display: 'avatar-name' },
)
const slots = useSlots()
const hasMenu = computed(() => !!slots.menu)
const showName = computed(() => props.display !== 'avatar')
const showAvatar = computed(() => props.display !== 'name')
</script>

<template>
  <DropdownMenuRoot v-if="hasMenu">
    <DropdownMenuTrigger class="g-top-nav__user" :aria-label="display === 'avatar' ? name : undefined">
      <GAvatar v-if="showAvatar" size="lg" :src="avatarSrc" :alt="''">{{ initials }}</GAvatar>
      <span v-if="showName" class="g-top-nav__user-text">
        <span class="g-top-nav__user-name">{{ name }}</span>
        <span v-if="detail" class="g-top-nav__user-detail">{{ detail }}</span>
      </span>
      <span class="g-top-nav__user-chevron" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 4 4 4-4" /></svg>
      </span>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent class="g-top-nav__menu" align="end" :side-offset="8"><slot name="menu" /></DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
  <div v-else class="g-top-nav__user" :aria-label="display === 'avatar' ? name : undefined" :role="display === 'avatar' ? 'img' : undefined">
    <GAvatar v-if="showAvatar" size="lg" :src="avatarSrc" :alt="''">{{ initials }}</GAvatar>
    <span v-if="showName" class="g-top-nav__user-text">
      <span class="g-top-nav__user-name">{{ name }}</span>
      <span v-if="detail" class="g-top-nav__user-detail">{{ detail }}</span>
    </span>
  </div>
</template>
