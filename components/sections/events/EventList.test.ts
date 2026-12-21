import { GlobalRegistrator } from '@happy-dom/global-registrator'
import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { act, createElement } from 'react'
import { events } from '../../../data/events'

GlobalRegistrator.register({ url: 'http://localhost/events' })

const { createRoot } = await import('react-dom/client')
const { EventList } = await import('./EventList')

beforeAll(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterAll(() => {
  GlobalRegistrator.unregister()
})

function renderList() {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root = createRoot(container)
  act(() => {
    root.render(createElement(EventList))
  })
  return {
    container,
    unmount: () => {
      act(() => root.unmount())
      container.remove()
    },
  }
}

function findButton(container: HTMLElement, label: string) {
  return [...container.querySelectorAll('button')].find(
    (button) => button.getAttribute('aria-label') === label,
  )
}

describe('EventList', () => {
  test('renders the upcoming and planned grids with all twelve cards', () => {
    const { container, unmount } = renderList()

    const upcoming = container.querySelector('#upcoming-events-title')?.parentElement
    const planned = container.querySelector('#planned-events-title')?.parentElement
    expect(upcoming?.querySelectorAll('article').length).toBe(4)
    expect(planned?.querySelectorAll('article').length).toBe(8)
    expect(container.querySelectorAll('article').length).toBe(events.length)

    for (const event of events) {
      expect(container.textContent).toContain(event.summary)
    }
    unmount()
  })

  test('stacks month labels and keeps two-digit days on cards', () => {
    const { container, unmount } = renderList()

    expect(container.textContent).toContain('10')
    expect(container.textContent).toContain('desember')
    expect(container.textContent).toContain('januari')
    expect(container.textContent).toContain('08')
    expect(container.textContent).toContain('maret')
    unmount()
  })

  test('opens event details in a dialog and closes it with the close button', () => {
    const { container, unmount } = renderList()

    const detailButton = findButton(container, 'Lihat detail Musik Akustik Sunset')
    expect(detailButton).toBeDefined()

    act(() => {
      detailButton?.click()
    })

    const dialog = container.querySelector('[role="dialog"]')
    expect(dialog).not.toBeNull()
    expect(dialog?.textContent).toContain('Musik Akustik Sunset')
    expect(dialog?.textContent).toContain('EVT-26-010')
    expect(dialog?.textContent).toContain('10 Des 2026')
    expect(dialog?.textContent).toContain('Taman Unida, Bogor')
    expect(document.body.style.overflow).toBe('hidden')

    const closeButton = findButton(container, 'Tutup detail acara')
    act(() => {
      closeButton?.click()
    })
    expect(container.querySelector('[role="dialog"]')).toBeNull()
    expect(document.body.style.overflow).toBe('')
    unmount()
  })

  test('closes the dialog with Escape', () => {
    const { container, unmount } = renderList()

    const detailButton = findButton(container, 'Lihat detail Nonton Film di Bawah Bintang')
    act(() => {
      detailButton?.click()
    })
    expect(container.querySelector('[role="dialog"]')).not.toBeNull()

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(container.querySelector('[role="dialog"]')).toBeNull()
    unmount()
  })
})
