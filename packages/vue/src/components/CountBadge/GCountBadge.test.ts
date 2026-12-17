import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import GCountBadge from './GCountBadge.vue'

describe('GCountBadge', () => {
  it('renders the count with default classes', () => {
    const w = mount(GCountBadge, { slots: { default: '12' } })
    expect(w.text()).toBe('12')
    expect(w.classes()).toEqual(expect.arrayContaining(['g-count-badge', 'g-count-badge--size-m']))
    expect(w.classes()).not.toContain('g-count-badge--fully-rounded')
  })

  it('maps size and shape to classes', () => {
    const w = mount(GCountBadge, { props: { size: 'xl', shape: 'fully-rounded' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-count-badge--size-xl', 'g-count-badge--fully-rounded']))
  })

  it('passes aria-label to the root', () => {
    expect(mount(GCountBadge, { attrs: { 'aria-label': '3 unread' } }).attributes('aria-label')).toBe('3 unread')
  })
})
