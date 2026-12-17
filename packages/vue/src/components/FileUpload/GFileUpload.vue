<script setup lang="ts">
import { ref } from 'vue'
import GIconButton from '../IconButton/GIconButton.vue'
import { formatBytes, matchesAccept } from './accept'
import type { GFileRejectReason } from './accept'

export interface GUploadFile {
  id: string
  name: string
  /** Bytes. */
  size?: number
  status?: 'uploaded' | 'error'
  /** Shown instead of the size, for example the error text. */
  message?: string
}
export interface GFileRejection {
  file: File
  reason: GFileRejectReason
}

const props = withDefaults(
  defineProps<{
    files?: GUploadFile[]
    /** Same as the HTML `accept` attribute: `.pdf,image/*`. */
    accept?: string
    multiple?: boolean
    /** Largest file in bytes. */
    maxSize?: number
    disabled?: boolean
    title?: string
    description?: string
    removeLabel?: (name: string) => string
    formatSize?: (bytes: number) => string
  }>(),
  {
    files: () => [], accept: undefined, multiple: true, maxSize: undefined, disabled: false, title: 'Drop files or browse', description: undefined,
    removeLabel: (n: string) => `Remove ${n}`, formatSize: formatBytes,
  },
)
const emit = defineEmits<{ select: [files: File[]]; reject: [rejections: GFileRejection[]]; remove: [id: string] }>()

const input = ref<HTMLInputElement>()
const dragging = ref(false)

function take(list: FileList | File[] | null | undefined) {
  if (!list || props.disabled) return
  const all = Array.from(list)
  const picked = props.multiple ? all : all.slice(0, 1)
  const ok: File[] = []
  const bad: GFileRejection[] = []
  for (const file of picked) {
    if (!matchesAccept(file, props.accept)) bad.push({ file, reason: 'type' })
    else if (props.maxSize !== undefined && file.size > props.maxSize) bad.push({ file, reason: 'size' })
    else ok.push(file)
  }
  if (ok.length) emit('select', ok)
  if (bad.length) emit('reject', bad)
}
function onChange(e: Event) {
  const el = e.target as HTMLInputElement
  take(el.files)
  el.value = '' // lets the same file be chosen again
}
function onDrop(e: DragEvent) {
  dragging.value = false
  take(e.dataTransfer?.files)
}
</script>

<template>
  <div class="g-file-upload">
    <label
      class="g-file-upload__dropzone"
      :data-drag="dragging ? '' : undefined"
      :data-disabled="disabled ? '' : undefined"
      @dragenter.prevent="!disabled && (dragging = true)"
      @dragover.prevent="!disabled && (dragging = true)"
      @dragleave.prevent="dragging = false"
      @drop.prevent="onDrop"
    >
      <input ref="input" type="file" class="g-visually-hidden" :accept="accept" :multiple="multiple" :disabled="disabled" @change="onChange" />
      <span class="g-file-upload__icon" aria-hidden="true">
        <slot name="icon">
          <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 27V8m0 0-7 7m7-7 7 7M7 27v3a3 3 0 0 0 3 3h20a3 3 0 0 0 3-3v-3" /></svg>
        </slot>
      </span>
      <span class="g-file-upload__text">
        <span class="g-file-upload__title">{{ title }}</span>
        <span v-if="description" class="g-file-upload__description">{{ description }}</span>
      </span>
    </label>

    <ul v-if="files.length" class="g-file-upload__list">
      <li v-for="f in files" :key="f.id" class="g-file-upload__file" :data-status="f.status ?? 'uploaded'">
        <span class="g-file-upload__file-icon" aria-hidden="true">
          <svg v-if="f.status === 'error'" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6" /><path d="M8 5v3.5M8 11h.01" /></svg>
          <svg v-else viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2H5a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 5 14h6a1.5 1.5 0 0 0 1.5-1.5V5L9.5 2Z" /><path d="M9.5 2v3h3" /></svg>
        </span>
        <span class="g-file-upload__file-text">
          <span class="g-file-upload__file-name">{{ f.name }}</span>
          <span v-if="f.message || f.size !== undefined" class="g-file-upload__file-meta">{{ f.message ?? formatSize(f.size!) }}</span>
        </span>
        <GIconButton variant="ghost" intent="neutral" size="28" :ariaLabel="removeLabel(f.name)" @click="emit('remove', f.id)">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4 4 12" /></svg>
        </GIconButton>
      </li>
    </ul>
  </div>
</template>
