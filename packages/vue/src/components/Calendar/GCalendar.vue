<script setup lang="ts">
import { computed } from 'vue'
import { parseDate } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'
import {
  CalendarCell, CalendarCellTrigger, CalendarGrid, CalendarGridBody, CalendarGridHead, CalendarGridRow, CalendarHeadCell, CalendarHeader, CalendarHeading, CalendarNext, CalendarPrev, CalendarRoot,
  RangeCalendarCell, RangeCalendarCellTrigger, RangeCalendarGrid, RangeCalendarGridBody, RangeCalendarGridHead, RangeCalendarGridRow, RangeCalendarHeadCell, RangeCalendarHeader, RangeCalendarHeading, RangeCalendarNext, RangeCalendarPrev, RangeCalendarRoot,
} from 'reka-ui'
import GButton from '../Button/GButton.vue'
import GIconButton from '../IconButton/GIconButton.vue'

/** A date as text, `YYYY-MM-DD`. */
export type GDateString = string
export interface GDateRange {
  start?: GDateString
  end?: GDateString
}

const props = withDefaults(
  defineProps<{
    range?: boolean
    min?: GDateString
    max?: GDateString
    /** Return true for days that cannot be picked. Receives `YYYY-MM-DD`. */
    isDateDisabled?: (date: GDateString) => boolean
    disabled?: boolean
    readonly?: boolean
    locale?: string
    /** 0 = Sunday … 6 = Saturday. Default: from the locale. */
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
    /** Accessible name of the calendar. Translate this. */
    label?: string
    showActions?: boolean
    applyLabel?: string
    cancelLabel?: string
    prevLabel?: string
    nextLabel?: string
  }>(),
  {
    range: false, min: undefined, max: undefined, isDateDisabled: undefined, disabled: false, readonly: false, locale: 'en-US', weekStartsOn: undefined,
    label: 'Calendar', showActions: false, applyLabel: 'Apply', cancelLabel: 'Cancel', prevLabel: 'Previous month', nextLabel: 'Next month',
  },
)
const model = defineModel<GDateString | GDateRange | undefined>()
const emit = defineEmits<{ apply: [value: GDateString | GDateRange | undefined]; cancel: [] }>()

const parse = (s?: string): DateValue | undefined => {
  try { return s ? parseDate(s) : undefined } catch { return undefined }
}

const single = computed({
  get: () => (typeof model.value === 'string' ? parse(model.value) : undefined),
  set: (v: DateValue | undefined) => { model.value = v?.toString() },
})
const ranged = computed({
  get: () => {
    const v = model.value
    return v && typeof v === 'object' ? { start: parse(v.start), end: parse(v.end) } : { start: undefined, end: undefined }
  },
  set: (v: { start?: DateValue; end?: DateValue }) => { model.value = { start: v.start?.toString(), end: v.end?.toString() } },
})
const placeholder = computed(() => parse(typeof model.value === 'string' ? model.value : model.value?.start))

// The single and range parts have the same names and slots, so one template drives both.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const P = computed<Record<string, any>>(() =>
  props.range
    ? { Root: RangeCalendarRoot, Header: RangeCalendarHeader, Heading: RangeCalendarHeading, Prev: RangeCalendarPrev, Next: RangeCalendarNext, Grid: RangeCalendarGrid, GridHead: RangeCalendarGridHead, GridRow: RangeCalendarGridRow, HeadCell: RangeCalendarHeadCell, GridBody: RangeCalendarGridBody, Cell: RangeCalendarCell, Trigger: RangeCalendarCellTrigger }
    : { Root: CalendarRoot, Header: CalendarHeader, Heading: CalendarHeading, Prev: CalendarPrev, Next: CalendarNext, Grid: CalendarGrid, GridHead: CalendarGridHead, GridRow: CalendarGridRow, HeadCell: CalendarHeadCell, GridBody: CalendarGridBody, Cell: CalendarCell, Trigger: CalendarCellTrigger },
)
const rootModel = computed({
  get: () => (props.range ? ranged.value : single.value),
  set: (v: never) => { if (props.range) ranged.value = v; else single.value = v },
})
const rootProps = computed(() => ({
  minValue: parse(props.min),
  maxValue: parse(props.max),
  isDateDisabled: props.isDateDisabled ? (d: DateValue) => props.isDateDisabled!(d.toString()) : undefined,
  disabled: props.disabled,
  readonly: props.readonly,
  locale: props.locale,
  weekStartsOn: props.weekStartsOn,
  placeholder: placeholder.value,
  fixedWeeks: true,
  weekdayFormat: 'short' as const,
  calendarLabel: props.label,
  preventDeselect: !props.range,
}))
</script>

<template>
  <component :is="P.Root" v-slot="{ weekDays, grid }" v-model="rootModel" v-bind="rootProps" :class="['g-calendar', { 'g-calendar--range': range }]">
    <div v-if="$slots.presets" class="g-calendar__presets"><slot name="presets" /></div>
    <component :is="P.Header" class="g-calendar__header">
      <component :is="P.Heading" class="g-calendar__heading" />
      <div class="g-calendar__nav">
        <component :is="P.Prev" as-child>
          <GIconButton variant="ghost" intent="neutral" size="28" :ariaLabel="prevLabel">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 4-4 4 4 4" /></svg>
          </GIconButton>
        </component>
        <component :is="P.Next" as-child>
          <GIconButton variant="ghost" intent="neutral" size="28" :ariaLabel="nextLabel">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 4 4 4-4 4" /></svg>
          </GIconButton>
        </component>
      </div>
    </component>

    <component :is="P.Grid" v-for="month in grid" :key="month.value.toString()" class="g-calendar__grid">
      <component :is="P.GridHead">
        <component :is="P.GridRow" class="g-calendar__grid-head-row">
          <component :is="P.HeadCell" v-for="day in weekDays" :key="day" class="g-calendar__weekday">{{ day }}</component>
        </component>
      </component>
      <component :is="P.GridBody">
        <component :is="P.GridRow" v-for="(week, i) in month.rows" :key="`w${i}`" class="g-calendar__grid-row">
          <component :is="P.Cell" v-for="d in week" :key="d.toString()" :date="d" class="g-calendar__cell">
            <component :is="P.Trigger" :day="d" :month="month.value" class="g-calendar__day" />
          </component>
        </component>
      </component>
    </component>

    <div v-if="showActions" class="g-calendar__actions">
      <GButton variant="outlined" intent="neutral" size="36" @click="emit('cancel')">{{ cancelLabel }}</GButton>
      <GButton size="36" @click="emit('apply', model)">{{ applyLabel }}</GButton>
    </div>
  </component>
</template>
