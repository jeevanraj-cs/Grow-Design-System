import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import GSeparator from './GSeparator.vue'

describe('GSeparator', () => {
  it('is a horizontal separator by default', () => {
    const w = mount(GSeparator)
    expect(w.classes()).toEqual(expect.arrayContaining(['g-separator', 'g-separator--horizontal']))
    expect(w.attributes('role')).toBe('separator')
    expect(w.attributes('aria-orientation')).toBeUndefined()
  })

  it('vertical sets aria-orientation', () => {
    const w = mount(GSeparator, { props: { orientation: 'vertical' } })
    expect(w.classes()).toContain('g-separator--vertical')
    expect(w.attributes('aria-orientation')).toBe('vertical')
  })

  it('strong adds the modifier', () => {
    expect(mount(GSeparator, { props: { strong: true } }).classes()).toContain('g-separator--strong')
  })

  it('decorative removes semantics', () => {
    const w = mount(GSeparator, { props: { decorative: true, orientation: 'vertical' } })
    expect(w.attributes('role')).toBe('none')
    expect(w.attributes('aria-orientation')).toBeUndefined()
  })
})
