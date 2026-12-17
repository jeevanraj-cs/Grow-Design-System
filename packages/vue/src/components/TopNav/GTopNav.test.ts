import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { GTopNav, GTopNavMenuItem, GTopNavNotification, GTopNavUser } from '.'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 50))

describe('GTopNav', () => {
  it('is a header with start, search and actions areas', () => {
    w = mount(GTopNav, { slots: { start: '<b class="logo">Grow</b>', search: '<input class="s" />', actions: '<i class="act" />' } })
    expect(w.element.tagName).toBe('HEADER')
    expect(w.find('.g-top-nav__start .logo').exists()).toBe(true)
    expect(w.find('.g-top-nav__search .s').exists()).toBe(true)
    expect(w.find('.g-top-nav__actions .act').exists()).toBe(true)
  })

  it('omits empty areas', () => {
    w = mount(GTopNav)
    expect(w.find('.g-top-nav__start').exists()).toBe(false)
    expect(w.find('.g-top-nav__actions').exists()).toBe(false)
  })
})

describe('GTopNavNotification', () => {
  it('is a named button; active adds a dot and changes the name', async () => {
    w = mount(GTopNavNotification)
    expect(w.attributes('aria-label')).toBe('Notifications')
    expect(w.find('.g-top-nav__dot').exists()).toBe(false)
    await w.setProps({ active: true })
    expect(w.attributes('aria-label')).toBe('Notifications, new')
    expect(w.find('.g-top-nav__dot').attributes('aria-hidden')).toBe('true')
  })

  it('click reaches the parent handler', async () => {
    let n = 0
    w = mount(GTopNavNotification, { attrs: { onClick: () => n++ } })
    await w.trigger('click')
    expect(n).toBe(1)
  })
})

describe('GTopNavUser', () => {
  it('avatar and name by default, with initials and detail', () => {
    w = mount(GTopNavUser, { props: { name: 'Cara Nguyen', detail: 'Designer', initials: 'CN' } })
    expect(w.find('.g-top-nav__user-name').text()).toBe('Cara Nguyen')
    expect(w.find('.g-top-nav__user-detail').text()).toBe('Designer')
    expect(w.text()).toContain('CN')
    expect(w.find('.g-top-nav__user-chevron').exists()).toBe(false)
  })

  it('name only hides the avatar; avatar only hides the name but keeps an accessible name', () => {
    w = mount(GTopNavUser, { props: { name: 'Cara', initials: 'C', display: 'name' } })
    expect(w.find('.g-avatar').exists()).toBe(false)
    w.unmount()
    w = mount(GTopNavUser, { props: { name: 'Cara', initials: 'C', display: 'avatar' } })
    expect(w.find('.g-top-nav__user-name').exists()).toBe(false)
    expect(w.attributes('aria-label')).toBe('Cara')
  })

  it('with a menu slot it is a menu button with a chevron that opens the items', async () => {
    w = mount(GTopNavUser, { props: { name: 'Cara', initials: 'C' }, slots: { menu: () => [h(GTopNavMenuItem, { label: 'Profile', href: '/me' }), h(GTopNavMenuItem, { label: 'Sign out' })] }, attachTo: document.body })
    const btn = w.find('button')
    expect(w.find('.g-top-nav__user-chevron').exists()).toBe(true)
    await btn.trigger('keydown', { key: 'ArrowDown' })
    await tick()
    const items = Array.from(document.body.querySelectorAll('.g-top-nav__menu-item')).map((e) => e.textContent)
    expect(items).toEqual(['Profile', 'Sign out'])
    expect(document.body.querySelector('a.g-top-nav__menu-item')?.getAttribute('href')).toBe('/me')
  })
})
