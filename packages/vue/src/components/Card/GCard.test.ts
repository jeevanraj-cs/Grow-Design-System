import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import GCard from './GCard.vue'
import GMetricCard from '../MetricCard/GMetricCard.vue'

describe('GCard', () => {
  it('info card: title, description, tags, actions in order', () => {
    const w = mount(GCard, {
      props: { title: 'Plan', description: 'Details' },
      slots: { image: () => h('img', { alt: '' }), tags: () => 'T', actions: () => h('button', 'Go'), default: () => h('div', { class: 'extra' }) },
    })
    expect(w.element.tagName).toBe('DIV')
    expect(w.classes()).toEqual(expect.arrayContaining(['g-card', 'g-card--info']))
    expect(w.find('h3').text()).toBe('Plan')
    expect(w.find('.g-card__description').text()).toBe('Details')
    expect(w.find('.g-card__image img').exists()).toBe(true)
    expect(w.find('.g-card__tags').text()).toBe('T')
    expect(w.find('.g-card__actions button').exists()).toBe(true)
    expect(w.find('.extra').exists()).toBe(true)
  })

  it('callout card: image position class', () => {
    const l = mount(GCard, { props: { variant: 'callout', imagePosition: 'left' } })
    expect(l.classes()).toContain('g-card--image-left')
    expect(mount(GCard, { props: { variant: 'callout' } }).classes()).toContain('g-card--image-right')
    expect(mount(GCard).classes().some((c) => c.includes('image-'))).toBe(false)
  })

  it('href makes it a link; disabled removes the link and sets aria-disabled', () => {
    const a = mount(GCard, { props: { href: '/x', title: 'A' } })
    expect(a.element.tagName).toBe('A')
    expect(a.attributes('href')).toBe('/x')
    const d = mount(GCard, { props: { href: '/x', disabled: true, title: 'A' } })
    expect(d.element.tagName).toBe('DIV')
    expect(d.attributes('href')).toBeUndefined()
    expect(d.attributes('aria-disabled')).toBe('true')
    expect(d.classes()).toContain('g-card--disabled')
  })

  it('omits empty parts', () => {
    const w = mount(GCard)
    expect(w.find('.g-card__text').exists()).toBe(false)
    expect(w.find('.g-card__tags').exists()).toBe(false)
  })
})

describe('GMetricCard', () => {
  it('title and value', () => {
    const w = mount(GMetricCard, { props: { title: 'Users', value: '12,480' } })
    expect(w.find('.g-metric-card__title').text()).toBe('Users')
    expect(w.find('.g-metric-card__value').text()).toBe('12,480')
    expect(w.find('.g-trend').exists()).toBe(false)
  })

  it('trend positive / negative, filled and screen-reader word', () => {
    const p = mount(GMetricCard, { props: { title: 'U', value: 1, trend: 'positive', trendValue: '8.2%' } })
    expect(p.find('.g-trend').classes()).toEqual(expect.arrayContaining(['g-trend--positive', 'g-trend--filled']))
    expect(p.find('.g-visually-hidden').text()).toBe('Increase')
    const n = mount(GMetricCard, { props: { title: 'U', value: 1, trend: 'negative', trendValue: '3%', trendFilled: false, trendIcon: false } })
    expect(n.find('.g-trend').classes()).toContain('g-trend--negative')
    expect(n.find('.g-trend').classes()).not.toContain('g-trend--filled')
    expect(n.find('.g-trend svg').exists()).toBe(false)
    expect(n.find('.g-visually-hidden').text()).toBe('Decrease')
  })

  it('icon, info and graph slots', () => {
    const w = mount(GMetricCard, { props: { title: 'U', value: 1 }, slots: { icon: () => h('svg'), info: () => 'i', graph: () => h('canvas') } })
    expect(w.find('.g-metric-card__icon svg').exists()).toBe(true)
    expect(w.find('.g-metric-card__info').text()).toBe('i')
    expect(w.find('.g-metric-card__graph canvas').exists()).toBe(true)
  })
})
