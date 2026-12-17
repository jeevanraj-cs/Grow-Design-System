import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { GAccordion, GAccordionItem } from './index'

const render = (props: object = {}) =>
  mount(GAccordion, {
    props,
    slots: {
      default: () => [
        h(GAccordionItem, { value: 'a', title: 'First' }, { default: () => 'Body A', icon: () => h('svg', { class: 'lead' }), badge: () => h('i', { class: 'bdg' }) }),
        h(GAccordionItem, { value: 'b', title: 'Second' }, () => 'Body B'),
        h(GAccordionItem, { value: 'c', title: 'Third', disabled: true }, () => 'Body C'),
      ],
    },
    attachTo: document.body,
  })

const open = (w: ReturnType<typeof mount>) => w.findAll('.g-accordion__trigger').map((t) => t.attributes('aria-expanded'))
const click = async (w: ReturnType<typeof mount>, i: number) => w.findAll('.g-accordion__trigger')[i].trigger('click')

describe('GAccordion', () => {
  it('renders a heading button per item, closed by default', () => {
    const w = render()
    expect(w.findAll('h3.g-accordion__header')).toHaveLength(3)
    expect(open(w)).toEqual(['false', 'false', 'false'])
    expect(w.find('.g-accordion__title').text()).toBe('First')
    w.unmount()
  })

  it('single: opening another closes the first; clicking the open one closes it (collapsible)', async () => {
    const w = render({ modelValue: 'a' })
    expect(open(w)).toEqual(['true', 'false', 'false'])
    await click(w, 1)
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['b'])
    w.unmount()
    const c = render({ modelValue: 'a' })
    await click(c, 0)
    expect(c.emitted('update:modelValue')?.[0]).toEqual([undefined])
    c.unmount()
  })

  it('collapsible=false keeps one open', async () => {
    const w = render({ modelValue: 'a', collapsible: false })
    await click(w, 0)
    expect(w.emitted('update:modelValue')).toBeUndefined()
    w.unmount()
  })

  it('multiple: several open at once', async () => {
    const w = render({ multiple: true, modelValue: ['a'] })
    await click(w, 1)
    expect(w.emitted('update:modelValue')?.[0]).toEqual([['a', 'b']])
    w.unmount()
  })

  it('disabled item does not toggle; slots render', async () => {
    const w = render()
    await click(w, 2)
    expect(w.emitted('update:modelValue')).toBeUndefined()
    expect(w.findAll('.g-accordion__trigger')[2].attributes('data-disabled')).toBeDefined()
    expect(w.find('.lead').exists()).toBe(true)
    expect(w.find('.bdg').exists()).toBe(true)
    w.unmount()
  })

  it('trigger exposes its expanded state and the open region', async () => {
    const w = render({ modelValue: 'a' })
    await new Promise((r) => setTimeout(r, 50))
    const t = w.findAll('.g-accordion__trigger')[0]
    expect(t.attributes('aria-controls')).toBeTruthy()
    expect(w.find('.g-accordion__content[data-state="open"]').exists()).toBe(true)
    expect(t.attributes('aria-expanded')).toBe('true')
    w.unmount()
  })
})
