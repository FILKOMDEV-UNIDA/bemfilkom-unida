import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import {
  eventStatusLabels,
  events,
  getCompletedEvents,
  getEventsByStatus,
  getPlannedEvents,
  getUpcomingEvents,
} from './events'

describe('events', () => {
  test('holds the twelve gallery events', () => {
    expect(events.length).toBe(12)
    expect(getUpcomingEvents().length).toBe(4)
    expect(getPlannedEvents().length).toBe(8)
  })

  test('codes are unique', () => {
    expect(new Set(events.map((event) => event.code)).size).toBe(events.length)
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
    expect(dates[0]).toBe('2026-12-10')
    expect(dates[3]).toBe('2027-03-08')
  })

  test('planned events are grouped by status and sorted ascending', () => {
    const planned = getPlannedEvents()
    expect(planned.length).toBe(8)
    expect(planned.every((event) => event.status === 'planned')).toBe(true)
    expect(getEventsByStatus('planned').length).toBe(planned.length)
    const dates = planned.map((event) => event.date)
    expect(dates).toEqual([...dates].sort())
    expect(dates[0]).toBe('2027-04-12')
    expect(dates[7]).toBe('2027-11-30')
  })

  test('completed events are sorted descending', () => {
    const completed = getCompletedEvents()
    expect(completed.every((event) => event.status === 'completed')).toBe(true)
    const dates = completed.map((event) => event.date)
    expect(dates).toEqual([...dates].sort().reverse())
  })

  test('events can be looked up by title', () => {
    expect(events.find((event) => event.title === 'Musik Akustik Sunset')?.code).toBe('EVT-26-010')
    expect(events.find((event) => event.title === 'Missing Event')).toBeUndefined()
  })
})
