<script setup lang="ts">
import { computed, useSlots } from 'vue'

export type GMetricTrend = 'positive' | 'negative'

const props = withDefaults(
  defineProps<{
    title: string
    value: string | number
    trend?: GMetricTrend
    trendValue?: string
    trendFilled?: boolean
    trendIcon?: boolean
    trendLabel?: string
  }>(),
  { trend: undefined, trendValue: undefined, trendFilled: true, trendIcon: true, trendLabel: undefined },
)

const slots = useSlots()
const label = computed(() => props.trendLabel ?? (props.trend === 'positive' ? 'Increase' : 'Decrease'))
</script>

<template>
  <div class="g-metric-card">
    <span v-if="slots.icon" class="g-metric-card__icon" aria-hidden="true"><slot name="icon" /></span>
    <div class="g-metric-card__main">
      <div class="g-metric-card__title-row">
        <span class="g-metric-card__title">{{ title }}</span>
        <span v-if="slots.info" class="g-metric-card__info"><slot name="info" /></span>
      </div>
      <div class="g-metric-card__value-row">
        <span class="g-metric-card__value">{{ value }}</span>
        <span
          v-if="trend && trendValue"
          class="g-trend"
          :class="[`g-trend--${trend}`, { 'g-trend--filled': trendFilled }]"
        >
          <svg v-if="trendIcon" class="g-trend__icon" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path v-if="trend === 'positive'" d="M3 8.5 8.5 3M4.5 3h4v4" />
            <path v-else d="M3 3.5 8.5 9M4.5 9h4V5" />
          </svg>
          <span class="g-visually-hidden">{{ label }} </span>{{ trendValue }}
        </span>
      </div>
    </div>
    <div v-if="slots.graph" class="g-metric-card__graph"><slot name="graph" /></div>
  </div>
</template>
