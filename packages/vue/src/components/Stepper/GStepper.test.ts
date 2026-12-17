import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import GStepper from './GStepper.vue'
import GStepperItem from './GStepperItem.vue'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const tick = () => new Promise((r) => setTimeout(r, 50))

const render = (props: object = {}, itemSlots: Record<string, () => unknown> = {}) =>
  mount(GStepper, {
    props: { modelValue: 2, ...props },
    slots: { default: () => [1, 2, 3].map((n) => h(GStepperItem, { step: n, title: `Step ${n}`, description: n === 1 ? 'Done first' : undefined, disabled: n === 3 && !!(props as { lockThird?: boolean }).lockThird }, itemSlots)) },
    attachTo: document.body,
  })
const states = () => Array.from(document.body.querySelectorAll('.g-stepper__item')).map((e) => e.getAttribute('data-state'))

describe('GStepper', () => {
  it('derives completed, active and inactive from the current step', async () => {
    w = render()
    await tick()
    expect(states()).toEqual(['completed', 'active', 'inactive'])
    expect(w.findAll('.g-stepper__title').map((t) => t.text())).toEqual(['Step 1', 'Step 2', 'Step 3'])
    expect(w.find('.g-stepper__description').text()).toBe('Done first')
  })

  it('indicators: check when completed, number otherwise; dot and icon models', async () => {
    w = render()
    await tick()
    const ind = w.findAll('.g-stepper__indicator')
    expect(ind[0].find('svg').exists()).toBe(true)
    expect(ind[1].text()).toBe('2')
    expect(ind[2].text()).toBe('3')
    await w.setProps({ indicator: 'dot' })
    expect(w.findAll('.g-stepper__dot').length).toBe(2)
  })

  it('icon model uses the icon slot for steps that are not completed', async () => {
    w = render({ indicator: 'icon' }, { icon: () => h('i', { class: 'ico' }) })
    await tick()
    expect(w.findAll('.ico').length).toBe(2)
  })

  it('shape class and one trigger button per step', async () => {
    w = render({ shape: 'squared' })
    await tick()
    expect(w.classes()).toContain('g-stepper--squared')
    expect(w.findAll('button.g-stepper__trigger').length).toBe(3)
  })

  it('the last item has a separator element that CSS hides; others show it', async () => {
    w = render()
    await tick()
    expect(w.findAll('.g-stepper__separator').length).toBe(3)
  })
})
