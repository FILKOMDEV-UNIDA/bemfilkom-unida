import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { eventStatusLabels, events } from './events'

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
})
