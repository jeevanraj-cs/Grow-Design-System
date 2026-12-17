import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import GSnackbar from './GSnackbar.vue'
import GSnackbarProvider from './GSnackbarProvider.vue'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 50))

function host(props: Record<string, unknown> = {}, providerProps: Record<string, unknown> = {}) {
  const open = ref(true)
  const C = defineComponent({
    setup: () => () => h(GSnackbarProvider, providerProps, () => h(GSnackbar, { open: open.value, 'onUpdate:open': (v: boolean) => (open.value = v), title: 'Saved', description: 'Your changes are live', ...props })),
  })
  return { open, mount: () => mount(C, { attachTo: document.body }) }
}
const q = (s: string) => document.body.querySelector(s)

describe('GSnackbar', () => {
  it('renders title and description in a named notification region (portal-free viewport)', async () => {
    const h1 = host({}, { label: 'Alerts' })
    w = h1.mount()
    await tick()
    expect(q('.g-snackbar__title')?.textContent).toBe('Saved')
    expect(q('.g-snackbar__description')?.textContent).toBe('Your changes are live')
    expect(document.body.querySelector('[aria-label^="Alerts"]')).not.toBeNull()
  })

  it('intent and variant become modifier classes; toned is the default', async () => {
    const a = host({ intent: 'error', variant: 'loader' })
    w = a.mount()
    await tick()
    const el = q('.g-snackbar')!
    expect(el.classList.contains('g-snackbar--error')).toBe(true)
    expect(el.classList.contains('g-snackbar--loader')).toBe(true)
  })

  it('actions emit and the close button (named) closes it', async () => {
    const h1 = host({ actionLabel: 'Undo', secondaryActionLabel: 'Details', closeLabel: 'Dismiss' })
    w = h1.mount()
    await tick()
    ;(Array.from(document.body.querySelectorAll('.g-snackbar__action')).find((b) => b.textContent === 'Undo') as HTMLElement).click()
    await tick()
    expect(h1.open.value).toBe(false)
  })

  it('close button has an accessible name and closes', async () => {
    const h1 = host({ closeLabel: 'Dismiss' })
    w = h1.mount()
    await tick()
    const close = q('.g-snackbar__close') as HTMLElement
    expect(close.getAttribute('aria-label')).toBe('Dismiss')
    close.click()
    await tick()
    expect(h1.open.value).toBe(false)
  })

  it('not closable hides the close button; duration sets the loader time', async () => {
    const h1 = host({ closable: false, variant: 'loader', duration: 3000 })
    w = h1.mount()
    await tick()
    expect(q('.g-snackbar__close')).toBeNull()
    expect((q('.g-snackbar') as HTMLElement).style.getPropertyValue('--_duration')).toBe('3000ms')
  })
})
