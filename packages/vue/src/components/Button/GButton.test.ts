import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import GButton from './GButton.vue'

describe('GButton', () => {
  it('renders label with default classes and type=button', () => {
    const w = mount(GButton, { slots: { default: 'Save' } })
    expect(w.text()).toBe('Save')
    expect(w.classes()).toEqual(expect.arrayContaining(['g-button', 'g-button--solid', 'g-button--brand', 'g-button--size-40']))
    expect(w.attributes('type')).toBe('button')
  })

  it('maps props to classes', () => {
    const w = mount(GButton, { props: { variant: 'outlined', intent: 'danger', size: '28' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-button--outlined', 'g-button--danger', 'g-button--size-28']))
  })

  it('renders icon slots only when provided', () => {
    expect(mount(GButton).findAll('.g-button__icon')).toHaveLength(0)
    const w = mount(GButton, { slots: { 'icon-left': '<i />', 'icon-right': '<b />' } })
    expect(w.findAll('.g-button__icon')).toHaveLength(2)
  })

  it('emits click', async () => {
    const w = mount(GButton)
    await w.trigger('click')
    expect(w.emitted('click')).toHaveLength(1)
  })

  it('is disabled and does not emit click', async () => {
    const w = mount(GButton, { props: { disabled: true } })
    expect(w.attributes('disabled')).toBeDefined()
    await w.trigger('click')
    expect(w.emitted('click')).toBeUndefined()
  })

  it('loading: aria-busy, spinner, still focusable, no click', async () => {
    const w = mount(GButton, { props: { loading: true } })
    expect(w.attributes('aria-busy')).toBe('true')
    expect(w.attributes('aria-disabled')).toBe('true')
    expect(w.attributes('disabled')).toBeUndefined()
    expect(w.find('.g-button__spinner').exists()).toBe(true)
    await w.trigger('click')
    expect(w.emitted('click')).toBeUndefined()
  })

  it('passes type=submit', () => {
    expect(mount(GButton, { props: { type: 'submit' } }).attributes('type')).toBe('submit')
  })
})
