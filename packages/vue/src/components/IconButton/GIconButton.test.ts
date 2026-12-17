import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import GIconButton from './GIconButton.vue'

const base = { ariaLabel: 'Close' }

describe('GIconButton', () => {
  it('sets aria-label, classes and icon', () => {
    const w = mount(GIconButton, { props: base, slots: { default: '<svg />' } })
    expect(w.attributes('aria-label')).toBe('Close')
    expect(w.attributes('type')).toBe('button')
    expect(w.classes()).toEqual(
      expect.arrayContaining(['g-button', 'g-icon-button', 'g-button--solid', 'g-button--brand', 'g-icon-button--size-40']),
    )
    expect(w.find('.g-button__icon svg').exists()).toBe(true)
  })

  it('maps props to classes', () => {
    const w = mount(GIconButton, { props: { ...base, variant: 'ghost', intent: 'neutral', size: '64' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-button--ghost', 'g-button--neutral', 'g-icon-button--size-64']))
  })

  it('emits click; blocked when disabled or loading', async () => {
    const ok = mount(GIconButton, { props: base })
    await ok.trigger('click')
    expect(ok.emitted('click')).toHaveLength(1)
    const dis = mount(GIconButton, { props: { ...base, disabled: true } })
    await dis.trigger('click')
    expect(dis.emitted('click')).toBeUndefined()
    const load = mount(GIconButton, { props: { ...base, loading: true } })
    await load.trigger('click')
    expect(load.emitted('click')).toBeUndefined()
  })

  it('loading shows spinner instead of icon and sets aria-busy', () => {
    const w = mount(GIconButton, { props: { ...base, loading: true }, slots: { default: '<svg />' } })
    expect(w.attributes('aria-busy')).toBe('true')
    expect(w.find('.g-button__spinner').exists()).toBe(true)
    expect(w.find('.g-button__icon').exists()).toBe(false)
  })
})
