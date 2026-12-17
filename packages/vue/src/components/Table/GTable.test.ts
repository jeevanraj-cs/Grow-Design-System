import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import GTable from './GTable.vue'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 30))
const data = [
  { id: 'a', name: 'Cara', age: 31 },
  { id: 'b', name: 'Abe', age: 45 },
  { id: 'c', name: 'Bo', age: 22 },
]
const columns = [{ key: 'name', header: 'Name', sortable: true }, { key: 'age', header: 'Age', sortable: true, align: 'end' as const }]
const render = (props: Record<string, unknown> = {}) => mount(GTable, { props: { data, columns, rowId: 'id', label: 'People', ...props }, attachTo: document.body })
const names = (m: ReturnType<typeof mount>) => m.findAll('tbody tr').map((r) => r.findAll('td')[0].text())

describe('GTable', () => {
  it('renders a named table with column headers and rows', () => {
    w = render()
    expect(w.find('table').attributes('aria-label')).toBe('People')
    expect(w.findAll('th').map((t) => t.text())).toEqual(['Name', 'Age'])
    expect(names(w)).toEqual(['Cara', 'Abe', 'Bo'])
    expect(w.findAll('th')[1].classes()).toContain('g-table__th--end')
  })

  it('sorts ascending, descending, then back to the original order (aria-sort follows)', async () => {
    w = render()
    const btn = () => w!.findAll('th')[0].find('button')
    expect(w.findAll('th')[0].attributes('aria-sort')).toBe('none')
    await btn().trigger('click'); await tick()
    expect(names(w)).toEqual(['Abe', 'Bo', 'Cara'])
    expect(w.findAll('th')[0].attributes('aria-sort')).toBe('ascending')
    await btn().trigger('click'); await tick()
    expect(names(w)).toEqual(['Cara', 'Bo', 'Abe'])
    expect(w.findAll('th')[0].attributes('aria-sort')).toBe('descending')
    await btn().trigger('click'); await tick()
    expect(names(w)).toEqual(['Cara', 'Abe', 'Bo'])
    expect(w.emitted('update:sorting')?.slice(-1)[0]).toEqual([null])
  })

  it('sorts numbers by value', async () => {
    w = render()
    await w.findAll('th')[1].find('button').trigger('click'); await tick()
    expect(w.findAll('tbody tr').map((r) => r.findAll('td')[1].text())).toEqual(['22', '31', '45'])
  })

  it('selectable adds named checkboxes; row and select-all update the selection by id', async () => {
    w = render({ selectable: true })
    const boxes = w.findAll('[role="checkbox"]')
    expect(boxes.length).toBe(4)
    expect(boxes[0].attributes('aria-label')).toBe('Select all rows')
    expect(boxes[1].attributes('aria-label')).toBe('Select row 1')
    await boxes[2].trigger('click'); await tick()
    expect(w.emitted('update:selection')?.slice(-1)[0]).toEqual([['b']])
    expect(w.findAll('tbody tr')[1].attributes('data-selected')).toBeDefined()
    await w.setProps({ selection: ['a', 'b', 'c'] }); await tick()
    expect(w.findAll('[role="checkbox"]')[0].attributes('aria-checked')).toBe('true')
    await w.setProps({ selection: ['a'] }); await tick()
    expect(w.findAll('[role="checkbox"]')[0].attributes('aria-checked')).toBe('mixed')
  })

  it('cell and header slots, stroked class, and clickable rows with keyboard', async () => {
    w = mount(GTable, {
      props: { data, columns: [...columns, { key: 'actions', header: 'Actions', hideHeader: true }], rowId: 'id', clickable: true, stroked: false },
      slots: { 'cell-actions': '<template #cell-actions="{ row }"><button class="act">{{ row.name }}</button></template>' },
      attachTo: document.body,
    })
    expect(w.find('table').classes()).not.toContain('g-table--stroked')
    expect(w.findAll('.act').map((b) => b.text())).toEqual(['Cara', 'Abe', 'Bo'])
    expect(w.find('th:last-child .g-visually-hidden').text()).toBe('Actions')
    const row = w.findAll('tbody tr')[1]
    expect(row.attributes('tabindex')).toBe('0')
    await row.trigger('click')
    await row.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('rowClick')?.map((e) => (e[0] as { name: string }).name)).toEqual(['Abe', 'Abe'])
  })
})
