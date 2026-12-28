import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import {
  eventStatusLabels,
  events,
  getCompletedEvents,
  getEventByCode,
  getEventsByStatus,
  getPlannedEvents,
  getUpcomingEvents,
} from './events'

describe('events', () => {
  test('holds every program kerja as an event', () => {
    expect(events.length).toBe(21)
    expect(getUpcomingEvents().length).toBe(1)
    expect(getPlannedEvents().length).toBe(19)
    expect(getCompletedEvents().length).toBe(1)
  })

  test('codes are unique', () => {
    expect(new Set(events.map((event) => event.code)).size).toBe(events.length)
  })

  test('every event has a status label, time, and target', () => {
    for (const event of events) {
      expect(eventStatusLabels[event.status].length).toBeGreaterThan(0)
      expect(event.time.trim().length).toBeGreaterThan(0)
      expect(event.target.trim().length).toBeGreaterThan(0)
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
    expect(dates[0]).toBe('2026-09-01')
  })

  test('planned events are grouped by status and sorted ascending', () => {
    const planned = getPlannedEvents()
    expect(planned.length).toBe(19)
    expect(planned.every((event) => event.status === 'planned')).toBe(true)
    expect(getEventsByStatus('planned').length).toBe(planned.length)
    const dates = planned.map((event) => event.date)
    expect(dates).toEqual([...dates].sort())
    expect(dates[0]).toBe('2026-09-05')
    expect(dates[18]).toBe('2027-06-15')
  })

  test('completed events are sorted descending', () => {
    const completed = getCompletedEvents()
    expect(completed.every((event) => event.status === 'completed')).toBe(true)
    const dates = completed.map((event) => event.date)
    expect(dates).toEqual([...dates].sort().reverse())
  })

  test('events can be looked up by title', () => {
    expect(events.find((event) => event.title === 'LDKM')?.code).toBe('PRG-BPH-02')
    expect(events.find((event) => event.title === 'Missing Event')).toBeUndefined()
  })

  test('events can be looked up by code', () => {
    expect(getEventByCode('PRG-BPH-02')?.title).toBe('LDKM')
    expect(getEventByCode('PRG-UNKNOWN')).toBeUndefined()
  })
})
