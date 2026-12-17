import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import GPagination from './GPagination.vue'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 50))
const render = (props: object = {}, slots = {}) => mount(GPagination, { props: { total: 240, page: 1, ...props }, slots, attachTo: document.body })

describe('GPagination', () => {
  it('numbers: summary, page buttons with the current one marked, ellipsis, named arrows', async () => {
    w = render({ page: 5 })
    await tick()
    expect(w.find('.g-pagination__summary').text()).toBe('41–50 of 240')
    const current = w.find('[aria-current="page"]')
    expect(current.text()).toBe('5')
    expect(w.findAll('.g-pagination__ellipsis').length).toBe(2)
    expect(w.find('button[aria-label="Previous page"]').exists()).toBe(true)
    expect(w.find('button[aria-label="Next page"]').exists()).toBe(true)
    expect(w.find('button[aria-label="Page 24"]').exists()).toBe(true)
  })

  it('clicking a number or next changes the page', async () => {
    w = render({ page: 1 })
    await tick()
    await w.find('button[aria-label="Page 3"]').trigger('click')
    expect(w.emitted('update:page')?.[0]).toEqual([3])
    await w.find('button[aria-label="Next page"]').trigger('click')
    expect(w.emitted('update:page')?.length).toBe(2)
  })

  it('first page disables previous; last page disables next', async () => {
    w = render({ page: 1 })
    await tick()
    expect(w.find('button[aria-label="Previous page"]').attributes('disabled')).toBeDefined()
    await w.setProps({ page: 24 })
    await tick()
    expect(w.find('button[aria-label="Next page"]').attributes('disabled')).toBeDefined()
    expect(w.find('.g-pagination__summary').text()).toBe('231–240 of 240')
  })

  it('entry: typing a page and pressing enter clamps and emits', async () => {
    w = render({ variant: 'entry', page: 2 })
    await tick()
    expect(w.find('.g-pagination__entry').text()).toContain('of 24')
    const input = w.find('input')
    await input.setValue('99')
    await w.find('form').trigger('submit')
    expect(w.emitted('update:page')?.slice(-1)[0]).toEqual([24])
  })

  it('load-more: button emits loadMore and moves on; summary says Showing', async () => {
    w = render({ variant: 'load-more', page: 1 })
    await tick()
    expect(w.find('.g-pagination__summary').text()).toBe('Showing 10 of 240')
    await w.find('.g-pagination__section button').trigger('click')
    expect(w.emitted('loadMore')).toHaveLength(1)
    expect(w.emitted('update:page')?.[0]).toEqual([2])
  })

  it('formatSummary, hideSummary and page-size slot', async () => {
    w = render({ formatSummary: (r: { from: number; to: number; total: number }) => `${r.from}-${r.to}/${r.total}` }, { 'page-size': '<span class="ps">10 per page</span>' })
    await tick()
    expect(w.find('.g-pagination__summary').text()).toBe('1-10/240')
    expect(w.find('.ps').exists()).toBe(true)
    await w.setProps({ hideSummary: true })
    expect(w.find('.g-pagination__summary').exists()).toBe(false)
  })
})
