import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import GBadge from './GBadge.vue'

describe('GBadge', () => {
  it('renders label with default classes', () => {
    const w = mount(GBadge, { slots: { default: 'Active' } })
    expect(w.text()).toBe('Active')
    expect(w.classes()).toEqual(expect.arrayContaining(['g-badge', 'g-badge--toned', 'g-badge--brand', 'g-badge--size-m']))
    expect(w.classes()).not.toContain('g-badge--rounded')
  })

  it('maps props to classes', () => {
    const w = mount(GBadge, { props: { variant: 'solid', intent: 'danger', size: 'xl', shape: 'rounded' } })
    expect(w.classes()).toEqual(
      expect.arrayContaining(['g-badge--solid', 'g-badge--danger', 'g-badge--size-xl', 'g-badge--rounded']),
    )
  })

  it('renders icon slots only when provided, hidden from assistive tech', () => {
    expect(mount(GBadge).findAll('.g-badge__icon')).toHaveLength(0)
    const w = mount(GBadge, { slots: { 'icon-left': '<i />', 'icon-right': '<b />' } })
    const icons = w.findAll('.g-badge__icon')
    expect(icons).toHaveLength(2)
    expect(icons[0].attributes('aria-hidden')).toBe('true')
  })
})
