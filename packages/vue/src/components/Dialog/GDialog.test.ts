import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import GDialog from './GDialog.vue'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 50))
const q = (s: string) => document.body.querySelector(s) as HTMLElement | null

const render = (props: object = {}, slots: Record<string, () => unknown> = {}) =>
  mount(GDialog, { props: { title: 'Invite teammates', ...props }, slots: { default: () => h('p', { class: 'body' }, 'Body'), ...slots } as never, attachTo: document.body })

describe('GDialog', () => {
  it('renders nothing when closed; trigger opens it', async () => {
    w = render({}, { trigger: () => h('button', { class: 'open' }, 'Open') })
    await tick()
    expect(q('[role="dialog"]')).toBeNull()
    w.find('.open').element.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await tick()
    expect(w.emitted('update:open')?.[0]).toEqual([true])
    expect(q('[role="dialog"]')).not.toBeNull()
  })

  it('open: title, body, footer, overlay and a named close button', async () => {
    w = render({ open: true }, { footer: () => h('button', { class: 'ok' }, 'OK') })
    await tick()
    const d = q('[role="dialog"]')!
    expect(d.querySelector('.g-dialog__title')?.textContent).toBe('Invite teammates')
    expect(d.getAttribute('aria-labelledby')).toBe(d.querySelector('.g-dialog__title')?.id)
    expect(q('.g-dialog-overlay')).not.toBeNull()
    expect(d.querySelector('.body')).not.toBeNull()
    expect(d.querySelector('.g-dialog__footer .ok')).not.toBeNull()
    expect(d.querySelector('.g-dialog__header button')?.getAttribute('aria-label')).toBe('Close')
  })

  it('close button emits update:open false', async () => {
    w = render({ open: true })
    await tick()
    ;(q('.g-dialog__header button') as HTMLElement).click()
    await tick()
    expect(w.emitted('update:open')?.slice(-1)[0]).toEqual([false])
  })

  it('description is linked; showClose false hides the button; no footer without the slot', async () => {
    w = render({ open: true, description: 'Add people', showClose: false })
    await tick()
    const d = q('[role="dialog"]')!
    expect(d.querySelector('.g-dialog__description')?.textContent).toBe('Add people')
    expect(d.getAttribute('aria-describedby')).toBe(d.querySelector('.g-dialog__description')?.id)
    expect(d.querySelector('.g-dialog__header button')).toBeNull()
    expect(d.querySelector('.g-dialog__footer')).toBeNull()
  })
})
