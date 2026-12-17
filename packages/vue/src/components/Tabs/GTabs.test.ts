import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { GTab, GTabs, GTabsList, GTabsPanel } from './index'

const render = (props: object = {}) =>
  mount(GTabs, {
    props: { modelValue: 'a', ...props },
    slots: {
      default: () => [
        h(GTabsList, { 'aria-label': 'Sections' }, () => [
          h(GTab, { value: 'a' }, { default: () => 'One', icon: () => h('svg'), badge: () => h('span', { class: 'bdg' }, '3') }),
          h(GTab, { value: 'b' }, () => 'Two'),
          h(GTab, { value: 'c', disabled: true }, () => 'Three'),
        ]),
        h(GTabsPanel, { value: 'a' }, () => 'Panel A'),
        h(GTabsPanel, { value: 'b' }, () => 'Panel B'),
      ],
    },
    attachTo: document.body,
  })

describe('GTabs', () => {
  it('tablist, tabs and the selected panel', () => {
    const w = render()
    expect(w.find('[role="tablist"]').attributes('aria-label')).toBe('Sections')
    const tabs = w.findAll('[role="tab"]')
    expect(tabs).toHaveLength(3)
    expect(tabs[0].attributes('aria-selected')).toBe('true')
    expect(tabs[1].attributes('aria-selected')).toBe('false')
    expect(w.find('[role="tabpanel"]').text()).toBe('Panel A')
    expect(w.findAll('[role="tabpanel"]').filter((p) => !p.element.hasAttribute('hidden'))).toHaveLength(1)
    w.unmount()
  })

  it('classes: variant, shape and size', () => {
    const f = render({ size: 'l', shape: 'rounded' })
    expect(f.classes()).toEqual(expect.arrayContaining(['g-tabs', 'g-tabs--filled', 'g-tabs--size-l', 'g-tabs--rounded']))
    f.unmount()
    const s = render({ variant: 'stroked', shape: 'rounded' })
    expect(s.classes()).toContain('g-tabs--stroked')
    expect(s.classes()).not.toContain('g-tabs--rounded')
    s.unmount()
  })

  it('clicking a tab selects it and emits update:modelValue', async () => {
    const w = render()
    const b = w.findAll('[role="tab"]')[1]
    await b.trigger('mousedown', { button: 0 })
    await b.trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['b'])
    w.unmount()
  })

  it('disabled tab; icon and badge slots', () => {
    const w = render()
    const tabs = w.findAll('[role="tab"]')
    expect(tabs[2].attributes('data-disabled')).toBeDefined()
    expect(tabs[0].find('.g-tab__icon svg').exists()).toBe(true)
    expect(tabs[0].find('.bdg').exists()).toBe(true)
    expect(tabs[1].find('.g-tab__icon').exists()).toBe(false)
    w.unmount()
  })
})
