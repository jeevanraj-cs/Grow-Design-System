import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import GTooltip from './GTooltip.vue'

const trigger = () => h('button', { type: 'button' }, 'Info')
let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined })

describe('GTooltip', () => {
  it('renders only the trigger when closed', () => {
    w = mount(GTooltip, { props: { title: 'Help' }, slots: { default: trigger }, attachTo: document.body })
    expect(w.find('button').text()).toBe('Info')
    expect(document.body.querySelector('.g-tooltip')).toBeNull()
  })

  it('open: shows title and description in a tooltip with side data', async () => {
    w = mount(GTooltip, { props: { open: true, title: 'Help', description: 'More detail', side: 'bottom' }, slots: { default: trigger }, attachTo: document.body })
    await new Promise((r) => setTimeout(r, 50))
    const tip = document.body.querySelector('.g-tooltip') as HTMLElement
    expect(tip).not.toBeNull()
    expect(tip.querySelector('.g-tooltip__title')?.textContent).toBe('Help')
    expect(tip.querySelector('.g-tooltip__description')?.textContent).toBe('More detail')
    expect(document.body.querySelector('[role="tooltip"]')).not.toBeNull()
  })

  it('content slot replaces title and description', async () => {
    w = mount(GTooltip, { props: { open: true }, slots: { default: trigger, content: () => h('b', 'Custom') }, attachTo: document.body })
    await new Promise((r) => setTimeout(r, 50))
    expect(document.body.querySelector('.g-tooltip b')?.textContent).toBe('Custom')
    expect(document.body.querySelector('.g-tooltip__title')).toBeNull()
  })

  it('trigger is described by the tooltip when open', async () => {
    w = mount(GTooltip, { props: { open: true, title: 'Help' }, slots: { default: trigger }, attachTo: document.body })
    await new Promise((r) => setTimeout(r, 50))
    expect(w.find('button').attributes('aria-describedby')).toBeTruthy()
  })
})
