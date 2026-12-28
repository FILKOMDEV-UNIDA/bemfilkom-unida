import { GlobalRegistrator } from '@happy-dom/global-registrator'
import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { act, createElement } from 'react'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { events, getPlannedEvents, getUpcomingEvents } from '../../../data/events'
import { getArticleSlugForEvent } from '../../../data/articles'

GlobalRegistrator.register({ url: 'http://localhost/events' })

const { createRoot } = await import('react-dom/client')
const { RouterProvider } = await import('@tanstack/react-router')
const { EventList } = await import('./EventList')

beforeAll(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterAll(() => {
  GlobalRegistrator.unregister()
})

async function renderList() {
  const rootRoute = createRootRoute()
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/events',
    component: EventList,
  })
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: ['/events'] }),
  })
  await router.load()

  const container = document.createElement('div')
  document.body.appendChild(container)
  const root = createRoot(container)
  act(() => {
    root.render(createElement(RouterProvider, { router }))
  })
  return {
    container,
    unmount: () => {
      act(() => root.unmount())
      container.remove()
    },
  }
}

function findChip(container: HTMLElement, label: string) {
  return [...container.querySelectorAll('button')].find((button) => button.textContent === label)
}

describe('EventList', () => {
  test('lists the featured event and the full chronological agenda', async () => {
    const { container, unmount } = await renderList()

    const visible = [...getUpcomingEvents(), ...getPlannedEvents()]
    expect(container.querySelector('#featured-events-title')).not.toBeNull()
    expect(container.querySelector('#agenda-events-title')).not.toBeNull()
    for (const event of visible) {
      expect(container.textContent).toContain(event.title)
    }
    const articleLinks = [...container.querySelectorAll('a[aria-label^="Baca artikel "]')]
    expect(articleLinks.length).toBe(visible.filter((event) => getArticleSlugForEvent(event.code)).length)
    for (const link of articleLinks) {
      expect(link.getAttribute('href')).toMatch(/^\/articles\//)
    }
    unmount()
  })

  test('groups the agenda by month with abbreviated dates', async () => {
    const { container, unmount } = await renderList()

    expect(container.textContent).toContain('September 2026')
    expect(container.textContent).toContain('Februari 2027')
    expect(container.textContent).toContain('Sep')
    expect(container.textContent).toContain('Feb')
    expect(container.textContent).toContain('Jan')
    unmount()
  })

  test('filters events by status and category', async () => {
    const { container, unmount } = await renderList()
    const articleLinks = () => container.querySelectorAll('a[aria-label^="Baca artikel "]').length

    act(() => {
      findChip(container, 'Belum Dimulai')?.click()
    })
    expect(container.querySelector('#featured-events-title')).toBeNull()
    expect(articleLinks()).toBe(
      getPlannedEvents().filter((event) => getArticleSlugForEvent(event.code)).length,
    )

    act(() => {
      findChip(container, 'BPH')?.click()
    })
    expect(articleLinks()).toBe(
      getPlannedEvents().filter(
        (event) => event.category === 'BPH' && getArticleSlugForEvent(event.code),
      ).length,
    )

    act(() => {
      findChip(container, 'Selesai')?.click()
    })
    expect(container.querySelector('#completed-events-title')).not.toBeNull()
    expect(articleLinks()).toBe(
      events.filter(
        (event) =>
          event.status === 'completed' &&
          event.category === 'BPH' &&
          getArticleSlugForEvent(event.code),
      ).length,
    )
    unmount()
  })
})
