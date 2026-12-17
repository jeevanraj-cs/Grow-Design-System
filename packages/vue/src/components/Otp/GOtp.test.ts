import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import GOtp from './GOtp.vue'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 50))
const render = (props: object = {}) => mount(GOtp, { props: { ariaLabel: 'Code', ...props }, attachTo: document.body })

describe('GOtp', () => {
  it('renders `length` named boxes in a labelled group', async () => {
    w = render({ length: 4 })
    await tick()
    const cells = w.findAll('.g-otp__cell')
    expect(cells.length).toBe(4)
    expect(cells[0].attributes('aria-label')).toBe('Character 1 of 4')
    expect(w.find('[role="group"]').attributes('aria-label')).toBe('Code')
  })

  it('shows the value one character per box', async () => {
    w = render({ length: 4, modelValue: '48' })
    await tick()
    expect(w.findAll('.g-otp__cell').map((i) => (i.element as HTMLInputElement).value)).toEqual(['4', '8', '', ''])
  })

  it('typing fills the boxes, updates the model and emits complete when full', async () => {
    w = render({ length: 3 })
    await tick()
    const cells = w.findAll('.g-otp__cell')
    for (const [i, d] of ['1', '2', '3'].entries()) {
      await cells[i].setValue(d)
      await tick()
    }
    expect(w.emitted('update:modelValue')?.slice(-1)[0]).toEqual(['123'])
    expect(w.emitted('complete')?.[0]).toEqual(['123'])
  })

  it('label, description, invalid, mask and disabled', async () => {
    w = render({ length: 3, label: 'Verification code', description: 'We sent it by SMS', invalid: true, mask: true, disabled: true })
    await tick()
    const g = w.find('[role="group"]')
    expect(g.attributes('aria-labelledby')).toBe(w.find('.g-otp__label').attributes('id'))
    expect(g.attributes('aria-describedby')).toBe(w.find('.g-otp__description').attributes('id'))
    const c = w.find('.g-otp__cell')
    expect(c.classes()).toContain('g-field--invalid')
    expect(c.attributes('type')).toBe('password')
    expect(c.attributes('disabled')).toBeDefined()
  })
})
