import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import {
  eventStatusLabels,
  events,
  getCompletedEvents,
  getEventBySlug,
  getEventsByStatus,
  getPlannedEvents,
  getUpcomingEvents,
} from './events'

describe('events', () => {
  test('slugs are unique', () => {
    expect(new Set(events.map((event) => event.slug)).size).toBe(events.length)
  })

  test('every event has a status label', () => {
    for (const event of events) {
      expect(eventStatusLabels[event.status].length).toBeGreaterThan(0)
    }
  })

  test('dates use ISO format', () => {
    for (const event of events) {
      expect(event.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  test('image files exist in public', () => {
    for (const event of events) {
      const filePath = join(import.meta.dir, '..', 'public', event.image.replace(/^\//, ''))
      expect(existsSync(filePath)).toBe(true)
    }
  })

  test('upcoming events are sorted ascending', () => {
    const upcoming = getUpcomingEvents()
    expect(upcoming.length).toBeGreaterThan(0)
    expect(upcoming.every((event) => event.status === 'upcoming')).toBe(true)
    const dates = upcoming.map((event) => event.date)
    expect(dates).toEqual([...dates].sort())
  })

  test('planned events are grouped by status', () => {
    expect(getPlannedEvents().every((event) => event.status === 'planned')).toBe(true)
    expect(getEventsByStatus('planned').length).toBe(getPlannedEvents().length)
  })

  test('completed events are sorted descending', () => {
    const completed = getCompletedEvents()
    expect(completed.every((event) => event.status === 'completed')).toBe(true)
    const dates = completed.map((event) => event.date)
    expect(dates).toEqual([...dates].sort().reverse())
  })

  test('events can be looked up by slug', () => {
    expect(getEventBySlug('open-karir')?.title).toBe('Open Karir: Campus Hiring Day')
    expect(getEventBySlug('missing-event')).toBeUndefined()
  })
})
