import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import { GSideNav, GSideNavHeading, GSideNavItem, GSideNavSeparator, GSideNavSubItem } from '.'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 40))

function nav(props: Record<string, unknown> = {}) {
  const collapsed = ref(false)
  const C = defineComponent({
    setup: () => () =>
      h(GSideNav, { collapsed: collapsed.value, 'onUpdate:collapsed': (v: boolean) => (collapsed.value = v), ...props }, {
        default: () => [
          h(GSideNavHeading, { label: 'Workspace' }),
          h(GSideNavItem, { label: 'Home', href: '/', selected: true, shortcut: 'G H' }, { icon: () => h('i', { class: 'ic' }) }),
          h(GSideNavItem, { label: 'Billing', tag: 'New' }),
          h(GSideNavItem, { label: 'Archive', href: '/a', disabled: true }),
          h(GSideNavSeparator),
          h(GSideNavItem, { label: 'Settings' }, { default: () => [h(GSideNavSubItem, { label: 'Profile', href: '/p', selected: true }), h(GSideNavSubItem, { label: 'Team', href: '/t' })] }),
        ],
      }),
  })
  return { collapsed, mount: () => mount(C, { attachTo: document.body }) }
}

describe('GSideNav', () => {
  it('is a named nav; the selected item is aria-current and decorative icons are hidden', () => {
    w = nav({ label: 'Main menu' }).mount()
    expect(w.find('nav').attributes('aria-label')).toBe('Main menu')
    const home = w.find('a[href="/"]')
    expect(home.attributes('aria-current')).toBe('page')
    expect(home.find('.g-side-nav__icon').attributes('aria-hidden')).toBe('true')
    expect(home.find('.g-side-nav__shortcut').text()).toBe('G H')
    expect(w.find('.g-side-nav__tag').text()).toBe('New')
  })

  it('variant becomes a class; heading and separator render', () => {
    w = nav({ variant: 'sharp' }).mount()
    expect(w.find('nav').classes()).toContain('g-side-nav--sharp')
    expect(w.find('.g-side-nav__heading').text()).toBe('Workspace')
    expect(w.find('[role="separator"]').exists()).toBe(true)
  })

  it('disabled item has no href, is aria-disabled', () => {
    w = nav().mount()
    const a = w.findAll('.g-side-nav__item').find((e) => e.text().includes('Archive'))!
    expect(a.attributes('href')).toBeUndefined()
    expect(a.attributes('aria-disabled')).toBe('true')
  })

  it('sub-menu opens and closes from its button (aria-expanded)', async () => {
    w = nav().mount()
    const btn = w.findAll('button.g-side-nav__item').find((e) => e.text().includes('Settings'))!
    expect(btn.attributes('aria-expanded')).toBe('false')
    await btn.trigger('click'); await tick()
    expect(btn.attributes('aria-expanded')).toBe('true')
    expect(document.body.textContent).toContain('Profile')
    expect(w.find('a[href="/p"]').attributes('aria-current')).toBe('page')
  })

  it('toggle collapses to an icon-only rail and names the button', async () => {
    const n = nav({ collapseLabel: 'Shrink', expandLabel: 'Grow' })
    w = n.mount()
    const t = w.find('.g-side-nav__toggle')
    expect(t.attributes('aria-label')).toBe('Shrink')
    await t.trigger('click'); await tick()
    expect(n.collapsed.value).toBe(true)
    expect(w.find('nav').classes()).toContain('g-side-nav--collapsed')
    expect(w.find('.g-side-nav__toggle').attributes('aria-label')).toBe('Grow')
    expect(w.find('a[href="/"]').attributes('aria-label')).toBe('Home')
  })

  it('collapsed: clicking an item with a sub-menu expands the sidebar and opens it', async () => {
    const n = nav()
    w = n.mount()
    await w.find('.g-side-nav__toggle').trigger('click'); await tick()
    const btn = w.findAll('button.g-side-nav__item').find((e) => e.attributes('aria-label') === 'Settings')!
    await btn.trigger('click'); await tick()
    expect(n.collapsed.value).toBe(false)
    expect(w.findAll('button.g-side-nav__item').find((e) => e.text().includes('Settings'))!.attributes('aria-expanded')).toBe('true')
  })

  it('can hide the toggle', () => {
    w = nav({ collapsible: false }).mount()
    expect(w.find('.g-side-nav__toggle').exists()).toBe(false)
  })
})
