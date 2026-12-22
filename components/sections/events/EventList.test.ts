import { GlobalRegistrator } from '@happy-dom/global-registrator'
import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { act, createElement } from 'react'
import { getPlannedEvents, getUpcomingEvents } from '../../../data/events'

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
  test('renders the ongoing and planned grids with the visible program cards', () => {
    const { container, unmount } = renderList()

    const upcoming = container.querySelector('#upcoming-events-title')?.parentElement
    const planned = container.querySelector('#planned-events-title')?.parentElement
    const upcomingEvents = getUpcomingEvents()
    const plannedEvents = getPlannedEvents()
    expect(upcoming?.querySelectorAll('article').length).toBe(upcomingEvents.length)
    expect(planned?.querySelectorAll('article').length).toBe(plannedEvents.length)
    expect(container.querySelectorAll('article').length).toBe(
      upcomingEvents.length + plannedEvents.length,
    )

    for (const event of [...upcomingEvents, ...plannedEvents]) {
      expect(container.textContent).toContain(event.title)
    }
    unmount()
  })

  test('stacks month lines and keeps two-digit days on cards', () => {
    const { container, unmount } = renderList()

    expect(container.textContent).toContain('02')
    expect(container.textContent).toContain('februari')
    expect(container.textContent).toContain('05')
    expect(container.textContent).toContain('september')
    expect(container.textContent).toContain('08')
    expect(container.textContent).toContain('januari')
    unmount()
  })

  test('opens event details in a dialog and closes it with the close button', () => {
    const { container, unmount } = renderList()

    const detailButton = findButton(container, 'Lihat detail LDKM')
    expect(detailButton).toBeDefined()

    act(() => {
      detailButton?.click()
    })

    const dialog = container.querySelector('[role="dialog"]')
    expect(dialog).not.toBeNull()
    expect(dialog?.textContent).toContain('LDKM')
    expect(dialog?.textContent).toContain('PRG-BPH-02')
    expect(dialog?.textContent).toContain('Awal Februari 2027')
    expect(dialog?.textContent).toContain('Mahasiswa FILKOM Angkatan 2026')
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

    const detailButton = findButton(container, 'Lihat detail IT Talent Competition')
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
