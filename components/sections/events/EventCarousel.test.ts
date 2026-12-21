import { GlobalRegistrator } from '@happy-dom/global-registrator'
import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { act, createElement } from 'react'
import { events } from '../../../data/events'

GlobalRegistrator.register({ url: 'http://localhost/events' })

const { createRoot } = await import('react-dom/client')
const { EventCarousel } = await import('./EventCarousel')

type FrameCallback = (time: number) => void

let frames: FrameCallback[] = []
const originalRaf = globalThis.requestAnimationFrame
const originalCancelRaf = globalThis.cancelAnimationFrame
const originalResizeObserver = globalThis.ResizeObserver

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

function setReducedMotion(matches: boolean) {
  window.matchMedia = ((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia
}

beforeAll(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver
  globalThis.requestAnimationFrame = ((callback: FrameCallback) => {
    frames.push(callback)
    return frames.length
  }) as typeof requestAnimationFrame
  globalThis.cancelAnimationFrame = (() => {}) as typeof cancelAnimationFrame
  setReducedMotion(false)
})

afterAll(() => {
  globalThis.requestAnimationFrame = originalRaf
  globalThis.cancelAnimationFrame = originalCancelRaf
  globalThis.ResizeObserver = originalResizeObserver
  GlobalRegistrator.unregister()
})

function findButton(container: HTMLElement, label: string) {
  return [...container.querySelectorAll('button')].find(
    (button) => button.textContent?.trim() === label,
  )
}

function renderCarousel() {
  frames = []
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root = createRoot(container)
  act(() => {
    root.render(createElement(EventCarousel))
  })
  return {
    container,
    unmount: () => {
      act(() => root.unmount())
      frames = []
      container.remove()
    },
  }
}

function runFrames(count: number) {
  act(() => {
    for (let frame = 0; frame < count; frame++) {
      const pending = frames.splice(0)
      for (const callback of pending) callback(performance.now())
    }
  })
}

describe('EventCarousel', () => {
  test('renders the carousel and announces the active card', () => {
    const { container, unmount } = renderCarousel()
    runFrames(5)

    expect(container.querySelector('[role="region"]')?.getAttribute('aria-label')).toBe(
      'Kartu acara BEM FILKOM',
    )
    expect(container.querySelector('[role="status"]')?.textContent).toContain(
      'Webinar Teknologi: AI untuk Mahasiswa',
    )
    expect(findButton(container, 'Semua')?.getAttribute('aria-pressed')).toBe('true')
    unmount()
  })

  test('status pills jump to the matching card without filtering the track', () => {
    const { container, unmount } = renderCarousel()
    runFrames(5)

    const selesai = findButton(container, 'Selesai')
    expect(selesai).toBeDefined()

    act(() => {
      selesai?.click()
    })
    expect(selesai?.getAttribute('aria-pressed')).toBe('true')

    runFrames(300)
    expect(selesai?.getAttribute('aria-pressed')).toBe('true')
    expect(container.querySelector('[role="status"]')?.textContent).toContain(
      'FILKOM Fest 2026',
    )

    for (const event of events) {
      expect(container.textContent).toContain(event.title)
    }
    unmount()
  })

  test('stepping and keyboard navigation sync the active pill and live region', () => {
    const { container, unmount } = renderCarousel()
    runFrames(5)

    const next = container.querySelector(
      'button[aria-label="Acara berikutnya"]',
    ) as HTMLButtonElement | null
    expect(next).not.toBeNull()

    act(() => {
      next?.click()
    })
    runFrames(300)
    expect(findButton(container, 'Mendatang')?.getAttribute('aria-pressed')).toBe('true')

    act(() => {
      next?.click()
    })
    runFrames(300)
    expect(findButton(container, 'Direncanakan')?.getAttribute('aria-pressed')).toBe('true')
    expect(container.querySelector('[role="status"]')?.textContent).toContain(
      'Akademika: Pekan Pengembangan Diri',
    )

    const carousel = container.querySelector('[role="region"]') as HTMLElement
    act(() => {
      carousel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    runFrames(300)
    expect(container.querySelector('[role="status"]')?.textContent).toContain(
      'Open Karir: Campus Hiring Day',
    )
    unmount()
  })

  test('prefers-reduced-motion snaps to the next card without easing', () => {
    setReducedMotion(true)
    const { container, unmount } = renderCarousel()
    runFrames(2)

    const next = container.querySelector(
      'button[aria-label="Acara berikutnya"]',
    ) as HTMLButtonElement | null
    act(() => {
      next?.click()
    })
    runFrames(1)

    expect(container.querySelector('[role="status"]')?.textContent).toContain(
      'Workshop LinkedIn & Karier',
    )
    expect(findButton(container, 'Mendatang')?.getAttribute('aria-pressed')).toBe('true')

    unmount()
    setReducedMotion(false)
  })

  test('opens event details in a dialog and closes it with Escape', () => {
    const { container, unmount } = renderCarousel()
    runFrames(5)

    const detailButton = container.querySelector(
      'button[aria-label="Lihat detail Webinar Teknologi: AI untuk Mahasiswa"]',
    ) as HTMLButtonElement | null
    expect(detailButton).not.toBeNull()

    act(() => {
      detailButton?.click()
    })

    const dialog = container.querySelector('[role="dialog"]')
    expect(dialog).not.toBeNull()
    expect(dialog?.textContent).toContain('EVT-26-012')
    expect(dialog?.textContent).toContain('27 Des 2026')
    expect(dialog?.textContent).toContain('Zoom Meeting')

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(container.querySelector('[role="dialog"]')).toBeNull()
    unmount()
  })
})
