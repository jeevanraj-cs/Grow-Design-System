import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import GCalendar from './GCalendar.vue'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 50))
const render = (props: object = {}, slots = {}) => mount(GCalendar, { props: { locale: 'en-US', ...props }, slots, attachTo: document.body })
const day = (iso: string) => document.body.querySelector<HTMLElement>(`[data-value="${iso}"]`)!

describe('GCalendar', () => {
  it('shows the month of the value with a heading and 7 weekday headers', async () => {
    w = render({ modelValue: '2026-12-15' })
    await tick()
    expect(w.find('.g-calendar__heading').text()).toBe('December 2026')
    expect(w.findAll('.g-calendar__weekday').length).toBe(7)
    expect(day('2026-12-15').hasAttribute('data-selected')).toBe(true)
    expect(day('2026-12-15').getAttribute('aria-label')).toBeTruthy()
  })

  it('clicking a day sets an ISO string', async () => {
    w = render({ modelValue: '2026-12-15' })
    await tick()
    day('2026-12-20').click()
    await tick()
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['2026-12-20'])
  })

  it('previous / next buttons are named and change the month', async () => {
    w = render({ modelValue: '2026-12-15' })
    await tick()
    const next = w.find('button[aria-label="Next month"]')
    expect(next.exists()).toBe(true)
    await next.trigger('click')
    await tick()
    expect(w.find('.g-calendar__heading').text()).toBe('January 2027')
  })

  it('min, max and isDateDisabled disable days', async () => {
    w = render({ modelValue: '2026-12-15', min: '2026-12-10', max: '2026-12-25', isDateDisabled: (d: string) => d === '2026-12-12' })
    await tick()
    expect(day('2026-12-05').hasAttribute('data-disabled')).toBe(true)
    expect(day('2026-12-28').hasAttribute('data-disabled')).toBe(true)
    expect(day('2026-12-12').hasAttribute('data-disabled')).toBe(true)
    expect(day('2026-12-11').hasAttribute('data-disabled')).toBe(false)
  })

  it('range: first click reports the start; a full value highlights the days between', async () => {
    w = render({ range: true, modelValue: { start: undefined, end: undefined } })
    await tick()
    day('2026-12-10').click()
    await tick()
    expect(w.emitted('update:modelValue')?.[0]).toEqual([{ start: '2026-12-10' }])
    await w.setProps({ modelValue: { start: '2026-12-10', end: '2026-12-14' } })
    await tick()
    expect(day('2026-12-12').hasAttribute('data-selected')).toBe(true)
    expect(day('2026-12-12').hasAttribute('data-selection-start')).toBe(false)
    expect(day('2026-12-10').hasAttribute('data-selection-start')).toBe(true)
    expect(day('2026-12-14').hasAttribute('data-selection-end')).toBe(true)
  })

  it('presets slot and apply / cancel buttons', async () => {
    w = render({ modelValue: '2026-12-15', showActions: true }, { presets: '<button class="p">Today</button>' })
    await tick()
    expect(w.find('.g-calendar__presets .p').exists()).toBe(true)
    const [cancel, apply] = w.findAll('.g-calendar__actions button')
    await apply.trigger('click')
    await cancel.trigger('click')
    expect(w.emitted('apply')?.[0]).toEqual(['2026-12-15'])
    expect(w.emitted('cancel')).toHaveLength(1)
  })
})
