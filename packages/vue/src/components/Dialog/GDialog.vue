<script setup lang="ts">
import { useSlots } from 'vue'
import { DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, DialogTrigger } from 'reka-ui'
import GIconButton from '../IconButton/GIconButton.vue'

withDefaults(defineProps<{ title: string; description?: string; showClose?: boolean; closeLabel?: string }>(), {
  description: undefined,
  showClose: true,
  closeLabel: 'Close',
})
const open = defineModel<boolean>('open', { default: false })
const slots = useSlots()
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger v-if="slots.trigger" as-child><slot name="trigger" /></DialogTrigger>
    <DialogPortal>
      <DialogOverlay class="g-dialog-overlay" />
      <DialogContent class="g-dialog" v-bind="description ? {} : { 'aria-describedby': 'undefined' }">
        <div class="g-dialog__header">
          <DialogTitle class="g-dialog__title">{{ title }}</DialogTitle>
          <DialogClose v-if="showClose" as-child>
            <GIconButton variant="ghost" intent="neutral" size="32" :ariaLabel="closeLabel">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
            </GIconButton>
          </DialogClose>
        </div>
        <div class="g-dialog__body">
          <DialogDescription v-if="description" class="g-dialog__description">{{ description }}</DialogDescription>
          <slot />
        </div>
        <div v-if="slots.footer" class="g-dialog__footer"><slot name="footer" :close="() => (open = false)" /></div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
