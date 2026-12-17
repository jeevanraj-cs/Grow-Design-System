import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import GInlineMessage from './GInlineMessage.vue'

describe('GInlineMessage', () => {
  it('renders title and description with intent and size classes', () => {
    const w = mount(GInlineMessage, { props: { intent: 'success', size: 'l', title: 'Looks good', description: 'Email is free' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-inline-message--success', 'g-inline-message--l']))
    expect(w.find('.g-inline-message__title').text()).toBe('Looks good')
    expect(w.find('.g-inline-message__description').text()).toBe('Email is free')
  })

  it('defaults: info, m, polite status; no description element when empty', () => {
    const w = mount(GInlineMessage, { props: { title: 'Tip' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-inline-message--info', 'g-inline-message--m']))
    expect(w.attributes('role')).toBe('status')
    expect(w.find('.g-inline-message__description').exists()).toBe(false)
  })

  it('error is an alert; role can be overridden or removed', () => {
    expect(mount(GInlineMessage, { props: { intent: 'error', title: 'x' } }).attributes('role')).toBe('alert')
    expect(mount(GInlineMessage, { props: { intent: 'error', title: 'x', role: 'status' } }).attributes('role')).toBe('status')
    expect(mount(GInlineMessage, { props: { title: 'x', role: 'none' } }).attributes('role')).toBeUndefined()
  })

  it('icon is hidden from assistive tech; default slot replaces description', () => {
    const w = mount(GInlineMessage, { props: { title: 'x' }, slots: { default: 'Custom <b>text</b>' } })
    expect(w.find('.g-inline-message__icon').attributes('aria-hidden')).toBe('true')
    expect(w.find('.g-inline-message__description').html()).toContain('<b>text</b>')
  })
})
