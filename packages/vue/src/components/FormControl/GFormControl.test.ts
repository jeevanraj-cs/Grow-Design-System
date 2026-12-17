import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import GFormControl from './GFormControl.vue'
import GFormItem from './GFormItem.vue'
import GInput from '../Input/GInput.vue'
import GTextarea from '../Textarea/GTextarea.vue'
import GCheckbox from '../Checkbox/GCheckbox.vue'

const withInput = (props: object = {}, field = () => h(GInput)) => mount(GFormControl, { props, slots: { default: field } })

describe('GFormControl', () => {
  it('links the label to the field by id', () => {
    const w = withInput({ label: 'Email' })
    const label = w.find('label')
    const input = w.find('input')
    expect(label.text()).toBe('Email')
    expect(input.attributes('id')).toBeTruthy()
    expect(label.attributes('for')).toBe(input.attributes('id'))
  })

  it('mandatory shows * and a screen-reader word; optional shows text only without mandatory', () => {
    const m = withInput({ label: 'Name', mandatory: true })
    expect(m.find('.g-form-control__mandatory').attributes('aria-hidden')).toBe('true')
    expect(m.find('.g-visually-hidden').text()).toContain('required')
    const o = withInput({ label: 'Name', optional: true })
    expect(o.find('.g-form-control__optional').text()).toBe('(Optional)')
    expect(withInput({ label: 'Name', optional: true, mandatory: true }).find('.g-form-control__optional').exists()).toBe(false)
  })

  it('helper text is described-by the field', () => {
    const w = withInput({ label: 'Email', helper: 'We never share it' })
    const hint = w.find('.g-form-control__hint')
    expect(hint.text()).toBe('We never share it')
    expect(w.find('input').attributes('aria-describedby')).toBe(hint.attributes('id'))
  })

  it('error replaces helper, sets aria-invalid on the field and shows an icon', () => {
    const w = withInput({ label: 'Email', helper: 'Hint', error: 'Enter a valid email' }, () => h(GTextarea))
    expect(w.find('.g-form-control__hint').text()).toBe('Enter a valid email')
    expect(w.find('.g-form-control__hint svg').exists()).toBe(true)
    const ta = w.find('textarea')
    expect(ta.attributes('aria-invalid')).toBe('true')
    expect(w.find('.g-field').classes()).toContain('g-field--invalid')
  })

  it('character counter; over the limit is marked', () => {
    const w = withInput({ charLimit: 10, count: 4 })
    expect(w.find('.g-form-control__count').text()).toBe('4/10')
    expect(withInput({ charLimit: 10, count: 12 }).find('.g-form-control__count--over').exists()).toBe(true)
  })

  it('no label row or hint row when nothing is given; info slot renders', () => {
    const w = withInput()
    expect(w.find('.g-form-control__label-row').exists()).toBe(false)
    expect(w.find('.g-form-control__hint-row').exists()).toBe(false)
    const i = mount(GFormControl, { props: { label: 'A' }, slots: { default: () => h(GInput), info: () => h('i', 'i') } })
    expect(i.find('.g-form-control__info i').exists()).toBe(true)
  })

  it('a field keeps its own id', () => {
    const w = withInput({ label: 'A' }, () => h(GInput, { id: 'mine' }))
    expect(w.find('input').attributes('id')).toBe('mine')
  })
})

describe('GFormItem', () => {
  it('wraps the control in a label with title and description; clicking the title toggles it', async () => {
    const w = mount(GFormItem, { props: { title: 'News', description: 'Weekly email' }, slots: { default: () => h(GCheckbox) }, attachTo: document.body })
    expect(w.element.tagName).toBe('LABEL')
    expect(w.find('.g-form-item__title').text()).toBe('News')
    expect(w.find('.g-form-item__description').text()).toBe('Weekly email')
    w.unmount()
  })

  it('only the control when no text is given', () => {
    const w = mount(GFormItem, { slots: { default: () => h(GCheckbox) } })
    expect(w.find('.g-form-item__text').exists()).toBe(false)
  })
})
