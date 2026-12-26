import { describe, expect, test } from 'bun:test'
import { getCurrentYear } from './copyright'

describe('getCurrentYear', () => {
  test('uses the current year by default', () => {
    expect(getCurrentYear()).toBe(new Date().getFullYear())
  })

  test('returns the year of the given date', () => {
    expect(getCurrentYear(new Date(2026, 11, 26))).toBe(2026)
    expect(getCurrentYear(new Date(2027, 0, 1))).toBe(2027)
  })
})
