import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import GInput from './GInput.vue'
import GTextarea from '../Textarea/GTextarea.vue'
import GSearchbar from '../Searchbar/GSearchbar.vue'

describe('GInput', () => {
  it('wrapper classes and attribute routing', () => {
    const w = mount(GInput, { attrs: { placeholder: 'Name', class: 'extra', name: 'n' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-field', 'g-input', 'g-input--size-m', 'extra']))
    const input = w.find('input')
    expect(input.attributes('placeholder')).toBe('Name')
    expect(input.attributes('name')).toBe('n')
    expect(input.classes()).toContain('g-field__control')
    expect(w.attributes('placeholder')).toBeUndefined()
  })

  it('v-model', async () => {
    const w = mount(GInput, { props: { modelValue: 'a', 'onUpdate:modelValue': (v: unknown) => w.setProps({ modelValue: v as string }) } })
    expect(w.find('input').element.value).toBe('a')
    await w.find('input').setValue('abc')
    expect(w.props('modelValue')).toBe('abc')
  })

  it('invalid and disabled', () => {
    const w = mount(GInput, { props: { invalid: true, disabled: true, readonly: true } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-field--invalid', 'g-field--disabled']))
    const i = w.find('input')
    expect(i.attributes('aria-invalid')).toBe('true')
    expect(i.attributes('disabled')).toBeDefined()
    expect(i.attributes('readonly')).toBeDefined()
  })

  it('renders icon and units slots', () => {
    const w = mount(GInput, { slots: { 'icon-left': '<i />', 'icon-right': '<b />', units: 'kg' } })
    expect(w.findAll('.g-field__icon')).toHaveLength(2)
    expect(w.find('.g-field__units').text()).toBe('kg')
  })

  it('size class', () => {
    expect(mount(GInput, { props: { size: 'xl' } }).classes()).toContain('g-input--size-xl')
  })
})

describe('GTextarea', () => {
  it('renders a textarea in a field', async () => {
    const w = mount(GTextarea, { props: { size: 'l', invalid: true }, attrs: { rows: 3 } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-field', 'g-textarea', 'g-textarea--size-l', 'g-field--invalid']))
    const t = w.find('textarea')
    expect(t.attributes('rows')).toBe('3')
    expect(t.attributes('aria-invalid')).toBe('true')
    await t.setValue('hi')
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['hi'])
  })
})

describe('GSearchbar', () => {
  it('is a search landmark with a default icon and no clear button when empty', () => {
    const w = mount(GSearchbar)
    expect(w.attributes('role')).toBe('search')
    expect(w.classes()).toEqual(expect.arrayContaining(['g-field', 'g-searchbar', 'g-searchbar--size-m']))
    expect(w.find('.g-field__icon svg').exists()).toBe(true)
    expect(w.find('.g-searchbar__button').exists()).toBe(false)
  })

  it('shows a clear button with text, clears and emits', async () => {
    const w = mount(GSearchbar, { props: { modelValue: 'abc', 'onUpdate:modelValue': (v: unknown) => w.setProps({ modelValue: v as string }) } })
    const btn = w.find('.g-searchbar__button')
    expect(btn.attributes('aria-label')).toBe('Clear search')
    await btn.trigger('click')
    expect(w.emitted('clear')).toHaveLength(1)
    expect(w.props('modelValue')).toBe('')
    expect(w.find('.g-searchbar__button').exists()).toBe(false)
  })

  it('utilities slot', () => {
    const w = mount(GSearchbar, { slots: { utilities: '<span class="u" />' } })
    expect(w.find('.g-searchbar__utilities .u').exists()).toBe(true)
  })

  it('no clear button when disabled', () => {
    expect(mount(GSearchbar, { props: { modelValue: 'x', disabled: true } }).find('.g-searchbar__button').exists()).toBe(false)
  })
})
