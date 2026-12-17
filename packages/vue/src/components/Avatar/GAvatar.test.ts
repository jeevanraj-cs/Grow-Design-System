import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import GAvatar from './GAvatar.vue'
import GAvatarGroup from './GAvatarGroup'

describe('GAvatar', () => {
  it('renders fallback initials with default classes', () => {
    const w = mount(GAvatar, { slots: { default: 'JR' } })
    expect(w.text()).toBe('JR')
    expect(w.classes()).toEqual(expect.arrayContaining(['g-avatar', 'g-avatar--size-md']))
    expect(w.find('img').exists()).toBe(false)
  })

  it('renders an image with alt as role=img', () => {
    const w = mount(GAvatar, { props: { src: '/a.png', alt: 'Jeevan' }, slots: { default: 'JR' } })
    expect(w.find('img').attributes('src')).toBe('/a.png')
    expect(w.attributes('role')).toBe('img')
    expect(w.attributes('aria-label')).toBe('Jeevan')
  })

  it('falls back to the slot when the image fails', async () => {
    const w = mount(GAvatar, { props: { src: '/broken.png' }, slots: { default: 'JR' } })
    await w.find('img').trigger('error')
    expect(w.find('img').exists()).toBe(false)
    expect(w.text()).toBe('JR')
  })

  it('maps size and shape', () => {
    const w = mount(GAvatar, { props: { size: '2xl', shape: 'rounded' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-avatar--size-2xl', 'g-avatar--rounded']))
  })
})

const avatars = () => ['AK', 'BL', 'CM', 'DN'].map((t) => h(GAvatar, null, () => t))

describe('GAvatarGroup', () => {
  it('is a labelled group, stacked by default, children use the group size', () => {
    const w = mount(GAvatarGroup, { props: { ariaLabel: 'Team', size: 'sm' }, slots: { default: avatars } })
    expect(w.classes()).toEqual(expect.arrayContaining(['g-avatar-group', 'g-avatar-group--stacked']))
    expect(w.attributes('role')).toBe('group')
    expect(w.attributes('aria-label')).toBe('Team')
    expect(w.findAll('.g-avatar')).toHaveLength(4)
    expect(w.find('.g-avatar').classes()).toContain('g-avatar--size-sm')
  })

  it('spaced layout', () => {
    expect(mount(GAvatarGroup, { props: { layout: 'spaced' }, slots: { default: avatars } }).classes()).toContain('g-avatar-group--spaced')
  })

  it('max shows N avatars and a +rest overflow', () => {
    const w = mount(GAvatarGroup, { props: { max: 3 }, slots: { default: avatars } })
    const items = w.findAll('.g-avatar')
    expect(items).toHaveLength(4) // 3 + overflow
    expect(items[3].text()).toBe('+1')
    expect(items[3].attributes('aria-label')).toBe('1 more')
    expect(items[3].attributes('role')).toBe('img')
  })

  it('no overflow when max is not exceeded', () => {
    const w = mount(GAvatarGroup, { props: { max: 10 }, slots: { default: avatars } })
    expect(w.findAll('.g-avatar')).toHaveLength(4)
    expect(w.find('.g-avatar-group__overflow').exists()).toBe(false)
  })
})
