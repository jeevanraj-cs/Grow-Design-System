import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import GCheckbox from './GCheckbox.vue'
import GRadio from '../Radio/GRadio.vue'
import GRadioGroup from '../Radio/GRadioGroup.vue'
import GSwitch from '../Switch/GSwitch.vue'

// Reka renders the control as a fragment (button + hidden form input), so look the element up by role.
const box = (w: ReturnType<typeof mount>, role: string) => w.find(`[role="${role}"]`)

describe('GCheckbox', () => {
  it('is a checkbox with size class, unchecked by default', () => {
    const w = mount(GCheckbox, { attrs: { 'aria-label': 'Accept' } })
    const el = box(w, 'checkbox')
    expect(el.attributes('aria-checked')).toBe('false')
    expect(el.attributes('aria-label')).toBe('Accept')
    expect(el.classes()).toEqual(expect.arrayContaining(['g-checkbox', 'g-checkbox--size-24']))
  })

  it('toggles and emits update:modelValue', async () => {
    const w = mount(GCheckbox)
    await box(w, 'checkbox').trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual([true])
    expect(box(w, 'checkbox').attributes('data-state')).toBe('checked')
  })

  it('indeterminate', () => {
    const el = box(mount(GCheckbox, { props: { modelValue: 'indeterminate' } }), 'checkbox')
    expect(el.attributes('aria-checked')).toBe('mixed')
    expect(el.attributes('data-state')).toBe('indeterminate')
  })

  it('disabled does not toggle; invalid sets aria-invalid; size 20', async () => {
    const d = mount(GCheckbox, { props: { disabled: true } })
    await box(d, 'checkbox').trigger('click')
    expect(d.emitted('update:modelValue')).toBeUndefined()
    const i = box(mount(GCheckbox, { props: { invalid: true, size: '20' } }), 'checkbox')
    expect(i.attributes('aria-invalid')).toBe('true')
    expect(i.classes()).toContain('g-checkbox--size-20')
  })
})

describe('GSwitch', () => {
  it('is a switch with a thumb that toggles', async () => {
    const w = mount(GSwitch, { attrs: { 'aria-label': 'Wi-Fi' } })
    const el = box(w, 'switch')
    expect(el.classes()).toEqual(expect.arrayContaining(['g-switch', 'g-switch--size-24']))
    expect(el.find('.g-switch__thumb').exists()).toBe(true)
    await el.trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual([true])
    expect(box(w, 'switch').attributes('aria-checked')).toBe('true')
  })

  it('disabled does not toggle', async () => {
    const w = mount(GSwitch, { props: { disabled: true } })
    await box(w, 'switch').trigger('click')
    expect(w.emitted('update:modelValue')).toBeUndefined()
  })
})

describe('GRadioGroup / GRadio', () => {
  const render = (props: object = {}) =>
    mount(GRadioGroup, {
      props: { modelValue: 'b', ...props },
      slots: { default: () => [h(GRadio, { value: 'a', 'aria-label': 'A' }), h(GRadio, { value: 'b', 'aria-label': 'B' })] },
      attachTo: document.body,
    })

  it('renders a radiogroup; the checked value is selected', () => {
    const w = render()
    expect(box(w, 'radiogroup').exists() || w.attributes('role') === 'radiogroup').toBe(true)
    const radios = w.findAll('[role="radio"]')
    expect(radios).toHaveLength(2)
    expect(radios[1].attributes('aria-checked')).toBe('true')
    expect(radios[0].attributes('aria-checked')).toBe('false')
    w.unmount()
  })

  it('selecting emits update:modelValue; children take the group size', async () => {
    const w = render({ size: '20' })
    const radios = w.findAll('[role="radio"]')
    expect(radios[0].classes()).toContain('g-radio--size-20')
    await radios[0].trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['a'])
    w.unmount()
  })
})
