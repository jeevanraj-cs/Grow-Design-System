import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import GCollapsible from './GCollapsible.vue'

const render = (props: object = {}) =>
  mount(GCollapsible, { props: { title: '3 repositories', ...props }, slots: { preview: () => h('div', { class: 'first' }, 'one'), default: () => h('div', { class: 'rest' }, 'two') }, attachTo: document.body })

describe('GCollapsible', () => {
  it('title is a heading; preview is always shown; content hidden when closed', async () => {
    const w = render()
    await new Promise((r) => setTimeout(r, 30))
    expect(w.find('h3').text()).toBe('3 repositories')
    expect(w.find('.first').exists()).toBe(true)
    expect(w.find('.g-collapsible__trigger').attributes('aria-expanded')).toBe('false')
    expect(w.find('.rest').exists()).toBe(false)
    w.unmount()
  })

  it('clicking the trigger opens it and emits update:open', async () => {
    const w = render()
    await w.find('.g-collapsible__trigger').trigger('click')
    expect(w.emitted('update:open')?.[0]).toEqual([true])
    await new Promise((r) => setTimeout(r, 30))
    expect(w.find('.rest').exists()).toBe(true)
    expect(w.find('.g-collapsible__trigger').attributes('aria-expanded')).toBe('true')
    w.unmount()
  })

  it('controlled open and disabled', async () => {
    const w = render({ open: true })
    await new Promise((r) => setTimeout(r, 30))
    expect(w.find('.rest').exists()).toBe(true)
    w.unmount()
    const d = render({ disabled: true })
    await d.find('.g-collapsible__trigger').trigger('click')
    expect(d.emitted('update:open')).toBeUndefined()
    d.unmount()
  })

  it('trigger is named by the title', () => {
    const w = render()
    const t = w.find('.g-collapsible__trigger')
    expect(t.attributes('aria-labelledby')).toBe(w.find('h3').attributes('id'))
    w.unmount()
  })
})
