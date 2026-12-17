import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import GFileUpload from './GFileUpload.vue'
import { formatBytes, matchesAccept } from './accept'

let w: ReturnType<typeof mount> | undefined
afterEach(() => { w?.unmount(); w = undefined; document.body.innerHTML = '' })
const file = (name: string, type = 'application/pdf', size = 100) => new File([new Uint8Array(size)], name, { type })
const render = (props: object = {}) => mount(GFileUpload, { props, attachTo: document.body })
async function choose(el: HTMLInputElement, files: File[]) {
  Object.defineProperty(el, 'files', { value: files, configurable: true })
  el.dispatchEvent(new Event('change', { bubbles: true }))
  await Promise.resolve()
}

describe('helpers', () => {
  it('matchesAccept handles extensions, mime types and wildcards', () => {
    expect(matchesAccept(file('a.pdf'), '.pdf')).toBe(true)
    expect(matchesAccept(file('a.PNG', 'image/png'), '.png,.jpg')).toBe(true)
    expect(matchesAccept(file('a.png', 'image/png'), 'image/*')).toBe(true)
    expect(matchesAccept(file('a.zip', 'application/zip'), 'image/*,.pdf')).toBe(false)
    expect(matchesAccept(file('a.zip', 'application/zip'), undefined)).toBe(true)
  })
  it('formatBytes', () => {
    expect([formatBytes(500), formatBytes(2048), formatBytes(5 * 1024 * 1024), formatBytes(25 * 1024 * 1024)]).toEqual(['500 B', '2.0 KB', '5.0 MB', '25 MB'])
  })
})

describe('GFileUpload', () => {
  it('has a keyboard-reachable file input inside the dropzone label, title and description', () => {
    w = render({ description: 'PDF up to 10 MB', accept: '.pdf' })
    const label = w.find('label.g-file-upload__dropzone')
    expect(label.find('input[type="file"]').attributes('accept')).toBe('.pdf')
    expect(label.text()).toContain('Drop files or browse')
    expect(label.text()).toContain('PDF up to 10 MB')
  })

  it('emits select for valid files and reject for wrong type and too big', async () => {
    w = render({ accept: '.pdf', maxSize: 1000 })
    const el = w.find('input').element as HTMLInputElement
    await choose(el, [file('ok.pdf'), file('bad.png', 'image/png'), file('big.pdf', 'application/pdf', 5000)])
    expect((w.emitted('select')?.[0][0] as File[]).map((f) => f.name)).toEqual(['ok.pdf'])
    expect((w.emitted('reject')?.[0][0] as { file: File; reason: string }[]).map((r) => [r.file.name, r.reason])).toEqual([['bad.png', 'type'], ['big.pdf', 'size']])
  })

  it('single mode takes only the first file', async () => {
    w = render({ multiple: false })
    await choose(w.find('input').element as HTMLInputElement, [file('a.pdf'), file('b.pdf')])
    expect((w.emitted('select')?.[0][0] as File[]).length).toBe(1)
  })

  it('dropping files works and clears the drag state; disabled ignores them', async () => {
    w = render()
    const zone = w.find('.g-file-upload__dropzone')
    await zone.trigger('dragenter')
    expect(zone.attributes('data-drag')).toBeDefined()
    const dt = { files: [file('d.pdf')] }
    await zone.trigger('drop', { dataTransfer: dt })
    expect(zone.attributes('data-drag')).toBeUndefined()
    expect(w.emitted('select')).toHaveLength(1)
    await w.setProps({ disabled: true })
    await zone.trigger('drop', { dataTransfer: dt })
    expect(w.emitted('select')).toHaveLength(1)
  })

  it('lists files with size or message, error state, and a named remove button', async () => {
    w = render({ files: [{ id: '1', name: 'brand.pdf', size: 2048 }, { id: '2', name: 'huge.zip', status: 'error', message: 'File is too large' }] })
    const rows = w.findAll('.g-file-upload__file')
    expect(rows[0].find('.g-file-upload__file-meta').text()).toBe('2.0 KB')
    expect(rows[1].attributes('data-status')).toBe('error')
    expect(rows[1].find('.g-file-upload__file-meta').text()).toBe('File is too large')
    const btn = rows[0].find('button')
    expect(btn.attributes('aria-label')).toBe('Remove brand.pdf')
    await btn.trigger('click')
    expect(w.emitted('remove')?.[0]).toEqual(['1'])
  })
})
