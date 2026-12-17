import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import GCombobox from './GCombobox.vue'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 60))
const qa = (s: string) => Array.from(document.body.querySelectorAll<HTMLElement>(s))

const options = [
  { value: 'design', label: 'Design', description: 'Product design' },
  { value: 'eng', label: 'Engineering' },
  { value: 'mkt', label: 'Marketing', disabled: true },
]
const render = (props: object = {}, slots = {}) => mount(GCombobox, { props: { options, placeholder: 'Pick one', ...props }, slots, attachTo: document.body })

describe('GCombobox', () => {
  it('has a combobox input with placeholder; options hidden until opened', async () => {
    w = render()
    await tick()
    const input = w.find('input')
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('placeholder')).toBe('Pick one')
    expect(qa('[role="option"]').length).toBe(0)
  })

  it('toggle button opens the list with every option and a description', async () => {
    w = render()
    await w.find('.g-combobox__trigger').trigger('click')
    await tick()
    expect(w.emitted('update:open')?.[0]).toEqual([true])
    const items = qa('[role="option"]')
    expect(items.map((i) => i.querySelector('.g-combobox__item-label')?.textContent)).toEqual(['Design', 'Engineering', 'Marketing'])
    expect(items[0].querySelector('.g-combobox__item-description')?.textContent).toBe('Product design')
    expect(items[2].hasAttribute('data-disabled')).toBe(true)
  })

  it('choosing an option sets the value and shows its label', async () => {
    w = render({ open: true })
    await tick()
    qa('[role="option"]')[1].click()
    await tick()
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['eng'])
  })

  it('typing filters the list; no match shows the empty text', async () => {
    w = render({ open: true })
    await tick()
    const input = w.find('input')
    await input.setValue('eng')
    await tick()
    expect(qa('[role="option"]').map((i) => i.textContent?.trim())).toEqual(['Engineering'])
    await input.setValue('zzz')
    await tick()
    expect(qa('[role="option"]:not(.g-combobox__empty)').length).toBe(0)
    expect(document.body.textContent).toContain('No results')
  })

  it('multiple: value is an array, chips show the labels and a box is shown', async () => {
    w = render({ open: true, multiple: true, modelValue: ['design'] })
    await tick()
    expect(w.findAll('.g-combobox__chip').map((c) => c.text())).toEqual(['Design'])
    expect(qa('.g-combobox__box').length).toBe(3)
    qa('[role="option"]')[1].click()
    await tick()
    expect(w.emitted('update:modelValue')?.[0]).toEqual([['design', 'eng']])
  })

  it('invalid and disabled', async () => {
    w = render({ invalid: true, disabled: true })
    await tick()
    expect(w.find('.g-field').classes()).toContain('g-field--invalid')
    expect(w.find('.g-field').classes()).toContain('g-field--disabled')
    expect(w.find('input').attributes('aria-invalid')).toBe('true')
  })

  it('option-leading slot renders per option', async () => {
    w = render({ open: true }, { 'option-leading': '<i class="lead" />' })
    await tick()
    expect(qa('.g-combobox__lead .lead').length).toBe(3)
  })
})
