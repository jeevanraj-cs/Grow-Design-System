import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import GButton from '../Button/GButton.vue'
import GIconButton from '../IconButton/GIconButton.vue'
import GButtonGroup from './GButtonGroup.vue'

const render = (groupProps: object, childProps: object = {}) =>
  mount(GButtonGroup, {
    props: groupProps,
    slots: { default: () => [h(GButton, childProps, () => 'A'), h(GIconButton, { ariaLabel: 'B', ...childProps })] },
  })

describe('GButtonGroup', () => {
  it('renders a labelled group', () => {
    const w = render({ ariaLabel: 'Alignment' })
    expect(w.classes()).toContain('g-button-group')
    expect(w.attributes('role')).toBe('group')
    expect(w.attributes('aria-label')).toBe('Alignment')
  })

  it('gives children the group size (default 40)', () => {
    expect(render({}).find('.g-button').classes()).toContain('g-button--size-40')
    const w = render({ size: '32' })
    expect(w.find('.g-button').classes()).toContain('g-button--size-32')
    expect(w.find('.g-icon-button').classes()).toContain('g-icon-button--size-32')
  })

  it('a child size overrides the group size', () => {
    const w = render({ size: '32' }, { size: '48' })
    expect(w.find('.g-button').classes()).toContain('g-button--size-48')
  })

  it('buttons outside a group default to 40', () => {
    expect(mount(GButton).classes()).toContain('g-button--size-40')
  })
})
