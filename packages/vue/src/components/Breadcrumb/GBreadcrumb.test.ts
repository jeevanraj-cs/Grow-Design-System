import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import GBreadcrumb from './GBreadcrumb.vue'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 50))
const items = (n: number) => Array.from({ length: n }, (_, i) => ({ label: `P${i + 1}`, href: `/p${i + 1}` }))

describe('GBreadcrumb', () => {
  it('is a named nav with an ordered list; the last item is the current page', () => {
    w = mount(GBreadcrumb, { props: { items: items(3) } })
    expect(w.find('nav').attributes('aria-label')).toBe('Breadcrumb')
    expect(w.find('ol').exists()).toBe(true)
    const links = w.findAll('a.g-breadcrumb__link')
    expect(links.map((a) => a.attributes('href'))).toEqual(['/p1', '/p2'])
    const cur = w.find('[aria-current="page"]')
    expect(cur.text()).toBe('P3')
    expect(cur.element.tagName).toBe('SPAN')
  })

  it('separators are hidden from assistive tech and one fewer than items', () => {
    w = mount(GBreadcrumb, { props: { items: items(3) } })
    const seps = w.findAll('.g-breadcrumb__separator')
    expect(seps.length).toBe(2)
    expect(seps[0].attributes('aria-hidden')).toBe('true')
  })

  it('long trails keep first and last items and fold the rest into a menu', async () => {
    w = mount(GBreadcrumb, { props: { items: items(7), maxItems: 4, moreLabel: 'More' }, attachTo: document.body })
    expect(w.findAll('.g-breadcrumb__link, .g-breadcrumb__current').map((e) => e.text())).toEqual(['P1', 'P6', 'P7'])
    const btn = w.find('.g-breadcrumb__ellipsis')
    expect(btn.attributes('aria-label')).toBe('More')
    await btn.trigger('keydown', { key: 'ArrowDown' })
    await tick()
    const menu = Array.from(document.body.querySelectorAll('.g-breadcrumb__menu-item')).map((e) => e.textContent)
    expect(menu).toEqual(['P2', 'P3', 'P4', 'P5'])
  })

  it('does not fold when it fits; disabled items have no href', () => {
    w = mount(GBreadcrumb, { props: { items: [{ label: 'A', href: '/a', disabled: true }, { label: 'B' }], maxItems: 4 } })
    expect(w.find('.g-breadcrumb__ellipsis').exists()).toBe(false)
    const a = w.find('a')
    expect(a.attributes('href')).toBeUndefined()
    expect(a.attributes('aria-disabled')).toBe('true')
  })

  it('item slot replaces the link (for router links)', () => {
    w = mount(GBreadcrumb, { props: { items: items(2) }, slots: { item: '<template #item="{ item, current }"><b class="x">{{ item.label }}-{{ current }}</b></template>' } })
    expect(w.findAll('.x').map((e) => e.text())).toEqual(['P1-false', 'P2-true'])
  })
})
